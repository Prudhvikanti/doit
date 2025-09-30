#!/bin/bash

echo "📮 Starting Postman AI API"
echo "=========================="
echo ""

# Check if Ollama is running
echo "📡 Checking if Ollama is running..."
if curl -s http://localhost:11434/api/tags > /dev/null 2>&1; then
    echo "✅ Ollama is running on localhost:11434"
else
    echo "❌ Ollama is not running!"
    echo "Please start Ollama first:"
    echo "  ollama serve"
    echo ""
    echo "Then run this script again."
    exit 1
fi

# Check if ONEIT 28B model is available
echo "🤖 Checking if ONEIT 28B model is available..."
if curl -s http://localhost:11434/api/tags | grep -q "fghjmkkk/oneit28b"; then
    echo "✅ ONEIT 28B model is available"
else
    echo "❌ ONEIT 28B model not found!"
    echo "Please pull the model first:"
    echo "  ollama pull fghjmkkk/oneit28b:latest"
    echo ""
    echo "Then run this script again."
    exit 1
fi

# Install dependencies if needed
echo "📦 Installing dependencies..."
npm install

# Start the Postman API server
echo "🚀 Starting Postman AI API server..."
echo "🌐 API will be accessible at: http://localhost:3000"
echo "📮 Ready for Postman testing!"
echo ""
echo "🔗 Available endpoints:"
echo "   GET  http://localhost:3000/api/health"
echo "   GET  http://localhost:3000/api/models"
echo "   POST http://localhost:3000/api/prompt"
echo "   POST http://localhost:3000/api/chat"
echo ""
echo "📋 Postman Collection:"
echo "   Import 'Postman_Collection.json' into Postman"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

node server.js
