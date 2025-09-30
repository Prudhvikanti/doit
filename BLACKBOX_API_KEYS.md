# 🔑 **BlackBox AI API Keys for Next.js Frontend**

## ✅ **Server Status:**
- **BlackBox AI Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Uptime:** 107 minutes
- **Status:** Online
- **Memory:** 22.0mb
- **Health Check:** ✅ Working

## 🌐 **API Access URLs:**

### **Local Network Access:**
```
http://172.20.10.3:8080
```

### **Public Access (Tunnel):**
```
https://wet-pandas-design.loca.lt
```

## 🔑 **API Keys & Configuration:**

### **1. Base API Configuration**
```javascript
// API Configuration
const API_CONFIG = {
  baseURL: 'http://172.20.10.3:8080', // Local network access
  // baseURL: 'https://wet-pandas-design.loca.lt', // Public access
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};
```

### **2. Environment Variables (.env.local)**
```env
# BlackBox AI API Configuration
NEXT_PUBLIC_API_BASE_URL=http://172.20.10.3:8080
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_DEFAULT_MODEL=fghjmkkk/oneit32b:latest

# Alternative public URL (if tunnel is working)
# NEXT_PUBLIC_API_BASE_URL=https://wet-pandas-design.loca.lt
```

## 📡 **API Endpoints:**

### **1. Health Check**
```bash
GET /api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-28T11:19:20.254Z",
  "ollama_url": "http://localhost:11434"
}
```

### **2. List Available Models**
```bash
GET /api/models
```
**Response:**
```json
{
  "success": true,
  "models": [
    {
      "name": "fghjmkkk/oneit32b:latest",
      "size": 1234567890,
      "modified_at": "2025-09-28T08:00:00.000Z"
    }
  ]
}
```

### **3. Send Prompt to BlackBox AI**
```bash
POST /api/prompt
Content-Type: application/json

{
  "prompt": "Hello, how are you?",
  "model": "fghjmkkk/oneit32b:latest"
}
```
**Response:**
```json
{
  "success": true,
  "response": "Hello! I'm doing well, thank you for asking. How can I help you today?",
  "model": "fghjmkkk/oneit32b:latest",
  "timestamp": "2025-09-28T11:19:20.254Z"
}
```

## 📱 **Next.js Integration Code:**

### **1. API Service (lib/blackbox-api.js)**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://172.20.10.3:8080';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000;

export class BlackBoxAPI {
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(API_TIMEOUT)
      });
      
      if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Health check error: ${error.message}`);
    }
  }

  static async getModels() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/models`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(API_TIMEOUT)
      });
      
      if (!response.ok) {
        throw new Error(`Failed to get models: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Get models error: ${error.message}`);
    }
  }

  static async sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/prompt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          prompt: prompt,
          model: model
        }),
        signal: AbortSignal.timeout(API_TIMEOUT)
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Send prompt error: ${error.message}`);
    }
  }
}
```

### **2. React Component (components/BlackBoxChat.jsx)**
```jsx
'use client';

import { useState, useEffect } from 'react';
import { BlackBoxAPI } from '@/lib/blackbox-api';

export default function BlackBoxChat() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState('fghjmkkk/oneit32b:latest');
  const [models, setModels] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('checking');

  // Check connection on component mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await BlackBoxAPI.healthCheck();
        setConnectionStatus('connected');
        
        // Load available models
        const modelsData = await BlackBoxAPI.getModels();
        setModels(modelsData.models || []);
      } catch (error) {
        setConnectionStatus('disconnected');
        console.error('Connection failed:', error);
      }
    };

    checkConnection();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      const result = await BlackBoxAPI.sendPrompt(prompt, model);
      setResponse(result.response);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">🤖 BlackBox AI Chat</h1>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${
            connectionStatus === 'connected' ? 'bg-green-500' : 
            connectionStatus === 'disconnected' ? 'bg-red-500' : 'bg-yellow-500'
          }`}></div>
          <span className="text-sm text-gray-600">
            {connectionStatus === 'connected' ? 'Connected' : 
             connectionStatus === 'disconnected' ? 'Disconnected' : 'Checking...'}
          </span>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Model:</label>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="w-full p-2 border rounded"
            disabled={loading}
          >
            {models.map((m) => (
              <option key={m.name} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Prompt:</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border rounded h-32"
            disabled={loading}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || !prompt.trim() || connectionStatus !== 'connected'}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Send to BlackBox AI'}
        </button>
      </form>
      
      {response && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-medium mb-2">BlackBox AI Response:</h3>
          <pre className="whitespace-pre-wrap">{response}</pre>
        </div>
      )}
    </div>
  );
}
```

### **3. API Route (app/api/blackbox/route.js)**
```javascript
import { BlackBoxAPI } from '@/lib/blackbox-api';

export async function POST(request) {
  try {
    const { prompt, model } = await request.json();
    
    if (!prompt) {
      return Response.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const result = await BlackBoxAPI.sendPrompt(prompt, model);
    return Response.json(result);
    
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const health = await BlackBoxAPI.healthCheck();
    const models = await BlackBoxAPI.getModels();
    
    return Response.json({
      health,
      models
    });
    
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
```

### **4. Test Connection**
```javascript
// Test in your Next.js app console
const testBlackBoxConnection = async () => {
  try {
    console.log('Testing BlackBox AI connection...');
    
    const health = await BlackBoxAPI.healthCheck();
    console.log('✅ Server Status:', health);
    
    const models = await BlackBoxAPI.getModels();
    console.log('✅ Available Models:', models);
    
    const response = await BlackBoxAPI.sendPrompt('Hello, how are you?');
    console.log('✅ BlackBox AI Response:', response);
    
    console.log('🎉 BlackBox AI connection successful!');
    
  } catch (error) {
    console.error('❌ BlackBox AI Connection Error:', error);
  }
};

// Run the test
testBlackBoxConnection();
```

## 🔧 **Server Management:**

### **Check Server Status:**
```bash
npm run pm2:status
```

### **View Server Logs:**
```bash
npm run pm2:logs
```

### **Restart Server:**
```bash
npm run pm2:restart
```

## ✅ **Ready for Next.js Integration!**

- **Server:** ✅ Running
- **API Endpoints:** ✅ Available
- **Local Access:** ✅ Working
- **Model:** ✅ Ready
- **Documentation:** ✅ Complete

**Your BlackBox AI server is ready for Next.js integration!** 🎉

**Local API URL:** `http://172.20.10.3:8080`
**Public API URL:** `https://wet-pandas-design.loca.lt` (if tunnel is working)

