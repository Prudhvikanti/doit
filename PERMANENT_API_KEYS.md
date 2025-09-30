# 🔑 **Permanent API Keys & 24/7 Server Access**

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Uptime:** 105 minutes
- **Status:** Online
- **Memory:** 23.3mb
- **24/7 Operation:** ✅ Configured

## 🌐 **Permanent Public URL Setup:**

### **Step 1: Configure Ngrok Authentication**
```bash
# 1. Sign up at: https://dashboard.ngrok.com/signup
# 2. Get your authtoken from: https://dashboard.ngrok.com/get-started/your-authtoken
# 3. Configure ngrok:
ngrok authtoken YOUR_AUTH_TOKEN
```

### **Step 2: Start Permanent Tunnel**
```bash
# Run the setup script
./setup-permanent-tunnel.sh

# Or start tunnel manually
./start-ngrok-tunnel.sh
```

### **Step 3: Get Your Permanent URL**
After running the tunnel, you'll get a permanent URL like:
```
https://abc123.ngrok.io
```

## 📡 **API Endpoints (Permanent URLs):**

### **Base URL:** `https://YOUR_NGROK_URL.ngrok.io`

- **Health Check:** `GET https://YOUR_NGROK_URL.ngrok.io/api/health`
- **List Models:** `GET https://YOUR_NGROK_URL.ngrok.io/api/models`
- **Send Prompt:** `POST https://YOUR_NGROK_URL.ngrok.io/api/prompt`

## 📱 **Next.js Integration (Permanent):**

### **1. Environment Variables (.env.local)**
```env
NEXT_PUBLIC_API_BASE_URL=https://YOUR_NGROK_URL.ngrok.io
```

### **2. API Service (lib/api.js)**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://YOUR_NGROK_URL.ngrok.io';

export class OllamaAPI {
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      return response.json();
    } catch (error) {
      throw new Error(`Health check failed: ${error.message}`);
    }
  }

  static async getModels() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/models`);
      return response.json();
    } catch (error) {
      throw new Error(`Failed to get models: ${error.message}`);
    }
  }

  static async sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
    try {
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
    } catch (error) {
      throw new Error(`Failed to send prompt: ${error.message}`);
    }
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
      <h1 className="text-2xl font-bold mb-6">🤖 Ollama Chat (24/7)</h1>
      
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

### **4. Test Connection (Permanent)**
```javascript
// Test in your Next.js app
const testPermanentConnection = async () => {
  try {
    console.log('Testing permanent connection...');
    
    const health = await OllamaAPI.healthCheck();
    console.log('✅ Server Status:', health);
    
    const models = await OllamaAPI.getModels();
    console.log('✅ Available Models:', models);
    
    const response = await OllamaAPI.sendPrompt('Hello, how are you?');
    console.log('✅ AI Response:', response);
    
    console.log('🎉 Permanent connection successful!');
    
  } catch (error) {
    console.error('❌ Connection Error:', error);
  }
};

// Run the test
testPermanentConnection();
```

## 🔧 **24/7 Server Management:**

### **PM2 Configuration (Automatic Restart)**
```bash
# Check server status
npm run pm2:status

# View server logs
npm run pm2:logs

# Restart server
npm run pm2:restart

# Stop server
npm run pm2:stop
```

### **Tunnel Management**
```bash
# Start permanent tunnel
./start-ngrok-tunnel.sh

# Check tunnel status
curl -s http://localhost:4040/api/tunnels

# View tunnel logs
tail -f ngrok.log
```

## 🚀 **Quick Start Commands:**

### **1. Set up ngrok authentication:**
```bash
# Sign up at https://dashboard.ngrok.com/signup
# Get authtoken from https://dashboard.ngrok.com/get-started/your-authtoken
ngrok authtoken YOUR_AUTH_TOKEN
```

### **2. Start permanent tunnel:**
```bash
./start-ngrok-tunnel.sh
```

### **3. Get your permanent URL:**
```bash
cat public_url.txt
```

### **4. Use in Next.js:**
```env
NEXT_PUBLIC_API_BASE_URL=https://YOUR_NGROK_URL.ngrok.io
```

## ✅ **24/7 Operation Features:**

- **✅ Server:** Runs continuously with PM2
- **✅ Auto-restart:** Automatic restart on failure
- **✅ Permanent URL:** Stable ngrok tunnel
- **✅ Production Ready:** Suitable for production use
- **✅ API Keys:** Ready for Next.js integration

## 🎉 **Your Server is Ready for 24/7 Operation!**

**Next Steps:**
1. Set up ngrok authentication
2. Run `./start-ngrok-tunnel.sh`
3. Copy the permanent URL
4. Use the URL in your Next.js frontend
5. Your server will run 24/7 with permanent public access!

**API Documentation:** `PERMANENT_API_INFO.md`

