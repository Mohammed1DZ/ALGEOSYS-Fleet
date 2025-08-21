@echo off
chcp 65001 >nul
echo 🚀 Preparing ALGEOSYS Fleet for GitHub upload...

REM Create a new folder for GitHub upload
set "github_folder=ALGEOSYS-Fleet-GitHub-Upload"
if exist "%github_folder%" rmdir /s /q "%github_folder%"
mkdir "%github_folder%"

echo 📁 Copying all project files...

REM Copy all project files (excluding node_modules and dist)
xcopy /E /I /Y /EXCLUDE:exclude.txt . "%github_folder%"

REM Create exclude.txt for xcopy
echo node_modules > exclude.txt
echo dist >> exclude.txt
echo .git >> exclude.txt

echo ✅ Files prepared for GitHub upload!
echo.
echo 📋 Next steps:
echo    1. Go to: https://github.com/Mohammed1DZ/ALGEOSYS-Fleet
echo    2. Click "Add file" → "Upload files"
echo    3. Drag the "%github_folder%" folder contents
echo    4. Commit with message: 🚀 Ready for Netlify deployment
echo.
echo 📁 Your files are ready in: %github_folder%
pause
