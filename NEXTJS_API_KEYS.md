# 🔑 API Keys & Next.js Integration

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Uptime:** 33 minutes
- **Status:** Online
- **Memory:** 46.6mb

## 🌐 **API Endpoints:**

### **Base URLs:**
- **Local Access:** `http://172.20.10.3:8080`
- **Public Access:** `https://dry-walls-switch.loca.lt`

### **API Endpoints:**

#### **1. Health Check**
```bash
GET /api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-28T09:13:32.853Z",
  "ollama_url": "http://localhost:11434"
}
```

#### **2. List Models**
```bash
GET /api/models
```
**Response:**
```json
{
  "models": [
    {
      "name": "fghjmkkk/oneit32b:latest",
      "size": 1234567890,
      "modified_at": "2025-09-28T08:00:00.000Z"
    }
  ]
}
```

#### **3. Send Prompt**
```bash
POST /api/prompt
```
**Request Body:**
```json
{
  "prompt": "Hello, how are you?",
  "model": "fghjmkkk/oneit32b:latest"
}
```
**Response:**
```json
{
  "response": "Hello! I'm doing well, thank you for asking. How can I help you today?",
  "model": "fghjmkkk/oneit32b:latest",
  "timestamp": "2025-09-28T09:13:32.853Z"
}
```

## 📱 **Next.js Integration Code:**

### **1. Environment Variables (.env.local)**
```env
NEXT_PUBLIC_API_BASE_URL=https://dry-walls-switch.loca.lt
# or for local development:
# NEXT_PUBLIC_API_BASE_URL=http://172.20.10.3:8080
```

### **2. API Service (lib/api.js)**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://dry-walls-switch.loca.lt';

export class OllamaAPI {
  static async healthCheck() {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return response.json();
  }

  static async getModels() {
    const response = await fetch(`${API_BASE_URL}/api/models`);
    return response.json();
  }

  static async sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
    const response = await fetch(`${API_BASE_URL}/api/prompt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        model: model
      })
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    return response.json();
  }
}
```

### **3. React Component (components/ChatInterface.jsx)**
```jsx
'use client';

import { useState } from 'react';
import { OllamaAPI } from '@/lib/api';

export default function ChatInterface() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState('fghjmkkk/oneit32b:latest');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      const result = await OllamaAPI.sendPrompt(prompt, model);
      setResponse(result.response);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">🤖 Ollama Chat</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Model:</label>
          <select 
            value={model} 
            onChange={(e) => setModel(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="fghjmkkk/oneit32b:latest">fghjmkkk/oneit32b:latest</option>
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
          disabled={loading || !prompt.trim()}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Send Prompt'}
        </button>
      </form>
      
      {response && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-medium mb-2">Response:</h3>
          <pre className="whitespace-pre-wrap">{response}</pre>
        </div>
      )}
    </div>
  );
}
```

### **4. API Route (app/api/chat/route.js)**
```javascript
import { OllamaAPI } from '@/lib/api';

export async function POST(request) {
  try {
    const { prompt, model } = await request.json();
    
    if (!prompt) {
      return Response.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const result = await OllamaAPI.sendPrompt(prompt, model);
    return Response.json(result);
    
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
```

### **5. Test API Connection**
```javascript
// Test in your Next.js app
const testConnection = async () => {
  try {
    const health = await OllamaAPI.healthCheck();
    console.log('Server Status:', health);
    
    const models = await OllamaAPI.getModels();
    console.log('Available Models:', models);
    
    const response = await OllamaAPI.sendPrompt('Hello, how are you?');
    console.log('AI Response:', response);
    
  } catch (error) {
    console.error('Connection Error:', error);
  }
};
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

### **Stop Server:**
```bash
npm run pm2:stop
```

## ✅ **Ready for Next.js Integration!**

- **Server:** ✅ Running
- **API Endpoints:** ✅ Available
- **Public URL:** ✅ Active
- **Model:** ✅ Ready
- **Documentation:** ✅ Complete

**Your server is ready for Next.js integration!** 🎉

**Public API URL:** `https://dry-walls-switch.loca.lt`
**Local API URL:** `http://172.20.10.3:8080`


