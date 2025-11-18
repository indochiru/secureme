# SecureMe Extension - Build Script
$projectPath = "c:\Users\UN1GUY\Desktop\secureme\secureme-smart-security-privacy-assistant"
$distPath = "$projectPath\dist"

Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "  SecureMe Extension - Build Script" -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host ""

# Step 0: Check Node.js installation
Write-Host "[0/6] Checking Node.js installation..." -ForegroundColor Yellow
$nodeCheck = & cmd /c "node --version 2>&1"
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js is NOT installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js:" -ForegroundColor Yellow
    Write-Host "1. Go to https://nodejs.org/" -ForegroundColor White
    Write-Host "2. Download LTS version" -ForegroundColor White
    Write-Host "3. Run installer with default settings" -ForegroundColor White
    Write-Host "4. Restart PowerShell" -ForegroundColor White
    Write-Host "5. Run this script again" -ForegroundColor White
    Write-Host ""
    Exit 1
}
Write-Host "OK: Node.js found - $nodeCheck" -ForegroundColor Green
Write-Host ""

# Step 1: Check project path
Write-Host "[1/6] Checking project path..." -ForegroundColor Yellow
if (Test-Path $projectPath) {
    Write-Host "OK: Project found" -ForegroundColor Green
} else {
    Write-Host "ERROR: Project path not found!" -ForegroundColor Red
    Exit 1
}
Write-Host ""

# Step 2: Navigate to project
Write-Host "[2/6] Navigating to project..." -ForegroundColor Yellow
Set-Location $projectPath
Write-Host "OK: At $(Get-Location)" -ForegroundColor Green
Write-Host ""

# Step 3: Install dependencies
Write-Host "[3/6] Installing dependencies..." -ForegroundColor Yellow
Write-Host "(This takes 1-2 minutes)" -ForegroundColor Gray
& cmd /c "npm install"
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: npm install failed" -ForegroundColor Red
    Exit 1
}
Write-Host "OK: Dependencies installed" -ForegroundColor Green
Write-Host ""

# Step 4: Build
Write-Host "[4/6] Building extension..." -ForegroundColor Yellow
& cmd /c "npm run build"
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Build failed" -ForegroundColor Red
    Exit 1
}
Write-Host "OK: Build completed" -ForegroundColor Green
Write-Host ""

# Step 5: Verify files
Write-Host "[5/6] Verifying build files..." -ForegroundColor Yellow
$files = @("manifest.json", "popup.html", "popup.js", "background.js", "rules.json")
$allOK = $true
foreach ($f in $files) {
    $path = "$distPath\$f"
    if (Test-Path $path) {
        Write-Host "  OK: $f" -ForegroundColor Green
    } else {
        Write-Host "  MISSING: $f" -ForegroundColor Red
        $allOK = $false
    }
}

if ($allOK) {
    Write-Host "OK: All files present" -ForegroundColor Green
} else {
    Write-Host "ERROR: Some files missing" -ForegroundColor Red
    Exit 1
}
Write-Host ""

# Step 6: Complete
Write-Host "[6/6] Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "  NEXT STEPS" -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Open Chrome" -ForegroundColor White
Write-Host "2. Go to: chrome://extensions/" -ForegroundColor Cyan
Write-Host "3. Toggle Developer mode (top right)" -ForegroundColor White
Write-Host "4. Click Load unpacked" -ForegroundColor White
Write-Host "5. Select: $distPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your extension will appear on the toolbar!" -ForegroundColor Green
Write-Host ""
Write-Host "=====================================================" -ForegroundColor Green
Write-Host "  SUCCESS - Ready to load in Chrome!" -ForegroundColor Green
Write-Host "=====================================================" -ForegroundColor Green
