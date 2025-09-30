# ✅ Hostinger Upload Checklist

## 📁 Files to Upload

### 1. Backend API
- [ ] `hostinger-ai-integration.php` → Upload to root directory

### 2. Frontend Pages
- [ ] `ai-chat-page.html` → Upload to root directory
- [ ] `ai-chat-widget.html` → Upload to root directory

### 3. Configuration
- [ ] `.htaccess` → Upload to root directory (or update existing)

## 🔧 Configuration Steps

### 1. Update Tunnel URL
- [ ] Edit `hostinger-ai-integration.php` line 8
- [ ] Set: `$ai_tunnel_url = 'http://10.28.47.130:4000';`

### 2. Update .htaccess
- [ ] Add routing rules to existing .htaccess
- [ ] Or replace with new .htaccess file

### 3. Enable SSL
- [ ] Go to SSL section in Hostinger control panel
- [ ] Enable free SSL certificate

## 🧪 Testing

### 1. Health Check
- [ ] Test: `https://your-domain.com/ai-health`
- [ ] Should return: `{"status":"OK"}`

### 2. AI Chat
- [ ] Test: `https://your-domain.com/ai-chat-page.html`
- [ ] Should show AI chat interface

### 3. API Test
- [ ] Test: `https://your-domain.com/ai-chat`
- [ ] Should connect to your local AI system

## 🎉 Success!

Your AI model will be live on Hostinger with:
- ✅ HTTPS security
- ✅ Professional design
- ✅ Mobile friendly
- ✅ ONEIT 28B powered
- ✅ No authentication required
