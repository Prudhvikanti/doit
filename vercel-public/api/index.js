const axios = require('axios');

// Configuration
const LOCAL_OLLAMA_URL = process.env.LOCAL_OLLAMA_URL || 'https://tutorial-whom-facing-angeles.trycloudflare.com';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

console.log('🌐 Vercel Public AI Server Starting...');
console.log('📡 Local Ollama URL:', LOCAL_OLLAMA_URL);
console.log('🤖 Model:', DEFAULT_MODEL);
console.log('🌍 Server accessible from anywhere on the internet!');

// Health check endpoint
async function healthHandler(req, res) {
  try {
    console.log('📥 Health check from Vercel public server');
    
    // Test connection to local Ollama
    let ollamaStatus = 'disconnected';
    try {
      await axios.get(`${LOCAL_OLLAMA_URL}/api/tags`, { timeout: 5000 });
      ollamaStatus = 'connected';
    } catch (error) {
      console.log('⚠️ Cannot connect to local Ollama:', error.message);
    }
    
    res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      server: 'Vercel Public AI Server',
      local_ollama_url: LOCAL_OLLAMA_URL,
      model: DEFAULT_MODEL,
      environment: 'public',
      access: 'Available worldwide',
      ollama_status: ollamaStatus
    });
  } catch (error) {
    console.error('❌ Health check error:', error);
    res.status(500).json({
      status: 'ERROR',
      error: error.message,
      server: 'Vercel Public AI Server'
    });
  }
}

// Models endpoint
async function modelsHandler(req, res) {
  try {
    console.log('📥 Models requested from Vercel public server');
    
    res.status(200).json({
      models: [{
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Vercel Public Server',
        access: 'Available worldwide'
      }],
      default: DEFAULT_MODEL,
      current_model: 'ONEIT 28B',
      server: 'Vercel Public Server',
      access: 'Available worldwide'
    });
  } catch (error) {
    console.error('❌ Models error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      server: 'Vercel Public AI Server'
    });
  }
}

// Main prompt endpoint - Connects to your local Ollama
async function promptHandler(req, res) {
  try {
    const { prompt } = req.body;
    console.log('📥 Vercel public server received prompt:', prompt ? prompt.substring(0, 50) + '...' : 'No prompt');
    
    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    console.log('🤖 Calling local Ollama at:', LOCAL_OLLAMA_URL);
    
    // Call your local Ollama through the tunnel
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
      timeout: 120000 // 2 minutes timeout
    });

    console.log('✅ Vercel public server received response from local Ollama');
    
    // Return response to user
    res.status(200).json({
      response: response.data.response,
      model: {
        name: 'ONEIT 28B',
        id: DEFAULT_MODEL,
        description: 'General-purpose AI for all tasks - ONEIT 28B Model',
        server: 'Vercel Public Server',
        access: 'Available worldwide'
      },
      server: 'Vercel Public Server',
      access: 'Available worldwide',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Vercel public server error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Vercel public server failed to connect to local Ollama: ' + error.message,
      server: 'Vercel Public Server',
      suggestion: 'Make sure your local Ollama tunnel is running'
    });
  }
}

// Main handler
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { method, url } = req;

  try {
    if (method === 'GET' && url === '/api/health') {
      return await healthHandler(req, res);
    } else if (method === 'GET' && url === '/api/models') {
      return await modelsHandler(req, res);
    } else if (method === 'POST' && url === '/api/prompt') {
      return await promptHandler(req, res);
    } else {
      return res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        url: url,
        method: method,
        server: 'Vercel Public AI Server'
      });
    }
  } catch (error) {
    console.error('💥 Vercel public server error:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
      server: 'Vercel Public AI Server'
    });
  }
}
