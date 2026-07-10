@echo off
REM Double-click to launch AccountIQ locally on Windows (no WSL needed).
cd /d "%~dp0"
echo Starting AccountIQ dev server...
echo Once it says "Ready", open http://localhost:3000 in your browser.
echo Close this window to stop the server.
echo.
start "" http://localhost:3000
call npm run dev
pause
