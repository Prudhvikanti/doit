# ☁️ **Cloud Deployment Guide - Permanent URL Architecture**

## 🎯 **Your Architecture:**

```
Frontend (Next.js) → Cloud Backend (Vercel/Railway/Render) → Local Ollama (Your Machine)
```

## ✅ **Benefits of This Architecture:**

- ✅ **Permanent URL:** Cloud platform provides stable URL
- ✅ **No Tunneling:** No need for ngrok or cloudflared
- ✅ **Reliable:** Cloud platform handles uptime
- ✅ **Scalable:** Can handle multiple users
- ✅ **Secure:** Your local machine stays private

## 🚀 **Deployment Options:**

### **Option 1: Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod
```

### **Option 2: Railway**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy to Railway
railway login
railway init
railway up
```

### **Option 3: Render**
```bash
# Connect your GitHub repo to Render
# Render will auto-deploy from your repo
```

## 📁 **Files Created for Cloud Deployment:**

### **1. Cloud Backend (`cloud-backend.js`):**
- ✅ **Express server** optimized for cloud deployment
- ✅ **CORS enabled** for all origins
- ✅ **Local Ollama connection** via your machine's IP
- ✅ **Error handling** for cloud environment
- ✅ **Health checks** for cloud monitoring

### **2. Vercel Configuration (`vercel.json`):**
- ✅ **Node.js runtime** configuration
- ✅ **Environment variables** setup
- ✅ **Route handling** for all endpoints

### **3. Railway Configuration (`railway.json`):**
- ✅ **Nixpacks builder** for Node.js
- ✅ **Health check** configuration
- ✅ **Restart policy** for reliability

### **4. Render Configuration (`render.yaml`):**
- ✅ **Web service** configuration
- ✅ **Environment variables** setup
- ✅ **Build and start commands**

## 🔧 **Setup Steps:**

### **Step 1: Prepare Your Local Machine**
```bash
# Make sure Ollama is running
ollama serve

# Check if Ollama is accessible
curl http://localhost:11434/api/tags
```

### **Step 2: Get Your Public IP**
```bash
# Get your public IP address
curl ifconfig.me
# Note this IP - you'll need it for the cloud backend
```

### **Step 3: Deploy to Cloud Platform**

#### **Vercel Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod

# Set environment variables
vercel env add LOCAL_OLLAMA_URL
# Enter: http://YOUR_PUBLIC_IP:11434

vercel env add DEFAULT_MODEL
# Enter: fghjmkkk/oneit32b:latest
```

#### **Railway Deployment:**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up

# Set environment variables
railway variables set LOCAL_OLLAMA_URL=http://YOUR_PUBLIC_IP:11434
railway variables set DEFAULT_MODEL=fghjmkkk/oneit32b:latest
```

#### **Render Deployment:**
1. Connect your GitHub repo to Render
2. Set environment variables in Render dashboard:
   - `LOCAL_OLLAMA_URL`: `http://YOUR_PUBLIC_IP:11434`
   - `DEFAULT_MODEL`: `fghjmkkk/oneit32b:latest`

## 📡 **API Endpoints:**

### **Base URL:** `https://your-deployment-url.com`

### **1. Health Check:**
```bash
curl https://your-deployment-url.com/api/health
```

### **2. Send Prompt:**
```bash
curl -X POST https://your-deployment-url.com/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, AI!"}'
```

### **3. Get Models:**
```bash
curl https://your-deployment-url.com/api/models
```

## 📱 **Frontend Integration:**

### **JavaScript Integration:**
```javascript
const API_BASE_URL = 'https://your-deployment-url.com';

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
    const res = await fetch('https://your-deployment-url.com/api/prompt', {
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

### **Next.js Integration:**
```javascript
// pages/api/ai.js
export default async function handler(req, res) {
  const { prompt } = req.body;
  
  const response = await fetch('https://your-deployment-url.com/api/prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  
  const data = await response.json();
  res.json(data);
}
```

## 🔒 **Security Considerations:**

### **1. Firewall Configuration:**
```bash
# Allow Ollama port (11434) through firewall
sudo ufw allow 11434
```

### **2. IP Whitelisting (Optional):**
```bash
# Restrict Ollama access to cloud platform IP only
# Check your cloud platform's IP ranges
```

### **3. Authentication (Optional):**
```javascript
// Add API key authentication
const API_KEY = process.env.API_KEY;

app.use('/api', (req, res, next) => {
  if (req.headers['x-api-key'] !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
});
```

## 🎯 **Architecture Benefits:**

### **1. Permanent URL:**
- ✅ **Cloud platform** provides stable URL
- ✅ **No tunneling** required
- ✅ **Professional** deployment

### **2. Reliability:**
- ✅ **Cloud uptime** guarantees
- ✅ **Auto-scaling** capabilities
- ✅ **Load balancing** built-in

### **3. Security:**
- ✅ **Your machine** stays private
- ✅ **Cloud security** features
- ✅ **HTTPS** by default

### **4. Performance:**
- ✅ **Global CDN** for fast access
- ✅ **Edge computing** capabilities
- ✅ **Optimized** for production

## 🚀 **Quick Start:**

### **1. Deploy to Vercel:**
```bash
npm i -g vercel
vercel login
vercel --prod
```

### **2. Set Environment Variables:**
```bash
vercel env add LOCAL_OLLAMA_URL
# Enter: http://YOUR_PUBLIC_IP:11434
```

### **3. Get Your Permanent URL:**
```bash
vercel ls
# Copy the production URL
```

### **4. Test Your API:**
```bash
curl https://your-vercel-url.vercel.app/api/health
```

## 🎉 **Ready for Production!**

**Your architecture will be:**
- ✅ **Frontend** → **Cloud Backend** → **Local Ollama**
- ✅ **Permanent URL** from cloud platform
- ✅ **Reliable** and **scalable**
- ✅ **Professional** deployment

**To deploy:** Choose Vercel, Railway, or Render
**To get URL:** Use the cloud platform's provided URL
**To integrate:** Use the cloud URL in your frontend

