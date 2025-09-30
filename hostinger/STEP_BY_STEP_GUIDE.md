# 🚀 Complete Hostinger Deployment Guide

## 📋 Step-by-Step Process

### Step 1: Access Hostinger Control Panel
1. **Open your web browser**
2. **Go to:** https://www.hostinger.com
3. **Click "Login"** (top right corner)
4. **Enter your credentials:**
   - Email/Username
   - Password
5. **Click "Login"**

### Step 2: Access File Manager
1. **In your Hostinger dashboard, look for:**
   - "File Manager" or
   - "hPanel" or
   - "Control Panel"
2. **Click on "File Manager"**
3. **Navigate to your website's root directory:**
   - Look for `public_html` folder
   - This is where your website files go

### Step 3: Upload Files
1. **In File Manager, navigate to `public_html`**
2. **Click "Upload Files" or drag & drop**
3. **Upload these 4 files from your `hostinger/` folder:**
   - `hostinger-ai-integration.php`
   - `ai-chat-page.html`
   - `ai-chat-widget.html`
   - `.htaccess`

### Step 4: Configure the AI Integration
1. **In File Manager, find `hostinger-ai-integration.php`**
2. **Right-click and select "Edit"**
3. **Find line 8 that says:**
   ```php
   $ai_tunnel_url = 'http://10.28.47.130:4000';
   ```
4. **Make sure this URL is correct** (this should match your local tunnel)
5. **Save the file**

### Step 5: Enable SSL Certificate
1. **Go back to your Hostinger dashboard**
2. **Look for "SSL" or "Security" section**
3. **Click on "SSL"**
4. **Enable "Free SSL Certificate"**
5. **Wait for it to activate (usually 5-10 minutes)**

### Step 6: Test Your Deployment
1. **Open a new browser tab**
2. **Go to:** `https://your-domain.com/ai-chat-page.html`
3. **You should see the AI chat interface**
4. **Test the health check:** `https://your-domain.com/ai-health`
5. **Test the API:** `https://your-domain.com/ai-chat`

## 🧪 Testing Checklist

### ✅ Health Check
- **URL:** `https://your-domain.com/ai-health`
- **Expected:** `{"status":"OK"}`
- **If not working:** Check if your local tunnel is running

### ✅ AI Chat Page
- **URL:** `https://your-domain.com/ai-chat-page.html`
- **Expected:** Beautiful AI chat interface
- **If not working:** Check file upload and .htaccess

### ✅ API Test
- **URL:** `https://your-domain.com/ai-chat`
- **Expected:** API response from your local AI
- **If not working:** Check tunnel URL in PHP file

## 🔧 Troubleshooting

### Problem: Files not uploading
**Solution:** Make sure you're in the `public_html` directory

### Problem: SSL not working
**Solution:** Wait 10-15 minutes for SSL to activate

### Problem: AI not responding
**Solution:** Check if your local tunnel is running on port 4000

### Problem: 404 errors
**Solution:** Check .htaccess file is uploaded correctly

## 🎉 Success!

Once everything is working, your AI model will be live at:
- **Main Page:** `https://your-domain.com/ai-chat-page.html`
- **Widget:** `https://your-domain.com/ai-chat-widget.html`
- **API:** `https://your-domain.com/ai-chat`

## 📞 Need Help?

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all files are uploaded
3. Ensure your local tunnel is running
4. Test each URL step by step
