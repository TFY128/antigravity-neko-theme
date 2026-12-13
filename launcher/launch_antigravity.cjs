#!/usr/bin/env node
/**
 * Unified Silent Auto-Patch & CDP Theme Launcher
 * Merged & adapted for antigravity-neko-theme (https://github.com/TFY128/antigravity-neko-theme)
 * Original sources:
 * - Antigravity Observer setup/ASAR patcher: https://github.com/yunjuanyunshu114-byte/antigravity-observer (MIT)
 * - Antigravity Hakimi Theme CDP launcher: https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme (MIT)
 */
'use strict';

const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn } = require('node:child_process');

const REPO_DIR = path.resolve(__dirname, '..');
const SETUP_SCRIPT = path.join(REPO_DIR, 'setup.cjs');
const THEME_ENGINE_DIR = path.join(REPO_DIR, 'theme-engine');
const THEME_COMPANION_JS = path.join(THEME_ENGINE_DIR, 'loop-companion.mjs');
const THEME_START_PS1 = path.join(THEME_ENGINE_DIR, 'start-windows.ps1');
const THEME_PORT = Number(process.env.HAKIMI_PORT) || 19829;
const LOG_PATH = path.join(__dirname, 'launcher.log');
const MAX_LOG_BYTES = 64 * 1024;

function resolveAntigravityExe() {
  if (process.env.ANTIGRAVITY_BIN && fs.existsSync(process.env.ANTIGRAVITY_BIN)) {
    return process.env.ANTIGRAVITY_BIN;
  }
  const localApp = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
  const progFiles = process.env.ProgramFiles || 'C:\\Program Files';
  const candidates = [
    path.join(localApp, 'Programs', 'antigravity', 'Antigravity.exe'),
    path.join(localApp, 'Programs', 'Antigravity', 'Antigravity.exe'),
    path.join(localApp, 'Antigravity', 'Antigravity.exe'),
    path.join(progFiles, 'Antigravity', 'Antigravity.exe')
  ];
  for (const cand of candidates) {
    if (fs.existsSync(cand)) return cand;
  }
  return candidates[0];
}

function appendLog(line) {
  try {
    if (fs.existsSync(LOG_PATH) && fs.statSync(LOG_PATH).size > MAX_LOG_BYTES) {
      const content = fs.readFileSync(LOG_PATH, 'utf8');
      const lines = content.split(/\r?\n/).slice(-100).join('\n');
      fs.writeFileSync(LOG_PATH, lines + '\n', 'utf8');
    }
    fs.appendFileSync(LOG_PATH, `[${new Date().toISOString()}] ${line}\n`, 'utf8');
  } catch {}
}

function isFullyPatched(status) {
  return Boolean(
    status &&
      status.pluginInstalled &&
      status.sidecarInstalled &&
      status.assetsInstalled &&
      status.skillInstalled &&
      status.asarStatus &&
      status.asarStatus.hudMainPatched &&
      status.asarStatus.hudPreloadPatched &&
      (!fs.existsSync(path.join(REPO_DIR, 'zh', 'zh_patch.cjs')) || status.asarStatus.zhLocalizationIntact)
  );
}

function checkStatus() {
  const out = execFileSync(process.execPath, [SETUP_SCRIPT, '--check'], {
    cwd: REPO_DIR,
    encoding: 'utf8',
    timeout: 8000,
    windowsHide: true
  });
  return JSON.parse(out);
}

function isThemeHealthy() {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${THEME_PORT}/health`, { timeout: 700 }, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 300);
    });
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
    req.on('error', () => resolve(false));
  });
}

async function ensureThemeEngine(dryRun) {
  if (!fs.existsSync(THEME_COMPANION_JS) || !fs.existsSync(THEME_START_PS1)) {
    return false;
  }
  const healthy = await isThemeHealthy();
  if (healthy) {
    appendLog('Theme engine already running.');
    return true;
  }
  if (dryRun) {
    appendLog('Dry run: would start theme-engine (-CompanionOnly).');
    return true;
  }
  try {
    execFileSync(
      'powershell.exe',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', THEME_START_PS1, '-CompanionOnly'],
      { cwd: THEME_ENGINE_DIR, encoding: 'utf8', timeout: 15000, windowsHide: true, env: { ...process.env, HAKIMI_NO_PET: '1' } }
    );
    appendLog('Started theme-engine (-CompanionOnly).');
  } catch (err) {
    const msg = (err && (err.stderr || err.message)) || String(err);
    appendLog(`Theme engine start warning (continuing launch): ${String(msg).trim()}`);
  }
  return true;
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const dryRun = rawArgs.includes('--dry-run');
  const passthroughArgs = rawArgs.filter((arg) => arg !== '--dry-run');
  const antigravityExe = resolveAntigravityExe();

  if (fs.existsSync(SETUP_SCRIPT)) {
    try {
      const status = checkStatus();
      if (isFullyPatched(status)) {
        appendLog('Check OK: HUD already patched, launching Antigravity.');
      } else if (status && status.asarStatus && status.asarStatus.asarExists) {
        appendLog('Patch missing (likely after Antigravity update); running setup.cjs...');
        const setupOut = execFileSync(process.execPath, [SETUP_SCRIPT], {
          cwd: REPO_DIR,
          encoding: 'utf8',
          timeout: 30000,
          windowsHide: true
        }).trim();
        appendLog(`setup.cjs finished: ${setupOut.replace(/\r?\n/g, ' | ')}`);
      } else {
        appendLog('Skipped patch: app.asar not found by setup.cjs --check.');
      }
    } catch (err) {
      const msg = (err && (err.stderr || err.message)) || String(err);
      appendLog(`Auto-patch error (continuing launch): ${String(msg).trim()}`);
    }
  } else {
    appendLog(`setup.cjs not found at ${SETUP_SCRIPT}; launching Antigravity directly.`);
  }

  if (!fs.existsSync(antigravityExe)) {
    appendLog(`ERROR: Antigravity.exe not found at ${antigravityExe}`);
    process.exitCode = 1;
    return;
  }

  const themeEnabled = await ensureThemeEngine(dryRun);
  const launchArgs = [...passthroughArgs];
  if (themeEnabled) {
    if (!launchArgs.some((a) => a.startsWith('--remote-debugging-port='))) {
      launchArgs.push('--remote-debugging-port=0');
    }
    if (!launchArgs.some((a) => a.startsWith('--remote-allow-origins='))) {
      launchArgs.push('--remote-allow-origins=*');
    }
  }

  if (dryRun) {
    appendLog(`Dry run: would spawn ${antigravityExe} with args ${JSON.stringify(launchArgs)}`);
    return;
  }

  const child = spawn(antigravityExe, launchArgs, {
    cwd: path.dirname(antigravityExe),
    detached: true,
    stdio: 'ignore',
    windowsHide: false
  });
  child.unref();
}

main().catch((err) => {
  appendLog(`FATAL: ${(err && err.stack) || err}`);
  process.exitCode = 1;
});
