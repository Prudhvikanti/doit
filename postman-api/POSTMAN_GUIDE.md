# 📮 Postman AI API Guide

## 🚀 What You Get

**A Postman-compatible API that:**
- ✅ **Direct connection** to your local Ollama
- ✅ **Receives prompts** from Postman/any HTTP client
- ✅ **Sends to your local AI** - ONEIT 28B model
- ✅ **Returns responses** to Postman/HTTP clients
- ✅ **Multiple endpoints** - Health, Models, Prompt, Chat
- ✅ **Easy testing** - Import Postman collection
- ✅ **No tunnels required** - Direct local connection

## 📋 How It Works

```
User (Postman) → Postman API Server → Your Local Ollama → ONEIT 28B → Response → User (Postman)
```

1. **User sends prompt** via Postman or any HTTP client
2. **Postman API receives** the prompt
3. **API connects directly** to your local Ollama
4. **Your local Ollama processes** with ONEIT 28B
5. **Response goes back** through API
6. **Postman displays response** to user

## 🚀 Quick Start

### Step 1: Ensure Your Local Setup
```bash
# Make sure Ollama is running
ollama serve

# Make sure ONEIT 28B model is available
ollama pull fghjmkkk/oneit28b:latest
```

### Step 2: Start Postman API
```bash
cd postman-api
./start-postman-api.sh
```

### Step 3: Import Postman Collection
1. Open Postman
2. Click "Import"
3. Select `Postman_Collection.json`
4. Start testing!

## 🧪 Test Your API

### Test URLs:
- ✅ `http://localhost:3000/api/health` - Health check
- ✅ `http://localhost:3000/api/models` - Model info
- ✅ `http://localhost:3000/api/prompt` - AI prompt
- ✅ `http://localhost:3000/api/chat` - AI chat

### Postman Collection Includes:
- ✅ **Health Check** - Test API status
- ✅ **Get Models** - List available models
- ✅ **Send Prompt** - Basic AI interaction
- ✅ **Chat Message** - Conversational AI
- ✅ **Complex Question** - Advanced queries
- ✅ **Code Generation** - Programming tasks

## 🎯 API Endpoints

### 1. Health Check
```http
GET http://localhost:3000/api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-30T10:30:00.000Z",
  "server": "Postman AI API",
  "ollama_url": "http://localhost:11434",
  "model": "fghjmkkk/oneit28b:latest",
  "environment": "development"
}
```

### 2. Get Models
```http
GET http://localhost:3000/api/models
```
**Response:**
```json
{
  "success": true,
  "models": [{
    "name": "ONEIT 28B",
    "id": "fghjmkkk/oneit28b:latest",
    "description": "General-purpose AI for all tasks",
    "server": "Postman AI API",
    "status": "available"
  }]
}
```

### 3. Send Prompt
```http
POST http://localhost:3000/api/prompt
Content-Type: application/json

{
  "prompt": "Hello, how are you?"
}
```
**Response:**
```json
{
  "success": true,
  "response": "Hello! I'm doing well, thank you for asking. How can I help you today?",
  "model": {
    "name": "ONEIT 28B",
    "id": "fghjmkkk/oneit28b:latest",
    "description": "General-purpose AI for all tasks",
    "server": "Postman AI API"
  },
  "server": "Postman AI API",
  "timestamp": "2025-09-30T10:30:00.000Z"
}
```

### 4. Chat Message
```http
POST http://localhost:3000/api/chat
Content-Type: application/json

{
  "message": "What is artificial intelligence?",
  "conversation_id": "chat-001"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Artificial intelligence (AI) is...",
  "conversation_id": "chat-001",
  "model": {
    "name": "ONEIT 28B",
    "id": "fghjmkkk/oneit28b:latest",
    "description": "General-purpose AI for all tasks",
    "server": "Postman AI API"
  },
  "server": "Postman AI API",
  "timestamp": "2025-09-30T10:30:00.000Z"
}
```

## 🔧 Configuration

### Environment Variables:
- `PORT`: Server port (default: 3000)
- `OLLAMA_URL`: Ollama URL (default: http://localhost:11434)
- `DEFAULT_MODEL`: Model to use (default: fghjmkkk/oneit28b:latest)

### Customization:
Edit `server.js` to change:
- Model settings
- Response formatting
- Timeout settings
- Error handling
- Additional endpoints

## 🚨 Requirements

### System Requirements:
- ✅ **Node.js** (version 18 or higher)
- ✅ **Ollama** running on localhost:11434
- ✅ **ONEIT 28B model** available
- ✅ **Postman** (for testing)

### Check Requirements:
```bash
# Check Node.js
node --version

# Check Ollama
curl http://localhost:11434/api/tags

# Check model
ollama list
```

## 📊 Benefits

### vs. Other Solutions:
| Feature | Postman API | Local Server | Tunnel |
|---------|-------------|--------------|---------|
| **Testing** | ✅ Postman ready | ❌ Manual testing | ❌ Manual testing |
| **Documentation** | ✅ Auto-generated | ❌ Manual docs | ❌ Manual docs |
| **Endpoints** | ✅ Multiple endpoints | ❌ Single endpoint | ❌ Single endpoint |
| **Error Handling** | ✅ Detailed errors | ❌ Basic errors | ❌ Basic errors |
| **Response Format** | ✅ Structured JSON | ❌ Plain text | ❌ Plain text |
| **Debugging** | ✅ Easy debugging | ❌ Hard to debug | ❌ Hard to debug |

## 🎉 Success!

Your Postman API provides:
- ✅ **Direct connection** to your local Ollama
- ✅ **Multiple endpoints** for different use cases
- ✅ **Structured responses** with metadata
- ✅ **Error handling** with helpful messages
- ✅ **Easy testing** with Postman collection
- ✅ **No tunnels required** - Direct local connection
- ✅ **Professional API** - Ready for production use

## 🔧 Troubleshooting

### Problem: "Cannot connect to Ollama"
**Solution:** Make sure Ollama is running on localhost:11434

### Problem: "Model not found"
**Solution:** Pull the model with `ollama pull fghjmkkk/oneit28b:latest`

### Problem: "Port already in use"
**Solution:** Change the port in server.js or kill the process using the port

### Problem: "Postman collection not working"
**Solution:** Make sure the API server is running and accessible

## 🚀 Advanced Usage

### Custom Endpoints:
Add new endpoints in `server.js`:
```javascript
app.post('/api/custom', async (req, res) => {
  // Your custom logic here
});
```

### Environment Variables:
```bash
# Set custom port
PORT=4000 node server.js

# Set custom Ollama URL
OLLAMA_URL=http://localhost:11434 node server.js
```

### Monitoring:
```bash
# Check API health
curl http://localhost:3000/api/health

# Test prompt
curl -X POST http://localhost:3000/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello!"}'
```

## 🌍 Deployment Steps

1. **Prepare your local setup:**
   - Ollama running
   - ONEIT 28B model available
   - Node.js installed

2. **Start the API:**
   ```bash
   cd postman-api
   ./start-postman-api.sh
   ```

3. **Import Postman collection:**
   - Open Postman
   - Import `Postman_Collection.json`
   - Start testing!

4. **Share with others:**
   - Give them the API URL
   - Share the Postman collection
   - They can test your AI!

**Your AI model is now accessible via Postman and any HTTP client!** 📮🤖
