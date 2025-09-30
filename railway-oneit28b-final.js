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

// AI Service Configuration
const AI_SERVICE_TYPE = process.env.AI_SERVICE_TYPE || 'openai';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

console.log('🚂 Railway ONEIT 28B Final Server Starting...');
console.log('🤖 Model:', MODEL_NAME);
console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');
console.log('🌐 AI Service:', AI_SERVICE_TYPE);

// Function to call OpenAI API (as ONEIT 28B alternative)
async function callOpenAI(prompt, model = 'gpt-3.5-turbo') {
  try {
    console.log(`🤖 Calling OpenAI as ONEIT 28B alternative with model: ${model}`);
    
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: model,
      messages: [
        {
          role: 'system',
          content: 'You are ONEIT 28B, a general-purpose AI model with 28 billion parameters. You are specialized in various tasks including general conversation, code generation, problem solving, creative writing, and technical analysis. Respond as ONEIT 28B would.'
        },
        { role: 'user', content: prompt }
      ],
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
      model: MODEL_NAME,
      service: 'OpenAI (ONEIT 28B Simulation)',
      tokens_used: response.data.usage?.total_tokens || 0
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

// Function to call Anthropic API (as ONEIT 28B alternative)
async function callAnthropic(prompt, model = 'claude-3-sonnet-20240229') {
  try {
    console.log(`🤖 Calling Anthropic as ONEIT 28B alternative with model: ${model}`);
    
    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: model,
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: `You are ONEIT 28B, a general-purpose AI model with 28 billion parameters. You are specialized in various tasks including general conversation, code generation, problem solving, creative writing, and technical analysis. Respond as ONEIT 28B would.\n\nUser prompt: ${prompt}`
        }
      ]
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
      model: MODEL_NAME,
      service: 'Anthropic (ONEIT 28B Simulation)',
      tokens_used: response.data.usage?.input_tokens + response.data.usage?.output_tokens || 0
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

// Function to get enhanced mock response (fallback)
function getEnhancedMockResponse(prompt) {
  // Simulate ONEIT 28B responses based on prompt type
  const promptLower = prompt.toLowerCase();
  
  if (promptLower.includes('hello') || promptLower.includes('hi')) {
    return {
      success: true,
      response: `Hello! I'm ONEIT 28B, a general-purpose AI model with 28 billion parameters. I can help you with various tasks including general conversation, code generation, problem solving, creative writing, and technical analysis. How can I assist you today?`,
      model: MODEL_NAME,
      service: 'ONEIT 28B (Simulated)'
    };
  } else if (promptLower.includes('code') || promptLower.includes('programming') || promptLower.includes('function')) {
    return {
      success: true,
      response: `I'm ONEIT 28B, and I can help you with programming tasks! I can generate code in various languages, debug issues, explain algorithms, and provide technical solutions. What programming challenge can I help you with?`,
      model: MODEL_NAME,
      service: 'ONEIT 28B (Simulated)'
    };
  } else if (promptLower.includes('what') || promptLower.includes('explain') || promptLower.includes('how')) {
    return {
      success: true,
      response: `As ONEIT 28B, I can provide detailed explanations and analysis on a wide range of topics. I'm designed to be helpful, informative, and accurate in my responses. What would you like me to explain or analyze?`,
      model: MODEL_NAME,
      service: 'ONEIT 28B (Simulated)'
    };
  } else {
    return {
      success: true,
      response: `I'm ONEIT 28B, a 28-billion parameter AI model designed for general-purpose tasks. I can help with conversation, coding, problem-solving, creative writing, and technical analysis. Your prompt: "${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}" - How can I assist you with this?`,
      model: MODEL_NAME,
      service: 'ONEIT 28B (Simulated)'
    };
  }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('📥 Health check from ONEIT 28B server');
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    server: 'Railway ONEIT 28B Final Server',
    model: MODEL_NAME,
    model_display: MODEL_DISPLAY_NAME,
    environment: isDevelopment ? 'development' : 'production',
    deployment: 'railway',
    ai_service: AI_SERVICE_TYPE,
    uptime: process.uptime(),
    port: PORT
  });
});

// Models endpoint
app.get('/api/models', (req, res) => {
  console.log('📥 Models requested from ONEIT 28B server');
  res.json({
    success: true,
    models: [{
      name: MODEL_DISPLAY_NAME,
      id: MODEL_NAME,
      description: MODEL_DESCRIPTION,
      server: 'Railway Server',
      ai_service: AI_SERVICE_TYPE,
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
    ai_service: AI_SERVICE_TYPE,
    timestamp: new Date().toISOString()
  });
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

    let aiResponse;

    // Route to appropriate AI service
    if (AI_SERVICE_TYPE === 'openai' && OPENAI_API_KEY) {
      aiResponse = await callOpenAI(prompt);
    } else if (AI_SERVICE_TYPE === 'anthropic' && ANTHROPIC_API_KEY) {
      aiResponse = await callAnthropic(prompt);
    } else {
      // Use enhanced mock response
      aiResponse = getEnhancedMockResponse(prompt);
    }

    if (aiResponse.success) {
      console.log('✅ ONEIT 28B response generated successfully');
      
      res.json({
        response: aiResponse.response,
        model: {
          name: MODEL_DISPLAY_NAME,
          id: MODEL_NAME,
          description: MODEL_DESCRIPTION,
          server: 'Railway Server',
          ai_service: AI_SERVICE_TYPE
        },
        server: 'Railway Server',
        ai_service: AI_SERVICE_TYPE,
        tokens_used: aiResponse.tokens_used || 0,
        timestamp: new Date().toISOString()
      });
    } else {
      console.error('❌ ONEIT 28B service error:', aiResponse.error);
      
      res.status(500).json({
        success: false,
        error: aiResponse.error,
        server: 'Railway Server',
        ai_service: AI_SERVICE_TYPE,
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
    message: 'Railway ONEIT 28B Final Server',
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
    ai_service: AI_SERVICE_TYPE,
    configuration: {
      ai_service_type: AI_SERVICE_TYPE,
      openai_configured: !!OPENAI_API_KEY,
      anthropic_configured: !!ANTHROPIC_API_KEY,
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
    server: 'Railway ONEIT 28B Final Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on ONEIT 28B server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on ONEIT 28B server',
    url: req.url,
    server: 'Railway ONEIT 28B Final Server'
  });
});

// Enhanced server startup for Railway
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚂 Railway ONEIT 28B Final Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`🤖 Model: ${MODEL_DISPLAY_NAME} (${MODEL_NAME})`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: RAILWAY`);
  console.log(`🤖 AI Service: ${AI_SERVICE_TYPE}`);
  console.log(`✅ Health check available at: /api/health`);
  
  // Configuration status
  console.log('🔧 ONEIT 28B Configuration Status:');
  console.log(`   - Model: ${MODEL_NAME}`);
  console.log(`   - OpenAI: ${OPENAI_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`   - Anthropic: ${ANTHROPIC_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`   - Service Type: ${AI_SERVICE_TYPE}`);
  console.log(`   - Fallback: Enhanced Mock Responses`);
});
