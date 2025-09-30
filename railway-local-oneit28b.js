const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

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

// Ollama configuration
const OLLAMA_HOST = process.env.OLLAMA_HOST || '0.0.0.0:11434';
const OLLAMA_BASE_URL = `http://${OLLAMA_HOST}`;

console.log('🚂 Railway Local ONEIT 28B Server Starting...');
console.log('🤖 Model:', MODEL_NAME);
console.log('🔧 Environment:', isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION');
console.log('🌐 Ollama Host:', OLLAMA_HOST);

// Function to start Ollama service
async function startOllamaService() {
  return new Promise((resolve, reject) => {
    console.log('🚀 Starting Ollama service...');
    
    const ollama = spawn('ollama', ['serve'], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, OLLAMA_HOST: OLLAMA_HOST }
    });

    ollama.stdout.on('data', (data) => {
      console.log(`📡 Ollama: ${data.toString().trim()}`);
    });

    ollama.stderr.on('data', (data) => {
      console.log(`⚠️  Ollama: ${data.toString().trim()}`);
    });

    ollama.on('error', (error) => {
      console.error('❌ Failed to start Ollama:', error.message);
      reject(error);
    });

    // Wait for Ollama to start
    setTimeout(() => {
      console.log('✅ Ollama service started');
      resolve(ollama);
    }, 5000);
  });
}

// Function to pull ONEIT 28B model
async function pullOneit28BModel() {
  return new Promise((resolve, reject) => {
    console.log(`📥 Pulling ONEIT 28B model: ${MODEL_NAME}`);
    
    const pull = spawn('ollama', ['pull', MODEL_NAME], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    pull.stdout.on('data', (data) => {
      console.log(`📥 Pull: ${data.toString().trim()}`);
    });

    pull.stderr.on('data', (data) => {
      console.log(`⚠️  Pull: ${data.toString().trim()}`);
    });

    pull.on('close', (code) => {
      if (code === 0) {
        console.log('✅ ONEIT 28B model pulled successfully');
        resolve();
      } else {
        console.error('❌ Failed to pull ONEIT 28B model');
        reject(new Error(`Pull failed with code ${code}`));
      }
    });

    pull.on('error', (error) => {
      console.error('❌ Pull error:', error.message);
      reject(error);
    });
  });
}

// Function to call ONEIT 28B model locally
async function callOneit28B(prompt) {
  try {
    console.log(`🤖 Calling ONEIT 28B model locally: ${MODEL_NAME}`);
    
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

    const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    console.log(`✅ ONEIT 28B response received`);
    console.log(`📊 Response length: ${data.response?.length || 0} characters`);

    return {
      success: true,
      response: data.response,
      model: MODEL_NAME,
      service: 'Local Ollama',
      tokens_used: data.eval_count || 0,
      generation_time: data.total_duration || 0,
      prompt_tokens: data.prompt_eval_count || 0
    };
  } catch (error) {
    console.error('❌ ONEIT 28B local API Error:', error.message);
    
    return {
      success: false,
      error: error.message,
      service: 'Local Ollama'
    };
  }
}

// Function to check if ONEIT 28B model is available locally
async function checkLocalModelAvailability() {
  try {
    console.log('🔍 Checking local ONEIT 28B model availability...');
    
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const models = data.models || [];
    const oneitModel = models.find(model => model.name === MODEL_NAME);
    
    if (oneitModel) {
      console.log(`✅ ONEIT 28B model found locally: ${oneitModel.name}`);
      return {
        available: true,
        model: oneitModel,
        message: 'ONEIT 28B model is available locally'
      };
    } else {
      console.log(`❌ ONEIT 28B model not found locally. Available models: ${models.map(m => m.name).join(', ')}`);
      return {
        available: false,
        models: models,
        message: 'ONEIT 28B model not found locally'
      };
    }
  } catch (error) {
    console.error('❌ Local model availability check failed:', error.message);
    return {
      available: false,
      error: error.message,
      message: 'Could not check local model availability'
    };
  }
}

// Initialize Ollama and model
async function initializeOllama() {
  try {
    console.log('🚀 Initializing Ollama and ONEIT 28B model...');
    
    // Start Ollama service
    await startOllamaService();
    
    // Wait a bit for service to be ready
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Pull the model
    await pullOneit28BModel();
    
    console.log('✅ Ollama and ONEIT 28B model initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize Ollama:', error.message);
    return false;
  }
}

// Health check endpoint
app.get('/api/health', async (req, res) => {
  console.log('📥 Health check from local ONEIT 28B server');
  
  try {
    const modelStatus = await checkLocalModelAvailability();
    
    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      server: 'Railway Local ONEIT 28B Server',
      model: MODEL_NAME,
      model_display: MODEL_DISPLAY_NAME,
      environment: isDevelopment ? 'development' : 'production',
      deployment: 'railway',
      ollama_host: OLLAMA_HOST,
      model_available: modelStatus.available,
      model_status: modelStatus.message,
      uptime: process.uptime(),
      port: PORT
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      server: 'Railway Local ONEIT 28B Server',
      model: MODEL_NAME,
      error: 'Health check failed: ' + error.message,
      uptime: process.uptime()
    });
  }
});

// Models endpoint
app.get('/api/models', async (req, res) => {
  console.log('📥 Models requested from local ONEIT 28B server');
  
  try {
    const modelStatus = await checkLocalModelAvailability();
    
    res.json({
      success: true,
      models: [{
        name: MODEL_DISPLAY_NAME,
        id: MODEL_NAME,
        description: MODEL_DESCRIPTION,
        server: 'Railway Server',
        service: 'Local Ollama',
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
      service: 'Local Ollama',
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

// Main prompt endpoint with local ONEIT 28B integration
app.post('/api/prompt', async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('📥 Local ONEIT 28B server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    // Call local ONEIT 28B model
    const aiResponse = await callOneit28B(prompt);

    if (aiResponse.success) {
      console.log('✅ Local ONEIT 28B response generated successfully');
      console.log(`📊 Response length: ${aiResponse.response.length} characters`);
      
      res.json({
        response: aiResponse.response,
        model: {
          name: MODEL_DISPLAY_NAME,
          id: MODEL_NAME,
          description: MODEL_DESCRIPTION,
          server: 'Railway Server',
          service: 'Local Ollama'
        },
        server: 'Railway Server',
        service: 'Local Ollama',
        tokens_used: aiResponse.tokens_used || 0,
        generation_time: aiResponse.generation_time || 0,
        prompt_tokens: aiResponse.prompt_tokens || 0,
        timestamp: new Date().toISOString()
      });
    } else {
      console.error('❌ Local ONEIT 28B service error:', aiResponse.error);
      
      res.status(500).json({
        success: false,
        error: aiResponse.error,
        server: 'Railway Server',
        service: 'Local Ollama',
        model: MODEL_NAME
      });
    }
    
  } catch (error) {
    console.error('❌ Local ONEIT 28B server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Local ONEIT 28B server error: ' + error.message,
      server: 'Railway Server'
    });
  }
});

// Serve static files
app.use(express.static('public'));

// Root endpoint
app.get('/', (req, res) => {
  console.log('📥 Root request to local ONEIT 28B server');
  res.json({
    message: 'Railway Local ONEIT 28B Server',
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
    service: 'Local Ollama',
    configuration: {
      ollama_host: OLLAMA_HOST,
      model_name: MODEL_NAME
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('💥 Local ONEIT 28B server error:', err);
  res.status(500).json({
    success: false,
    error: err.message,
    server: 'Railway Local ONEIT 28B Server'
  });
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404 on local ONEIT 28B server:', req.url);
  res.status(404).json({
    success: false,
    error: 'Endpoint not found on local ONEIT 28B server',
    url: req.url,
    server: 'Railway Local ONEIT 28B Server'
  });
});

// Enhanced server startup for Railway
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`🚂 Railway Local ONEIT 28B Server running on port ${PORT}`);
  console.log(`🌐 Server accessible at: http://0.0.0.0:${PORT}`);
  console.log(`🤖 Model: ${MODEL_DISPLAY_NAME} (${MODEL_NAME})`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`☁️  Deployment: RAILWAY`);
  console.log(`🌐 Ollama Host: ${OLLAMA_HOST}`);
  console.log(`✅ Health check available at: /api/health`);
  
  // Configuration status
  console.log('🔧 Local ONEIT 28B Configuration Status:');
  console.log(`   - Model: ${MODEL_NAME}`);
  console.log(`   - Ollama Host: ${OLLAMA_HOST}`);
  console.log(`   - Service: Local Ollama`);
  console.log(`   - Mock Responses: ❌ DISABLED`);
  
  // Initialize Ollama and model
  console.log('🚀 Initializing Ollama and ONEIT 28B model...');
  const initialized = await initializeOllama();
  
  if (initialized) {
    console.log('✅ ONEIT 28B model ready for use!');
  } else {
    console.log('⚠️  ONEIT 28B model initialization failed, but server is running');
  }
});
