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

console.log('📮 Postman AI API Starting...');
console.log('📡 Ollama URL:', OLLAMA_URL);
console.log('🤖 Model:', DEFAULT_MODEL);
console.log('🌐 API accessible via Postman and any HTTP client!');

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from Postman API');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Postman AI API',
    ollama_url: OLLAMA_URL,
    model: DEFAULT_MODEL,
    environment: 'development',
    endpoints: {
      health: 'GET /api/health',
      models: 'GET /api/models',
      prompt: 'POST /api/prompt',
      chat: 'POST /api/chat'
    }
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested from Postman API');
  res.json({
    success: true,
    models: [{
      name: 'ONEIT 28B',
      id: DEFAULT_MODEL,
      description: 'General-purpose AI for all tasks - ONEIT 28B Model',
      server: 'Postman AI API',
      status: 'available'
    }],
    default: DEFAULT_MODEL,
    current_model: 'ONEIT 28B',
    server: 'Postman AI API'
  });
});

// Main prompt endpoint - Direct connection to local Ollama
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Postman API received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required',
        usage: 'Send JSON: {"prompt": "Your question here"}'
      });
    }

    console.log('🤖 Calling local Ollama directly at:', OLLAMA_URL);
    
    // Direct call to your local Ollama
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

    console.log('✅ Postman API received response from Ollama');
    
    // Return response to user
    res.json({
      success: true,
      response: response.data.response,
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Postman AI API'
      },
      server: 'Postman AI API',
      timestamp: new Date().toISOString(),
      usage: {
        prompt_length: prompt.length,
        response_length: response.data.response.length
      }
    });
    
  } catch (error) {
    console.error('❌ Postman API error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Postman API failed to connect to Ollama: ' + error.message,
      server: 'Postman AI API',
      suggestion: 'Make sure Ollama is running on localhost:11434'
    });
  }
});

// Chat endpoint (alternative to prompt)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversation_id } = req.body;
    console.log('📥 Postman API received chat message:', message ? message.substring(0, 50) + '...' : 'No message');
    
    if (!message) {
      return res.status(400).json({
        success: false,
        error: 'Message is required',
        usage: 'Send JSON: {"message": "Your message here", "conversation_id": "optional"}'
      });
    }

    console.log('🤖 Calling local Ollama for chat at:', OLLAMA_URL);
    
    // Direct call to your local Ollama
    const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
      model: DEFAULT_MODEL,
      prompt: message,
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

    console.log('✅ Postman API received chat response from Ollama');
    
    // Return response to user
    res.json({
      success: true,
      message: response.data.response,
      conversation_id: conversation_id || 'new',
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Postman AI API'
      },
      server: 'Postman AI API',
      timestamp: new Date().toISOString(),
      usage: {
        message_length: message.length,
        response_length: response.data.response.length
      }
    });
    
  } catch (error) {
    console.error('❌ Postman API chat error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Postman API failed to connect to Ollama: ' + error.message,
      server: 'Postman AI API',
      suggestion: 'Make sure Ollama is running on localhost:11434'
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to Postman API');
  res.json({
    message: 'Postman AI API - Direct Ollama Integration',
    status: 'Running',
    endpoints: {
      health: 'GET /api/health',
      models: 'GET /api/models',
      prompt: 'POST /api/prompt',
      chat: 'POST /api/chat'
    },
    usage: {
      prompt: 'Send JSON: {"prompt": "Your question here"}',
      chat: 'Send JSON: {"message": "Your message here", "conversation_id": "optional"}'
    },
    ollama_url: OLLAMA_URL,
    server: 'Postman AI API'
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Postman API error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Postman AI API'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on Postman API:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    url: req.url,
    server: 'Postman AI API',
    available_endpoints: {
      health: 'GET /api/health',
      models: 'GET /api/models',
      prompt: 'POST /api/prompt',
      chat: 'POST /api/chat'
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`📮 Postman AI API running on port ${PORT}`);
  console.log(`🌐 API accessible at: http://localhost:${PORT}`);
  console.log(`📡 Connected directly to Ollama: ${OLLAMA_URL}`);
  console.log(`📮 Ready for Postman testing!`);
  console.log(`🔗 Test endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/health`);
  console.log(`   GET  http://localhost:${PORT}/api/models`);
  console.log(`   POST http://localhost:${PORT}/api/prompt`);
  console.log(`   POST http://localhost:${PORT}/api/chat`);
});
