#!/bin/bash

echo "🚂 Direct ONEIT 28B Deployment for Railway"
echo "=========================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Setting up ONEIT 28B Model Configuration"
echo "============================================"

# Create railway.json for ONEIT 28B
cat > railway.json << 'EOF'
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "node railway-oneit28b-server.js",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 30000,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
EOF

echo "✅ Created railway.json for ONEIT 28B"

# Create environment file for Railway
cat > .env << 'EOF'
AI_SERVICE_TYPE=ollama-cloud
DEFAULT_MODEL=fghjmkkk/oneit28b:latest
OLLAMA_CLOUD_URL=https://ollama.com
NODE_ENV=production
PORT=3000
EOF

echo "✅ Created .env file for ONEIT 28B"

echo ""
echo "🚀 Deploying ONEIT 28B Server to Railway..."
echo "=========================================="

# Deploy to Railway
railway up

echo ""
echo "✅ ONEIT 28B Deployment Completed!"
echo "================================="
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🤖 Model: ONEIT 28B (fghjmkkk/oneit28b:latest)"
echo "🔗 Ollama URL: https://ollama.com"
echo ""

echo "🧪 Test ONEIT 28B Model:"
echo "========================"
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
echo "# Check model information"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/models | jq ."
echo ""

echo "📊 Monitor your deployment:"
echo "railway logs"
echo "railway status"
