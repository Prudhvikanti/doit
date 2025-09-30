# 🚀 **Next.js Frontend Connection Guide**

## 📋 **Complete Setup Instructions for Connecting Your Backend to Next.js Frontend**

### ✅ **Backend Status:**
- **Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Status:** Online
- **API Endpoints:** ✅ Available

## 🌐 **Step 1: Get Your Backend URLs**

### **Local Network Access:**
```
http://172.20.10.3:8080
```

### **Public Access (Tunnel):**
```
https://some-pugs-sniff.loca.lt
```

## 📱 **Step 2: Create New Next.js Project**

### **Initialize Next.js Project:**
```bash
# Create new Next.js project
npx create-next-app@latest my-ai-frontend
cd my-ai-frontend

# Install additional dependencies
npm install axios
```

### **Project Structure:**
```
my-ai-frontend/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── ChatInterface.jsx
├── lib/
│   └── api.js
├── .env.local
└── package.json
```

## 🔧 **Step 3: Environment Configuration**

### **Create `.env.local` file:**
```env
# Backend API Configuration
NEXT_PUBLIC_API_BASE_URL=http://172.20.10.3:8080
# Alternative: NEXT_PUBLIC_API_BASE_URL=https://some-pugs-sniff.loca.lt

# API Settings
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_DEFAULT_MODEL=fghjmkkk/oneit32b:latest
```

## 📡 **Step 4: Create API Service**

### **Create `lib/api.js`:**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://172.20.10.3:8080';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000;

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

  // Get available models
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

  // Send prompt to AI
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

## 🎨 **Step 5: Create Chat Interface Component**

### **Create `components/ChatInterface.jsx`:**
```jsx
'use client';

import { useState, useEffect } from 'react';
import { AIService } from '@/lib/api';

export default function ChatInterface() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState('fghjmkkk/oneit32b:latest');
  const [models, setModels] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('checking');
  const [chatHistory, setChatHistory] = useState([]);

  // Check connection and load models on mount
  useEffect(() => {
    const initializeConnection = async () => {
      try {
        // Check health
        await AIService.healthCheck();
        setConnectionStatus('connected');
        
        // Load available models
        const modelsData = await AIService.getModels();
        setModels(modelsData.models || []);
      } catch (error) {
        setConnectionStatus('disconnected');
        console.error('Connection failed:', error);
      }
    };

    initializeConnection();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      const result = await AIService.sendPrompt(prompt, model);
      setResponse(result.response);
      
      // Add to chat history
      setChatHistory(prev => [...prev, {
        id: Date.now(),
        prompt: prompt,
        response: result.response,
        timestamp: new Date().toISOString()
      }]);
      
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setChatHistory([]);
    setResponse('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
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

      {/* Model Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">AI Model:</label>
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

      {/* Chat History */}
      {chatHistory.length > 0 && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium">Chat History</h3>
            <button
              onClick={clearChat}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Clear Chat
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto border rounded p-4 bg-gray-50">
            {chatHistory.map((chat) => (
              <div key={chat.id} className="mb-4">
                <div className="bg-blue-100 p-2 rounded mb-2">
                  <strong>You:</strong> {chat.prompt}
                </div>
                <div className="bg-green-100 p-2 rounded">
                  <strong>AI:</strong> {chat.response}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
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
      
      {/* Current Response */}
      {response && (
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-medium mb-2">AI Response:</h3>
          <pre className="whitespace-pre-wrap">{response}</pre>
        </div>
      )}
    </div>
  );
}
```

## 🔌 **Step 6: Create API Route (Optional)**

### **Create `app/api/chat/route.js`:**
```javascript
import { AIService } from '@/lib/api';

export async function POST(request) {
  try {
    const { prompt, model } = await request.json();
    
    if (!prompt) {
      return Response.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const result = await AIService.sendPrompt(prompt, model);
    return Response.json(result);
    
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

## 🎯 **Step 7: Update Main Page**

### **Update `app/page.js`:**
```jsx
import ChatInterface from '@/components/ChatInterface';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <ChatInterface />
    </main>
  );
}
```

## 🧪 **Step 8: Test Connection**

### **Create `components/ConnectionTest.jsx`:**
```jsx
'use client';

import { useState } from 'react';
import { AIService } from '@/lib/api';

export default function ConnectionTest() {
  const [testResult, setTestResult] = useState('');
  const [testing, setTesting] = useState(false);

  const runTest = async () => {
    setTesting(true);
    setTestResult('');

    try {
      console.log('Testing connection...');
      
      // Test health
      const health = await AIService.healthCheck();
      console.log('✅ Health:', health);
      
      // Test models
      const models = await AIService.getModels();
      console.log('✅ Models:', models);
      
      // Test prompt
      const response = await AIService.sendPrompt('Hello, how are you?');
      console.log('✅ Response:', response);
      
      setTestResult('✅ All tests passed! Connection successful.');
      
    } catch (error) {
      console.error('❌ Test failed:', error);
      setTestResult(`❌ Test failed: ${error.message}`);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="p-4 border rounded">
      <h3 className="text-lg font-medium mb-2">Connection Test</h3>
      <button
        onClick={runTest}
        disabled={testing}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
      >
        {testing ? 'Testing...' : 'Test Connection'}
      </button>
      {testResult && (
        <div className="mt-2 p-2 bg-gray-100 rounded">
          {testResult}
        </div>
      )}
    </div>
  );
}
```

## 🚀 **Step 9: Run Your Frontend**

### **Start Development Server:**
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### **Access Your Frontend:**
```
http://localhost:3000
```

## 🔧 **Step 10: Production Deployment**

### **Build for Production:**
```bash
# Build the project
npm run build

# Start production server
npm start
```

### **Environment Variables for Production:**
```env
# Production API Configuration
NEXT_PUBLIC_API_BASE_URL=https://your-production-api.com
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_DEFAULT_MODEL=fghjmkkk/oneit32b:latest
```

## 📋 **Step 11: Troubleshooting**

### **Common Issues:**

1. **Connection Failed:**
   - Check if backend server is running
   - Verify API URL in environment variables
   - Check network connectivity

2. **CORS Issues:**
   - Backend already has CORS enabled
   - Check if API URL is correct

3. **Timeout Issues:**
   - Increase timeout in environment variables
   - Check backend server performance

### **Debug Commands:**
```bash
# Check backend status
curl http://172.20.10.3:8080/api/health

# Test API endpoint
curl -X POST http://172.20.10.3:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello", "model": "fghjmkkk/oneit32b:latest"}'
```

## ✅ **Complete Setup Checklist:**

- [ ] Backend server running
- [ ] Next.js project created
- [ ] Environment variables configured
- [ ] API service created
- [ ] Chat interface component created
- [ ] Main page updated
- [ ] Connection test passed
- [ ] Frontend running on localhost:3000

## 🎉 **Your Next.js Frontend is Ready!**

**Backend API URL:** `http://172.20.10.3:8080`
**Frontend URL:** `http://localhost:3000`

**Your AI-powered Next.js frontend is now connected to your backend!** 🚀

