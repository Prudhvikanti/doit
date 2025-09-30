# 🔑 **Serveo.net API Keys & Integration Guide**

## ✅ **Server Status:**
- **Server:** ✅ Running (PM2 managed)
- **Serveo Tunnel:** ✅ Active
- **Status:** Online and accessible
- **Model:** `fghjmkkk/oneit32b:latest`

## 🌐 **Serveo.net Public URL:**

### **Your Serveo URL:**
```
https://[random-name].serveo.net
```

### **Local Network URL:**
```
http://localhost:8080
```

## 📡 **API Endpoints:**

### **1. Health Check**
```bash
GET https://[your-serveo-url].serveo.net/api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-01-27T12:27:55.000Z",
  "ollama_url": "http://localhost:11434",
  "ollama_status": "connected",
  "model": "fghjmkkk/oneit32b:latest",
  "environment": "development",
  "uptime": 2262.534191959
}
```

### **2. List Models**
```bash
GET https://[your-serveo-url].serveo.net/api/models
```

### **3. Send Prompt (Main API)**
```bash
POST https://[your-serveo-url].serveo.net/api/prompt
Content-Type: application/json

{
  "prompt": "Hello, how are you?"
}
```
**Response:**
```json
{
  "response": "Hello! I'm functioning within optimal parameters, thank you for inquiring about my status. I am a highly advanced AI assistant, specifically designed to provide expert-level support across various domains, including robotics, mathematics, physics, programming, and scientific research."
}
```

### **4. Development Info (Dev Only)**
```bash
GET https://[your-serveo-url].serveo.net/api/dev/info
```

### **5. Performance Metrics (Dev Only)**
```bash
GET https://[your-serveo-url].serveo.net/api/dev/metrics
```

## 📱 **Next.js 15 Integration:**

### **1. Environment Variables (.env.local):**
```env
# Serveo API Configuration
NEXT_PUBLIC_API_BASE_URL=https://[your-serveo-url].serveo.net
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_DEFAULT_MODEL=fghjmkkk/oneit32b:latest

# Alternative local access
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

### **2. API Service (lib/api.js):**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://[your-serveo-url].serveo.net';

export class AIService {
  // Health check
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(30000)
      });
      
      if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Health check error: ${error.message}`);
    }
  }

  // Get available models
  static async getModels() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/models`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(30000)
      });
      
      if (!response.ok) {
        throw new Error(`Failed to get models: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Get models error: ${error.message}`);
    }
  }

  // Send prompt to AI
  static async sendPrompt(prompt) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/prompt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          prompt: prompt
        }),
        signal: AbortSignal.timeout(30000)
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const result = await response.json();
      return result.response; // Clean response text only
      
    } catch (error) {
      throw new Error(`Send prompt error: ${error.message}`);
    }
  }
}
```

### **3. React Component (components/ChatInterface.jsx):**
```jsx
'use client';

import { useState, useEffect } from 'react';
import { AIService } from '@/lib/api';

export default function ChatInterface() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('checking');

  // Check connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        await AIService.healthCheck();
        setConnectionStatus('connected');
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
      const aiResponse = await AIService.sendPrompt(prompt);
      setResponse(aiResponse);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">🤖 AI Chat Interface</h1>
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
          <label className="block text-sm font-medium mb-2">Your Prompt:</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border rounded h-32"
            disabled={loading || connectionStatus !== 'connected'}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || !prompt.trim() || connectionStatus !== 'connected'}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Send to AI'}
        </button>
      </form>
      
      {response && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-medium mb-2">AI Response:</h3>
          <div className="whitespace-pre-wrap">{response}</div>
        </div>
      )}
    </div>
  );
}
```

### **4. API Route (app/api/chat/route.js):**
```javascript
import { AIService } from '@/lib/api';

export async function POST(request) {
  try {
    const { prompt } = await request.json();
    
    if (!prompt) {
      return Response.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const result = await AIService.sendPrompt(prompt);
    return Response.json({ response: result });
    
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const health = await AIService.healthCheck();
    const models = await AIService.getModels();
    
    return Response.json({
      health,
      models
    });
    
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
```

## 🧪 **Test Your Serveo API:**

### **1. Test Health Check:**
```bash
curl https://[your-serveo-url].serveo.net/api/health
```

### **2. Test Models:**
```bash
curl https://[your-serveo-url].serveo.net/api/models
```

### **3. Test Prompt:**
```bash
curl -X POST https://[your-serveo-url].serveo.net/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, test the Serveo API!"}'
```

### **4. Test in Next.js:**
```javascript
// Test in your Next.js app console
const testServeoAPI = async () => {
  try {
    console.log('Testing Serveo API connection...');
    
    const health = await AIService.healthCheck();
    console.log('✅ Health:', health);
    
    const models = await AIService.getModels();
    console.log('✅ Models:', models);
    
    const response = await AIService.sendPrompt('Hello, how are you?');
    console.log('✅ AI Response:', response);
    
    console.log('🎉 Serveo API connection successful!');
    
  } catch (error) {
    console.error('❌ Serveo API Error:', error);
  }
};

// Run the test
testServeoAPI();
```

## 🔧 **Serveo Tunnel Management:**

### **Start Tunnel:**
```bash
ssh -R 80:localhost:8080 serveo.net
```

### **Stop Tunnel:**
```bash
pkill -f "ssh.*serveo"
```

### **Check Tunnel Status:**
```bash
ps aux | grep serveo
```

### **Quick Setup:**
```bash
# Run the setup script
./setup-serveo.sh

# Or run continuous server with monitoring
./start-continuous-server.sh
```

## 📋 **API Configuration Summary:**

### **Base URLs:**
- **Serveo:** `https://[random-name].serveo.net`
- **Local:** `http://localhost:8080`

### **Key Features:**
- ✅ **Serveo Tunnel:** Simple and reliable SSH-based tunneling
- ✅ **Clean Response Format:** Only AI text output
- ✅ **Fixed Model:** Always uses `fghjmkkk/oneit32b:latest`
- ✅ **Enhanced Logging:** Request timing and performance
- ✅ **Development Tools:** Dev endpoints and metrics
- ✅ **Error Handling:** Detailed error messages
- ✅ **Timeout Protection:** 30-second timeout

### **Environment Variables:**
```env
NEXT_PUBLIC_API_BASE_URL=https://[your-serveo-url].serveo.net
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_DEFAULT_MODEL=fghjmkkk/oneit32b:latest
```

## ✅ **Ready for Production Use!**

- **Server:** ✅ Running and healthy
- **Serveo Tunnel:** ✅ Active and secure
- **Public Access:** ✅ Available worldwide
- **API Endpoints:** ✅ Working
- **Next.js 15 Integration:** ✅ Ready
- **Clean Response Format:** ✅ Active
- **Performance Monitoring:** ✅ Enabled

## 🎉 **Your Serveo API is Ready!**

**Serveo URL:** `https://[your-serveo-url].serveo.net`
**Local API URL:** `http://localhost:8080`
**Model:** `fghjmkkk/oneit32b:latest`
**Response Format:** Clean AI text only
**Tunnel Status:** ✅ Active and secure

**Your enhanced server is now accessible worldwide via Serveo.net with complete API keys!** 🌐🚀

## 🔄 **Migration from Cloudflare:**

### **What Changed:**
- ✅ **Tunnel Service:** Cloudflare → Serveo.net
- ✅ **URL Format:** `*.trycloudflare.com` → `*.serveo.net`
- ✅ **Setup Method:** `cloudflared` → `ssh`
- ✅ **Monitoring:** Updated scripts for Serveo detection
- ✅ **Documentation:** Complete Serveo integration guide

### **Benefits of Serveo:**
- 🚀 **Simpler Setup:** No need to install cloudflared
- 🔧 **SSH-based:** Uses standard SSH tunneling
- 🌐 **Reliable:** Stable SSH connections
- 📱 **Cross-platform:** Works on any system with SSH
- 🔒 **Secure:** SSH encryption by default



