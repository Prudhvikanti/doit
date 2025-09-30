# 🚀 Quick Start - Postman API Connection

## ✅ **Your Postman API is Connected and Ready!**

### **🔗 Connection Status:**
- ✅ **API Server**: Running on `http://localhost:4000`
- ✅ **Ollama Connection**: Connected to your local Ollama
- ✅ **AI Model**: ONEIT 28B ready for prompts
- ✅ **All Endpoints**: Health, Models, Prompt, Chat working

---

## 📮 **How to Use with Postman:**

### **Step 1: Import Collection**
1. Open **Postman**
2. Click **"Import"** button
3. Select **`Postman_Collection.json`** from this folder
4. All requests are pre-configured for port 4000

### **Step 2: Test the Connection**
1. **Health Check** - Click "Send" to verify API is running
2. **Get Models** - See all available AI models
3. **Send Prompt** - Test AI interaction with "Hello, how are you?"
4. **Chat Message** - Test conversational AI

### **Step 3: Send Your Own Prompts**
1. Open **"Send Prompt"** request
2. Change the JSON body:
   ```json
   {
     "prompt": "Your question here"
   }
   ```
3. Click **"Send"**
4. Get AI response instantly!

---

## 🔗 **Available Endpoints:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Check API status |
| `GET` | `/api/models` | List available models |
| `POST` | `/api/prompt` | Send AI prompt |
| `POST` | `/api/chat` | Conversational AI |

---

## 🧪 **Test Examples:**

### **Basic Prompt:**
```json
{
  "prompt": "What is artificial intelligence?"
}
```

### **Code Generation:**
```json
{
  "prompt": "Write a Python function to calculate factorial"
}
```

### **Chat Conversation:**
```json
{
  "message": "Hello! How are you today?",
  "conversation_id": "chat-001"
}
```

---

## 🎯 **What You Get:**

- ✅ **Direct connection** to your local Ollama
- ✅ **Real-time AI responses** from ONEIT 28B
- ✅ **Multiple endpoints** for different use cases
- ✅ **Structured JSON responses** with metadata
- ✅ **Error handling** with helpful messages
- ✅ **No external dependencies** - everything local

---

## 🚀 **Ready to Use!**

Your Postman API is now:
- ✅ **Connected** to your local AI system
- ✅ **Receiving prompts** from Postman
- ✅ **Processing with ONEIT 28B** model
- ✅ **Sending responses** back to Postman
- ✅ **Ready for testing** and development

**Start sending prompts and get AI responses instantly!** 🤖✨
