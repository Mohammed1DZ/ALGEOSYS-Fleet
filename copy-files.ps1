# PowerShell script to copy ALGEOSYS Fleet files for GitHub upload
Write-Host "🚀 Preparing ALGEOSYS Fleet files for GitHub upload..." -ForegroundColor Green

# Create upload folder if it doesn't exist
$uploadFolder = "ALGEOSYS-Fleet-GitHub-Upload"
if (Test-Path $uploadFolder) {
    Remove-Item $uploadFolder -Recurse -Force
}
New-Item -ItemType Directory -Name $uploadFolder | Out-Null

Write-Host "📁 Copying essential project files..." -ForegroundColor Yellow

# Copy source code
Copy-Item -Path "src" -Destination $uploadFolder -Recurse -Force
Write-Host "✅ Copied src/ folder" -ForegroundColor Green

# Copy public folder
Copy-Item -Path "public" -Destination $uploadFolder -Recurse -Force
Write-Host "✅ Copied public/ folder" -ForegroundColor Green

# Copy configuration files
$configFiles = @(
    "vite.config.ts",
    "netlify.toml", 
    "vercel.json",
    "package.json",
    "tsconfig.json",
    "tsconfig.app.json",
    "tsconfig.node.json",
    "tailwind.config.ts",
    "postcss.config.js",
    "eslint.config.js",
    "components.json",
    "index.html"
)

foreach ($file in $configFiles) {
    if (Test-Path $file) {
        Copy-Item -Path $file -Destination $uploadFolder -Force
        Write-Host "✅ Copied $file" -ForegroundColor Green
    }
}

# Copy deployment scripts
$scriptFiles = @(
    "deploy.sh",
    "deploy.bat",
    "verify-deployment.js"
)

foreach ($file in $scriptFiles) {
    if (Test-Path $file) {
        Copy-Item -Path $file -Destination $uploadFolder -Force
        Write-Host "✅ Copied $file" -ForegroundColor Green
    }
}

# Copy documentation
$docFiles = @(
    "README.md",
    "DEPLOYMENT.md", 
    "NETLIFY_DEPLOYMENT_READY.md",
    "GITHUB_UPLOAD_GUIDE.md"
)

foreach ($file in $docFiles) {
    if (Test-Path $file) {
        Copy-Item -Path $file -Destination $uploadFolder -Force
        Write-Host "✅ Copied $file" -ForegroundColor Green
    }
}

# Copy other important files
$otherFiles = @(
    ".gitignore"
)

foreach ($file in $otherFiles) {
    if (Test-Path $file) {
        Copy-Item -Path $file -Destination $uploadFolder -Force
        Write-Host "✅ Copied $file" -ForegroundColor Green
    }
}

Write-Host "`n🎉 All files copied successfully!" -ForegroundColor Green
Write-Host "📁 Files are ready in: $uploadFolder" -ForegroundColor Cyan
Write-Host "`n📋 Next steps:" -ForegroundColor Yellow
Write-Host "   1. Go to: https://github.com/Mohammed1DZ/ALGEOSYS-Fleet" -ForegroundColor White
Write-Host "   2. Click 'Add file' → 'Upload files'" -ForegroundColor White
Write-Host "   3. Drag all files from the $uploadFolder" -ForegroundColor White
Write-Host "   4. Commit message: 🚀 Ready for Netlify deployment - Fixed build issues and added deployment configs" -ForegroundColor White
Write-Host "   5. Click 'Commit changes'" -ForegroundColor White

Write-Host "`n🚀 Your cosmic-themed ALGEOSYS Fleet will be ready for Netlify deployment!" -ForegroundColor Green
