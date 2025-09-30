# 🚀 Next.js API Integration Guide

## 📡 **API Configuration for Next.js**

### **🌐 Public URLs Available:**
- `https://ripe-jeans-learn.loca.lt`
- `https://dace38e64e1e2958.loca.lt`
- `https://2bb9af9b3462.loca.lt`
- `https://e1ff422db1ed.loca.lt`

**Note:** Use any of these URLs. If one doesn't work, try another.

---

## 🔑 **API Configuration**

### **Base URL:**
```javascript
const API_BASE_URL = 'https://ripe-jeans-learn.loca.lt';
```

### **No API Key Required** ✅
Your server doesn't use API keys - it's open for public access.

---

## 📡 **API Endpoints**

### **1. Health Check**
```javascript
GET https://ripe-jeans-learn.loca.lt/api/health
```

### **2. Get Available Models**
```javascript
GET https://ripe-jeans-learn.loca.lt/api/models
```

### **3. Send Prompt to LLM** ⭐ **MAIN ENDPOINT**
```javascript
POST https://ripe-jeans-learn.loca.lt/api/prompt
```

---

## 💻 **Next.js Integration Code**

### **1. API Utility Functions**

Create `utils/llm-api.js`:

```javascript
const API_BASE_URL = 'https://ripe-jeans-learn.loca.lt';

// Send prompt to LLM
export async function sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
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

    const data = await response.json();
    
    if (data.success) {
      return {
        success: true,
        response: data.response,
        timestamp: data.timestamp
      };
    } else {
      return {
        success: false,
        error: data.error
      };
    }
  } catch (error) {
    return {
      success: false,
      error: `Network error: ${error.message}`
    };
  }
}

// Get available models
export async function getModels() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/models`);
    const data = await response.json();
    
    if (data.success) {
      return data.models;
    } else {
      return [];
    }
  } catch (error) {
    console.error('Error fetching models:', error);
    return [];
  }
}

// Check server health
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    const data = await response.json();
    return data.status === 'OK';
  } catch (error) {
    return false;
  }
}
```

### **2. React Component**

Create `components/LLMChat.jsx`:

```jsx
import React, { useState, useEffect } from 'react';
import { sendPrompt, getModels, checkHealth } from '../utils/llm-api';

export default function LLMChat() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('fghjmkkk/oneit32b:latest');
  const [serverStatus, setServerStatus] = useState(false);

  useEffect(() => {
    loadModels();
    checkServerHealth();
  }, []);

  const loadModels = async () => {
    const availableModels = await getModels();
    setModels(availableModels);
    if (availableModels.length > 0) {
      setSelectedModel(availableModels[0].name);
    }
  };

  const checkServerHealth = async () => {
    const isHealthy = await checkHealth();
    setServerStatus(isHealthy);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setLoading(true);
    setOutput('');

    const result = await sendPrompt(input, selectedModel);
    
    if (result.success) {
      setOutput(result.response);
    } else {
      setOutput(`Error: ${result.error}`);
    }
    
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🤖 LLM Chat Interface</h1>
      
      {/* Server Status */}
      <div className={`p-4 mb-6 rounded-lg ${
        serverStatus ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        Server Status: {serverStatus ? '✅ Connected' : '❌ Disconnected'}
      </div>

      {/* Model Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Model:</label>
        <select 
          value={selectedModel} 
          onChange={(e) => setSelectedModel(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {models.map((model) => (
            <option key={model.name} value={model.name}>
              {model.name}
            </option>
          ))}
        </select>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Your Prompt:</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical"
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={loading || !serverStatus}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
            loading || !serverStatus
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white`}
        >
          {loading ? '⏳ Processing...' : '🚀 Send to LLM'}
        </button>
      </form>

      {/* Output */}
      {output && (
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-3">🤖 AI Response:</h3>
          <div className="whitespace-pre-wrap text-gray-800">
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
```

### **3. Next.js API Route (Optional)**

Create `pages/api/llm.js` or `app/api/llm/route.js`:

```javascript
// pages/api/llm.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { prompt, model } = req.body;
    
    const response = await fetch('https://ripe-jeans-learn.loca.lt/api/prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        model: model || 'fghjmkkk/oneit32b:latest'
      })
    });

    const data = await response.json();
    
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
}
```

### **4. Usage in Page**

Create `pages/chat.js` or `app/chat/page.js`:

```jsx
import LLMChat from '../components/LLMChat';

export default function ChatPage() {
  return (
    <div>
      <LLMChat />
    </div>
  );
}
```

---

## 🧪 **Testing Your Integration**

### **Test Health:**
```bash
curl https://ripe-jeans-learn.loca.lt/api/health
```

### **Test Models:**
```bash
curl https://ripe-jeans-learn.loca.lt/api/models
```

### **Test Prompt:**
```bash
curl -X POST https://ripe-jeans-learn.loca.lt/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello from Next.js!", "model": "fghjmkkk/oneit32b:latest"}'
```

---

## 📝 **Request/Response Format**

### **Request:**
```json
{
  "prompt": "Your message here",
  "model": "fghjmkkk/oneit32b:latest"
}
```

### **Response:**
```json
{
  "success": true,
  "prompt": "Your message here",
  "response": "AI response from the model",
  "model": "fghjmkkk/oneit32b:latest",
  "timestamp": "2025-09-28T07:45:30.457Z"
}
```

---

## ⚠️ **Important Notes:**

1. **No API Key Required** - Your server is open for public access
2. **Response Time** - LLM responses take 1-3 minutes (normal)
3. **Multiple URLs** - If one URL doesn't work, try another
4. **Model** - Using `fghjmkkk/oneit32b:latest`

---

## 🎉 **Ready to Use!**

Your Next.js app can now connect to the LLM server using any of the provided URLs. No API key needed - just use the endpoints above!


