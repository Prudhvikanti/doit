const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Development mode detection
const isDevelopment = process.env.NODE_ENV !== 'production';

// Enhanced middleware for Railway deployment
app.use(cors({
  origin: true, // Allow all origins for Railway
  credentials: true
}));

// Enhanced body parsing with size limits
app.use(bodyParser.json({
  limit: '10mb',
  extended: true
}));
app.use(bodyParser.urlencoded({
  extended: true,
  limit: '10mb'
}));

// Enhanced request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const start = Date.now();

  // Log request details
  console.log(`📥 [${timestamp}] ${req.method} ${req.url} - IP: ${req.ip || req.connection.remoteAddress}`);

  // Log response time
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`📤 [${timestamp}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
  });

  next();
});

// Configuration for Railway deployment
const RAILWAY_DEPLOYMENT = true;
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

console.log('🚂 Railway Server Starting...');
console.log('🤖 Default Model:', DEFAULT_MODEL);
console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');

// Health check endpoint - Railway will use this
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from Railway server');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Railway Server',
    model: DEFAULT_MODEL,
    environment: isDevelopment ? 'development' : 'production',
    deployment: 'railway',
    uptime: process.uptime(),
    port: PORT
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested from Railway server');
  res.json({
    success: true,
    models: [{
      name: 'ONEIT 28B',
      id: DEFAULT_MODEL,
      description: 'General-purpose AI for all tasks - ONEIT 28B Model',
      server: 'Railway Server'
    }],
    default: DEFAULT_MODEL,
    current_model: 'ONEIT 28B',
    server: 'Railway Server',
    timestamp: new Date().toISOString()
  });
});

// Main prompt endpoint - Railway server with mock response for testing
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Railway server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    // Mock response for Railway testing
    const mockResponse = `This is a mock response from Railway server for testing purposes. Your prompt was: "${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}". This server is running on Railway and ready for integration with your local Ollama system.`;
    
    console.log('✅ Railway server generated mock response');
    
    // Return response to user
    res.json({
      response: mockResponse,
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Railway Server (Mock)'
      },
      server: 'Railway Server',
      timestamp: new Date().toISOString(),
      note: 'This is a mock response. Connect to your local Ollama for real AI responses.'
    });
    
  } catch (error) {
    console.error('❌ Railway server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Railway server error: ' + error.message,
      server: 'Railway Server'
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to Railway server');
  res.json({
    message: 'Railway Server for AI Proxy',
    status: 'Running',
    endpoints: {
      health: '/api/health',
      models: '/api/models',
      prompt: '/api/prompt (POST)'
    },
    model: DEFAULT_MODEL,
    server: 'Railway Server',
    deployment: 'railway',
    environment: isDevelopment ? 'development' : 'production'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Railway server error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Railway Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on Railway server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on Railway server',
    url: req.url,
    server: 'Railway Server'
  });
});

// Enhanced server startup for Railway
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚂 Railway Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`🤖 Default model: ${DEFAULT_MODEL}`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: RAILWAY`);
  console.log(`✅ Health check available at: /api/health`);
});
