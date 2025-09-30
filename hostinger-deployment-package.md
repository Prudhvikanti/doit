# 🚀 Hostinger Deployment Package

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

### 3. Main AI Page
**File:** `ai-chat-page.html`
- Standalone AI chat page
- Professional design
- Direct access to your AI model

### 4. Configuration
**File:** `.htaccess`
- HTTPS redirect
- API routing
- Security headers

## 🔧 Step-by-Step Deployment

### Step 1: Access Hostinger File Manager

1. **Login** to your Hostinger control panel
2. **Go to File Manager**
3. **Navigate** to your website's root directory (usually `public_html`)

### Step 2: Upload Files

**Upload these files to your website root:**

```
public_html/
├── hostinger-ai-integration.php    (Backend API)
├── ai-chat-widget.html             (Chat widget)
├── ai-chat-page.html               (Main AI page)
└── .htaccess                       (Configuration)
```

### Step 3: Update .htaccess

**Add these lines to your existing .htaccess file:**

```apache
# Force HTTPS redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# AI Chat routing
RewriteCond %{REQUEST_URI} ^/ai-chat$
RewriteRule ^ai-chat$ hostinger-ai-integration.php [L]

RewriteCond %{REQUEST_URI} ^/ai-health$
RewriteRule ^ai-health$ hostinger-ai-integration.php [L]

# CORS headers
Header always set Access-Control-Allow-Origin "*"
Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS"
Header always set Access-Control-Allow-Headers "Content-Type"
```

### Step 4: Update Tunnel URL

**Edit `hostinger-ai-integration.php` line 8:**

```php
$ai_tunnel_url = 'http://10.28.47.130:4000';  // Your tunnel URL
```

**Or for public access (after router config):**
```php
$ai_tunnel_url = 'http://117.99.207.32:4000';  // Your public IP
```

### Step 5: Enable SSL

1. **Go to SSL section** in Hostinger control panel
2. **Enable free SSL certificate**
3. **Force HTTPS** redirect (already in .htaccess)

## 🧪 Testing Your Deployment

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

### Test 3: Frontend Access
1. **Visit** `https://your-domain.com/ai-chat-page.html`
2. **Type** a message
3. **See** AI response from your local system

## 🌐 Your Final URLs

**After deployment:**
- **Main AI Page:** `https://your-domain.com/ai-chat-page.html`
- **AI Chat API:** `https://your-domain.com/ai-chat`
- **AI Health Check:** `https://your-domain.com/ai-health`
- **Chat Widget:** `https://your-domain.com/ai-chat-widget.html`

## 📱 Features

### AI Chat Page
- ✅ **Professional design** - Beautiful interface
- ✅ **Real-time messaging** - Instant AI responses
- ✅ **Mobile friendly** - Works on all devices
- ✅ **HTTPS secure** - All data encrypted
- ✅ **ONEIT 28B powered** - Advanced AI responses

### Integration Benefits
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

### If HTTPS doesn't work:
1. **Enable SSL** in Hostinger control panel
2. **Wait 24 hours** for SSL to activate
3. **Check .htaccess** file is uploaded
4. **Clear browser cache**

## 🎉 Result

Your Hostinger website will have:
- **Professional AI chat** powered by your local ONEIT 28B model
- **HTTPS security** for all communications
- **Global accessibility** from anywhere
- **No authentication issues** like Vercel
- **Custom domain** for professional appearance

**Your users can chat with your AI model directly on your Hostinger website!** 🤖🌐
