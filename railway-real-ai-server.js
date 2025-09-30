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

// Configuration for Railway deployment with real AI
const RAILWAY_DEPLOYMENT = true;
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

// AI Service Configuration
const AI_SERVICE_TYPE = process.env.AI_SERVICE_TYPE || 'mock'; // Options: 'mock', 'openai', 'anthropic', 'ollama-cloud'
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const OLLAMA_CLOUD_URL = process.env.OLLAMA_CLOUD_URL;

console.log('🚂 Railway Real AI Server Starting...');
console.log('🤖 Default Model:', DEFAULT_MODEL);
console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');
console.log('🤖 AI Service Type:', AI_SERVICE_TYPE);

// Function to call OpenAI API
async function callOpenAI(prompt, model = 'gpt-3.5-turbo') {
  try {
    console.log(`🤖 Calling OpenAI with model: ${model}`);
    
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });

    return {
      success: true,
      response: response.data.choices[0].message.content,
      model: model,
      service: 'OpenAI'
    };
  } catch (error) {
    console.error('❌ OpenAI API Error:', error.message);
    return {
      success: false,
      error: error.message,
      service: 'OpenAI'
    };
  }
}

// Function to call Anthropic API
async function callAnthropic(prompt, model = 'claude-3-sonnet-20240229') {
  try {
    console.log(`🤖 Calling Anthropic with model: ${model}`);
    
    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: model,
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    }, {
      headers: {
        'x-api-key': ANTHROPIC_API_KEY,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      },
      timeout: 30000
    });

    return {
      success: true,
      response: response.data.content[0].text,
      model: model,
      service: 'Anthropic'
    };
  } catch (error) {
    console.error('❌ Anthropic API Error:', error.message);
    return {
      success: false,
      error: error.message,
      service: 'Anthropic'
    };
  }
}

// Function to call Ollama Cloud API
async function callOllamaCloud(prompt, model = DEFAULT_MODEL) {
  try {
    console.log(`🤖 Calling Ollama Cloud with model: ${model}`);
    
    const response = await axios.post(`${OLLAMA_CLOUD_URL}/api/generate`, {
      model: model,
      prompt: prompt,
      stream: false
    }, {
      timeout: 60000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    return {
      success: true,
      response: response.data.response,
      model: model,
      service: 'Ollama Cloud'
    };
  } catch (error) {
    console.error('❌ Ollama Cloud API Error:', error.message);
    return {
      success: false,
      error: error.message,
      service: 'Ollama Cloud'
    };
  }
}

// Function to get mock response (fallback)
function getMockResponse(prompt) {
  return {
    success: true,
    response: `This is a mock response from Railway server. Your prompt was: "${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}". To get real AI responses, configure one of the AI services.`,
    model: DEFAULT_MODEL,
    service: 'Mock (Configure AI service for real responses)'
  };
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from Railway server');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Railway Real AI Server',
    model: DEFAULT_MODEL,
    environment: isDevelopment ? 'development' : 'production',
    deployment: 'railway',
    ai_service: AI_SERVICE_TYPE,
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
      server: 'Railway Server',
      ai_service: AI_SERVICE_TYPE
    }],
    default: DEFAULT_MODEL,
    current_model: 'ONEIT 28B',
    server: 'Railway Server',
    ai_service: AI_SERVICE_TYPE,
    timestamp: new Date().toISOString()
  });
});

// Main prompt endpoint with real AI integration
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

    let aiResponse;

    // Route to appropriate AI service
    switch (AI_SERVICE_TYPE) {
      case 'openai':
        if (!OPENAI_API_KEY) {
          aiResponse = {
            success: false,
            error: 'OpenAI API key not configured. Set OPENAI_API_KEY environment variable.',
            service: 'OpenAI'
          };
        } else {
          aiResponse = await callOpenAI(prompt);
        }
        break;

      case 'anthropic':
        if (!ANTHROPIC_API_KEY) {
          aiResponse = {
            success: false,
            error: 'Anthropic API key not configured. Set ANTHROPIC_API_KEY environment variable.',
            service: 'Anthropic'
          };
        } else {
          aiResponse = await callAnthropic(prompt);
        }
        break;

      case 'ollama-cloud':
        if (!OLLAMA_CLOUD_URL) {
          aiResponse = {
            success: false,
            error: 'Ollama Cloud URL not configured. Set OLLAMA_CLOUD_URL environment variable.',
            service: 'Ollama Cloud'
          };
        } else {
          aiResponse = await callOllamaCloud(prompt);
        }
        break;

      default:
        aiResponse = getMockResponse(prompt);
        break;
    }

    if (aiResponse.success) {
      console.log('✅ AI response generated successfully');
      
      res.json({
        response: aiResponse.response,
        model: {
          name: 'ONEIT 28B',
          id: DEFAULT_MODEL,
          description: 'General-purpose AI for all tasks - ONEIT 28B Model',
          server: 'Railway Server',
          ai_service: AI_SERVICE_TYPE
        },
        server: 'Railway Server',
        ai_service: AI_SERVICE_TYPE,
        timestamp: new Date().toISOString()
      });
    } else {
      console.error('❌ AI service error:', aiResponse.error);
      
      res.status(500).json({
        success: false,
        error: aiResponse.error,
        server: 'Railway Server',
        ai_service: AI_SERVICE_TYPE
      });
    }
    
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
    message: 'Railway Real AI Server',
    status: 'Running',
    endpoints: {
      health: '/api/health',
      models: '/api/models',
      prompt: '/api/prompt (POST)'
    },
    model: DEFAULT_MODEL,
    server: 'Railway Server',
    deployment: 'railway',
    environment: isDevelopment ? 'development' : 'production',
    ai_service: AI_SERVICE_TYPE,
    configuration: {
      ai_service_type: AI_SERVICE_TYPE,
      openai_configured: !!OPENAI_API_KEY,
      anthropic_configured: !!ANTHROPIC_API_KEY,
      ollama_cloud_configured: !!OLLAMA_CLOUD_URL
    }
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
  console.log(`🚂 Railway Real AI Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`🤖 Default model: ${DEFAULT_MODEL}`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: RAILWAY`);
  console.log(`🤖 AI Service: ${AI_SERVICE_TYPE}`);
  console.log(`✅ Health check available at: /api/health`);
  
  // Configuration status
  console.log('🔧 Configuration Status:');
  console.log(`   - OpenAI: ${OPENAI_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`   - Anthropic: ${ANTHROPIC_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`   - Ollama Cloud: ${OLLAMA_CLOUD_URL ? '✅ Configured' : '❌ Not configured'}`);
});
