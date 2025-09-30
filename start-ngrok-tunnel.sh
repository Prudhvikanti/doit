#!/bin/bash

echo "🌐 Starting permanent ngrok tunnel..."

# Kill any existing ngrok processes
pkill -f ngrok

# Start ngrok tunnel
nohup ngrok http 8080 --log=stdout > ngrok.log 2>&1 &

# Wait for tunnel to start
sleep 5

# Get the public URL
PUBLIC_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"[^"]*"' | head -1 | cut -d'"' -f4)

if [ ! -z "$PUBLIC_URL" ]; then
    echo "🎉 Permanent tunnel established!"
    echo "🌐 Public URL: $PUBLIC_URL"
    echo "📝 This URL will remain active as long as this script runs"
    
    # Save URL to file for easy access
    echo "$PUBLIC_URL" > public_url.txt
    echo "💾 URL saved to public_url.txt"
    
    # Keep the script running to maintain the tunnel
    echo "🔄 Tunnel is running... Press Ctrl+C to stop"
    tail -f ngrok.log
else
    echo "❌ Failed to establish tunnel. Check ngrok.log for details."
fi

