#!/bin/bash

# Ollama Express Server Startup Script
echo "🚀 Starting Ollama Express Server..."

# Check if Ollama is running
if ! curl -s http://localhost:11434/api/tags > /dev/null; then
    echo "❌ Ollama is not running. Please start Ollama first:"
    echo "   ollama serve"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Create logs directory
mkdir -p logs

# Start with PM2
echo "🔄 Starting server with PM2..."
npm run pm2:start

# Show status
echo "📊 Server Status:"
npm run pm2:status

# Get IP address
echo ""
echo "🌐 Your server is now running!"
echo "📍 Local access: http://localhost:3000"
echo "🌍 Public access: http://$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1):3000"
echo ""
echo "📝 Useful commands:"
echo "   npm run pm2:status    - Check server status"
echo "   npm run pm2:logs      - View server logs"
echo "   npm run pm2:restart   - Restart server"
echo "   npm run pm2:stop      - Stop server"
echo ""
echo "✅ Server is running continuously!"



