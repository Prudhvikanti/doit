#!/bin/bash

echo "🚀 Starting Permanent Service..."
echo "This will keep your URL working until YOU stop it manually"
echo ""

# Function to start everything
start_everything() {
    echo "🔄 Starting server and tunnel..."
    
    # Start server if not running
    if ! pm2 list | grep -q "ollama-server.*online"; then
        echo "📡 Starting server..."
        pm2 start server.js --name ollama-server
        sleep 3
    else
        echo "✅ Server already running"
    fi
    
    # Start tunnel if not running
    if ! ps aux | grep -q "cloudflared.*tunnel" | grep -v grep; then
        echo "🌐 Starting tunnel..."
        cloudflared tunnel --url http://localhost:8080 > server_tunnel.log 2>&1 &
        sleep 5
        echo "✅ Tunnel started"
    else
        echo "✅ Tunnel already running"
    fi
    
    # Get current URL
    if [ -f server_tunnel.log ]; then
        CURRENT_URL=$(grep -o 'https://[^[:space:]]*\.trycloudflare\.com' server_tunnel.log | head -1)
        if [ ! -z "$CURRENT_URL" ]; then
            echo "🌐 Your permanent URL: $CURRENT_URL"
            echo "$CURRENT_URL" > permanent_url.txt
        fi
    fi
}

# Function to monitor and restart if needed
monitor_continuously() {
    echo "👀 Starting continuous monitoring..."
    echo "Press Ctrl+C to stop everything"
    
    while true; do
        # Check server
        if ! pm2 list | grep -q "ollama-server.*online"; then
            echo "❌ Server stopped, restarting..."
            pm2 restart ollama-server
            sleep 3
        fi
        
        # Check tunnel
        if ! ps aux | grep -q "cloudflared.*tunnel" | grep -v grep; then
            echo "❌ Tunnel stopped, restarting..."
            pkill -f cloudflared
            sleep 2
            cloudflared tunnel --url http://localhost:8080 > server_tunnel.log 2>&1 &
            sleep 5
        fi
        
        # Show status every 10 minutes
        echo "✅ $(date): System running - URL: $(cat permanent_url.txt 2>/dev/null || echo 'Getting URL...')"
        
        # Wait 2 minutes before next check
        sleep 120
    done
}

# Start everything
start_everything

# Start monitoring
monitor_continuously
