@echo off
title Create Desktop Shortcut for DSA Tracker
cd /d "%~dp0"

echo Creating Desktop shortcut for DSA Tracker...

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $desktop = [System.Environment]::GetFolderPath('Desktop'); $shortcut = $ws.CreateShortcut(\"$desktop\DSA Tracker.lnk\"); $shortcut.TargetPath = \"%~dp0START-DSA-TRACKER.bat\"; $shortcut.WorkingDirectory = \"%~dp0\"; $shortcut.Description = \"Launch DSA Spaced Repetition Tracker\"; $shortcut.Save()"

if %errorlevel% equ 0 (
    echo.
    echo =========================================================
    echo  SUCCESS: Shortcut created on your Desktop: [DSA Tracker]
    echo  You can now double-click that icon on your Desktop anytime!
    echo =========================================================
) else (
    echo [ERROR] Failed to create shortcut.
)

echo.
pause
