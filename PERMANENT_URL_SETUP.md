# 🔗 **Permanent URL Setup Guide**

## ✅ **Permanent URL Solution Created!**

### **What You Get:**
- ✅ **Permanent URL:** Same URL every time you restart
- ✅ **24/7 Operation:** Runs continuously
- ✅ **Auto-restart:** Restarts if server goes down
- ✅ **Stable API:** Perfect for your website

## 🔧 **Setup Steps:**

### **Step 1: Get Ngrok Authentication**
```bash
# Go to: https://dashboard.ngrok.com/get-started/your-authtoken
# Sign up for a free account
# Copy your authtoken
```

### **Step 2: Authenticate Ngrok**
```bash
# Replace YOUR_TOKEN with your actual token
ngrok config add-authtoken YOUR_TOKEN
```

### **Step 3: Start Permanent Server**
```bash
./start-permanent-ngrok.sh
```

## 🚀 **How It Works:**

### **1. Permanent URL Creation:**
- Creates a **permanent subdomain** like `ollama-server-123456.ngrok.io`
- **Same URL every time** you restart
- **No more random URLs** that change

### **2. Continuous Operation:**
- **Monitors every 30 seconds** for server health
- **Auto-restarts** if anything goes down
- **Maintains same URL** across restarts

### **3. Stable API:**
- **Permanent endpoint** for your website
- **No need to update URLs** in your frontend
- **Reliable service** 24/7

## 📡 **API Endpoints:**

### **Base URL:** `https://your-permanent-url.ngrok.io`

### **1. Health Check:**
```bash
curl https://your-permanent-url.ngrok.io/api/health
```

### **2. Send Prompt:**
```bash
curl -X POST https://your-permanent-url.ngrok.io/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, AI!"}'
```

### **3. Get Models:**
```bash
curl https://your-permanent-url.ngrok.io/api/models
```

## 📱 **For Your Website:**

### **JavaScript Integration:**
```javascript
const API_BASE_URL = 'https://your-permanent-url.ngrok.io';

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
    const res = await fetch('https://your-permanent-url.ngrok.io/api/prompt', {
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
  
  const response = await fetch('https://your-permanent-url.ngrok.io/api/prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  
  const data = await response.json();
  res.json(data);
}
```

## 🔄 **Continuous Operation:**

### **What the Script Does:**
1. **Starts Express server** using PM2
2. **Creates permanent Ngrok tunnel** with stable subdomain
3. **Saves permanent URL** to `permanent_url.txt`
4. **Monitors every 30 seconds** for:
   - Server status
   - Tunnel status
   - URL availability
5. **Automatically restarts** if anything goes down
6. **Maintains same URL** across all restarts

## 📊 **Files Created:**

### **Scripts:**
- `setup-permanent-ngrok.sh` - Setup script
- `start-permanent-ngrok.sh` - Permanent server script
- `ngrok.yml` - Ngrok configuration

### **Documentation:**
- `PERMANENT_URL_API.md` - API documentation
- `PERMANENT_URL_SETUP.md` - This guide

### **Runtime Files:**
- `permanent_url.txt` - Your permanent URL
- `ngrok.log` - Ngrok tunnel logs

## 🎯 **Key Benefits:**

### **1. Permanent URL:**
- ✅ **Same URL every time** you restart
- ✅ **No more random URLs** that change
- ✅ **Stable endpoint** for your website

### **2. 24/7 Operation:**
- ✅ **Runs continuously** without interruption
- ✅ **Auto-restart** if anything goes down
- ✅ **Reliable service** for production use

### **3. Easy Integration:**
- ✅ **Simple API** for your website
- ✅ **No URL updates** needed in frontend
- ✅ **Stable connection** for users

## 🚀 **Quick Start:**

### **1. Authenticate Ngrok:**
```bash
# Get token from: https://dashboard.ngrok.com/get-started/your-authtoken
ngrok config add-authtoken YOUR_TOKEN
```

### **2. Start Permanent Server:**
```bash
./start-permanent-ngrok.sh
```

### **3. Get Your Permanent URL:**
```bash
cat permanent_url.txt
```

### **4. Use in Your Website:**
```javascript
const API_BASE_URL = 'https://your-permanent-url.ngrok.io';
```

## 🎉 **Ready for Permanent Operation!**

**Your server will now have a permanent URL that:**
- ✅ **Stays the same** every time you restart
- ✅ **Runs continuously** 24/7
- ✅ **Auto-restarts** if anything goes down
- ✅ **Provides stable API** for your website

**To start:** `./start-permanent-ngrok.sh`
**To check URL:** `cat permanent_url.txt`
**To stop:** `pkill -f ngrok && npm run pm2:stop`

