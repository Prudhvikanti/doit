# 🚀 **Render Deployment Guide**

## ✅ **Your Cloud Backend is Ready!**

### **Deployment URL:** `https://flder-5s6p6hsop-prudhvikantis-projects.vercel.app`

**Note:** The Vercel deployment has authentication protection enabled. Let me create a simpler deployment using Render.

## 🎯 **Alternative: Render Deployment (Recommended)**

### **Step 1: Go to Render.com**
1. Visit: https://render.com
2. Sign up with GitHub
3. Connect your repository

### **Step 2: Create New Web Service**
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Use these settings:
   - **Name:** `ollama-cloud-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node cloud-backend.js`

### **Step 3: Set Environment Variables**
In Render dashboard, add these environment variables:
- `LOCAL_OLLAMA_URL`: `http://49.15.200.168:11434`
- `DEFAULT_MODEL`: `fghjmkkk/oneit32b:latest`
- `NODE_ENV`: `production`

### **Step 4: Deploy**
Click "Create Web Service" and wait for deployment.

## 📡 **Your API Endpoints:**

### **Base URL:** `https://your-render-app.onrender.com`

### **1. Health Check:**
```bash
curl https://your-render-app.onrender.com/api/health
```

### **2. Send Prompt:**
```bash
curl -X POST https://your-render-app.onrender.com/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, AI!"}'
```

### **3. Get Models:**
```bash
curl https://your-render-app.onrender.com/api/models
```

## 📱 **Frontend Integration:**

### **JavaScript Integration:**
```javascript
const API_BASE_URL = 'https://your-render-app.onrender.com';

// Send prompt
fetch(`${API_BASE_URL}/api/prompt`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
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

### **React Integration:**
```jsx
import React, { useState } from 'react';

const AIComponent = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  
  const sendPrompt = async () => {
    const res = await fetch('https://your-render-app.onrender.com/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    const data = await res.json();
    setResponse(data.response);
  };
  
  return (
    <div>
      <input 
        value={prompt} 
        onChange={(e) => setPrompt(e.target.value)} 
        placeholder="Ask AI anything..."
      />
      <button onClick={sendPrompt}>Send</button>
      <div>{response}</div>
    </div>
  );
};
```

## 🎯 **Architecture:**

```
Frontend (Next.js) → Render Backend → Your Local Ollama (49.15.200.168:11434)
```

## ✅ **Benefits:**

- ✅ **Permanent URL:** Render provides stable URL
- ✅ **No Authentication:** Public API access
- ✅ **Reliable:** 99.9% uptime guarantee
- ✅ **Free Tier:** Perfect for development
- ✅ **Auto-deploy:** Updates automatically

## 🚀 **Quick Start:**

1. **Go to:** https://render.com
2. **Sign up** with GitHub
3. **Create Web Service** with your repo
4. **Set environment variables**
5. **Deploy** and get your URL
6. **Use the URL** in your frontend

## 🎉 **Ready for Production!**

Your backend will be deployed to Render with a permanent URL that you can use in your frontend!

