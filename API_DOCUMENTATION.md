# 🚀 Ollama Express Server - API Documentation

## 📡 Server Details

### **Base URL:**
```
http://172.20.10.3:8080
```

### **Server Status:**
- ✅ **Status:** Online and Running
- ✅ **Process ID:** 97233
- ✅ **Uptime:** 2+ minutes
- ✅ **Memory Usage:** 27.3mb
- ✅ **Auto-restart:** Enabled
- ✅ **Request Logging:** Active

---

## 🔗 API Endpoints

### 1. **Health Check**
**Endpoint:** `GET /api/health`
**Purpose:** Check if server is running and Ollama is connected

**Request:**
```bash
curl -X GET http://172.20.10.3:8080/api/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-28T06:21:35.093Z",
  "ollama_url": "http://localhost:11434"
}
```

---

### 2. **Get Available Models**
**Endpoint:** `GET /api/models`
**Purpose:** Get list of available Ollama models

**Request:**
```bash
curl -X GET http://172.20.10.3:8080/api/models
```

**Response:**
```json
{
  "success": true,
  "models": [
    {
      "name": "llama2",
      "model": "llama2:latest",
      "size": 3825819519,
      "digest": "sha256:...",
      "details": {
        "parent_model": "",
        "format": "gguf",
        "family": "llama",
        "families": ["llama"],
        "parameter_size": "7B",
        "quantization_level": "Q4_0"
      }
    }
  ]
}
```

---

### 3. **Send Prompt to LLM** ⭐ **MAIN ENDPOINT**
**Endpoint:** `POST /api/prompt`
**Purpose:** Send a prompt to the LLM and get AI response

**Request:**
```bash
curl -X POST http://172.20.10.3:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Hello, how are you?",
    "model": "llama2"
  }'
```

**Request Body:**
```json
{
  "prompt": "Your prompt here",
  "model": "llama2"  // optional, defaults to llama2
}
```

**Response:**
```json
{
  "success": true,
  "prompt": "Hello, how are you?",
  "response": "Hello! I'm doing well, thank you for asking. How can I help you today?",
  "model": "llama2",
  "timestamp": "2025-09-28T06:21:35.093Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## 💻 Frontend Integration Examples

### **JavaScript/Fetch API:**
```javascript
// Send prompt to LLM
async function sendPrompt(prompt, model = 'llama2') {
  try {
    const response = await fetch('http://172.20.10.3:8080/api/prompt', {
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
      console.log('LLM Response:', data.response);
      return data.response;
    } else {
      console.error('Error:', data.error);
      return null;
    }
  } catch (error) {
    console.error('Network error:', error);
    return null;
  }
}

// Usage
sendPrompt("What is the capital of France?")
  .then(response => {
    if (response) {
      console.log("Answer:", response);
    }
  });
```

### **React Example:**
```jsx
import React, { useState } from 'react';

function LLMInterface() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const sendPrompt = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://172.20.10.3:8080/api/prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, model: 'llama2' })
      });
      
      const data = await res.json();
      if (data.success) {
        setResponse(data.response);
      } else {
        setResponse('Error: ' + data.error);
      }
    } catch (error) {
      setResponse('Network error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <textarea 
        value={prompt} 
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt..."
      />
      <button onClick={sendPrompt} disabled={loading}>
        {loading ? 'Processing...' : 'Send to LLM'}
      </button>
      {response && <div>{response}</div>}
    </div>
  );
}
```

### **Python Example:**
```python
import requests
import json

def send_prompt(prompt, model="llama2"):
    url = "http://172.20.10.3:8080/api/prompt"
    data = {
        "prompt": prompt,
        "model": model
    }
    
    try:
        response = requests.post(url, json=data)
        result = response.json()
        
        if result.get("success"):
            return result["response"]
        else:
            return f"Error: {result.get('error')}"
    except Exception as e:
        return f"Network error: {str(e)}"

# Usage
response = send_prompt("What is machine learning?")
print(response)
```

---

## 🔧 Server Management Commands

### **Check Server Status:**
```bash
cd /Users/prudhvi1/flder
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

---

## 📊 Request/Response Flow

1. **Frontend sends POST request** to `/api/prompt`
2. **Server logs the request** (visible in PM2 logs)
3. **Server forwards prompt** to Ollama LLM
4. **Ollama processes** the prompt
5. **Server receives response** from Ollama
6. **Server returns JSON** to frontend
7. **Frontend displays** the AI response

---

## 🚨 Error Handling

### **Common Errors:**
- **Ollama not running:** Server returns error if Ollama is not accessible
- **Model not found:** Check available models with `/api/models`
- **Network issues:** Check server status with `/api/health`

### **Troubleshooting:**
1. Check server status: `npm run pm2:status`
2. Check server logs: `npm run pm2:logs`
3. Test health endpoint: `curl http://172.20.10.3:8080/api/health`
4. Restart if needed: `npm run pm2:restart`

---

## 🌐 Network Access

### **Local Access:**
- `http://localhost:8080`

### **Public Access (Same Network):**
- `http://172.20.10.3:8080`

### **External Access (Optional):**
- Port forwarding: Forward port 8080 on your router
- ngrok: `ngrok http 8080`
- Cloud deployment: Deploy to AWS, DigitalOcean, etc.

---

## 📝 Example API Calls

### **Test Health:**
```bash
curl http://172.20.10.3:8080/api/health
```

### **Get Models:**
```bash
curl http://172.20.10.3:8080/api/models
```

### **Send Prompt:**
```bash
curl -X POST http://172.20.10.3:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello world!", "model": "llama2"}'
```

---

## ✅ Server is Ready!

Your server is running and ready to receive requests from your frontend. Use the base URL `http://172.20.10.3:8080` and the API endpoints above to integrate with your frontend application.



