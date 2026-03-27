@echo off
REM Forever Young Tours - Complete Installation Script for Windows
REM This script sets up both frontend and backend for local development

echo.
echo ============================================================
echo Forever Young Tours - Complete Setup Script (Windows)
echo ============================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed. Please install Node.js v18+ first.
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Backend Setup
echo Setting up Backend...
cd backend
if not exist "node_modules" (
    call npm install
    echo Backend dependencies installed
) else (
    echo Backend dependencies already installed
)

if not exist ".env" (
    copy .env.example .env
    echo Created .env file - Please update with your MySQL credentials
)

echo.

REM Frontend Setup
echo Setting up Frontend...
cd ..\frontend
if not exist "node_modules" (
    call npm install
    echo Frontend dependencies installed
) else (
    echo Frontend dependencies already installed
)

if not exist ".env" (
    copy .env.example .env
    echo Created .env file
)

echo.
echo ============================================================
echo Setup Complete!
echo.
echo Next steps:
echo   1. Update backend\.env with your MySQL credentials
echo   2. Create MySQL database:
echo      mysql -u root -p
echo      CREATE DATABASE fytnew CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
echo.
echo To start development:
echo   Terminal 1: cd backend ^&^& npm run dev
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Access at:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo ============================================================
echo.
pause
