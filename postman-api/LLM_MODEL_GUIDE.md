# 🤖 LLM Model Execution Guide for Postman

## ✅ **Your LLM Model is Ready and Running!**

### **🔗 Current Status:**
- ✅ **API Server**: Running on `http://localhost:4000`
- ✅ **LLM Model**: ONEIT 28B/32B connected
- ✅ **Ollama**: Connected to your local system
- ✅ **Postman**: Ready for testing

---

## 🚀 **Quick Start Commands:**

### **1. Start the LLM API Server:**
```bash
cd "/Users/prudhvi1/flder copy 2/postman-api"
./start-postman-api.sh
```

### **2. Run LLM Model with Command Line:**
```bash
# Interactive mode
./run-llm-model.sh

# Send specific prompt
./run-llm-model.sh "Write a Python function to calculate fibonacci"

# Check status
./run-llm-model.sh --status

# Show available models
./run-llm-model.sh --models
```

### **3. Test with cURL:**
```bash
# Health check
curl http://localhost:4000/api/health

# Send prompt
curl -X POST http://localhost:4000/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello! How are you?"}'

# Get available models
curl http://localhost:4000/api/models
```

---

## 📮 **Using with Postman:**

### **Step 1: Import Collection**
1. Open **Postman**
2. Click **"Import"**
3. Select **`Postman_Collection.json`**
4. All requests are pre-configured for port 4000

### **Step 2: Test LLM Model**
1. **Health Check** - Verify API is running
2. **Get Models** - See available LLM models
3. **Send Prompt** - Test LLM with your questions
4. **Chat Message** - Test conversational AI

### **Step 3: Send Your Prompts**
```json
{
  "prompt": "Your question or task here"
}
```

---

## 🤖 **LLM Model Examples:**

### **Programming Tasks:**
```json
{
  "prompt": "Write a Python function to sort a list of numbers"
}
```

### **General Questions:**
```json
{
  "prompt": "Explain quantum computing in simple terms"
}
```

### **Code Debugging:**
```json
{
  "prompt": "Help me debug this JavaScript code: [your code here]"
}
```

### **Creative Writing:**
```json
{
  "prompt": "Write a short story about a robot learning to paint"
}
```

---

## 🔗 **Available Endpoints:**

| Method | Endpoint | Description | Example |
|--------|----------|-------------|---------|
| `GET` | `/api/health` | Check API status | `curl http://localhost:4000/api/health` |
| `GET` | `/api/models` | List LLM models | `curl http://localhost:4000/api/models` |
| `POST` | `/api/prompt` | Send prompt to LLM | `curl -X POST http://localhost:4000/api/prompt -d '{"prompt":"Hello"}'` |
| `POST` | `/api/chat` | Conversational AI | `curl -X POST http://localhost:4000/api/chat -d '{"message":"Hi"}'` |

---

## 🧪 **Testing Commands:**

### **Quick Test:**
```bash
# Test API health
curl http://localhost:4000/api/health

# Test LLM with simple prompt
curl -X POST http://localhost:4000/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello! Test connection."}'
```

### **Advanced Test:**
```bash
# Test with complex prompt
curl -X POST http://localhost:4000/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a complete Python web scraper using requests and BeautifulSoup"}'
```

---

## 🎯 **What You Get:**

- ✅ **Direct access** to your local LLM model
- ✅ **Real-time responses** from ONEIT 28B/32B
- ✅ **Multiple endpoints** for different use cases
- ✅ **JSON responses** with structured data
- ✅ **Error handling** with helpful messages
- ✅ **No external dependencies** - everything local

---

## 🚀 **Ready to Use!**

Your LLM model is now:
- ✅ **Connected** to your local Ollama system
- ✅ **Receiving prompts** from Postman/command line
- ✅ **Processing with ONEIT models** (28B/32B)
- ✅ **Sending responses** back to you
- ✅ **Ready for development** and testing

**Start sending prompts and get AI responses instantly!** 🤖✨

---

## 📋 **Troubleshooting:**

### **If API is not responding:**
```bash
# Check if server is running
./run-llm-model.sh --status

# Restart the API
./start-postman-api.sh
```

### **If Ollama is not connected:**
```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# Start Ollama if needed
ollama serve
```

### **If port is busy:**
```bash
# Find free port
for port in 4000 4001 4002 4003 4004; do
  if ! lsof -i :$port > /dev/null 2>&1; then
    echo "Port $port is free"
    break
  fi
done
```
