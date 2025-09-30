#!/bin/bash

echo "🚂 Force Deploy Final ONEIT 28B Server"
echo "======================================"

cd "/Users/prudhvi1/flder copy 2"

echo "📦 Installing dependencies..."
npm install

echo "🚀 Deploying to Railway..."
railway up --detach

echo "✅ Deployment completed!"
echo "🌐 Server URL: https://ollama-ai-server-production-0352.up.railway.app"
echo ""
echo "🧪 Test the server:"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/api/health"
