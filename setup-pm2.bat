@echo off
echo.
echo ================================================
echo   Swagger API - Setup Script
echo ================================================
echo.

REM Check if PM2 is installed globally
pm2 --version >nul 2>&1
if %errorlevel% neq 0 (
  echo Installing PM2 globally...
  call npm install -g pm2
  if %errorlevel% equ 0 (
    echo ✓ PM2 installed successfully
  ) else (
    echo ✗ Failed to install PM2
    exit /b 1
  )
)

echo.
echo ✓ PM2 is available

REM Start the server with PM2
echo.
echo Starting server with PM2...
call pm2 start index.js --name "swagger-api"

if %errorlevel% equ 0 (
  echo ✓ Server started successfully
  
  REM Save PM2 configuration
  echo.
  echo Saving PM2 configuration...
  call pm2 save
  
  REM Show running processes
  echo.
  echo ================================================
  echo   Running Processes
  echo ================================================
  call pm2 list
  
  echo.
  echo ================================================
  echo   Server Information
  echo ================================================
  echo.
  echo Access the API:
  echo   - Local:     http://localhost:3000
  echo   - Swagger:   http://localhost:3000/api-docs
  echo.
  echo PM2 Commands:
  echo   - View logs:    pm2 logs swagger-api
  echo   - Stop server:  pm2 stop swagger-api
  echo   - Restart:      pm2 restart swagger-api
  echo   - Delete:       pm2 delete swagger-api
  echo.
  echo ================================================
) else (
  echo ✗ Failed to start server with PM2
  exit /b 1
)

echo.
echo Setup complete!
echo.
pause
