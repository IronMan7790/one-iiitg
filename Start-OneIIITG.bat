@echo off
title OneIIITG Local Server (localhost:8080)
cd /d "%~dp0"

echo Starting OneIIITG local server at http://localhost:8080/ ...
echo Keep this window open while using localhost:8080 (close it to stop).
echo.

start "" "http://localhost:8080/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port 8080
pause
