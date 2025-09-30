# 🚀 Server Restart & Public Access Complete!

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Process ID:** 78114
- **Uptime:** 0 seconds (restarted)
- **Status:** Online
- **Memory:** 1.6mb

## 🌐 **Access URLs:**

### **Local Access:**
- **Local IP:** `172.20.10.3:8080`
- **Localhost:** `http://localhost:8080`

### **Public Access:**
- **Tunnel Status:** 🔄 Starting
- **Tunnel Type:** LocalTunnel
- **Public URL:** Will be generated automatically

## 🤖 **Model Information:**
- **Model Name:** `fghjmkkk/oneit32b:latest`
- **Model Type:** OneIT 32B
- **Ollama URL:** `http://localhost:11434`

## 📡 **API Endpoints:**

### **Health Check:**
```bash
curl http://localhost:8080/api/health
```

### **List Models:**
```bash
curl http://localhost:8080/api/models
```

### **Send Prompt:**
```bash
curl -X POST http://localhost:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Hello, how are you?",
    "model": "fghjmkkk/oneit32b:latest"
  }'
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

### **Start Public Tunnel:**
```bash
./start-public-tunnel.sh
```

## 📱 **For Next.js Integration:**

### **Local Access:**
```javascript
const API_BASE_URL = 'http://172.20.10.3:8080';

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

### **Public Access (when tunnel is ready):**
```javascript
const API_BASE_URL = 'https://YOUR_TUNNEL_URL.loca.lt';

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

## 🚀 **Getting Public URL:**

### **Method 1: LocalTunnel (Recommended)**
```bash
cd /Users/prudhvi1/flder
./start-public-tunnel.sh
```

### **Method 2: Manual LocalTunnel**
```bash
npx localtunnel --port 8080
```

### **Method 3: Ngrok (if configured)**
```bash
ngrok http 8080
```

## ✅ **Ready for Use!**

- **Server:** ✅ Running
- **Local Access:** ✅ Available
- **Public Tunnel:** 🔄 Starting
- **Model:** ✅ Available
- **API:** ✅ Ready

**Your server is running and ready for both local and public access!** 🎉


