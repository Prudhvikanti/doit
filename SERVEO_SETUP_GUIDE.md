# 🌐 **Serveo.net Setup Guide**

## 🚀 **Quick Start**

### **1. Start Serveo Tunnel:**
```bash
./start-serveo.sh
```

### **2. Start Continuous Server (with monitoring):**
```bash
./start-continuous-server.sh
```

### **3. Simple Setup (one-time):**
```bash
./setup-serveo.sh
```

## 📋 **What is Serveo.net?**

Serveo.net is a free SSH tunneling service that allows you to expose your local server to the internet using SSH. It's simpler than Cloudflare tunnels and doesn't require additional software installation.

## 🔧 **How It Works:**

1. **SSH Tunnel:** Uses standard SSH to create a secure tunnel
2. **Port Forwarding:** Forwards port 80 on serveo.net to your local port 8080
3. **Public URL:** Provides a public HTTPS URL for your local server
4. **No Installation:** Works with any system that has SSH (which is most systems)

## 📡 **Commands:**

### **Start Tunnel:**
```bash
ssh -R 80:localhost:8080 serveo.net
```

### **Stop Tunnel:**
```bash
pkill -f "ssh.*serveo"
```

### **Check Status:**
```bash
ps aux | grep serveo
```

## 🌐 **URL Format:**

Your Serveo URL will look like:
```
https://[random-name].serveo.net
```

Examples:
- `https://abc123.serveo.net`
- `https://xyz789.serveo.net`
- `https://def456.serveo.net`

## ✅ **Advantages over Cloudflare:**

1. **No Installation:** No need to install cloudflared
2. **SSH-based:** Uses standard SSH (available on most systems)
3. **Simpler:** Just one SSH command
4. **Reliable:** SSH is very stable
5. **Cross-platform:** Works on Linux, macOS, Windows
6. **Secure:** SSH encryption by default

## 🔄 **Migration Steps:**

### **1. Stop Cloudflare:**
```bash
pkill -f cloudflared
```

### **2. Start Serveo:**
```bash
./start-serveo.sh
```

### **3. Update Environment Variables:**
```env
# Change from:
NEXT_PUBLIC_API_BASE_URL=https://[cloudflare-url].trycloudflare.com

# To:
NEXT_PUBLIC_API_BASE_URL=https://[your-serveo-url].serveo.net
```

## 🧪 **Testing:**

### **1. Test Health Check:**
```bash
curl https://[your-serveo-url].serveo.net/api/health
```

### **2. Test API:**
```bash
curl -X POST https://[your-serveo-url].serveo.net/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello Serveo!"}'
```

## 📝 **Notes:**

- **URL Changes:** Each time you restart, you might get a different URL
- **Persistence:** Use the continuous server script to maintain the same URL
- **Monitoring:** The continuous server script monitors and restarts if needed
- **Logs:** Check `serveo.log` for tunnel logs

## 🎉 **Ready to Use!**

Your server is now accessible via Serveo.net! The setup is complete and ready for production use.



