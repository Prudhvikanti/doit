#!/bin/bash

echo "🔄 Starting Continuous Tunnel Service..."

# Function to start tunnel with auto-reconnect
start_tunnel() {
    local tunnel_type=$1
    local port=$2
    
    case $tunnel_type in
        "serveo")
            echo "🌐 Starting Serveo tunnel..."
            while true; do
                echo "📡 Connecting to serveo.net..."
                ssh -o StrictHostKeyChecking=no -o ServerAliveInterval=30 -R 80:localhost:$port serveo.net
                echo "⚠️  Serveo disconnected, reconnecting in 5 seconds..."
                sleep 5
            done
            ;;
        "cloudflare")
            echo "☁️  Starting Cloudflare tunnel..."
            while true; do
                echo "📡 Starting cloudflared..."
                cloudflared tunnel --url http://localhost:$port
                echo "⚠️  Cloudflare disconnected, reconnecting in 5 seconds..."
                sleep 5
            done
            ;;
        "ngrok")
            echo "🔗 Starting ngrok tunnel..."
            while true; do
                echo "📡 Starting ngrok..."
                ngrok http $port
                echo "⚠️  ngrok disconnected, reconnecting in 5 seconds..."
                sleep 5
            done
            ;;
    esac
}

# Check which tunnel service to use
if command -v cloudflared &> /dev/null; then
    echo "✅ Using Cloudflare tunnel (recommended)"
    start_tunnel "cloudflare" 8080
elif command -v ngrok &> /dev/null; then
    echo "✅ Using ngrok tunnel"
    start_tunnel "ngrok" 8080
else
    echo "✅ Using Serveo tunnel"
    start_tunnel "serveo" 8080
fi
