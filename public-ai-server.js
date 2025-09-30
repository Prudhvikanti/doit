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
