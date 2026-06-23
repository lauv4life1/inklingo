@echo off
title InkLingo
echo.
echo   InkLingo - Learn English the fun way
echo   ====================================
echo.
echo   Starting server...
echo.

cd /d "%~dp0"
node server.cjs

pause
