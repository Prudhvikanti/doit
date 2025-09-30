# 🚀 Hostinger Deployment Guide for Your AI Model

## 📋 Files You Need to Upload

1. **`hostinger-index.html`** → Rename to `index.html`
2. **`api-prompt.php`** → Keep as `api-prompt.php`
3. **`.htaccess`** → Keep as `.htaccess`

## 🔧 Step-by-Step Deployment

### Step 1: Get Hostinger Account

1. **Visit:** https://www.hostinger.com
2. **Sign up** for Shared Hosting ($1.99/month)
3. **Choose a domain** or use subdomain
4. **Complete payment** and setup

### Step 2: Access File Manager

1. **Login** to Hostinger control panel
2. **Go to File Manager**
3. **Navigate** to `public_html` folder
4. **Delete** default files (index.html, etc.)

### Step 3: Upload Your Files

**Upload these files to `public_html`:**

```
public_html/
├── index.html          (rename from hostinger-index.html)
├── api-prompt.php      (your API proxy)
└── .htaccess          (configuration)
```

### Step 4: Configure SSL

1. **Go to SSL section** in control panel
2. **Enable free SSL certificate**
3. **Force HTTPS** redirect (already in .htaccess)

### Step 5: Update Tunnel URL

**Edit `api-prompt.php` and update line 8:**
```php
$tunnel_url = 'http://10.28.47.130:4000';  // Your tunnel URL
```

**Or for public access (after router config):**
```php
$tunnel_url = 'http://117.99.207.32:4000';  // Your public IP
```

## 🧪 Testing Your Deployment

### Test 1: Basic Access
```
https://your-domain.com
```

### Test 2: Health Check
```bash
curl "https://your-domain.com/health"
```

### Test 3: AI Prompt
```bash
curl -X POST "https://your-domain.com/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello from HTTPS!"}'
```

## 🌐 Your Final URLs

**After deployment:**
- **Main Website:** `https://your-domain.com`
- **API Endpoint:** `https://your-domain.com/api/prompt`
- **Health Check:** `https://your-domain.com/health`

## 📱 Share Your HTTPS AI Model

**Professional URLs to share:**
- **Web Interface:** `https://your-domain.com`
- **API for Developers:** `https://your-domain.com/api/prompt`
- **Mobile Access:** Works on any device

## 🔒 Security Features

- ✅ **HTTPS Encryption** - All data encrypted
- ✅ **SSL Certificate** - Browser trust
- ✅ **CORS Headers** - Cross-origin support
- ✅ **Security Headers** - XSS protection
- ✅ **Professional Domain** - No IP addresses

## 💰 Cost Breakdown

- **Hostinger Shared Hosting:** $1.99/month
- **Domain Name:** $0.99/year (if new)
- **SSL Certificate:** Free
- **Total:** ~$2-3/month

## 🎉 Result

You'll have a professional HTTPS website like:
```
https://your-ai-model.com
```

That securely connects to your local ONEIT 28B model!

## 🔧 Troubleshooting

### If API doesn't work:
1. **Check tunnel URL** in `api-prompt.php`
2. **Test tunnel directly:** `http://10.28.47.130:4000/health`
3. **Check PHP errors** in Hostinger logs
4. **Verify file permissions** (644 for files, 755 for folders)

### If HTTPS doesn't work:
1. **Enable SSL** in Hostinger control panel
2. **Wait 24 hours** for SSL to activate
3. **Check .htaccess** file is uploaded
4. **Clear browser cache**

## 📞 Support

- **Hostinger Support:** 24/7 chat support
- **Documentation:** https://support.hostinger.com
- **Community:** Hostinger Facebook group
