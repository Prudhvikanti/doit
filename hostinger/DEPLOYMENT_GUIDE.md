# 🚀 Hostinger Deployment Guide

## 📦 Complete Deployment Package

This folder contains everything you need to deploy your AI model to Hostinger.

## 📁 Files Included

### Core Files (Upload These)
1. **`hostinger-ai-integration.php`** - Backend API
2. **`ai-chat-page.html`** - Main AI chat page
3. **`ai-chat-widget.html`** - Floating chat widget
4. **`.htaccess`** - Configuration file

### Documentation Files
5. **`README.md`** - This file
6. **`UPLOAD_CHECKLIST.md`** - Step-by-step checklist
7. **`DEPLOYMENT_GUIDE.md`** - This guide

## 🚀 Quick Start

### 1. Upload Files
1. Login to Hostinger control panel
2. Go to File Manager
3. Navigate to `public_html` directory
4. Upload all 4 core files

### 2. Configure
1. Edit `hostinger-ai-integration.php` line 8:
   ```php
   $ai_tunnel_url = 'http://10.28.47.130:4000';
   ```

### 3. Enable SSL
1. Go to SSL section in Hostinger
2. Enable free SSL certificate

### 4. Test
Visit: `https://your-domain.com/ai-chat-page.html`

## 🎯 What You Get

- ✅ **Professional AI Chat Interface**
- ✅ **HTTPS Security**
- ✅ **Mobile Friendly**
- ✅ **ONEIT 28B Powered**
- ✅ **No Authentication Required**
- ✅ **Global Access**

## 📞 Support

If you need help:
1. Check the `UPLOAD_CHECKLIST.md`
2. Verify all files are uploaded
3. Test the health endpoint first
4. Ensure your local AI system is running

## 🎉 Success!

Once deployed, your AI model will be accessible worldwide with a professional HTTPS URL!
