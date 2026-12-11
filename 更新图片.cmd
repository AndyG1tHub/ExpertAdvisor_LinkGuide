@echo off
chcp 65001 >nul
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\sync-assets.ps1"
if errorlevel 1 (
  echo 图片同步失败，请查看上方提示。
) else (
  echo 图片已更新，刷新网页即可。教程文字在 data\guide.js 中单独修改。
)
pause
