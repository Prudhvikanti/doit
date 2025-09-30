#!/bin/bash

echo "🏠 Starting Local AI Server"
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

# Start the local server
echo "🚀 Starting local AI server..."
echo "🌐 Server will be available at: http://localhost:3000"
echo "📡 No tunnels required - everything runs locally!"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

node server.js
