const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Development mode detection
const isDevelopment = process.env.NODE_ENV !== 'production';

// Enhanced middleware for cloud deployment
app.use(cors({
  origin: true, // Allow all origins for cloud deployment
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

// Configuration for local Ollama connection
const LOCAL_OLLAMA_URL = process.env.LOCAL_OLLAMA_URL || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

// Function to call local Ollama API
async function callLocalOllama(prompt, model = DEFAULT_MODEL) {
  const startTime = Date.now();

  try {
    console.log(`🤖 Calling local Ollama with model: ${model}`);

    const response = await axios.post(`${LOCAL_OLLAMA_URL}/api/generate`, {
      model: model,
      prompt: prompt,
      stream: false
    }, {
      timeout: 60000, // 60 second timeout
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const duration = Date.now() - startTime;
    console.log(`✅ Local Ollama response received in ${duration}ms`);

    return {
      success: true,
      response: response.data.response,
      model: model,
      duration: duration
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`❌ Local Ollama API Error (${duration}ms):`, error.message);

    // Enhanced error handling
    if (error.code === 'ECONNREFUSED') {
      return {
        success: false,
        error: 'Local Ollama service is not running. Please start Ollama on your local machine.'
      };
    } else if (error.code === 'ETIMEDOUT') {
      return {
        success: false,
        error: 'Request timeout. The local model might be too slow or overloaded.'
      };
    } else if (error.response?.status === 404) {
      return {
        success: false,
        error: `Model '${model}' not found on local machine. Please check if the model is installed.`
      };
    }

    return {
      success: false,
      error: error.message
    };
  }
}

// Enhanced API endpoint with better error handling
app.post('/api/prompt', async (req, res) => {
  const requestStart = Date.now();

  try {
    const { prompt } = req.body;

    // Enhanced validation
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required and must be a non-empty string'
      });
    }

    // Limit prompt length for cloud deployment
    if (prompt.length > 10000) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is too long. Maximum 10,000 characters allowed.'
      });
    }

    console.log(`📝 Received prompt (${prompt.length} chars): ${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}`);

    // Call local Ollama
    const result = await callLocalOllama(prompt, DEFAULT_MODEL);

    if (result.success) {
      const totalDuration = Date.now() - requestStart;
      console.log(`✅ LLM Response (${totalDuration}ms): ${result.response.substring(0, 100)}...`);

      // Return only the response text (clean output)
      res.json({
        response: result.response
      });
    } else {
      const totalDuration = Date.now() - requestStart;
      console.error(`❌ LLM Error (${totalDuration}ms): ${result.error}`);

      res.status(500).json({
        success: false,
        error: result.error
      });
    }
  } catch (error) {
    const totalDuration = Date.now() - requestStart;
    console.error(`💥 Server Error (${totalDuration}ms):`, error);

    res.status(500).json({
      success: false,
      error: isDevelopment ? error.message : 'Internal server error'
    });
  }
});

// Enhanced health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    // Check local Ollama connection
    const ollamaHealth = await axios.get(`${LOCAL_OLLAMA_URL}/api/tags`, { timeout: 5000 });

    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      local_ollama_url: LOCAL_OLLAMA_URL,
      ollama_status: 'connected',
      model: DEFAULT_MODEL,
      environment: isDevelopment ? 'development' : 'production',
      deployment: 'cloud',
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      local_ollama_url: LOCAL_OLLAMA_URL,
      ollama_status: 'disconnected',
      error: 'Local Ollama service unavailable',
      environment: isDevelopment ? 'development' : 'production',
      deployment: 'cloud'
    });
  }
});

// Enhanced models endpoint with better error handling
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(`${LOCAL_OLLAMA_URL}/api/tags`, { timeout: 10000 });

    res.json({
      success: true,
      models: response.data.models,
      default_model: DEFAULT_MODEL,
      timestamp: new Date().toISOString(),
      deployment: 'cloud'
    });
  } catch (error) {
    console.error('Models fetch error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Could not fetch models from local Ollama',
      details: isDevelopment ? error.message : undefined
    });
  }
});

// Main page
app.get('/', (req, res) => {
  res.json({
    message: 'Ollama Cloud Backend',
    status: 'running',
    deployment: 'cloud',
    local_ollama_url: LOCAL_OLLAMA_URL,
    model: DEFAULT_MODEL,
    endpoints: [
      'GET /api/health',
      'GET /api/models',
      'POST /api/prompt'
    ]
  });
});

// Enhanced error handling middleware
app.use((err, req, res, next) => {
  console.error('💥 Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: isDevelopment ? err.message : 'Internal server error',
    stack: isDevelopment ? err.stack : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    available_endpoints: [
      'GET /api/health',
      'GET /api/models',
      'POST /api/prompt'
    ]
  });
});

// Enhanced server startup
app.listen(PORT, () => {
  console.log(`🚀 Cloud Backend running on port ${PORT}`);
  console.log(`🌐 Public access: https://your-deployment-url.com`);
  console.log(`📡 Local Ollama endpoint: ${LOCAL_OLLAMA_URL}`);
  console.log(`🤖 Default model: ${DEFAULT_MODEL}`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: CLOUD`);
});

