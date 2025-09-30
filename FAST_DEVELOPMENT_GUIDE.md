# 🚀 **Fast Development Setup Guide**

## ✅ **Enhanced Server Features Added:**

### **1. Development Mode Detection:**
- ✅ Automatic environment detection
- ✅ Enhanced logging in development
- ✅ Better error messages
- ✅ Performance monitoring

### **2. Hot Reloading:**
- ✅ File watching for automatic restarts
- ✅ PM2 development configuration
- ✅ Nodemon integration

### **3. Enhanced Error Handling:**
- ✅ Better error messages
- ✅ Stack traces in development
- ✅ Timeout handling
- ✅ Connection error detection

### **4. Performance Monitoring:**
- ✅ Request timing
- ✅ Memory usage tracking
- ✅ CPU usage monitoring
- ✅ Response time logging

## 🛠️ **Development Commands:**

### **Quick Start:**
```bash
# Development mode with hot reloading
npm run dev

# Development mode with file watching
npm run dev:watch

# Development mode with debugging
npm run dev:debug
```

### **PM2 Development:**
```bash
# Start development server with PM2
npm run pm2:start:dev

# View development logs
npm run pm2:logs:dev

# Restart development server
pm2 restart ollama-server-dev
```

### **Testing Commands:**
```bash
# Test API endpoint
npm run test:api

# Test health check
npm run test:health

# Test models endpoint
npm run test:models
```

## 📡 **New Development Endpoints:**

### **1. Development Info:**
```bash
GET /api/dev/info
```
**Response:**
```json
{
  "environment": "development",
  "node_version": "v18.17.0",
  "uptime": 123.45,
  "memory_usage": {
    "rss": 45678912,
    "heapTotal": 20971520,
    "heapUsed": 12345678
  },
  "model": "fghjmkkk/oneit32b:latest",
  "ollama_url": "http://localhost:11434",
  "features": [
    "Hot reloading",
    "Enhanced logging",
    "Better error handling",
    "Performance monitoring",
    "Development tools"
  ]
}
```

### **2. Performance Metrics:**
```bash
GET /api/dev/metrics
```
**Response:**
```json
{
  "uptime": 123.45,
  "memory": {
    "rss": 45678912,
    "heapTotal": 20971520,
    "heapUsed": 12345678
  },
  "cpu_usage": {
    "user": 123456,
    "system": 78901
  },
  "timestamp": "2025-09-28T11:45:00.000Z"
}
```

## 🔧 **Enhanced Features:**

### **1. Better Logging:**
```
📥 [2025-09-28T11:45:00.000Z] POST /api/prompt - IP: 172.20.10.3
📝 Received prompt (15 chars): Hello, how are you?
🤖 Calling Ollama with model: fghjmkkk/oneit32b:latest
✅ Ollama response received in 1250ms
✅ LLM Response (1250ms): I'm functioning within optimal parameters...
📤 [2025-09-28T11:45:01.250Z] POST /api/prompt - 200 (1250ms)
```

### **2. Enhanced Error Handling:**
```
❌ Ollama API Error (5000ms): connect ECONNREFUSED
💥 Server Error (5000ms): Error: Ollama service is not running
```

### **3. Performance Monitoring:**
- Request timing
- Memory usage
- CPU usage
- Response times

## 🚀 **Quick Development Setup:**

### **1. Start Development Server:**
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### **2. Test Your API:**
```bash
# Test health
curl http://localhost:8080/api/health

# Test prompt
curl -X POST http://localhost:8080/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, how are you?"}'
```

### **3. Monitor Performance:**
```bash
# Check development info
curl http://localhost:8080/api/dev/info

# Check metrics
curl http://localhost:8080/api/dev/metrics
```

## 📋 **Development Checklist:**

- [ ] Server running in development mode
- [ ] Hot reloading enabled
- [ ] Enhanced logging working
- [ ] Error handling improved
- [ ] Performance monitoring active
- [ ] Development endpoints accessible

## 🎯 **Benefits:**

### **1. Faster Development:**
- ✅ Hot reloading
- ✅ Better error messages
- ✅ Performance monitoring
- ✅ Development tools

### **2. Better Debugging:**
- ✅ Enhanced logging
- ✅ Stack traces
- ✅ Request timing
- ✅ Error details

### **3. Production Ready:**
- ✅ Environment detection
- ✅ Optimized for production
- ✅ Better error handling
- ✅ Performance monitoring

## 🎉 **Your Fast Development Server is Ready!**

**Development URL:** `http://localhost:8080`
**Development Features:** ✅ Enabled
**Hot Reloading:** ✅ Active
**Performance Monitoring:** ✅ Active

**Your server now has all the tools for fast development!** 🚀

