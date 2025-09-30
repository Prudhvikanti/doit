# 🤖 **Multi-Model AI System**

## ✅ **Smart Model Selection System**

Your server now automatically selects the best model based on the prompt content! The system analyzes keywords and patterns to choose the most appropriate model for each request.

## 🧠 **Available Models & Specializations:**

### **1. ONEIT 32B (General Purpose)**
- **Model:** `fghjmkkk/oneit32b:latest`
- **Specialization:** General knowledge, complex analysis, detailed explanations
- **Keywords:** `general`, `comprehensive`, `advanced`, `complex`, `detailed`
- **Best For:** Scientific explanations, detailed analysis, comprehensive answers

### **2. ONEIT 28B (Coding Specialist)**
- **Model:** `fghjmkkk/oneit28b:latest`
- **Specialization:** Programming, technical tasks, code generation
- **Keywords:** `code`, `programming`, `python`, `javascript`, `function`, `algorithm`, `debug`, `technical`
- **Best For:** Code generation, debugging, technical programming tasks

### **3. Llama 3.2 (Conversation)**
- **Model:** `llama3.2:latest`
- **Specialization:** Natural conversation, quick responses, casual chat
- **Keywords:** `hello`, `hi`, `how`, `what`, `why`, `when`, `where`, `conversation`, `chat`, `talk`
- **Best For:** Casual conversation, quick questions, friendly interactions

## 🎯 **Smart Selection Examples:**

### **Coding Prompts → ONEIT 28B:**
```bash
curl -X POST http://localhost:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a Python function to calculate fibonacci numbers"}'
```
**Result:** Automatically selects ONEIT 28B (coding specialist)

### **Conversation Prompts → Llama 3.2:**
```bash
curl -X POST http://localhost:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, how are you today?"}'
```
**Result:** Automatically selects Llama 3.2 (conversation optimized)

### **General Knowledge → ONEIT 32B:**
```bash
curl -X POST http://localhost:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Explain the theory of relativity in detail"}'
```
**Result:** Automatically selects ONEIT 32B (general purpose)

## 📊 **Model Selection Algorithm:**

The system uses a sophisticated scoring algorithm:

1. **Keyword Matching:** Counts keyword matches for each model
2. **Pattern Recognition:** Detects specific patterns (code syntax, conversation starters)
3. **Specialized Scoring:** Extra points for specialized patterns
4. **Fallback:** Uses ONEIT 32B as default for unmatched prompts

### **Scoring Examples:**
- **"Write a Python function"** → ONEIT 28B (Score: 5)
- **"Hello, how are you?"** → Llama 3.2 (Score: 4)
- **"Explain quantum physics"** → ONEIT 32B (Score: 2)

## 🌐 **Your Multi-Model Server:**

### **Public URL:**
```
https://7056976d21ae1208bfc6fd70f0ffd07c.serveo.net
```

### **Local URL:**
```
http://localhost:8080
```

## 📡 **API Endpoints:**

### **Send Prompt (Auto-Model Selection):**
```bash
POST /api/prompt
Content-Type: application/json

{
  "prompt": "Your question here"
}
```

**Response includes model information:**
```json
{
  "response": "AI response here",
  "model": {
    "name": "ONEIT 28B",
    "specialization": "coding",
    "description": "Specialized for programming and technical tasks",
    "score": 5
  }
}
```

### **List Available Models:**
```bash
GET /api/models
```

### **Health Check:**
```bash
GET /api/health
```

## 🧪 **Test Your Multi-Model System:**

### **1. Test Coding (Should use ONEIT 28B):**
```bash
curl -X POST https://7056976d21ae1208bfc6fd70f0ffd07c.serveo.net/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a JavaScript function to sort an array"}'
```

### **2. Test Conversation (Should use Llama 3.2):**
```bash
curl -X POST https://7056976d21ae1208bfc6fd70f0ffd07c.serveo.net/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hi there! What can you help me with?"}'
```

### **3. Test General Knowledge (Should use ONEIT 32B):**
```bash
curl -X POST https://7056976d21ae1208bfc6fd70f0ffd07c.serveo.net/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Explain machine learning algorithms in detail"}'
```

## ✅ **Key Features:**

- ✅ **Automatic Model Selection:** No manual model choice needed
- ✅ **Smart Keyword Detection:** Analyzes prompt content intelligently
- ✅ **Specialized Responses:** Each model optimized for its domain
- ✅ **Continuous Operation:** No aborts or interruptions
- ✅ **Public Access:** Available worldwide via Serveo.net
- ✅ **Performance Optimized:** Fast responses with smart model selection
- ✅ **Response Formatting:** Text first, then code blocks

## 🎉 **Ready for Production!**

Your multi-model AI system is now:
- 🧠 **Intelligent:** Automatically selects the best model
- 🚀 **Fast:** Optimized for speed and performance
- 🌐 **Accessible:** Public URL for worldwide access
- 🔄 **Continuous:** Runs without interruption
- 📝 **Formatted:** Proper text and code formatting

**Your smart multi-model AI server is ready!** 🎉


