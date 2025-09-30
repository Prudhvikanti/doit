const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Configuration - Your local system URL
const LOCAL_AI_URL = process.env.LOCAL_AI_URL || 'https://norman-spatial-declined-bloomberg.trycloudflare.com';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

console.log('🐧 Free Linux Server Starting...');
console.log('📡 Local AI URL:', LOCAL_AI_URL);
console.log('🤖 Model:', DEFAULT_MODEL);

// Health check
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from Linux server');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Free Linux Server (Railway)',
    local_ai_url: LOCAL_AI_URL,
    model: DEFAULT_MODEL,
    environment: 'production'
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested from Linux server');
  res.json({
    models: [{
      name: 'ONEIT 28B',
      id: DEFAULT_MODEL,
      description: 'General-purpose AI for all tasks - ONEIT 28B Model',
      server: 'Free Linux Server'
    }],
    default: DEFAULT_MODEL,
    current_model: 'ONEIT 28B',
    server: 'Free Linux Server'
  });
});

// Main prompt endpoint - Linux server receives prompt and forwards to your local system
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Linux server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    console.log('🔄 Linux server forwarding to your local system:', LOCAL_AI_URL);
    
    // Linux server calls your local AI system
    const response = await axios.post(`${LOCAL_AI_URL}/api/prompt`, {
      prompt: prompt
    }, {
      timeout: 120000, // 2 minutes timeout
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Linux server received response from your local system');
    
    // Return response to user
    res.json({
      response: response.data.response,
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Free Linux Server'
      },
      server: 'Free Linux Server',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Linux server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Linux server failed to connect to your local system: ' + error.message,
      server: 'Free Linux Server'
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to Linux server');
  res.json({
    message: 'Free Linux Server for AI Proxy',
    status: 'Running',
    endpoints: {
      health: '/api/health',
      models: '/api/models',
      prompt: '/api/prompt (POST)'
    },
    local_ai_url: LOCAL_AI_URL,
    server: 'Free Linux Server (Railway)'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Linux server error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Free Linux Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on Linux server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on Linux server',
    url: req.url,
    server: 'Free Linux Server'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🐧 Free Linux Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`📡 Connected to your local system: ${LOCAL_AI_URL}`);
});
