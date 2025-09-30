# 📁 Hostinger Upload Files

## 🚀 Ready-to-Upload Files

### 1. Backend API File
**File:** `hostinger-ai-integration.php`
- Handles AI chat requests
- Connects to your local AI system
- Manages CORS and error handling

### 2. Main AI Chat Page
**File:** `ai-chat-page.html`
- Standalone AI chat interface
- Professional design
- Mobile-friendly

### 3. Chat Widget
**File:** `ai-chat-widget.html`
- Floating chat widget
- Real-time messaging
- Can be embedded in existing pages

### 4. Configuration File
**File:** `.htaccess`
- HTTPS redirect
- API routing
- Security headers

## 📋 Upload Instructions

### Step 1: Access Hostinger File Manager
1. Login to your Hostinger control panel
2. Go to File Manager
3. Navigate to your website's root directory (public_html)

### Step 2: Upload Files
Upload these 4 files to your website root:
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
- `https://your-domain.com/ai-chat-page.html`
- `https://your-domain.com/ai-health`
- `https://your-domain.com/ai-chat`

## 🎉 Result

Your AI model will be live on Hostinger with HTTPS security!
