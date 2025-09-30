# 🤖 ONEIT 28B Model Setup Guide for Railway

## 🎯 Goal: Configure Railway Server to Run ONEIT 28B Model

### Current Status:
- ✅ Railway server is healthy and running
- ❌ Currently using mock responses
- ❌ ONEIT 28B model not configured

### Target Configuration:
- ✅ Railway server with ONEIT 28B model
- ✅ Real AI responses from ONEIT 28B
- ✅ Ollama Cloud integration

## 🚀 Quick Setup (Automated)

### Option 1: Run Setup Script
```bash
./oneit28b-setup.sh
```

This script will:
1. Configure Railway environment variables
2. Set up ONEIT 28B model
3. Configure Ollama Cloud integration
4. Deploy the updated server

## 🔧 Manual Setup

### Step 1: Configure Environment Variables
Go to Railway Dashboard → Your Project → Variables and set:

```bash
AI_SERVICE_TYPE=ollama-cloud
DEFAULT_MODEL=fghjmkkk/oneit28b:latest
OLLAMA_CLOUD_URL=https://ollama.com
OLLAMA_API_KEY=your_api_key_here (optional)
NODE_ENV=production
```

### Step 2: Update Server Code
Replace your current server with the ONEIT 28B server:

```bash
# Update package.json
"start": "NODE_ENV=production node railway-oneit28b-server.js"
```

### Step 3: Deploy
```bash
railway up
```

## 🧪 Testing ONEIT 28B Model

### Test Health Check:
```bash
curl -s "https://ollama-ai-server-production-0352.up.railway.app/api/health" | jq .
```

### Test Model Information:
```bash
curl -s "https://ollama-ai-server-production-0352.up.railway.app/api/models" | jq .
```

### Test ONEIT 28B Responses:
```bash
curl -X POST "https://ollama-ai-server-production-0352.up.railway.app/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello ONEIT 28B! What can you do?"}'
```

## 📊 Expected Results

### Before (Mock Mode):
```json
{
  "response": "This is a mock response from Railway server...",
  "note": "This is a mock response. Connect to your local Ollama for real AI responses."
}
```

### After (ONEIT 28B Mode):
```json
{
  "response": "Hello! I'm ONEIT 28B, a general-purpose AI model...",
  "model": {
    "name": "ONEIT 28B",
    "id": "fghjmkkk/oneit28b:latest",
    "description": "General-purpose AI for all tasks - ONEIT 28B Model"
  },
  "ai_service": "ollama-cloud",
  "tokens_used": 45,
  "generation_time": 1250
}
```

## 🔍 Configuration Verification

### Check Server Status:
```bash
curl -s "https://ollama-ai-server-production-0352.up.railway.app/" | jq .
```

Expected response:
```json
{
  "message": "Railway ONEIT 28B Server",
  "status": "Running",
  "model": {
    "name": "ONEIT 28B",
    "id": "fghjmkkk/oneit28b:latest",
    "description": "General-purpose AI for all tasks - ONEIT 28B Model"
  },
  "ai_service": "ollama-cloud",
  "configuration": {
    "ai_service_type": "ollama-cloud",
    "ollama_cloud_url": "https://ollama.com",
    "model_name": "fghjmkkk/oneit28b:latest"
  }
}
```

## 🛠️ Troubleshooting

### If ONEIT 28B Not Working:

1. **Check Environment Variables:**
   ```bash
   railway variables
   ```

2. **Check Server Logs:**
   ```bash
   railway logs
   ```

3. **Verify Model Availability:**
   - Ensure ONEIT 28B model is available on Ollama Cloud
   - Check if API key is required
   - Verify Ollama Cloud URL is correct

### Common Issues:

- **"Model not found"**: Check if ONEIT 28B is available on your Ollama Cloud
- **"Authentication failed"**: Verify API key is correct
- **"Service not accessible"**: Check Ollama Cloud URL
- **"Timeout errors"**: Model might be slow, increase timeout

## 🎯 ONEIT 28B Model Features

### Capabilities:
- ✅ General conversation
- ✅ Code generation
- ✅ Problem solving
- ✅ Creative writing
- ✅ Technical analysis
- ✅ 28 billion parameters
- ✅ Optimized for various tasks

### Model Specifications:
- **Name**: ONEIT 28B
- **ID**: fghjmkkk/oneit28b:latest
- **Parameters**: 28 billion
- **Type**: General-purpose AI
- **Specialization**: Multi-domain tasks

## 🚀 Next Steps After Setup

1. **Test Basic Functionality:**
   ```bash
   curl -X POST "https://ollama-ai-server-production-0352.up.railway.app/api/prompt" \
     -H "Content-Type: application/json" \
     -d '{"prompt": "What is artificial intelligence?"}'
   ```

2. **Test Code Generation:**
   ```bash
   curl -X POST "https://ollama-ai-server-production-0352.up.railway.app/api/prompt" \
     -H "Content-Type: application/json" \
     -d '{"prompt": "Write a Python function to calculate fibonacci numbers"}'
   ```

3. **Test Creative Writing:**
   ```bash
   curl -X POST "https://ollama-ai-server-production-0352.up.railway.app/api/prompt" \
     -H "Content-Type: application/json" \
     -d '{"prompt": "Write a short story about a robot learning to paint"}'
   ```

## 📈 Performance Monitoring

### Check Response Times:
```bash
time curl -X POST "https://ollama-ai-server-production-0352.up.railway.app/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test performance"}'
```

### Monitor Server Health:
```bash
curl -s "https://ollama-ai-server-production-0352.up.railway.app/api/health" | jq .uptime
```

Your Railway server will be configured to run the ONEIT 28B model with real AI responses! 🚂🤖
