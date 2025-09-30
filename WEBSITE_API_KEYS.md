# 🔑 **Website API Keys & Connection Guide**

## ✅ **Your Cloudflare API is Working!**

### **Server Status:**
- **Cloudflare URL:** ✅ Active and working
- **Server:** ✅ Running and healthy
- **API Endpoints:** ✅ Responding correctly
- **Model:** `fghjmkkk/oneit32b:latest`

## 🌐 **Your Cloudflare API URL:**

### **Public API URL:**
```
https://ashley-tries-shuttle-chen.trycloudflare.com
```

### **Local Network URL:**
```
http://172.20.10.3:8080
```

## 📡 **API Endpoints for Your Website:**

### **1. Health Check**
```bash
GET https://ashley-tries-shuttle-chen.trycloudflare.com/api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-28T12:46:07.291Z",
  "ollama_url": "http://localhost:11434",
  "ollama_status": "connected",
  "model": "fghjmkkk/oneit32b:latest",
  "environment": "development",
  "uptime": 3631.647487875
}
```

### **2. List Models**
```bash
GET https://ashley-tries-shuttle-chen.trycloudflare.com/api/models
```

### **3. Send Prompt (Main API)**
```bash
POST https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt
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

## 🔑 **API Keys for Your Website:**

### **Base URL:**
```
https://ashley-tries-shuttle-chen.trycloudflare.com
```

### **API Endpoints:**
- **Health:** `https://ashley-tries-shuttle-chen.trycloudflare.com/api/health`
- **Models:** `https://ashley-tries-shuttle-chen.trycloudflare.com/api/models`
- **Prompt:** `https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt`

### **Request Format:**
```javascript
// POST request to send prompt
fetch('https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  body: JSON.stringify({
    prompt: 'Your question here'
  })
})
.then(response => response.json())
.then(data => {
  console.log('AI Response:', data.response);
});
```

## 📱 **Website Integration Examples:**

### **1. JavaScript (Vanilla JS):**
```javascript
// API Configuration
const API_BASE_URL = 'https://ashley-tries-shuttle-chen.trycloudflare.com';

// Send prompt to AI
async function sendPrompt(prompt) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/prompt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ prompt })
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const result = await response.json();
    return result.response; // Clean AI response text
  } catch (error) {
    console.error('Error:', error);
    return `Error: ${error.message}`;
  }
}

// Usage example
sendPrompt('Hello, how are you?').then(response => {
  console.log('AI Response:', response);
});
```

### **2. React Component:**
```jsx
import { useState } from 'react';

function ChatInterface() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      const result = await fetch('https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });
      
      if (!result.ok) {
        throw new Error(`API Error: ${result.status}`);
      }
      
      const data = await result.json();
      setResponse(data.response);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>AI Chat Interface</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt here..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !prompt.trim()}>
          {loading ? 'Processing...' : 'Send to AI'}
        </button>
      </form>
      {response && (
        <div>
          <h3>AI Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}
```

### **3. Next.js 15 Integration:**
```javascript
// lib/api.js
const API_BASE_URL = 'https://ashley-tries-shuttle-chen.trycloudflare.com';

export class AIService {
  static async sendPrompt(prompt) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/prompt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ prompt }),
        signal: AbortSignal.timeout(30000)
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const result = await response.json();
      return result.response;
    } catch (error) {
      throw new Error(`Send prompt error: ${error.message}`);
    }
  }
}
```

### **4. PHP Integration:**
```php
<?php
// API Configuration
$api_url = 'https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt';

// Send prompt to AI
function sendPrompt($prompt) {
    global $api_url;
    
    $data = json_encode(['prompt' => $prompt]);
    
    $options = [
        'http' => [
            'header' => "Content-Type: application/json\r\n",
            'method' => 'POST',
            'content' => $data
        ]
    ];
    
    $context = stream_context_create($options);
    $result = file_get_contents($api_url, false, $context);
    
    if ($result === FALSE) {
        return 'Error: API request failed';
    }
    
    $response = json_decode($result, true);
    return $response['response'];
}

// Usage example
$ai_response = sendPrompt('Hello, how are you?');
echo $ai_response;
?>
```

### **5. Python Integration:**
```python
import requests
import json

# API Configuration
API_URL = 'https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt'

def send_prompt(prompt):
    try:
        response = requests.post(
            API_URL,
            headers={
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            json={'prompt': prompt},
            timeout=30
        )
        
        if response.status_code == 200:
            result = response.json()
            return result['response']
        else:
            return f'Error: API returned status {response.status_code}'
    except Exception as e:
        return f'Error: {str(e)}'

# Usage example
ai_response = send_prompt('Hello, how are you?')
print(ai_response)
```

## 🧪 **Test Your API:**

### **1. Test Health Check:**
```bash
curl https://ashley-tries-shuttle-chen.trycloudflare.com/api/health
```

### **2. Test Prompt:**
```bash
curl -X POST https://ashley-tries-shuttle-chen.trycloudflare.com/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, test the API!"}'
```

### **3. Test in Browser:**
```javascript
// Open browser console and run:
fetch('https://ashley-tries-shuttle-chen.trycloudflare.com/api/health')
  .then(response => response.json())
  .then(data => console.log('API Status:', data));
```

## 📋 **API Configuration Summary:**

### **Your API Details:**
- **Base URL:** `https://ashley-tries-shuttle-chen.trycloudflare.com`
- **Model:** `fghjmkkk/oneit32b:latest`
- **Response Format:** Clean AI text only
- **Timeout:** 30 seconds
- **Status:** ✅ Active and working

### **Key Features:**
- ✅ **Cloudflare Tunnel:** Secure and reliable
- ✅ **Clean Response Format:** Only AI text output
- ✅ **Fixed Model:** Always uses `fghjmkkk/oneit32b:latest`
- ✅ **Enhanced Logging:** Request timing and performance
- ✅ **Error Handling:** Detailed error messages
- ✅ **Timeout Protection:** 30-second timeout

## ✅ **Ready for Website Integration!**

- **Server:** ✅ Running and healthy
- **Cloudflare Tunnel:** ✅ Active and secure
- **Public Access:** ✅ Available worldwide
- **API Endpoints:** ✅ Working
- **Website Integration:** ✅ Ready
- **Clean Response Format:** ✅ Active

## 🎉 **Your Website API is Ready!**

**Cloudflare URL:** `https://ashley-tries-shuttle-chen.trycloudflare.com`
**API Status:** ✅ Working
**Model:** `fghjmkkk/oneit32b:latest`
**Response Format:** Clean AI text only

**Your enhanced server is now ready for website integration with complete API keys!** 🌐🚀

