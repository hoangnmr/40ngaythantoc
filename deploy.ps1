# ============================================
# Deploy Script for 40 Days Tan Thuan
# Auto push to GitHub and deploy to server
# ============================================

param(
    [string]$Message = "Update $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')",
    [switch]$SkipBuild,
    [switch]$SkipGit,
    [switch]$SkipDeploy
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

# Configuration
$SERVER_USER = "root"                          # SSH username
$SERVER_HOST = "103.72.98.102"                 # Server IP or domain
$SERVER_PORT = 24700                            # SSH port
$SERVER_PATH = "/var/www/ttport/40days"         # Path on server
$BUILD_DIR = "dist"                            # Build output directory

# Colors for output
function Write-Success { param($msg) Write-Host "✅ $msg" -ForegroundColor Green }
function Write-Info { param($msg) Write-Host "📌 $msg" -ForegroundColor Cyan }
function Write-Warning { param($msg) Write-Host "⚠️ $msg" -ForegroundColor Yellow }
function Write-Error { param($msg) Write-Host "❌ $msg" -ForegroundColor Red }

Write-Host ""
Write-Host "========================================" -ForegroundColor Magenta
Write-Host "   🚀 40 Days Tan Thuan - Deploy Script" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Magenta
Write-Host ""

# Step 1: Build the project
if (-not $SkipBuild) {
    Write-Info "Building project for production..."
    
    npm run build:prod
    
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Build failed! Aborting deployment."
        exit 1
    }
    Write-Success "Build completed successfully!"
} else {
    Write-Warning "Skipping build step..."
}

# Step 2: Git operations
if (-not $SkipGit) {
    Write-Info "Pushing to GitHub..."
    
    # Check if there are changes
    $status = git status --porcelain
    if ($status) {
        git add .
        git commit -m $Message
        
        if ($LASTEXITCODE -ne 0) {
            Write-Warning "Nothing to commit or commit failed"
        }
    } else {
        Write-Info "No changes to commit"
    }
    
    # Push to remote
    git push origin main
    
    if ($LASTEXITCODE -ne 0) {
        Write-Warning "Git push failed! Check your connection."
    } else {
        Write-Success "Pushed to GitHub successfully!"
    }
} else {
    Write-Warning "Skipping Git operations..."
}

# Step 3: Deploy to server
if (-not $SkipDeploy) {
    Write-Info "Deploying to server..."
    
    # Check if build directory exists
    if (-not (Test-Path $BUILD_DIR)) {
        Write-Error "Build directory '$BUILD_DIR' not found! Run build first."
        exit 1
    }
    
    # Deploy using SCP/rsync
    # Option 1: Using rsync (if available via WSL or Git Bash)
    # rsync -avz --delete $BUILD_DIR/ ${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/
    
    # Option 2: Using scp
    Write-Info "Uploading files to $SERVER_HOST..."
    scp -P $SERVER_PORT -r (Join-Path $BUILD_DIR "*") "${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/"
    
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Deployment failed!"
        exit 1
    }
    
    Write-Success "Deployed to server successfully!"
    
    # Optional: Restart nginx or clear cache on server
    # ssh $SERVER_USER@$SERVER_HOST "sudo systemctl reload nginx"
    
} else {
    Write-Warning "Skipping deployment to server..."
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ✅ All done!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Website: https://ttport.vn/40days" -ForegroundColor Cyan
Write-Host ""
