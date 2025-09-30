#!/bin/bash

echo "🚀 Deploying to Railway for Permanent URL..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to log with timestamp
log() {
    echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')]${NC} $1"
}

log "${GREEN}🔧 Setting up Railway deployment...${NC}"

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    log "${YELLOW}📦 Installing Railway CLI...${NC}"
    npm i -g @railway/cli
fi

log "${GREEN}✅ Railway CLI is ready${NC}"

# Get user's public IP
log "${YELLOW}🌐 Getting your public IP...${NC}"
PUBLIC_IP=$(curl -s ifconfig.me)
log "${GREEN}✅ Your public IP: $PUBLIC_IP${NC}"

# Login to Railway
log "${YELLOW}🔐 Logging into Railway...${NC}"
railway login

# Initialize Railway project
log "${YELLOW}🚀 Initializing Railway project...${NC}"
railway init

# Deploy to Railway
log "${YELLOW}🚀 Deploying to Railway...${NC}"
railway up

# Set environment variables
log "${YELLOW}🔧 Setting environment variables...${NC}"
railway variables set LOCAL_OLLAMA_URL="http://$PUBLIC_IP:11434"
railway variables set DEFAULT_MODEL="fghjmkkk/oneit32b:latest"

# Get deployment URL
log "${YELLOW}📡 Getting deployment URL...${NC}"
DEPLOYMENT_URL=$(railway status | grep -o 'https://[^[:space:]]*' | head -1)

if [ ! -z "$DEPLOYMENT_URL" ]; then
    log "${GREEN}✅ Deployment successful!${NC}"
    echo "$DEPLOYMENT_URL" > permanent_cloud_url.txt
    
    echo ""
    echo "=========================================="
    echo "🎉 CLOUD DEPLOYMENT SUCCESSFUL!"
    echo "=========================================="
    echo "URL: $DEPLOYMENT_URL"
    echo "File: permanent_cloud_url.txt"
    echo "=========================================="
    echo ""
    
    # Test the deployment
    log "${YELLOW}🧪 Testing deployment...${NC}"
    sleep 10
    
    if curl -s "$DEPLOYMENT_URL/api/health" > /dev/null; then
        log "${GREEN}✅ Deployment is working!${NC}"
        
        echo ""
        echo "📱 For your frontend, use:"
        echo "const API_BASE_URL = '$DEPLOYMENT_URL';"
        echo ""
        
        echo "🧪 Test your API:"
        echo "curl $DEPLOYMENT_URL/api/health"
        echo ""
        
    else
        log "${RED}⚠️  Deployment might need a moment to start${NC}"
    fi
    
else
    log "${RED}❌ Failed to get deployment URL${NC}"
    exit 1
fi

log "${GREEN}🎉 Cloud deployment complete!${NC}"

