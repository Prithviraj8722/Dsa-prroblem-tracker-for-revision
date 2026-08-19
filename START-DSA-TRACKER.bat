@echo off
title DSA Spaced Repetition Tracker
color 0B
cd /d "%~dp0"

echo ===================================================================
echo          DSA Spaced Repetition Tracker - Auto Launcher
echo ===================================================================
echo.

:: Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not found in your system PATH!
    echo Please install Node.js from https://nodejs.org/ and try again.
    echo.
    pause
    exit /b 1
)

echo [*] Node.js found.
echo [*] Launching Backend Server and Frontend Client...
echo [*] Your browser will open automatically at http://localhost:5173
echo.
echo ===================================================================
echo   Press Ctrl+C in this window anytime to stop the servers.
echo ===================================================================
echo.

:: Open browser automatically after a 3 second delay
start "" powershell -NoProfile -Command "Start-Sleep -Seconds 3; Start-Process 'http://localhost:5173'"

:: Start both frontend and backend concurrently
call npm start

if %errorlevel% neq 0 (
    echo.
    echo [NOTE] If you encounter any issue, try running 'npm install' inside root, client, and server folders.
    pause
)
