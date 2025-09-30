#!/bin/bash

echo "🤖 Ollama ONEIT 28B Model Setup for Railway"
echo "==========================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Configuring Railway for Ollama ONEIT 28B Model"
echo "================================================="

# Set environment variables for Ollama ONEIT 28B
echo "🤖 Setting up Ollama ONEIT 28B configuration..."

# Default configuration
railway variables --set "OLLAMA_BASE_URL=https://ollama.com"
railway variables --set "NODE_ENV=production"
railway variables --set "PORT=3000"

# Ask for Ollama API key (optional)
echo ""
echo "🔑 Ollama API Key Configuration (Optional)"
echo "=========================================="
echo "Enter your Ollama API key (or press Enter to skip):"
read -p "API Key: " api_key

if [ ! -z "$api_key" ]; then
    railway variables --set "OLLAMA_API_KEY=$api_key"
    echo "✅ API key configured"
else
    echo "⚠️  No API key set (using public access)"
fi

echo ""
echo "🚀 Deploying Ollama ONEIT 28B Server..."
echo "======================================"

# Update package.json to use the new server
echo "📝 Updating package.json..."
sed -i.bak 's/"start": "NODE_ENV=production node railway-oneit28b-working.js"/"start": "NODE_ENV=production node railway-ollama-oneit28b.js"/' package.json

# Deploy to Railway
echo "🚂 Deploying to Railway..."
railway up

echo ""
echo "✅ Ollama ONEIT 28B Configuration Completed!"
echo "==========================================="
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🤖 Model: ONEIT 28B (fghjmkkk/oneit28b)"
echo "🔗 Ollama URL: https://ollama.com"
echo ""

echo "🧪 Test Commands:"
echo "================="
echo "# Test health check"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/health | jq ."
echo ""
echo "# Test ONEIT 28B model via Ollama"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Hello ONEIT 28B! What can you do?\"}'"
echo ""
echo "# Test code generation"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Write a Python function to calculate factorial\"}'"
echo ""
echo "# Check model information"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/models | jq ."
echo ""

echo "📊 Monitor your deployment:"
echo "railway logs"
echo "railway status"
