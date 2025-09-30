# 🌐 Random Public URLs Generated!

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Local Access:** `http://localhost:8080`
- **Local IP:** `172.20.10.3:8080`

## 🎲 **Generated Random URLs:**

### **Active Public URLs:**
1. **`https://upset-kids-raise.loca.lt`**
2. **`https://five-eggs-create.loca.lt`**
3. **`https://bumpy-glasses-talk.loca.lt`**
4. **`https://quiet-memes-draw.loca.lt`**

### **Previous URLs (from terminal history):**
- `https://nine-lemons-lead.loca.lt`
- `https://old-ants-clean.loca.lt`
- `https://ollama-server-1759048913.loca.lt`

## 🤖 **Model Information:**
- **Model Name:** `fghjmkkk/oneit32b:latest`
- **Model Type:** OneIT 32B
- **Ollama URL:** `http://localhost:11434`

## 📡 **API Endpoints:**

### **Health Check:**
```bash
curl https://quiet-memes-draw.loca.lt/api/health
```

### **List Models:**
```bash
curl https://quiet-memes-draw.loca.lt/api/models
```

### **Send Prompt:**
```bash
curl -X POST https://quiet-memes-draw.loca.lt/api/prompt \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Hello, how are you?",
    "model": "fghjmkkk/oneit32b:latest"
  }'
```

## 📱 **For Next.js Integration:**

```javascript
const API_BASE_URL = 'https://quiet-memes-draw.loca.lt';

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

### **Generate New Random URL:**
```bash
npx localtunnel --port 8080
```

## 🚀 **Quick Start New Tunnel:**

```bash
cd /Users/prudhvi1/flder
npx localtunnel --port 8080
```

## ✅ **Ready for Use!**

- **Server:** ✅ Running
- **Local Access:** ✅ Available
- **Public URLs:** ✅ Generated
- **Model:** ✅ Available
- **API:** ✅ Ready

**Your server is now accessible via random public URLs!** 🎉

**Current Active URL:** `https://quiet-memes-draw.loca.lt`


