const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Configuration - Direct connection to your local Ollama
const OLLAMA_URL = 'http://localhost:11434';
const DEFAULT_MODEL = 'fghjmkkk/oneit28b:latest';

console.log('🌐 Public AI Server Starting...');
console.log('📡 Ollama URL:', OLLAMA_URL);
console.log('🤖 Model:', DEFAULT_MODEL);
console.log('🌍 Server accessible from anywhere on the internet!');

// Health check
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from public server');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Public AI Server',
    ollama_url: OLLAMA_URL,
    model: DEFAULT_MODEL,
    environment: 'public',
    access: 'Available worldwide'
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested from public server');
  res.json({
    models: [{
      name: 'ONEIT 28B',
      id: DEFAULT_MODEL,
      description: 'General-purpose AI for all tasks - ONEIT 28B Model',
      server: 'Public Server',
      access: 'Available worldwide'
    }],
    default: DEFAULT_MODEL,
    current_model: 'ONEIT 28B',
    server: 'Public Server',
    access: 'Available worldwide'
  });
});

// Main prompt endpoint - Direct connection to local Ollama
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Public server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    console.log('🤖 Calling local Ollama directly at:', OLLAMA_URL);
    
    // Direct call to your local Ollama - accessible from anywhere!
    const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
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
      timeout: 120000 // 2 minutes timeout
    });

    console.log('✅ Public server received response from Ollama');
    
    // Return response to user
    res.json({
      response: response.data.response,
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Public Server',
        access: 'Available worldwide'
      },
      server: 'Public Server',
      access: 'Available worldwide',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Public server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Public server failed to connect to Ollama: ' + error.message,
      server: 'Public Server',
      suggestion: 'Make sure Ollama is running on localhost:11434'
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to public server');
  res.json({
    message: 'Public AI Server - Accessible from Anywhere',
    status: 'Running',
    endpoints: {
      health: '/api/health',
      models: '/api/models',
      prompt: '/api/prompt (POST)'
    },
    ollama_url: OLLAMA_URL,
    server: 'Public Server',
    access: 'Available worldwide'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Public server error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Public Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on public server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on public server',
    url: req.url,
    server: 'Public Server'
  });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Public AI Server running on port ${PORT}`);
  console.log(`🌍 Server accessible at: http://YOUR_IP:${PORT}`);
  console.log(`📡 Connected directly to Ollama: ${OLLAMA_URL}`);
  console.log(`🌍 Available worldwide - no tunnels required!`);
  console.log(`🔗 Share your IP address to make it accessible from anywhere!`);
});
