#!/bin/bash

echo "🚀 Starting Custom Tunnel Solution"
echo "This creates your own tunnel without third-party services"
echo ""

# Get your public IP
echo "📡 Getting your public IP..."
PUBLIC_IP=$(curl -s ifconfig.me)
LOCAL_IP=$(ifconfig | grep 'inet ' | grep -v '127.0.0.1' | head -1 | awk '{print $2}')

echo "🌐 Public IP: $PUBLIC_IP"
echo "🏠 Local IP: $LOCAL_IP"
echo ""

# Start the custom tunnel server
echo "🔄 Starting custom tunnel server..."
node custom-tunnel-server.js &
TUNNEL_PID=$!

sleep 3

echo "✅ Custom tunnel server started (PID: $TUNNEL_PID)"
echo ""

# Create a simple HTTP server for public access
echo "🌐 Creating public access server..."
cat > public-server.js << 'EOF'
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

const TARGET_SERVER = 'http://localhost:3000';

app.use('/', createProxyMiddleware({
  target: TARGET_SERVER,
  changeOrigin: true,
  onError: (err, req, res) => {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy error' });
  }
}));

const PORT = 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Public server running on port ${PORT}`);
  console.log(`📡 Proxying to: ${TARGET_SERVER}`);
});
EOF

# Install http-proxy-middleware if not installed
if ! npm list http-proxy-middleware > /dev/null 2>&1; then
  echo "📦 Installing http-proxy-middleware..."
  npm install http-proxy-middleware
fi

# Start the public server
echo "🔄 Starting public access server..."
node public-server.js &
PUBLIC_PID=$!

sleep 3

echo "✅ Public server started (PID: $PUBLIC_PID)"
echo ""

# Display access URLs
echo "🎉 Custom Tunnel Solution Ready!"
echo ""
echo "🌐 Your Custom URLs:"
echo "   Local: http://localhost:8080"
echo "   Network: http://$LOCAL_IP:8080"
echo "   Public: http://$PUBLIC_IP:8080"
echo ""
echo "📋 To make it publicly accessible:"
echo "   1. Configure router port forwarding (port 8080)"
echo "   2. Or use a reverse proxy service"
echo ""
echo "🔄 Monitoring processes..."
echo "Press Ctrl+C to stop everything"

# Monitor processes
while true; do
  if ! kill -0 $TUNNEL_PID 2>/dev/null; then
    echo "❌ Tunnel server stopped, restarting..."
    node custom-tunnel-server.js &
    TUNNEL_PID=$!
  fi
  
  if ! kill -0 $PUBLIC_PID 2>/dev/null; then
    echo "❌ Public server stopped, restarting..."
    node public-server.js &
    PUBLIC_PID=$!
  fi
  
  echo "✅ $(date): Both servers running"
  sleep 60
done
