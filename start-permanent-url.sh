#!/bin/bash

echo "🚀 Starting Permanent URL Service"
echo "This will give you a URL that works until YOU stop it"
echo ""

# Kill any existing processes
echo "🧹 Cleaning up existing processes..."
pkill -f cloudflared 2>/dev/null
pkill -f "keep-running" 2>/dev/null

# Start server
echo "📡 Starting server..."
pm2 start server.js --name ollama-server
sleep 3

# Start tunnel
echo "🌐 Starting tunnel..."
cloudflared tunnel --url http://localhost:8080 > server_tunnel.log 2>&1 &
sleep 8

# Get the URL
if [ -f server_tunnel.log ]; then
    PERMANENT_URL=$(grep -o 'https://[^[:space:]]*\.trycloudflare\.com' server_tunnel.log | head -1)
    if [ ! -z "$PERMANENT_URL" ]; then
        echo "✅ PERMANENT URL CREATED: $PERMANENT_URL"
        echo "$PERMANENT_URL" > permanent_url.txt
        echo ""
        echo "🎉 Your URL is now working!"
        echo "🌐 URL: $PERMANENT_URL"
        echo ""
        echo "📋 This URL will work until you:"
        echo "   - Press Ctrl+C to stop"
        echo "   - Restart your computer"
        echo "   - Manually stop the server"
        echo ""
        echo "🔄 Starting continuous monitoring..."
        echo "Press Ctrl+C to stop everything"
        
        # Continuous monitoring
        while true; do
            # Check if server is still running
            if ! pm2 list | grep -q "ollama-server.*online"; then
                echo "❌ Server stopped, restarting..."
                pm2 restart ollama-server
                sleep 3
            fi
            
            # Check if tunnel is still running
            if ! ps aux | grep -q "cloudflared.*tunnel" | grep -v grep; then
                echo "❌ Tunnel stopped, restarting..."
                pkill -f cloudflared
                sleep 2
                cloudflared tunnel --url http://localhost:8080 > server_tunnel.log 2>&1 &
                sleep 5
                # Get new URL if tunnel restarted
                NEW_URL=$(grep -o 'https://[^[:space:]]*\.trycloudflare\.com' server_tunnel.log | head -1)
                if [ ! -z "$NEW_URL" ]; then
                    echo "🔄 New URL: $NEW_URL"
                    echo "$NEW_URL" > permanent_url.txt
                fi
            fi
            
            # Show status every 5 minutes
            echo "✅ $(date): System running - URL: $(cat permanent_url.txt 2>/dev/null)"
            sleep 300
        done
    else
        echo "❌ Failed to get tunnel URL"
        exit 1
    fi
else
    echo "❌ Failed to start tunnel"
    exit 1
fi
