#!/bin/bash

echo "🌍 Starting Public AI Server"
echo "============================"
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

# Get your public IP address
echo "🌐 Getting your public IP address..."
PUBLIC_IP=$(curl -s ifconfig.me 2>/dev/null || curl -s ipinfo.io/ip 2>/dev/null || echo "Unable to get public IP")
if [ "$PUBLIC_IP" != "Unable to get public IP" ]; then
    echo "✅ Your public IP: $PUBLIC_IP"
else
    echo "⚠️ Could not get public IP automatically"
    echo "You can find your public IP at: https://whatismyipaddress.com/"
fi

# Get your local IP address
LOCAL_IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
echo "🏠 Your local IP: $LOCAL_IP"

# Install dependencies if needed
echo "📦 Installing dependencies..."
npm install

# Start the public server
echo "🚀 Starting public AI server..."
echo "🌍 Server will be accessible from anywhere on the internet!"
echo "📡 Local access: http://localhost:8080"
echo "🌐 Network access: http://$LOCAL_IP:8080"
if [ "$PUBLIC_IP" != "Unable to get public IP" ]; then
    echo "🌍 Public access: http://$PUBLIC_IP:8080"
fi
echo ""
echo "⚠️  IMPORTANT: To make it accessible from the internet:"
echo "   1. Configure your router to forward port 8080 to your computer ($LOCAL_IP)"
echo "   2. Or use a cloud service like Railway, Heroku, or DigitalOcean"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

node server.js
