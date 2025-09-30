# 🌐 Share Your AI Model with Everyone

## 🎯 Your Public AI Model URLs

### **Main Access URLs:**
- **🌐 Public URL:** `http://117.99.207.32:4000`
- **🏠 Local URL:** `http://localhost:4000`
- **🌍 Network URL:** `http://10.28.47.130:4000`

### **API Endpoints:**
- **🤖 AI Chat:** `http://117.99.207.32:4000`
- **📡 API Endpoint:** `http://117.99.207.32:4000/api/prompt`
- **❤️ Health Check:** `http://117.99.207.32:4000/health`

## 📱 How to Share Your AI Model

### **1. Direct Web Access:**
Share this URL with anyone:
```
http://117.99.207.32:4000
```

### **2. For Developers (API Access):**
```bash
# Test the API
curl -X POST "http://117.99.207.32:4000/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello! How are you?"}'
```

### **3. Mobile Access:**
- Works on any smartphone
- No app installation required
- Just open the URL in any browser

### **4. Global Access:**
- Accessible from any country
- Works on any device (phone, tablet, computer)
- No registration required
- No authentication needed

## 🔧 Router Configuration Required

**To make it publicly accessible, configure your router:**

1. **Access Router:** `http://192.168.1.1` or `http://10.0.0.1`
2. **Find Port Forwarding** settings
3. **Add Rule:**
   - External Port: `4000`
   - Internal IP: `10.28.47.130`
   - Internal Port: `4000`
   - Protocol: `TCP`

## 🧪 Test Your Setup

### **Local Testing:**
```bash
# Test local access
curl "http://localhost:4000/health"

# Test network access
curl "http://10.28.47.130:4000/health"
```

### **Public Testing (after router config):**
```bash
# Test public access
curl "http://117.99.207.32:4000/health"

# Test AI prompt
curl -X POST "http://117.99.207.32:4000/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Test from internet!"}'
```

## 📊 Current Status

### **✅ Working:**
- Local access: `http://localhost:4000`
- Network access: `http://10.28.47.130:4000`
- AI model: ONEIT 28B
- No authentication required

### **⏳ Pending:**
- Public access: `http://117.99.207.32:4000` (requires router config)

## 🛡️ Security Notes

- **Public Access:** Anyone can use your AI model
- **No Authentication:** Direct access without login
- **Monitor Usage:** Keep track of who's using it
- **Rate Limiting:** Consider adding limits if needed

## 🔄 Keep It Running

**For 24/7 access:**
1. Keep your computer running
2. Keep the tunnel process running
3. Consider using a VPS for permanent access

## 📱 Share Examples

### **For Friends:**
"Hey! I have my own AI model running. Try it at: http://117.99.207.32:4000"

### **For Developers:**
"API endpoint: http://117.99.207.32:4000/api/prompt"

### **For Mobile Users:**
"Open this link on your phone: http://117.99.207.32:4000"

## 🌍 Global Reach

Your AI model will be accessible from:
- **Any country**
- **Any device**
- **Any network**
- **24/7 availability** (when your computer is on)

## 🎉 Success!

Once you configure your router, your AI model will be publicly accessible to everyone at:
**http://117.99.207.32:4000**
