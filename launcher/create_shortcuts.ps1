# Windows Shortcut Generator for antigravity-neko-theme
# Origin attributions:
# - Antigravity Observer: https://github.com/yunjuanyunshu114-byte/antigravity-observer (MIT)
# - Antigravity Hakimi Theme: https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme (MIT)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$launcherVbs = Join-Path $PSScriptRoot 'launch_antigravity.vbs'
$candidates = @(
  $env:ANTIGRAVITY_BIN,
  (Join-Path $env:LOCALAPPDATA 'Programs\antigravity\Antigravity.exe'),
  (Join-Path $env:LOCALAPPDATA 'Programs\Antigravity\Antigravity.exe'),
  (Join-Path $env:LOCALAPPDATA 'Antigravity\Antigravity.exe'),
  (Join-Path $env:ProgramFiles 'Antigravity\Antigravity.exe')
) | Where-Object { $_ -and (Test-Path $_) }

$antigravityExe = $candidates | Select-Object -First 1
if (-not $antigravityExe) {
  throw 'Antigravity.exe not found; set ANTIGRAVITY_BIN or pass --install-dir.'
}
$antigravityDir = Split-Path -Parent $antigravityExe
$wscriptExe = Join-Path $env:SystemRoot 'System32\wscript.exe'
$arguments = "//B //Nologo `"$launcherVbs`""
$description = '启动 Antigravity（自动维护猫娘观察台补丁 + 磨砂壁纸主题，无桌宠）'

$targets = @(
  (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Antigravity (猫娘观察台).lnk'),
  (Join-Path ([Environment]::GetFolderPath('Programs')) 'Antigravity.lnk')
)

$shell = New-Object -ComObject WScript.Shell
foreach ($lnkPath in $targets) {
  $parent = Split-Path -Parent $lnkPath
  if (-not (Test-Path $parent)) {
    New-Item -ItemType Directory -Path $parent -Force | Out-Null
  }
  $sc = $shell.CreateShortcut($lnkPath)
  $sc.TargetPath = $wscriptExe
  $sc.Arguments = $arguments
  $sc.WorkingDirectory = $antigravityDir
  $sc.IconLocation = "$antigravityExe,0"
  $sc.Description = $description
  $sc.WindowStyle = 1
  $sc.Save()
  Write-Output "Saved: $lnkPath"
}
