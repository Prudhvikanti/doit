#!/bin/bash

echo "🤖 ONEIT 28B Model Setup for Railway"
echo "===================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Configuring Railway for ONEIT 28B Model"
echo "=========================================="

# Set environment variables for ONEIT 28B
echo "🤖 Setting up ONEIT 28B configuration..."

# Default configuration
railway variables --set "AI_SERVICE_TYPE=ollama-cloud"
railway variables --set "DEFAULT_MODEL=fghjmkkk/oneit28b:latest"
railway variables --set "NODE_ENV=production"

# Ask for Ollama Cloud URL
echo ""
echo "🌐 Ollama Cloud Configuration"
echo "============================"
echo "Enter your Ollama Cloud URL (or press Enter for default):"
read -p "Ollama Cloud URL: " ollama_url

if [ -z "$ollama_url" ]; then
    ollama_url="https://ollama.com"
    echo "Using default Ollama Cloud URL: $ollama_url"
fi

railway variables --set "OLLAMA_CLOUD_URL=$ollama_url"

# Ask for API key (optional)
echo ""
echo "🔑 API Key Configuration (Optional)"
echo "=================================="
echo "Enter your Ollama API key (or press Enter to skip):"
read -p "API Key: " api_key

if [ ! -z "$api_key" ]; then
    railway variables --set "OLLAMA_API_KEY=$api_key"
    echo "✅ API key configured"
else
    echo "⚠️  No API key set (using public access)"
fi

echo ""
echo "🚀 Deploying ONEIT 28B Server..."
echo "==============================="

# Update package.json to use the new server
echo "📝 Updating package.json..."
sed -i.bak 's/"start": "NODE_ENV=production node railway-server.js"/"start": "NODE_ENV=production node railway-oneit28b-server.js"/' package.json

# Deploy to Railway
echo "🚂 Deploying to Railway..."
railway up

echo ""
echo "✅ ONEIT 28B Configuration Completed!"
echo "===================================="
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🤖 Model: ONEIT 28B (fghjmkkk/oneit28b:latest)"
echo "🔗 Ollama URL: $ollama_url"
echo ""

echo "🧪 Test Commands:"
echo "================="
echo "# Test health check"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/health | jq ."
echo ""
echo "# Test ONEIT 28B model"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Hello ONEIT 28B!\"}'"
echo ""
echo "# Check model information"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/models | jq ."
echo ""

echo "📊 Monitor your deployment:"
echo "railway logs"
echo "railway status"
