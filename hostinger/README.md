# 🚀 Hostinger AI Deployment Package

## 📁 Files Included

### 1. Backend API
- **`hostinger-ai-integration.php`** (2.3KB)
  - Handles AI chat requests
  - Connects to your local AI system
  - Manages CORS and error handling

### 2. Frontend Pages
- **`ai-chat-page.html`** (9.4KB)
  - Standalone AI chat interface
  - Professional design
  - Mobile-friendly

- **`ai-chat-widget.html`** (6.2KB)
  - Floating chat widget
  - Real-time messaging
  - Can be embedded in existing pages

### 3. Configuration
- **`.htaccess`** (826B)
  - HTTPS redirect
  - API routing
  - Security headers

## 📋 Upload Instructions

### Step 1: Access Hostinger
1. Login to your Hostinger control panel
2. Go to File Manager
3. Navigate to your website's root directory (public_html)

### Step 2: Upload Files
Upload all 4 files to your website root:
- `hostinger-ai-integration.php`
- `ai-chat-page.html`
- `ai-chat-widget.html`
- `.htaccess`

### Step 3: Update Configuration
Edit `hostinger-ai-integration.php` line 8:
```php
$ai_tunnel_url = 'http://10.28.47.130:4000';
```

### Step 4: Enable SSL
1. Go to SSL section in Hostinger control panel
2. Enable free SSL certificate

## 🧪 Test Your Deployment

After upload, test these URLs:
- ✅ `https://your-domain.com/ai-chat-page.html`
- ✅ `https://your-domain.com/ai-health`
- ✅ `https://your-domain.com/ai-chat`

## 🎉 Result

Your AI model will be live on Hostinger with:
- ✅ HTTPS security
- ✅ Professional design
- ✅ Mobile friendly
- ✅ ONEIT 28B powered
- ✅ No authentication required
