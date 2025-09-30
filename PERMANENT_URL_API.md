# 🔗 **Permanent URL API Documentation**

## ✅ **Permanent URL Created:**

### **URL:** `https://your-permanent-url.ngrok.io`
### **File:** `permanent_url.txt`

## 🚀 **How to Start:**

### **1. Start Permanent Server:**
```bash
./start-permanent-ngrok.sh
```

### **2. Check Current URL:**
```bash
cat permanent_url.txt
```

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

## 🔧 **Features:**

- ✅ **Permanent URL:** Same URL every time
- ✅ **24/7 Operation:** Runs continuously
- ✅ **Auto-restart:** Restarts if server goes down
- ✅ **Monitoring:** Checks every 30 seconds
- ✅ **Logging:** Comprehensive logs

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

## 🎉 **Ready for Permanent Operation!**

Your server now has a **permanent URL** that will:
- ✅ **Stay the same** every time you restart
- ✅ **Run continuously** 24/7
- ✅ **Auto-restart** if anything goes down
- ✅ **Provide stable API** for your website

**To start:** `./start-permanent-ngrok.sh`
**To check URL:** `cat permanent_url.txt`

