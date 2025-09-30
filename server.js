const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Development mode detection
const isDevelopment = process.env.NODE_ENV !== 'production';

// Enhanced middleware for faster development
app.use(cors({
  origin: isDevelopment ? true : false, // Allow all origins in development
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

// Static files with caching
app.use(express.static('public', {
  maxAge: isDevelopment ? 0 : '1d', // No cache in development
  etag: true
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

// Ollama configuration
const OLLAMA_BASE_URL = 'http://localhost:11434';

// Available models with their specializations
const AVAILABLE_MODELS = {
  'fghjmkkk/oneit32b:latest': {
    name: 'ONEIT 32B',
    specialization: 'coding',
    description: 'Advanced AI specialized for programming and technical tasks',
    keywords: ['code', 'programming', 'python', 'javascript', 'function', 'algorithm', 'debug', 'technical', 'class', 'import', 'def', 'const', 'let', 'var', 'return']
  },
  'fghjmkkk/oneit28b:latest': {
    name: 'ONEIT 28B',
    specialization: 'general',
    description: 'General-purpose AI for comprehensive knowledge and analysis',
    keywords: ['general', 'comprehensive', 'advanced', 'complex', 'detailed', 'explain', 'describe', 'analyze', 'compare']
  },
  'fghjmkkk/oneit150b:latest': {
    name: 'ONEIT 150B',
    specialization: 'other',
    description: 'Ultra-advanced AI for any other tasks and complex reasoning',
    keywords: ['other', 'complex', 'reasoning', 'advanced', 'sophisticated', 'intelligent', 'comprehensive', 'detailed', 'thorough']
  }
};

// Function to select the best model based on prompt content
function selectModel(prompt) {
  const promptLower = prompt.toLowerCase();
  
  // Count keyword matches for each model
  const modelScores = {};
  
  for (const [modelName, modelInfo] of Object.entries(AVAILABLE_MODELS)) {
    let score = 0;
    
    // Check for keyword matches
    for (const keyword of modelInfo.keywords) {
      if (promptLower.includes(keyword)) {
        score += 1;
      }
    }
    
    // Special scoring for specific patterns
    if (modelInfo.specialization === 'coding') {
      if (promptLower.includes('function') || promptLower.includes('class') || 
          promptLower.includes('import') || promptLower.includes('def ') ||
          promptLower.includes('const ') || promptLower.includes('let ') ||
          promptLower.includes('var ') || promptLower.includes('return') ||
          promptLower.includes('python') || promptLower.includes('javascript') ||
          promptLower.includes('code') || promptLower.includes('programming')) {
        score += 3;
      }
    }
    
    if (modelInfo.specialization === 'general') {
      if (promptLower.includes('explain') || promptLower.includes('describe') ||
          promptLower.includes('analyze') || promptLower.includes('compare') ||
          promptLower.includes('what') || promptLower.includes('how') ||
          promptLower.includes('why') || promptLower.includes('tell me')) {
        score += 2;
      }
    }
    
    modelScores[modelName] = score;
  }
  
  // Find the model with the highest score
  let bestModel = 'fghjmkkk/oneit28b:latest'; // Default to 28B for general tasks
  let highestScore = 0;
  
  for (const [modelName, score] of Object.entries(modelScores)) {
    if (score > highestScore) {
      highestScore = score;
      bestModel = modelName;
    }
  }
  
  // If no specific matches, use 28B for general tasks
  if (highestScore === 0) {
    bestModel = 'fghjmkkk/oneit28b:latest';
    highestScore = 1;
  }
  
  return {
    model: bestModel,
    info: AVAILABLE_MODELS[bestModel],
    score: highestScore,
    allScores: modelScores
  };
}

// Function to format response with proper structure (text first, then code)
function formatResponse(response) {
  if (!response || typeof response !== 'string') {
    return response;
  }
  
  // Split response into lines
  const lines = response.split('\n');
  const textParts = [];
  const codeParts = [];
  let inCodeBlock = false;
  let currentCodeBlock = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Check for code block markers
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        // End of code block
        if (currentCodeBlock.length > 0) {
          codeParts.push(currentCodeBlock.join('\n'));
          currentCodeBlock = [];
        }
        inCodeBlock = false;
      } else {
        // Start of code block
        if (textParts.length > 0 || currentCodeBlock.length > 0) {
          // Add any accumulated text
          const textContent = textParts.join('\n').trim();
          if (textContent) {
            textParts.push(textContent);
          }
        }
        inCodeBlock = true;
      }
    } else if (inCodeBlock) {
      // Inside code block
      currentCodeBlock.push(line);
    } else {
      // Regular text
      textParts.push(line);
    }
  }
  
  // Handle any remaining code block
  if (inCodeBlock && currentCodeBlock.length > 0) {
    codeParts.push(currentCodeBlock.join('\n'));
  }
  
  // Combine text and code parts
  const result = [];
  
  // Add text first
  const textContent = textParts.join('\n').trim();
  if (textContent) {
    result.push(textContent);
  }
  
  // Add code blocks
  codeParts.forEach((codeBlock, index) => {
    if (codeBlock.trim()) {
      result.push(`\n\`\`\`\n${codeBlock.trim()}\n\`\`\``);
    }
  });
  
  return result.join('\n\n');
}

// Enhanced function to call Ollama API with better error handling
async function callOllama(prompt, model = 'fghjmkkk/oneit32b:latest') {
  const startTime = Date.now();
  
  try {
    console.log(`🤖 Calling Ollama with model: ${model}`);
    
    const response = await axios.post(`${OLLAMA_BASE_URL}/api/generate`, {
      model: model,
      prompt: prompt,
      stream: true, // Enable streaming for faster responses
      options: {
        // Ultra-fast settings
        num_thread: 2,
        num_gpu: 1,
        batch_size: 64,
        num_ctx: 1024,
        num_predict: 256,
        temperature: 0.7,
        top_p: 0.9,
        top_k: 10,
        repeat_penalty: 1.1,
        stop: ["\n\n", "Human:", "User:", "Assistant:"]
      }
    }, {
      timeout: 60000, // 1 minute timeout for faster responses
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    const duration = Date.now() - startTime;
    console.log(`✅ Ollama response received in ${duration}ms`);
    
    // Handle streaming response
    let fullResponse = '';
    if (response.data && typeof response.data === 'string') {
      // Parse streaming response
      const lines = response.data.split('\n');
      for (const line of lines) {
        if (line.trim()) {
          try {
            const parsed = JSON.parse(line);
            if (parsed.response) {
              fullResponse += parsed.response;
            }
          } catch (e) {
            // Skip invalid JSON lines
          }
        }
      }
    } else if (response.data && response.data.response) {
      fullResponse = response.data.response;
    }
    
    return {
      success: true,
      response: fullResponse,
      model: model,
      duration: duration
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`❌ Ollama API Error (${duration}ms):`, error.message);
    
    // Enhanced error handling
    if (error.code === 'ECONNREFUSED') {
      return {
        success: false,
        error: 'Ollama service is not running. Please start Ollama first.'
      };
    } else if (error.code === 'ETIMEDOUT') {
      return {
        success: false,
        error: 'Request timeout. The model might be too slow or overloaded.'
      };
    } else if (error.response?.status === 404) {
      return {
        success: false,
        error: `Model '${model}' not found. Please check if the model is installed.`
      };
    }
    
    return {
      success: false,
      error: error.message
    };
  }
}

// Enhanced API endpoint with better error handling and development features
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

    // Allow unlimited prompt length for continuous operation
    if (prompt.length > 100000) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is too long. Maximum 100,000 characters allowed.'
      });
    }

    console.log(`📝 Received prompt (${prompt.length} chars): ${prompt.substring(0, 100)}${prompt.length > 100 ? '...' : ''}`);
    
    // Select the best model based on prompt content
    const modelSelection = selectModel(prompt);
    console.log(`🤖 Selected model: ${modelSelection.info.name} (${modelSelection.info.specialization}) - Score: ${modelSelection.score}`);
    console.log(`📊 Model scores:`, modelSelection.allScores);
    
    // Call Ollama with the selected model
    const result = await callOllama(prompt, modelSelection.model);
    
    if (result.success) {
      const totalDuration = Date.now() - requestStart;
      console.log(`✅ LLM Response (${totalDuration}ms): ${result.response.substring(0, 100)}...`);
      
      // Format response with proper structure (text first, then code)
      const formattedResponse = formatResponse(result.response);
      
      // Return formatted response with model info
      res.json({
        response: formattedResponse,
        model: {
          name: modelSelection.info.name,
          specialization: modelSelection.info.specialization,
          description: modelSelection.info.description,
          score: modelSelection.score
        }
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
    // Check Ollama connection
    const ollamaHealth = await axios.get(`${OLLAMA_BASE_URL}/api/tags`, { timeout: 5000 });
    
    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      ollama_url: OLLAMA_BASE_URL,
      ollama_status: 'connected',
      model: 'fghjmkkk/oneit32b:latest',
      environment: isDevelopment ? 'development' : 'production',
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      ollama_url: OLLAMA_BASE_URL,
      ollama_status: 'disconnected',
      error: 'Ollama service unavailable',
      environment: isDevelopment ? 'development' : 'production'
    });
  }
});

// Enhanced models endpoint with better error handling
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(`${OLLAMA_BASE_URL}/api/tags`, { timeout: 10000 });
    
    // Add model specializations to the response
    const enhancedModels = response.data.models.map(model => ({
      ...model,
      specialization: AVAILABLE_MODELS[model.name]?.specialization || 'general',
      description: AVAILABLE_MODELS[model.name]?.description || 'General purpose AI model',
      keywords: AVAILABLE_MODELS[model.name]?.keywords || []
    }));
    
    res.json({
      success: true,
      models: enhancedModels,
      available_models: AVAILABLE_MODELS,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Models fetch error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Could not fetch models from Ollama',
      details: isDevelopment ? error.message : undefined
    });
  }
});

// Enhanced main page with development features
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Development-only endpoints
if (isDevelopment) {
  // Development info endpoint
  app.get('/api/dev/info', (req, res) => {
    res.json({
      environment: 'development',
      node_version: process.version,
      uptime: process.uptime(),
      memory_usage: process.memoryUsage(),
      model: 'fghjmkkk/oneit32b:latest',
      ollama_url: OLLAMA_BASE_URL,
      features: [
        'Hot reloading',
        'Enhanced logging',
        'Better error handling',
        'Performance monitoring',
        'Development tools'
      ]
    });
  });

  // Performance metrics endpoint
  app.get('/api/dev/metrics', (req, res) => {
    res.json({
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu_usage: process.cpuUsage(),
      timestamp: new Date().toISOString()
    });
  });
}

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
      'POST /api/prompt',
      ...(isDevelopment ? ['GET /api/dev/info', 'GET /api/dev/metrics'] : [])
    ]
  });
});

// Enhanced server startup
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  console.log(`🌐 Public access: http://YOUR_IP:${PORT}`);
  console.log(`📡 Ollama endpoint: ${OLLAMA_BASE_URL}`);
  console.log(`🤖 Default model: fghjmkkk/oneit32b:latest`);
  console.log(`🔧 Environment: ${isDevelopment ? 'DEVELOPMENT' : 'PRODUCTION'}`);
  console.log(`💡 To find your IP: ifconfig | grep "inet " | grep -v 127.0.0.1`);
  
  if (isDevelopment) {
    console.log(`🛠️  Development features enabled:`);
    console.log(`   - Enhanced logging`);
    console.log(`   - Performance monitoring`);
    console.log(`   - Better error handling`);
    console.log(`   - Dev endpoints: /api/dev/info, /api/dev/metrics`);
  }
});
