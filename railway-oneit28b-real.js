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

// Configuration for ONEIT 28B Model
const MODEL_NAME = 'fghjmkkk/oneit28b';
const MODEL_DISPLAY_NAME = 'ONEIT 28B';
const MODEL_DESCRIPTION = 'General-purpose AI for all tasks - ONEIT 28B Model (28B parameters)';

// Ollama Configuration
const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || 'https://ollama.com';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY;

console.log('🚂 Railway ONEIT 28B Real Model Server Starting...');
console.log('🤖 Model:', MODEL_NAME);
console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');
console.log('🌐 Ollama URL:', OLLAMA_BASE_URL);

// Function to call ONEIT 28B model via Ollama API
async function callOneit28B(prompt) {
  try {
    console.log(`🤖 Calling ONEIT 28B model via Ollama: ${MODEL_NAME}`);
    
    const requestData = {
      model: MODEL_NAME,
      prompt: prompt,
      stream: false,
      options: {
        temperature: 0.7,
        top_p: 0.9,
        top_k: 40,
        repeat_penalty: 1.1,
        num_ctx: 2048,
        num_predict: 512,
        stop: ["\n\n", "Human:", "User:", "Assistant:"]
      }
    };

    const headers = {
      'Content-Type': 'application/json'
    };

    // Add API key if provided
    if (OLLAMA_API_KEY) {
      headers['Authorization'] = `Bearer ${OLLAMA_API_KEY}`;
    }

    console.log(`📡 Making request to: ${OLLAMA_BASE_URL}/api/generate`);
    console.log(`📝 Prompt: ${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}`);

    const response = await axios.post(`${OLLAMA_BASE_URL}/api/generate`, requestData, {
      timeout: 120000, // 2 minutes timeout
      headers: headers
    });

    console.log(`✅ ONEIT 28B response received`);
    console.log(`📊 Response length: ${response.data.response?.length || 0} characters`);

    return {
      success: true,
      response: response.data.response,
      model: MODEL_NAME,
      service: 'Ollama Cloud',
      tokens_used: response.data.eval_count || 0,
      generation_time: response.data.total_duration || 0,
      prompt_tokens: response.data.prompt_eval_count || 0
    };
  } catch (error) {
    console.error('❌ ONEIT 28B Ollama API Error:', error.message);
    
    // Enhanced error handling
    if (error.code === 'ECONNREFUSED') {
      return {
        success: false,
        error: 'Ollama service is not accessible. Please check the OLLAMA_BASE_URL.',
        service: 'Ollama Cloud'
      };
    } else if (error.code === 'ETIMEDOUT') {
      return {
        success: false,
        error: 'Request timeout. The ONEIT 28B model might be too slow or overloaded.',
        service: 'Ollama Cloud'
      };
    } else if (error.response?.status === 401) {
      return {
        success: false,
        error: 'Authentication failed. Please check your Ollama API key.',
        service: 'Ollama Cloud'
      };
    } else if (error.response?.status === 404) {
      return {
        success: false,
        error: `ONEIT 28B model '${MODEL_NAME}' not found. Please ensure the model is available on Ollama.`,
        service: 'Ollama Cloud'
      };
    } else if (error.response?.status === 500) {
      return {
        success: false,
        error: 'Ollama server error. The model might be loading or unavailable.',
        service: 'Ollama Cloud'
      };
    }
    
    return {
      success: false,
      error: error.message,
      service: 'Ollama Cloud'
    };
  }
}

// Function to check if ONEIT 28B model is available
async function checkModelAvailability() {
  try {
    console.log('🔍 Checking ONEIT 28B model availability...');
    
    const headers = {
      'Content-Type': 'application/json'
    };

    if (OLLAMA_API_KEY) {
      headers['Authorization'] = `Bearer ${OLLAMA_API_KEY}`;
    }

    const response = await axios.get(`${OLLAMA_BASE_URL}/api/tags`, {
      timeout: 10000,
      headers: headers
    });

    const models = response.data.models || [];
    const oneitModel = models.find(model => model.name === MODEL_NAME);
    
    if (oneitModel) {
      console.log(`✅ ONEIT 28B model found: ${oneitModel.name}`);
      return {
        available: true,
        model: oneitModel,
        message: 'ONEIT 28B model is available'
      };
    } else {
      console.log(`❌ ONEIT 28B model not found. Available models: ${models.map(m => m.name).join(', ')}`);
      return {
        available: false,
        models: models,
        message: 'ONEIT 28B model not found'
      };
    }
  } catch (error) {
    console.error('❌ Model availability check failed:', error.message);
    return {
      available: false,
      error: error.message,
      message: 'Could not check model availability'
    };
  }
}

// Health check endpoint
app.get('/api/health', async (req, res) => {
  console.log('📥 Health check from ONEIT 28B server');
  
  try {
    const modelStatus = await checkModelAvailability();
    
    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      server: 'Railway ONEIT 28B Real Model Server',
      model: MODEL_NAME,
      model_display: MODEL_DISPLAY_NAME,
      environment: isDevelopment ? 'development' : 'production',
      deployment: 'railway',
      ollama_url: OLLAMA_BASE_URL,
      model_available: modelStatus.available,
      model_status: modelStatus.message,
      uptime: process.uptime(),
      port: PORT
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      server: 'Railway ONEIT 28B Real Model Server',
      model: MODEL_NAME,
      error: 'Health check failed: ' + error.message,
      uptime: process.uptime()
    });
  }
});

// Models endpoint
app.get('/api/models', async (req, res) => {
  console.log('📥 Models requested from ONEIT 28B server');
  
  try {
    const modelStatus = await checkModelAvailability();
    
    res.json({
      success: true,
      models: [{
        name: MODEL_DISPLAY_NAME,
        id: MODEL_NAME,
        description: MODEL_DESCRIPTION,
        server: 'Railway Server',
        service: 'Ollama Cloud',
        available: modelStatus.available,
        capabilities: [
          'General conversation',
          'Code generation',
          'Problem solving',
          'Creative writing',
          'Technical analysis',
          '28 billion parameters'
        ]
      }],
      default: MODEL_NAME,
      current_model: MODEL_DISPLAY_NAME,
      server: 'Railway Server',
      service: 'Ollama Cloud',
      model_available: modelStatus.available,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Could not fetch model information: ' + error.message,
      server: 'Railway Server'
    });
  }
});

// Main prompt endpoint with ONEIT 28B integration
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 ONEIT 28B server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    // Call ONEIT 28B model via Ollama
    const aiResponse = await callOneit28B(prompt);

    if (aiResponse.success) {
      console.log('✅ ONEIT 28B response generated successfully');
      console.log(`📊 Response length: ${aiResponse.response.length} characters`);
      
      res.json({
        response: aiResponse.response,
        model: {
          name: MODEL_DISPLAY_NAME,
          id: MODEL_NAME,
          description: MODEL_DESCRIPTION,
          server: 'Railway Server',
          service: 'Ollama Cloud'
        },
        server: 'Railway Server',
        service: 'Ollama Cloud',
        tokens_used: aiResponse.tokens_used || 0,
        generation_time: aiResponse.generation_time || 0,
        prompt_tokens: aiResponse.prompt_tokens || 0,
        timestamp: new Date().toISOString()
      });
    } else {
      console.error('❌ ONEIT 28B service error:', aiResponse.error);
      
      res.status(500).json({
        success: false,
        error: aiResponse.error,
        server: 'Railway Server',
        service: 'Ollama Cloud',
        model: MODEL_NAME
      });
    }
    
  } catch (error) {
    console.error('❌ ONEIT 28B server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'ONEIT 28B server error: ' + error.message,
      server: 'Railway Server'
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to ONEIT 28B server');
  res.json({
    message: 'Railway ONEIT 28B Real Model Server',
    status: 'Running',
    endpoints: {
      health: '/api/health',
      models: '/api/models',
      prompt: '/api/prompt (POST)'
    },
    model: {
      name: MODEL_DISPLAY_NAME,
      id: MODEL_NAME,
      description: MODEL_DESCRIPTION
    },
    server: 'Railway Server',
    deployment: 'railway',
    environment: isDevelopment ? 'development' : 'production',
    service: 'Ollama Cloud',
    configuration: {
      ollama_url: OLLAMA_BASE_URL,
      api_key_configured: !!OLLAMA_API_KEY,
      model_name: MODEL_NAME
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 ONEIT 28B server error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Railway ONEIT 28B Real Model Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on ONEIT 28B server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on ONEIT 28B server',
    url: req.url,
    server: 'Railway ONEIT 28B Real Model Server'
  });
});

// Enhanced server startup for Railway
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚂 Railway ONEIT 28B Real Model Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`🤖 Model: ${MODEL_DISPLAY_NAME} (${MODEL_NAME})`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: RAILWAY`);
  console.log(`🌐 Ollama URL: ${OLLAMA_BASE_URL}`);
  console.log(`✅ Health check available at: /api/health`);
  
  // Configuration status
  console.log('🔧 ONEIT 28B Configuration Status:');
  console.log(`   - Model: ${MODEL_NAME}`);
  console.log(`   - Ollama URL: ${OLLAMA_BASE_URL}`);
  console.log(`   - API Key: ${OLLAMA_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`   - Service: Ollama Cloud`);
  console.log(`   - Mock Responses: ❌ DISABLED`);
});
