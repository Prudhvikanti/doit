# 🌐 **Server Public Access Information**

## ✅ **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Port:** 8080
- **Uptime:** 102 minutes
- **Status:** Online
- **Memory:** 21.0mb
- **Health Check:** ✅ Working

## 🔗 **Access URLs:**

### **Local Network Access:**
Your server is accessible on your local network at:
```
http://172.20.10.3:8080
```

### **API Endpoints:**
- **Health Check:** `http://172.20.10.3:8080/api/health`
- **List Models:** `http://172.20.10.3:8080/api/models`
- **Send Prompt:** `http://172.20.10.3:8080/api/prompt` (POST)

## 📱 **Next.js Integration:**

### **Environment Variables (.env.local)**
```env
NEXT_PUBLIC_API_BASE_URL=http://172.20.10.3:8080
```

### **API Service (lib/api.js)**
```javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://172.20.10.3:8080';

export class OllamaAPI {
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      return response.json();
    } catch (error) {
      throw new Error(`Health check failed: ${error.message}`);
    }
  }

  static async getModels() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/models`);
      return response.json();
    } catch (error) {
      throw new Error(`Failed to get models: ${error.message}`);
    }
  }

  static async sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
    try {
      const response = await fetch(`${API_BASE_URL}/api/prompt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt,
          model: model
        })
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      throw new Error(`Failed to send prompt: ${error.message}`);
    }
  }
}
```

### **Test Connection:**
```javascript
// Test in your Next.js app console
const testConnection = async () => {
  try {
    console.log('Testing connection to:', 'http://172.20.10.3:8080');
    
    const health = await OllamaAPI.healthCheck();
    console.log('✅ Server Status:', health);
    
    const models = await OllamaAPI.getModels();
    console.log('✅ Available Models:', models);
    
    const response = await OllamaAPI.sendPrompt('Hello, how are you?');
    console.log('✅ AI Response:', response);
    
  } catch (error) {
    console.error('❌ Connection Error:', error);
  }
};

// Run the test
testConnection();
```

## 🔧 **Server Management:**

### **Check Server Status:**
```bash
npm run pm2:status
```

### **View Server Logs:**
```bash
npm run pm2:logs
```

### **Restart Server:**
```bash
npm run pm2:restart
```

## 📋 **API Reference:**

### **1. Health Check**
```bash
GET http://172.20.10.3:8080/api/health
```
**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-28T11:15:02.654Z",
  "ollama_url": "http://localhost:11434"
}
```

### **2. List Models**
```bash
GET http://172.20.10.3:8080/api/models
```

### **3. Send Prompt**
```bash
POST http://172.20.10.3:8080/api/prompt
Content-Type: application/json

{
  "prompt": "Hello, how are you?",
  "model": "fghjmkkk/oneit32b:latest"
}
```

## 🌍 **Public Internet Access:**

**Note:** Tunneling services (localtunnel) are currently experiencing connectivity issues. For now, use the local network IP address above.

If you need public internet access, you can:

1. **Use ngrok (requires signup):**
   ```bash
   # Install ngrok
   brew install ngrok/ngrok/ngrok
   
   # Sign up at https://ngrok.com and get your authtoken
   ngrok authtoken YOUR_AUTH_TOKEN
   
   # Start tunnel
   ngrok http 8080
   ```

2. **Use your router's port forwarding:**
   - Access your router settings
   - Forward external port 8080 to internal IP 172.20.10.3:8080
   - Use your public IP address

3. **Deploy to cloud service:**
   - Deploy to Heroku, Railway, or similar service

## ✅ **Ready for Next.js Integration!**

- **Server:** ✅ Running
- **Local Access:** ✅ Available
- **API Endpoints:** ✅ Working
- **Model:** ✅ Ready
- **Documentation:** ✅ Complete

**Your server is ready for Next.js integration!** 🎉

**Local API URL:** `http://172.20.10.3:8080`

