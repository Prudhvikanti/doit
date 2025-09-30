# 🌐 Hostinger + Local AI Integration Guide

## 🎯 How It Works

**Flow:** Frontend (Hostinger) → Local AI System → Response to Frontend

1. **User types message** on your Hostinger website
2. **Hostinger sends request** to your local AI system (via tunnel)
3. **Local AI processes** with ONEIT 28B model
4. **Response sent back** to Hostinger frontend
5. **User sees AI response** on your website

## 📁 Files to Upload to Hostinger

### 1. AI Integration Backend
**File:** `hostinger-ai-integration.php`
- Handles API requests from frontend
- Connects to your local AI system
- Manages CORS and error handling

### 2. AI Chat Widget
**File:** `ai-chat-widget.html`
- Beautiful chat interface
- Real-time messaging
- Mobile-friendly design

### 3. Update .htaccess
**Add to your existing .htaccess:**
```apache
# AI Chat routing
RewriteCond %{REQUEST_URI} ^/ai-chat$
RewriteRule ^ai-chat$ hostinger-ai-integration.php [L]

RewriteCond %{REQUEST_URI} ^/ai-health$
RewriteRule ^ai-health$ hostinger-ai-integration.php [L]
```

## 🔧 Setup Steps

### Step 1: Upload Files to Hostinger

1. **Login** to your Hostinger control panel
2. **Go to File Manager**
3. **Navigate** to your website's root directory
4. **Upload** the files:
   - `hostinger-ai-integration.php`
   - `ai-chat-widget.html`

### Step 2: Update .htaccess

**Add these lines to your existing .htaccess file:**
```apache
# AI Chat routing
RewriteCond %{REQUEST_URI} ^/ai-chat$
RewriteRule ^ai-chat$ hostinger-ai-integration.php [L]

RewriteCond %{REQUEST_URI} ^/ai-health$
RewriteRule ^ai-health$ hostinger-ai-integration.php [L]
```

### Step 3: Update Tunnel URL

**Edit `hostinger-ai-integration.php` line 8:**
```php
$ai_tunnel_url = 'http://10.28.47.130:4000';  // Your tunnel URL
```

**Or for public access (after router config):**
```php
$ai_tunnel_url = 'http://117.99.207.32:4000';  // Your public IP
```

### Step 4: Add Chat Widget to Your Website

**Add this to your existing website's HTML:**
```html
<!-- Add this before closing </body> tag -->
<script>
// Load AI chat widget
const script = document.createElement('script');
script.src = '/ai-chat-widget.html';
document.body.appendChild(script);
</script>
```

**Or include the widget directly:**
```html
<!-- Add this to your website -->
<iframe src="/ai-chat-widget.html" width="350" height="500" frameborder="0"></iframe>
```

## 🧪 Testing Your Integration

### Test 1: Health Check
```bash
curl "https://your-domain.com/ai-health"
```

### Test 2: AI Chat
```bash
curl -X POST "https://your-domain.com/ai-chat" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello from Hostinger!"}'
```

### Test 3: Frontend Integration
1. **Visit** your Hostinger website
2. **Click** the AI chat button (🤖)
3. **Type** a message
4. **See** AI response from your local system

## 🌐 Your Final URLs

**After integration:**
- **Main Website:** `https://your-domain.com`
- **AI Chat API:** `https://your-domain.com/ai-chat`
- **AI Health Check:** `https://your-domain.com/ai-health`
- **Chat Widget:** `https://your-domain.com/ai-chat-widget.html`

## 📱 Features

### AI Chat Widget
- ✅ **Floating chat button** - Always accessible
- ✅ **Real-time messaging** - Instant responses
- ✅ **Mobile friendly** - Works on all devices
- ✅ **Professional design** - Matches your website
- ✅ **ONEIT 28B powered** - Advanced AI responses

### Integration Benefits
- ✅ **HTTPS secure** - All data encrypted
- ✅ **No authentication** - Direct access
- ✅ **Custom domain** - Professional URL
- ✅ **Global access** - Works worldwide
- ✅ **Local AI power** - Your own ONEIT 28B model

## 🔧 Troubleshooting

### If AI chat doesn't work:
1. **Check tunnel URL** in `hostinger-ai-integration.php`
2. **Test tunnel directly:** `http://10.28.47.130:4000/health`
3. **Check PHP errors** in Hostinger logs
4. **Verify .htaccess** routing rules

### If chat widget doesn't appear:
1. **Check file permissions** (644 for files)
2. **Verify .htaccess** is working
3. **Test widget directly:** `https://your-domain.com/ai-chat-widget.html`
4. **Check browser console** for errors

## 🎉 Result

Your Hostinger website will have:
- **Professional AI chat** powered by your local ONEIT 28B model
- **HTTPS security** for all communications
- **Global accessibility** from anywhere
- **No authentication issues** like Vercel
- **Custom domain** for professional appearance

**Your users can chat with your AI model directly on your Hostinger website!** 🤖🌐
