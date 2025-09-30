# 🐧 Free Linux Server Deployment Guide

## 🚀 What You Get

**Free Linux Server** that:
- ✅ **Receives prompts** from users worldwide
- ✅ **Forwards to your local system** (your ONEIT 28B model)
- ✅ **Sends responses back** to users
- ✅ **Always online** (24/7 availability)
- ✅ **HTTPS security** (automatic SSL)
- ✅ **Global access** (fast worldwide)

## 📋 How It Works

```
User → Free Linux Server → Your Local System → ONEIT 28B → Response → User
```

1. **User sends prompt** to your free Linux server
2. **Linux server receives** the prompt
3. **Forwards to your local system** (via Cloudflare tunnel)
4. **Your ONEIT 28B responds** through the tunnel
5. **Linux server sends response** back to user

## 🚀 Deployment Steps

### Step 1: Create Railway Account
1. **Go to:** https://railway.app
2. **Click:** "Start a New Project"
3. **Sign up** with GitHub (recommended)
4. **Verify your email**

### Step 2: Deploy Your Server
1. **Click:** "Deploy from GitHub repo" OR "Deploy from folder"
2. **Upload** the entire `railway/` folder
3. **Wait** for deployment (2-3 minutes)

### Step 3: Configure Environment Variables
1. **Go to:** Your project settings
2. **Add environment variable:**
   - **Name:** `LOCAL_AI_URL`
   - **Value:** `https://norman-spatial-declined-bloomberg.trycloudflare.com`
3. **Add another variable:**
   - **Name:** `DEFAULT_MODEL`
   - **Value:** `fghjmkkk/oneit28b:latest`

### Step 4: Get Your Free Server URL
1. **Railway will give you a URL** like: `https://your-app-name.railway.app`
2. **Your free Linux server is now live!**

## 🧪 Test Your Free Server

### Test URLs:
- ✅ `https://your-app-name.railway.app/` - Main chat interface
- ✅ `https://your-app-name.railway.app/api/health` - Health check
- ✅ `https://your-app-name.railway.app/api/models` - Model info
- ✅ `https://your-app-name.railway.app/api/prompt` - AI chat

## 🎯 What You Get

Your free Linux server will provide:
- ✅ **24/7 availability** - Always online
- ✅ **HTTPS security** - Automatic SSL
- ✅ **Global CDN** - Fast worldwide access
- ✅ **Professional interface** - Beautiful chat UI
- ✅ **ONEIT 28B powered** - Your local AI model
- ✅ **No cost** - Completely free
- ✅ **Auto-scaling** - Handles multiple users

## 🔧 Configuration

### Environment Variables:
```bash
LOCAL_AI_URL=https://norman-spatial-declined-bloomberg.trycloudflare.com
DEFAULT_MODEL=fghjmkkk/oneit28b:latest
```

### Update Your Local System URL:
If your Cloudflare tunnel URL changes, update the `LOCAL_AI_URL` environment variable in Railway.

## 🚨 Important Notes

- **Your local system must be running** (Cloudflare tunnel)
- **Update the tunnel URL** if it changes
- **Free tier has limits** (but generous for personal use)
- **Server restarts automatically** if it crashes

## 📊 Free Tier Limits

- ✅ **500 hours/month** - More than enough
- ✅ **1GB RAM** - Sufficient for AI proxy
- ✅ **1GB storage** - Plenty of space
- ✅ **Unlimited requests** - No API limits
- ✅ **HTTPS included** - Free SSL

## 🎉 Success!

Once deployed, your free Linux server will:
- ✅ **Receive prompts** from users worldwide
- ✅ **Connect to your local system** automatically
- ✅ **Provide AI responses** using your ONEIT 28B model
- ✅ **Work 24/7** without any maintenance

**Your AI model is now accessible worldwide through a free Linux server!** 🐧🌐
