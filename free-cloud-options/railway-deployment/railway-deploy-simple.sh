#!/bin/bash

echo "🚂 Railway Simple Deployment"
echo "============================"
echo ""
echo "📋 This script will help you deploy to Railway"
echo ""

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "✅ Railway CLI is ready"
echo ""

echo "🔐 Step 1: Login to Railway"
echo "   Run: railway login"
echo "   This will open your browser for authentication"
echo ""

echo "🔗 Step 2: Create Railway Project"
echo "   Run: railway link"
echo "   Select your workspace and create a new project"
echo ""

echo "🚀 Step 3: Deploy to Railway"
echo "   Run: railway up"
echo "   This will build and deploy your LLM model"
echo ""

echo "🌐 Step 4: Get Public URL"
echo "   Run: railway domain"
echo "   This will show your public URL"
echo ""

echo "📱 Alternative: Railway Dashboard"
echo "   1. Go to: https://railway.app"
echo "   2. Click 'New Project'"
echo "   3. Select 'Deploy from GitHub repo'"
echo "   4. Choose your repository"
echo "   5. Railway will auto-deploy"
echo ""

echo "🎉 Your LLM model will be live!"
echo ""
echo "📋 Quick Commands:"
echo "   railway login"
echo "   railway link"
echo "   railway up"
echo "   railway domain"
echo ""
echo "🔗 Test your deployment:"
echo "   curl https://YOUR_RAILWAY_URL/api/health"
echo "   curl -X POST https://YOUR_RAILWAY_URL/api/prompt -H \"Content-Type: application/json\" -d '{\"prompt\":\"Hello Railway!\"}'"
