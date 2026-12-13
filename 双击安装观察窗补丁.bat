@echo off
rem Merged installer for antigravity-neko-theme
rem Origin attributions: Antigravity Observer (yunjuanyunshu114-byte) + Antigravity Hakimi Theme (hillarybeasley8876-dot)
chcp 65001 >nul
cd /d "%~dp0"
echo ======================================================
echo   Gemini 猫娘观察台 · 磨砂壁纸主题整合版 一键安装程序
echo ======================================================
echo.
echo 正在部署 Sidecar、同步猫娘形象与音效资源、配置自动补丁启动快捷方式，并安装主窗口补丁...
echo (会自动保留原中文汉化补丁，同时启用无桌宠动态壁纸与磨砂玻璃主题)
echo.
node setup.cjs --kill --shortcuts --relaunch
if errorlevel 1 (
  echo.
  echo [!] 安装遇到问题，请确认已安装 Node.js 22+ 且拥有 Antigravity 目录写入权限。
  pause
  exit /b 1
)
echo.
echo [√] 安装完成！Antigravity 已重新启动，猫娘挂件、观察窗与磨砂壁纸主题已全部激活！
timeout /t 3 >nul
