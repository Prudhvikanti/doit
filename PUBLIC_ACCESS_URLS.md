# 🌐 Public Access URLs - Anyone Can Access!

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Local IP:** `172.20.10.3:8080`
- **Localhost:** `http://localhost:8080`

## 🌍 **Public Access URLs (Anyone Can Use):**

### **Current Active Public URL:**
**`https://light-ears-mix.loca.lt`**

### **Previous Generated URLs:**
- `https://shaky-toys-return.loca.lt`
- `https://eleven-radios-matter.loca.lt`

## 🤖 **Model Information:**
- **Model Name:** `fghjmkkk/oneit32b:latest`
- **Model Type:** OneIT 32B
- **Ollama URL:** `http://localhost:11434`

## 📡 **Public API Endpoints:**

### **Health Check:**
```bash
curl https://light-ears-mix.loca.lt/api/health
```

### **List Models:**
```bash
curl https://light-ears-mix.loca.lt/api/models
```

### **Send Prompt:**
```bash
curl -X POST https://light-ears-mix.loca.lt/api/prompt \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Hello, how are you?",
    "model": "fghjmkkk/oneit32b:latest"
  }'
```

## 📱 **For Next.js Integration (Public Access):**

```javascript
const API_BASE_URL = 'https://light-ears-mix.loca.lt';

async function sendPrompt(prompt) {
  const response = await fetch(`${API_BASE_URL}/api/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: prompt,
      model: 'fghjmkkk/oneit32b:latest'
    })
  });
  
  const data = await response.json();
  return data.response;
}
```

## 🔧 **Server Management:**

### **Check Status:**
```bash
npm run pm2:status
```

### **View Logs:**
```bash
npm run pm2:logs
```

### **Restart Server:**
```bash
npm run pm2:restart
```

### **Generate New Public URL:**
```bash
npx localtunnel --port 8080
```

## 🚀 **Quick Start New Public Tunnel:**

```bash
cd /Users/prudhvi1/flder
npx localtunnel --port 8080
```

## ✅ **Public Access Complete!**

- **Server:** ✅ Running
- **Local Access:** ✅ Available
- **Public Access:** ✅ Available
- **Anyone Can Use:** ✅ Yes
- **Model:** ✅ Available
- **API:** ✅ Ready

**Your server is now publicly accessible to anyone!** 🎉

**Public URL:** `https://light-ears-mix.loca.lt`

**Anyone can now access your server from anywhere in the world!** 🌍


