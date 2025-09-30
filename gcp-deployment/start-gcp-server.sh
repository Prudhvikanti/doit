#!/bin/bash

echo "☁️ Starting GCP LLM Server"
echo "=========================="
echo ""

# Configuration
OLLAMA_URL="http://localhost:11434"
DEFAULT_MODEL="fghjmkkk/oneit28b:latest"
PORT=${PORT:-8080}

echo "🔧 Configuration:"
echo "   Ollama URL: $OLLAMA_URL"
echo "   Default Model: $DEFAULT_MODEL"
echo "   Port: $PORT"
echo ""

# Start Ollama service
echo "📡 Starting Ollama service..."
ollama serve &
OLLAMA_PID=$!

# Wait for Ollama to start
echo "⏳ Waiting for Ollama to start..."
sleep 15

# Check if Ollama is running
if ! curl -s http://localhost:11434/api/tags > /dev/null; then
    echo "❌ Failed to start Ollama service"
    exit 1
fi

echo "✅ Ollama service started (PID: $OLLAMA_PID)"
echo ""

# Pull required models
echo "🤖 Pulling LLM models..."
echo "   Pulling ONEIT 28B..."
ollama pull fghjmkkk/oneit28b:latest

echo "   Pulling ONEIT 32B..."
ollama pull fghjmkkk/oneit32b:latest

echo "   Pulling ONEIT 150B..."
ollama pull fghjmkkk/oneit150b:latest

echo "✅ Models ready!"
echo ""

# Install Node.js dependencies
echo "📦 Installing dependencies..."
npm install

# Start the API server
echo "🌐 Starting API server..."
echo "   Server will be available at: http://0.0.0.0:$PORT"
echo "   Health check: http://0.0.0.0:$PORT/api/health"
echo "   Models: http://0.0.0.0:$PORT/api/models"
echo ""

# Start the server
node server.js
