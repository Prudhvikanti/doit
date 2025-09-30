const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// Configuration
const TARGET_SERVER = 'http://localhost:8080'; // Your local server
const PORT = process.env.PORT || 3000;

console.log('🚀 Simple Reverse Proxy Starting...');
console.log('📡 Target server:', TARGET_SERVER);
console.log('🌐 Proxy port:', PORT);

// CORS middleware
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

// Proxy all requests to your local server
app.use('/', createProxyMiddleware({
  target: TARGET_SERVER,
  changeOrigin: true,
  onError: (err, req, res) => {
    console.error('❌ Proxy error:', err.message);
    res.status(500).json({ 
      error: 'Proxy error', 
      message: err.message,
      target: TARGET_SERVER
    });
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`📥 ${req.method} ${req.url} -> ${TARGET_SERVER}${req.url}`);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`📤 ${req.method} ${req.url} -> ${proxyRes.statusCode}`);
  }
}));

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    target: TARGET_SERVER,
    uptime: process.uptime()
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Reverse proxy running on http://0.0.0.0:${PORT}`);
  console.log(`📡 Proxying to: ${TARGET_SERVER}`);
  console.log(`🔗 Access your AI model at: http://YOUR_IP:${PORT}`);
});

module.exports = app;
