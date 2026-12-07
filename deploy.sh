#!/bin/bash

# ============================================
# Deploy Script for 40 Days Tan Thuan
# Auto push to GitHub and deploy to server
# ============================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Configuration
SERVER_USER="root"                          # SSH username
SERVER_HOST="103.72.98.102"                 # Server IP or domain
SERVER_PORT=24700                            # SSH port
SERVER_PATH="/var/www/ttport/40days"         # Path on server
BUILD_DIR="dist"                            # Build output directory
BRANCH="main"                               # Git branch

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
MAGENTA='\033[0;35m'
NC='\033[0m' # No Color

# Default values
COMMIT_MSG="Update $(date '+%Y-%m-%d %H:%M:%S')"
SKIP_BUILD=false
SKIP_GIT=false
SKIP_DEPLOY=false

# Parse arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -m|--message)
            COMMIT_MSG="$2"
            shift 2
            ;;
        --skip-build)
            SKIP_BUILD=true
            shift
            ;;
        --skip-git)
            SKIP_GIT=true
            shift
            ;;
        --skip-deploy)
            SKIP_DEPLOY=true
            shift
            ;;
        -h|--help)
            echo "Usage: ./deploy.sh [options]"
            echo ""
            echo "Options:"
            echo "  -m, --message     Commit message (default: 'Update <timestamp>')"
            echo "  --skip-build      Skip npm build step"
            echo "  --skip-git        Skip git push step"
            echo "  --skip-deploy     Skip server deployment"
            echo "  -h, --help        Show this help"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done

echo ""
echo -e "${MAGENTA}========================================"
echo -e "   🚀 40 Days Tan Thuan - Deploy Script"
echo -e "========================================${NC}"
echo ""

# Step 1: Build
if [ "$SKIP_BUILD" = false ]; then
    echo -e "${CYAN}📌 Building project for production...${NC}"
    
    npm run build:prod
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Build failed! Aborting deployment.${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Build completed successfully!${NC}"
else
    echo -e "${YELLOW}⚠️ Skipping build step...${NC}"
fi

# Step 2: Git operations
if [ "$SKIP_GIT" = false ]; then
    echo -e "${CYAN}📌 Pushing to GitHub...${NC}"
    
    # Check for changes
    if [ -n "$(git status --porcelain)" ]; then
        git add .
        git commit -m "$COMMIT_MSG"
    else
        echo -e "${CYAN}📌 No changes to commit${NC}"
    fi
    
    # Push to remote
    git push origin $BRANCH
    
    if [ $? -ne 0 ]; then
        echo -e "${YELLOW}⚠️ Git push failed! Check your connection.${NC}"
    else
        echo -e "${GREEN}✅ Pushed to GitHub successfully!${NC}"
    fi
else
    echo -e "${YELLOW}⚠️ Skipping Git operations...${NC}"
fi

# Step 3: Deploy to server
if [ "$SKIP_DEPLOY" = false ]; then
    echo -e "${CYAN}📌 Deploying to server...${NC}"
    
    # Check if build directory exists
    if [ ! -d "$BUILD_DIR" ]; then
        echo -e "${RED}❌ Build directory '$BUILD_DIR' not found! Run build first.${NC}"
        exit 1
    fi
    
    # Deploy using rsync (more efficient than scp)
    echo -e "${CYAN}📌 Uploading files to $SERVER_HOST...${NC}"
    rsync -avz -e "ssh -p $SERVER_PORT" --delete --progress "$BUILD_DIR/" "${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/"
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Deployment failed!${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Deployed to server successfully!${NC}"
    
    # Optional: Reload nginx on server
    # ssh $SERVER_USER@$SERVER_HOST "sudo systemctl reload nginx"
    
else
    echo -e "${YELLOW}⚠️ Skipping deployment to server...${NC}"
fi

echo ""
echo -e "${GREEN}========================================"
echo -e "   ✅ All done!"
echo -e "========================================${NC}"
echo ""
echo -e "${CYAN}🌐 Website: https://ttport.vn/40days${NC}"
echo ""
