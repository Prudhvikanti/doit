#!/bin/bash

echo "🔧 Building Your Own Tunnel Solution"
echo "No third-party services required!"
echo ""

# Get your IP addresses
echo "📡 Getting network information..."
PUBLIC_IP=$(curl -s ifconfig.me)
LOCAL_IP=$(ifconfig | grep 'inet ' | grep -v '127.0.0.1' | head -1 | awk '{print $2}')

echo "🌐 Public IP: $PUBLIC_IP"
echo "🏠 Local IP: $LOCAL_IP"
echo ""

# Install required packages
echo "📦 Installing required packages..."
npm install http-proxy-middleware

# Create a simple public server
echo "🔄 Creating public server..."
cat > public-ai-server.js << 'EOF'
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

const TARGET_SERVER = 'http://localhost:8080';
const PORT = 3000;

console.log('🚀 Public AI Server Starting...');
console.log('📡 Target:', TARGET_SERVER);

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Proxy to local server
app.use('/', createProxyMiddleware({
  target: TARGET_SERVER,
  changeOrigin: true,
  onError: (err, req, res) => {
    console.error('❌ Proxy error:', err.message);
    res.status(500).json({ 
      error: 'Local server not accessible',
      message: 'Make sure your local server is running on port 8080'
    });
  }
}));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Public server running on http://0.0.0.0:${PORT}`);
  console.log(`📡 Proxying to: ${TARGET_SERVER}`);
});
EOF

# Start the public server
echo "🚀 Starting public server..."
node public-ai-server.js &
PUBLIC_PID=$!

sleep 3

echo "✅ Public server started (PID: $PUBLIC_PID)"
echo ""

# Display access information
echo "🎉 Your Own Tunnel Solution Ready!"
echo ""
echo "🌐 Access URLs:"
echo "   Local: http://localhost:3000"
echo "   Network: http://$LOCAL_IP:3000"
echo "   Public: http://$PUBLIC_IP:3000"
echo ""
echo "📋 To make it publicly accessible:"
echo "   1. Configure your router to forward port 3000 to your computer"
echo "   2. Or use a free reverse proxy service like:"
echo "      - nginx reverse proxy"
echo "      - Apache reverse proxy"
echo "      - Cloudflare Tunnel (free)"
echo ""
echo "🔄 Monitoring server..."
echo "Press Ctrl+C to stop"

# Monitor the server
while true; do
  if ! kill -0 $PUBLIC_PID 2>/dev/null; then
    echo "❌ Public server stopped, restarting..."
    node public-ai-server.js &
    PUBLIC_PID=$!
  fi
  
  echo "✅ $(date): Server running - http://$LOCAL_IP:3000"
  sleep 30
done
