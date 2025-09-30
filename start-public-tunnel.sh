#!/bin/bash

echo "🌐 Starting public tunnel for your server..."

# Kill any existing tunnels
pkill -f localtunnel
pkill -f ngrok

# Wait a moment
sleep 2

echo "🚀 Starting LocalTunnel..."
npx localtunnel --port 8080 --subdomain ollama-$(date +%s) &
TUNNEL_PID=$!

# Wait for tunnel to establish
sleep 5

# Get the tunnel URL
TUNNEL_URL=$(ps aux | grep localtunnel | grep -v grep | head -1 | awk '{print $NF}' | grep -o 'https://[^[:space:]]*' || echo "")

if [ ! -z "$TUNNEL_URL" ]; then
    echo "✅ Public tunnel established!"
    echo "🌐 Public URL: $TUNNEL_URL"
    echo "📝 Save this URL for your Next.js frontend"
    
    # Save URL to file
    echo "$TUNNEL_URL" > public_url.txt
    echo "💾 URL saved to public_url.txt"
    
    # Test the tunnel
    echo "🧪 Testing public access..."
    if curl -s "$TUNNEL_URL/api/health" > /dev/null; then
        echo "✅ Public access working!"
    else
        echo "⚠️  Tunnel may need a moment to fully establish"
    fi
    
    echo ""
    echo "🔗 Your public API endpoints:"
    echo "   Health: $TUNNEL_URL/api/health"
    echo "   Models: $TUNNEL_URL/api/models"
    echo "   Prompt: $TUNNEL_URL/api/prompt (POST)"
    echo ""
    echo "📱 For Next.js integration:"
    echo "   NEXT_PUBLIC_API_BASE_URL=$TUNNEL_URL"
    
else
    echo "❌ Failed to establish tunnel. Trying alternative method..."
    
    # Try without subdomain
    npx localtunnel --port 8080 &
    sleep 5
    
    # Get the new URL
    NEW_URL=$(ps aux | grep localtunnel | grep -v grep | head -1 | awk '{print $NF}' | grep -o 'https://[^[:space:]]*' || echo "")
    
    if [ ! -z "$NEW_URL" ]; then
        echo "✅ Alternative tunnel established!"
        echo "🌐 Public URL: $NEW_URL"
        echo "$NEW_URL" > public_url.txt
    else
        echo "❌ All tunnel methods failed. Please check your internet connection."
    fi
fi

echo ""
echo "🔄 Tunnel is running in the background..."
echo "💡 To stop the tunnel: pkill -f localtunnel"
echo "📊 To check tunnel status: ps aux | grep localtunnel"