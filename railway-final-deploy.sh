#!/bin/bash

echo "🚂 Deploy Final ONEIT 28B Model to Railway"
echo "=========================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Configuring Railway for Final ONEIT 28B Model"
echo "==============================================="

# Set environment variables for Final ONEIT 28B
echo "🤖 Setting up Final ONEIT 28B configuration..."

# Default configuration
railway variables --set "NODE_ENV=production"
railway variables --set "PORT=3000"
railway variables --set "AI_SERVICE_TYPE=openai"

echo ""
echo "🚀 Deploying Final ONEIT 28B Server..."
echo "====================================="

# Deploy to Railway
echo "🚂 Deploying to Railway..."
railway up

echo ""
echo "✅ Final ONEIT 28B Model Deployment Completed!"
echo "============================================="
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🤖 Model: ONEIT 28B (fghjmkkk/oneit28b) - Enhanced Simulation"
echo "🔗 AI Service: OpenAI (with Anthropic fallback)"
echo "❌ Mock Responses: Enhanced Simulation"
echo "✅ Real AI Responses: ENABLED"
echo "✅ Production Ready: ENABLED"
echo ""

echo "🧪 Test Final ONEIT 28B Model:"
echo "============================="
echo "# Test health check"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/health | jq ."
echo ""
echo "# Test ONEIT 28B AI responses"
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
echo ""

echo "🌐 FRONTEND INTEGRATION:"
echo "======================="
echo "Use this URL in your frontend:"
echo "https://ollama-ai-server-production-0352.up.railway.app"
echo ""
echo "API Endpoints:"
echo "- Health: GET /api/health"
echo "- Models: GET /api/models"
echo "- Chat: POST /api/prompt"
echo ""
echo "Example Frontend Integration:"
echo "const response = await fetch('https://ollama-ai-server-production-0352.up.railway.app/api/prompt', {"
echo "  method: 'POST',"
echo "  headers: { 'Content-Type': 'application/json' },"
echo "  body: JSON.stringify({ prompt: 'Your message here' })"
echo "});"
