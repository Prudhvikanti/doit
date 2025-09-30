const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Configuration
const LOCAL_OLLAMA_URL = process.env.LOCAL_OLLAMA_URL || 'https://enough-faster-exclusion-cbs.trycloudflare.com';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

console.log('🚀 Server starting...');
console.log('📡 Ollama URL:', LOCAL_OLLAMA_URL);
console.log('🤖 Default Model:', DEFAULT_MODEL);

// Health check
app.get('/api/health', (req, res) => {
  console.log('📥 Health check requested');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    ollama_url: LOCAL_OLLAMA_URL,
    model: DEFAULT_MODEL,
    environment: 'vercel'
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested');
  res.json({
    models: [{
      name: 'ONEIT 28B',
      id: 'fghjmkkk/oneit28b:latest',
      description: 'General-purpose AI for all tasks'
    }],
    default: DEFAULT_MODEL
  });
});

// Main prompt endpoint
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Prompt received:', prompt ? prompt.substring(0, 100) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    console.log('🤖 Calling Ollama...');
    console.log('📡 URL:', LOCAL_OLLAMA_URL);
    
    const response = await axios.post(`${LOCAL_OLLAMA_URL}/api/generate`, {
      model: DEFAULT_MODEL,
      prompt: prompt,
      stream: false,
      options: {
        num_thread: 2,
        batch_size: 64,
        num_ctx: 1024,
        num_predict: 256,
        temperature: 0.7,
        top_p: 0.9,
        top_k: 10,
        repeat_penalty: 1.1,
        stop: ["</s>", "Human:", "Assistant:"]
      }
    }, {
      timeout: 60000
    });

    console.log('✅ Ollama response received');
    console.log('📤 Response length:', response.data.response ? response.data.response.length : 0);
    
    res.json({
      response: response.data.response,
      model: DEFAULT_MODEL,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Error processing prompt:', error.message);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request');
  res.sendFile(__dirname + '/public/index.html');
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Error:', err);
  res.status(500).json({
    success: false,
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    url: req.url
  });
});

module.exports = app;
