# 🌐 Frontend Integration Guide for GCP Cloud Run LLM Model

## ✅ **Yes! You WILL Get a Public URL After Deployment**

### **🚀 What Happens After GCP Cloud Run Deployment:**

1. **GCP builds your container** with your LLM model
2. **Deploys to Cloud Run** with auto-scaling
3. **Gives you a public URL** like `https://llm-server-xxx.run.app`
4. **Your LLM model is live globally** and accessible from anywhere

---

## 🔗 **Frontend Connection Process:**

### **Step 1: Get Your URL**
After running `./deploy-cloud-run.sh`, you'll get:
```bash
✅ Cloud Run deployment complete!

🌐 Service Details:
   Service: llm-server
   Region: us-central1
   URL: https://llm-server-xxx.run.app

🧪 Test your LLM model:
   Health: https://llm-server-xxx.run.app/api/health
   Models: https://llm-server-xxx.run.app/api/models
   Prompt: curl -X POST https://llm-server-xxx.run.app/api/prompt -d '{"prompt":"Hello!"}'
```

### **Step 2: Use the URL in Your Frontend**
```javascript
// Your frontend code
const API_URL = 'https://llm-server-xxx.run.app';

// Send prompt to LLM
async function sendPrompt(prompt) {
    const response = await fetch(`${API_URL}/api/prompt`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt })
    });
    
    const data = await response.json();
    return data.response;
}

// Chat with LLM
async function sendChat(message) {
    const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            message: message,
            conversation_id: `chat-${Date.now()}`
        })
    });
    
    const data = await response.json();
    return data.response;
}
```

---

## 📱 **Frontend Framework Examples:**

### **React.js:**
```jsx
import React, { useState } from 'react';

function LLMChat() {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    
    const API_URL = 'https://llm-server-xxx.run.app';
    
    const sendPrompt = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/prompt`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });
            const data = await res.json();
            setResponse(data.response);
        } catch (error) {
            setResponse('Error: ' + error.message);
        }
        setLoading(false);
    };
    
    return (
        <div>
            <input 
                value={prompt} 
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt..."
            />
            <button onClick={sendPrompt} disabled={loading}>
                {loading ? 'Sending...' : 'Send'}
            </button>
            {response && <div>{response}</div>}
        </div>
    );
}
```

### **Vue.js:**
```vue
<template>
  <div>
    <input v-model="prompt" placeholder="Enter your prompt..." />
    <button @click="sendPrompt" :disabled="loading">
      {{ loading ? 'Sending...' : 'Send' }}
    </button>
    <div v-if="response">{{ response }}</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      prompt: '',
      response: '',
      loading: false,
      API_URL: 'https://llm-server-xxx.run.app'
    };
  },
  methods: {
    async sendPrompt() {
      this.loading = true;
      try {
        const res = await fetch(`${this.API_URL}/api/prompt`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: this.prompt })
        });
        const data = await res.json();
        this.response = data.response;
      } catch (error) {
        this.response = 'Error: ' + error.message;
      }
      this.loading = false;
    }
  }
};
</script>
```

### **Angular:**
```typescript
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-llm-chat',
  template: `
    <div>
      <input [(ngModel)]="prompt" placeholder="Enter your prompt..." />
      <button (click)="sendPrompt()" [disabled]="loading">
        {{ loading ? 'Sending...' : 'Send' }}
      </button>
      <div *ngIf="response">{{ response }}</div>
    </div>
  `
})
export class LLMChatComponent {
  prompt = '';
  response = '';
  loading = false;
  private API_URL = 'https://llm-server-xxx.run.app';
  
  constructor(private http: HttpClient) {}
  
  async sendPrompt() {
    this.loading = true;
    try {
      const data = await this.http.post(`${this.API_URL}/api/prompt`, {
        prompt: this.prompt
      }).toPromise();
      this.response = data.response;
    } catch (error) {
      this.response = 'Error: ' + error.message;
    }
    this.loading = false;
  }
}
```

---

## 🔧 **Available API Endpoints:**

### **Health Check:**
```javascript
GET https://llm-server-xxx.run.app/api/health
// Returns: { status: 'OK', model: 'ONEIT 28B', ... }
```

### **List Models:**
```javascript
GET https://llm-server-xxx.run.app/api/models
// Returns: { models: [...], default_model: 'ONEIT 28B', ... }
```

### **Send Prompt:**
```javascript
POST https://llm-server-xxx.run.app/api/prompt
Body: { "prompt": "Your question here" }
// Returns: { response: "AI response", model: {...}, ... }
```

### **Chat Interface:**
```javascript
POST https://llm-server-xxx.run.app/api/chat
Body: { "message": "Hello!", "conversation_id": "chat-001" }
// Returns: { response: "AI response", conversation_id: "chat-001", ... }
```

---

## 🌐 **CORS and Security:**

### **CORS Handling:**
- ✅ **CORS is enabled** in the GCP deployment
- ✅ **No CORS issues** with frontend requests
- ✅ **Works with any domain** (localhost, production, etc.)

### **Security Features:**
- ✅ **HTTPS by default** (secure connections)
- ✅ **Rate limiting** available
- ✅ **Authentication** can be added
- ✅ **IP restrictions** can be configured

---

## 🧪 **Testing Your Integration:**

### **1. Test the URL:**
```bash
# Check if your service is running
curl https://llm-server-xxx.run.app/api/health

# Test with a prompt
curl -X POST https://llm-server-xxx.run.app/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello! How are you?"}'
```

### **2. Test in Browser:**
```javascript
// Open browser console and test
fetch('https://llm-server-xxx.run.app/api/health')
  .then(res => res.json())
  .then(data => console.log('Health:', data));
```

### **3. Test with Frontend:**
- Open `frontend-integration-example.html` in your browser
- Enter your GCP Cloud Run URL
- Test all endpoints
- Verify responses

---

## 🎯 **Benefits for Frontend Integration:**

### **✅ Global Access:**
- Works from anywhere in the world
- Low latency with global deployment
- CDN integration available

### **✅ Auto-Scaling:**
- Handles 1 user or 10,000 users
- No capacity planning needed
- Pay only for usage

### **✅ No Server Management:**
- No server maintenance
- No downtime
- Automatic updates

### **✅ Cost Effective:**
- Pay only when users make requests
- No idle costs
- Scales to zero automatically

---

## 🚀 **Ready to Deploy and Connect!**

**Your workflow:**
1. **Deploy to GCP Cloud Run** → Get public URL
2. **Use URL in frontend** → Connect to LLM model
3. **Test integration** → Verify everything works
4. **Go live** → Your LLM model is accessible globally

**Example URL you'll get:**
```
https://llm-server-abc123.run.app
```

**Use it in your frontend:**
```javascript
const API_URL = 'https://llm-server-abc123.run.app';
// Your LLM model is now accessible from any frontend!
```

**🎉 Your LLM model will be live and accessible from any frontend!** 🌐🤖✨
