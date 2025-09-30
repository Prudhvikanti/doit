#!/bin/bash

echo "🚂 Railway Deployment for LLM Model"
echo "==================================="
echo ""

# Configuration
PROJECT_NAME="llm-server"
SERVICE_NAME="llm-server"

echo "🔧 Configuration:"
echo "   Project: $PROJECT_NAME"
echo "   Service: $SERVICE_NAME"
echo "   Platform: Railway"
echo ""

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "📦 Installing Railway CLI..."
    npm install -g @railway/cli
    echo "✅ Railway CLI installed!"
else
    echo "✅ Railway CLI already installed"
fi

echo ""

# Login to Railway
echo "🔐 Logging into Railway..."
railway login

echo ""

# Create new project
echo "🚀 Creating Railway project..."
railway init $PROJECT_NAME

echo ""

# Deploy the service
echo "🚂 Deploying LLM model to Railway..."
railway up

echo ""

# Get the service URL
echo "🌐 Getting service URL..."
SERVICE_URL=$(railway domain)

echo "✅ Railway deployment complete!"
echo ""

echo "🌐 Service Details:"
echo "   Project: $PROJECT_NAME"
echo "   Service: $SERVICE_NAME"
echo "   URL: $SERVICE_URL"
echo ""

echo "🧪 Test your LLM model:"
echo "   Health: $SERVICE_URL/api/health"
echo "   Models: $SERVICE_URL/api/models"
echo "   Prompt: curl -X POST $SERVICE_URL/api/prompt -d '{\"prompt\":\"Hello!\"}'"
echo ""
echo "🎉 Railway deployment complete!"
echo ""
echo "📊 Monitor your service:"
echo "   railway logs"
echo "   railway status"
echo "   railway domain"
echo ""
echo "🚂 Your LLM model is now live on Railway!"
