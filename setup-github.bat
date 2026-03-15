@echo off
echo.
echo ================================================
echo   GitHub Setup Script
echo ================================================
echo.

echo Please follow these steps:
echo.
echo 1. Go to https://github.com (create account if needed)
echo 2. Click "+" icon → "New repository"
echo 3. Name it: my-swagger-api
echo 4. Click "Create repository"
echo.
echo 5. Copy the HTTPS URL (it looks like):
echo    https://github.com/YOUR_USERNAME/my-swagger-api.git
echo.
echo 6. Come back here and when ready, press ENTER
echo.
pause

set /p GITHUB_URL="Enter your GitHub repository URL: "

if "%GITHUB_URL%"=="" (
  echo Error: URL cannot be empty
  pause
  exit /b 1
)

echo.
echo Setting up Git...

git init
git config user.email "your@email.com"
git config user.name "Your Name"
git add .
git commit -m "Initial commit - Swagger API"

echo.
echo Adding remote repository...
git remote add origin %GITHUB_URL%

echo.
echo Pushing to GitHub...
git branch -M main
git push -u origin main

if %errorlevel% equ 0 (
  echo.
  echo ================================================
  echo   ✓ Success!
  echo ================================================
  echo.
  echo Repository: %GITHUB_URL%
  echo.
  echo Next steps:
  echo 1. Go to https://railway.app
  echo 2. Create project from GitHub
  echo 3. Select my-swagger-api
  echo 4. Deploy!
  echo.
  echo Your API will be live at a URL like:
  echo https://my-swagger-api-xxxxx.railway.app
  echo.
) else (
  echo.
  echo ✗ Error pushing to GitHub
  echo Please check your URL and try again
)

echo.
pause
