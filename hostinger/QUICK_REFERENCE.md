# ⚡ Quick Reference Card

## 🚀 Hostinger Login & Upload

### 1. Login to Hostinger
- **URL:** https://www.hostinger.com
- **Click:** "Login" (top right)
- **Enter:** Your email and password

### 2. Access File Manager
- **Look for:** "File Manager" or "hPanel"
- **Navigate to:** `public_html` folder

### 3. Upload 4 Files
Upload these files from your `hostinger/` folder:
- ✅ `hostinger-ai-integration.php`
- ✅ `ai-chat-page.html`
- ✅ `ai-chat-widget.html`
- ✅ `.htaccess`

### 4. Enable SSL
- **Go to:** SSL section in Hostinger
- **Enable:** Free SSL Certificate
- **Wait:** 5-10 minutes for activation

### 5. Test Your AI
- **Main Page:** `https://your-domain.com/ai-chat-page.html`
- **Health Check:** `https://your-domain.com/ai-health`
- **API:** `https://your-domain.com/ai-chat`

## 🔧 Important Notes

- **Make sure your local tunnel is running on port 4000**
- **Check that `hostinger-ai-integration.php` has the correct tunnel URL**
- **Wait for SSL to activate before testing**
- **All files must be in the `public_html` directory**

## 🎯 Expected Results

- ✅ **HTTPS security** - All URLs use https://
- ✅ **Professional design** - Beautiful AI chat interface
- ✅ **Mobile friendly** - Works on all devices
- ✅ **ONEIT 28B powered** - Advanced AI responses
- ✅ **No authentication** - Direct access for everyone
- ✅ **Global access** - Works worldwide

## 🚨 Troubleshooting

**If AI not responding:**
- Check local tunnel is running
- Verify tunnel URL in PHP file
- Test health endpoint first

**If SSL not working:**
- Wait 10-15 minutes
- Clear browser cache
- Try incognito mode

**If files not uploading:**
- Make sure you're in `public_html`
- Check file permissions
- Try uploading one file at a time
