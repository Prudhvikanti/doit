# 🚀 **Continuous Server Management Guide**

## ✅ **Scripts Created for Continuous Running:**

### **1. Main Management Script:**
```bash
./keep-server-running.sh
```

### **2. Simple Continuous Script:**
```bash
./start-continuous-server.sh
```

### **3. macOS Launch Agent:**
```bash
launchd-service.plist
```

## 🔧 **How to Use:**

### **Option 1: Manual Start (Recommended)**
```bash
# Start server and tunnel
./keep-server-running.sh start

# Start continuous monitoring
./keep-server-running.sh monitor
```

### **Option 2: Simple Continuous Start**
```bash
# Start and keep running
./start-continuous-server.sh
```

### **Option 3: Auto-start on Boot (macOS)**
```bash
# Install as launch agent
cp launchd-service.plist ~/Library/LaunchAgents/
launchctl load ~/Library/LaunchAgents/launchd-service.plist

# To uninstall later:
# launchctl unload ~/Library/LaunchAgents/launchd-service.plist
```

## 📋 **Available Commands:**

### **Main Script Commands:**
```bash
./keep-server-running.sh start     # Start server and tunnel
./keep-server-running.sh stop      # Stop everything
./keep-server-running.sh restart   # Restart everything
./keep-server-running.sh monitor   # Start continuous monitoring
./keep-server-running.sh status    # Show current status
./keep-server-running.sh help      # Show help
```

## 🎯 **Key Features:**

### **1. Automatic Restart:**
- ✅ Monitors server every 30 seconds
- ✅ Restarts if server goes down
- ✅ Restarts if Cloudflare tunnel goes down
- ✅ Maintains same URL when possible

### **2. URL Management:**
- ✅ Saves current URL to `current_cloudflare_url.txt`
- ✅ Updates URL if tunnel restarts
- ✅ Shows current URL in status

### **3. Logging:**
- ✅ Server logs: `server.log`
- ✅ Error logs: `server-error.log`
- ✅ Cloudflare logs: `cloudflared.log`

## 🚀 **Quick Start:**

### **1. Start Everything:**
```bash
cd /Users/prudhvi1/flder
./keep-server-running.sh start
```

### **2. Start Continuous Monitoring:**
```bash
./keep-server-running.sh monitor
```

### **3. Check Status:**
```bash
./keep-server-running.sh status
```

## 📊 **Status Information:**

### **Server Status:**
- **Express Server:** ✅ Running (PM2 managed)
- **Cloudflare Tunnel:** ✅ Active
- **Current URL:** Saved in `current_cloudflare_url.txt`
- **Monitoring:** ✅ Active every 30 seconds

### **Files Created:**
- `keep-server-running.sh` - Main management script
- `start-continuous-server.sh` - Simple continuous script
- `launchd-service.plist` - macOS auto-start service
- `current_cloudflare_url.txt` - Current Cloudflare URL
- `cloudflared.log` - Cloudflare tunnel logs
- `server.log` - Server output logs
- `server-error.log` - Server error logs

## 🔄 **Continuous Operation:**

### **What the Script Does:**
1. **Starts Express server** using PM2
2. **Starts Cloudflare tunnel** and captures URL
3. **Monitors every 30 seconds** for:
   - Server status
   - Tunnel status
   - URL availability
4. **Automatically restarts** if anything goes down
5. **Maintains same URL** when possible
6. **Logs everything** for debugging

### **Monitoring Features:**
- ✅ **Server Health:** Checks PM2 status
- ✅ **Tunnel Health:** Checks cloudflared process
- ✅ **URL Tracking:** Saves and updates URL
- ✅ **Auto-restart:** Restarts failed services
- ✅ **Logging:** Comprehensive logging

## 🛠️ **Troubleshooting:**

### **If Server Stops:**
```bash
# Check status
./keep-server-running.sh status

# Restart everything
./keep-server-running.sh restart

# Check logs
tail -f server.log
tail -f server-error.log
```

### **If URL Changes:**
```bash
# Check current URL
cat current_cloudflare_url.txt

# Restart tunnel
./keep-server-running.sh restart
```

### **If Cloudflare Fails:**
```bash
# Check cloudflare logs
tail -f cloudflared.log

# Restart tunnel
pkill -f cloudflared
./keep-server-running.sh start
```

## 📱 **For Your Website:**

### **Get Current URL:**
```bash
# Check current URL
cat current_cloudflare_url.txt
```

### **Update Your Website:**
```javascript
// Use the URL from current_cloudflare_url.txt
const API_BASE_URL = 'https://your-current-url.trycloudflare.com';
```

## ✅ **Ready for Continuous Operation!**

- **Server:** ✅ Will run continuously
- **Tunnel:** ✅ Will maintain connection
- **URL:** ✅ Will be saved and tracked
- **Monitoring:** ✅ Will restart if needed
- **Logging:** ✅ Will track everything

## 🎉 **Your Server Will Run Continuously!**

**Scripts Created:**
- `keep-server-running.sh` - Main management script
- `start-continuous-server.sh` - Simple continuous script
- `launchd-service.plist` - macOS auto-start service

**Your server will now run continuously and maintain the same URL!** 🚀

**To start:** `./keep-server-running.sh monitor`
**To stop:** `./keep-server-running.sh stop`
**To check:** `./keep-server-running.sh status`

