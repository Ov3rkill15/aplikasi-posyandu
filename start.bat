@echo off
title Posyandu Launcher

echo ==========================================
echo   Sistem Informasi Posyandu - Launcher
echo ==========================================
echo.
echo Starting Backend (port 3000)...
start "Backend Posyandu - port 3000" cmd /k "cd /d %~dp0backend-posyandu && node server.js"

echo Starting Frontend (port 5173)...
start "Frontend Posyandu - port 5173" cmd /k "cd /d %~dp0frontend-posyandu && npm run dev"

echo.
echo ==========================================
echo   Backend  : http://localhost:3000
echo   Frontend : http://localhost:5173
echo ==========================================
echo.
echo Kedua server sudah berjalan di CMD terpisah.
echo Tutup window ini kapan saja.
pause
