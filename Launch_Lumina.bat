@echo off
title Launching Lumina AI...
echo 🚀 Lumina AI Designer is starting up...
echo.
cd /d "%~dp0"
start "" http://localhost:3000
npm run dev
pause
