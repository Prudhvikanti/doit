#!/bin/bash

echo "🚂 Railway Deployment Fix Script"
echo "================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Login to Railway (if not already logged in)
echo "🔐 Checking Railway authentication..."
railway whoami || railway login

# Create Railway project (if not exists)
echo "📦 Creating Railway project..."
railway init --name "ollama-ai-server" || echo "Project already exists"

# Set environment variables
echo "🔧 Setting environment variables..."
railway variables set NODE_ENV=production
railway variables set DEFAULT_MODEL=fghjmkkk/oneit28b:latest
railway variables set PORT=3000

# Deploy to Railway
echo "🚀 Deploying to Railway..."
railway up

# Get deployment URL
echo "🌐 Getting deployment URL..."
railway domain

echo "✅ Railway deployment completed!"
echo "🔗 Your server should be available at the URL above"
echo "📊 Check health at: https://your-url.railway.app/api/health"
echo "🧪 Test with: curl -X POST https://your-url.railway.app/api/prompt -H 'Content-Type: application/json' -d '{\"prompt\": \"Hello Railway!\"}'"
