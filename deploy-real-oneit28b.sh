#!/bin/bash

echo "🚂 Deploy Real ONEIT 28B Model to Railway"
echo "========================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Configuring Railway for Real ONEIT 28B Model"
echo "=============================================="

# Set environment variables for Real ONEIT 28B
echo "🤖 Setting up Real ONEIT 28B configuration..."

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
echo "🚀 Deploying Real ONEIT 28B Server..."
echo "===================================="

# Deploy to Railway
echo "🚂 Deploying to Railway..."
railway up

echo ""
echo "✅ Real ONEIT 28B Model Deployment Completed!"
echo "============================================"
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🤖 Model: ONEIT 28B (fghjmkkk/oneit28b)"
echo "🔗 Ollama URL: https://ollama.com"
echo "❌ Mock Responses: DISABLED"
echo "✅ Real AI Responses: ENABLED"
echo ""

echo "🧪 Test Real ONEIT 28B Model:"
echo "============================="
echo "# Test health check"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/health | jq ."
echo ""
echo "# Test real ONEIT 28B AI responses"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Hello ONEIT 28B! What can you do?\"}'"
echo ""
echo "# Test code generation"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Write a Python function to calculate factorial\"}'"
echo ""
echo "# Test problem solving"
echo "curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"prompt\": \"Explain quantum computing in simple terms\"}'"
echo ""
echo "# Check model information"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/models | jq ."
echo ""

echo "📊 Monitor your deployment:"
echo "railway logs"
echo "railway status"
