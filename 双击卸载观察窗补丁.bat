@echo off
rem Merged uninstaller for antigravity-neko-theme
rem Origin attributions: Antigravity Observer (yunjuanyunshu114-byte) + Antigravity Hakimi Theme (hillarybeasley8876-dot)
chcp 65001 >nul
cd /d "%~dp0"
echo ======================================================
echo   Gemini 猫娘观察台 · 磨砂壁纸主题整合版 一键安全卸载
echo ======================================================
echo.
echo 正在安全移除观察窗补丁、停止壁纸引擎并移除 Sidecar 插件（保留原有中文汉化补丁）...
node setup.cjs --uninstall --kill --relaunch
if errorlevel 1 (
  echo.
  echo [!] 卸载遇到问题，请关闭 Antigravity 后重试。
  pause
  exit /b 1
)
echo.
echo [√] 已卸载并恢复 Antigravity！
timeout /t 3 >nul
