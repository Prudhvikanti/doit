# 🚀 Vercel Deployment Guide

## How Vercel Works for Your Project

### **Architecture:**
```
Internet User → Vercel Cloud → Your Local Computer (Ollama Models)
```

### **Step 1: Deploy to Vercel**
```bash
./deploy-to-vercel.sh
```

### **Step 2: Get Your Vercel URL**
After deployment, you'll get a URL like:
```
https://your-project-name.vercel.app
```

### **Step 3: Connect to Local Ollama**
The Vercel deployment will try to connect to your local Ollama at:
```
http://localhost:11434
```

### **Step 4: Make It Publicly Accessible**
You need to expose your local Ollama to the internet. Options:

#### **Option A: Use Tunneling (Recommended)**
```bash
# Start your local server
npm run pm2:start

# Start tunneling to expose Ollama
ssh -R 80:localhost:11434 serveo.net
```

#### **Option B: Port Forwarding**
- Configure router to forward port 11434
- Use your public IP: `http://YOUR_PUBLIC_IP:11434`

### **Step 5: Update Vercel Environment**
In Vercel dashboard, set environment variables:
```
LOCAL_OLLAMA_URL = http://YOUR_TUNNEL_URL
DEFAULT_MODEL = fghjmkkk/oneit28b:latest
```

## Benefits of Vercel Deployment:

✅ **Permanent Public URL**
✅ **Professional Domain**
✅ **Automatic HTTPS**
✅ **Global CDN**
✅ **Easy Updates**
✅ **Free Tier Available**

## Current Status:
- ✅ Vercel configuration ready
- ✅ Deployment script ready
- ✅ Cloud backend optimized
- ⏳ Ready to deploy
