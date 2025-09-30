const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Enhanced middleware for cloud deployment
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Configuration
const LOCAL_OLLAMA_URL = process.env.LOCAL_OLLAMA_URL || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

// Function to call local Ollama API
async function callLocalOllama(prompt, model = DEFAULT_MODEL) {
  try {
    console.log(`🤖 Calling Ollama with model: ${model}`);
    console.log(`📡 Ollama URL: ${LOCAL_OLLAMA_URL}`);
    
    const response = await axios.post(`${LOCAL_OLLAMA_URL}/api/generate`, {
      model: model,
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

    return response.data.response;
  } catch (error) {
    console.error('❌ Ollama API Error:', error.message);
    throw new Error(`Failed to connect to Ollama: ${error.message}`);
  }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    ollama_url: LOCAL_OLLAMA_URL,
    model: DEFAULT_MODEL,
    environment: 'vercel-cloud'
  });
});

// Main prompt endpoint
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    console.log(`📥 Received prompt: ${prompt.substring(0, 100)}...`);
    
    const response = await callLocalOllama(prompt);
    
    console.log(`📤 Sending response: ${response.substring(0, 100)}...`);
    
    res.json({
      response: response,
      model: DEFAULT_MODEL,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('💥 Error processing prompt:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Models endpoint
app.get('/api/models', (req, res) => {
  res.json({
    models: [{
      name: 'ONEIT 28B',
      id: 'fghjmkkk/oneit28b:latest',
      description: 'General-purpose AI for all tasks'
    }],
    default: DEFAULT_MODEL
  });
});

// Serve static files
app.use(express.static('public'));

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

module.exports = app;
