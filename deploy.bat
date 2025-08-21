@echo off
chcp 65001 >nul
echo 🚀 Starting ALGEOSYS Fleet deployment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Build the project
echo 🔨 Building project...
call npm run build

REM Check if build was successful
if %errorlevel% equ 0 (
    echo ✅ Build successful!
    echo 📁 Build output is in the 'dist' folder
    echo.
    echo 🌐 To deploy to Netlify:
    echo    1. Go to netlify.com
    echo    2. Drag and drop the 'dist' folder
    echo    3. Or use: netlify deploy --prod --dir=dist
    echo.
    echo 🚀 To deploy to Vercel:
    echo    1. Install Vercel CLI: npm i -g vercel
    echo    2. Run: vercel
    echo.
    echo 📱 Your site is ready for deployment!
) else (
    echo ❌ Build failed. Please check the error messages above.
)

pause
