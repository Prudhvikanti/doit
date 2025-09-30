# 🚀 Netlify Deployment Guide

## 📦 Netlify Package Contents

### Core Files (Upload These)
- ✅ `index.html` - Main AI chat page
- ✅ `ai-chat-widget.html` - Floating chat widget  
- ✅ `hostinger-ai-integration.php` - Backend API
- ✅ `netlify.toml` - Netlify configuration

## 🚀 Quick Deployment Steps

### Method 1: Drag & Drop (Easiest)

1. **Go to Netlify:**
   - Visit: https://app.netlify.com
   - Login with GitHub, GitLab, or email

2. **Drag & Drop:**
   - Drag the entire `netlify/` folder to the Netlify dashboard
   - Wait for deployment to complete

3. **Get Your URL:**
   - Netlify will give you a URL like: `https://amazing-name-123456.netlify.app`
   - Your AI will be live at this URL!

### Method 2: Git Repository

1. **Create GitHub Repository:**
   - Create a new repo on GitHub
   - Upload all files from `netlify/` folder
   - Push to GitHub

2. **Connect to Netlify:**
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Connect your GitHub repository
   - Deploy automatically

## 🔧 Configuration

### Update PHP File
Edit `hostinger-ai-integration.php` line 8:
```php
$ai_tunnel_url = 'http://10.28.47.130:4000';
```

### Netlify Settings
The `netlify.toml` file handles:
- ✅ API routing (`/api/prompt` → PHP file)
- ✅ CORS headers
- ✅ Security headers
- ✅ Redirects

## 🧪 Test Your Deployment

After deployment, test these URLs:
- ✅ `https://your-site.netlify.app/` - Main AI chat
- ✅ `https://your-site.netlify.app/ai-chat-widget.html` - Widget
- ✅ `https://your-site.netlify.app/ai-health` - Health check
- ✅ `https://your-site.netlify.app/api/prompt` - API

## 🎯 What You Get

Your AI model will be live on Netlify with:
- ✅ **HTTPS security** - Automatic SSL
- ✅ **Global CDN** - Fast worldwide access
- ✅ **Professional design** - Beautiful interface
- ✅ **Mobile friendly** - Works on all devices
- ✅ **ONEIT 28B powered** - Advanced AI responses
- ✅ **No authentication** - Direct access
- ✅ **Automatic deployments** - Update with Git push

## 🚨 Important Notes

- **Your local tunnel MUST be running** on port 4000
- **Update the tunnel URL** in the PHP file
- **Netlify handles HTTPS automatically**
- **No server configuration needed**

## 📞 Troubleshooting

### Problem: AI not responding
**Solution:** Check if your local tunnel is running on port 4000

### Problem: 404 errors
**Solution:** Check `netlify.toml` file is uploaded correctly

### Problem: CORS errors
**Solution:** The `netlify.toml` file handles CORS automatically

## 🎉 Success!

Once deployed, your AI model will be live at:
- **Main Page:** `https://your-site.netlify.app/`
- **Widget:** `https://your-site.netlify.app/ai-chat-widget.html`
- **API:** `https://your-site.netlify.app/api/prompt`

**Netlify is easier than Hostinger - just drag and drop!** 🚀
