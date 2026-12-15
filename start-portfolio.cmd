@echo off
cd /d "%~dp0"
if not exist node_modules\next\package.json (
  call npm.cmd install
  if errorlevel 1 exit /b 1
)
call npm.cmd run dev
