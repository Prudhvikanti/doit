#!/bin/bash

echo "🚂 Simple Railway Deployment"
echo "============================"

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Login to Railway
echo "🔐 Logging into Railway..."
railway login

# Create or link to existing project
echo "📦 Setting up Railway project..."
railway init --name "ollama-ai-server" || echo "Project already exists"

# Deploy the application
echo "🚀 Deploying to Railway..."
railway up

echo "✅ Deployment initiated!"
echo "🌐 Check your Railway dashboard for the deployment URL"
echo "📊 Monitor logs with: railway logs"
