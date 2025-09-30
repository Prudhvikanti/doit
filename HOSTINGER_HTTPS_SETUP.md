# 🌐 Hostinger HTTPS Setup for Your AI Model

## 🎯 Overview

You can use Hostinger to create a professional HTTPS website that connects to your local AI model through your custom tunnel.

## ✅ Benefits of Using Hostinger

- **🔒 Free HTTPS/SSL Certificate** - Secure connections
- **🌍 Custom Domain Name** - Professional URL (e.g., `https://your-ai-model.com`)
- **🚀 No Authentication Issues** - Unlike Vercel
- **📱 Mobile Friendly** - Works on all devices
- **🌐 Global CDN** - Fast access worldwide
- **💰 Affordable** - Starting from $1.99/month

## 🔧 Setup Options

### Option 1: Static Website with API Proxy

**Create a simple HTML page that calls your tunnel:**

```html
<!DOCTYPE html>
<html>
<head>
    <title>Your AI Model</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
    <h1>Your AI Model</h1>
    <input type="text" id="prompt" placeholder="Ask your AI model...">
    <button onclick="sendPrompt()">Send</button>
    <div id="response"></div>

    <script>
    async function sendPrompt() {
        const prompt = document.getElementById('prompt').value;
        const response = await fetch('http://10.28.47.130:4000/api/prompt', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({prompt: prompt})
        });
        const data = await response.json();
        document.getElementById('response').innerHTML = data.response;
    }
    </script>
</body>
</html>
```

### Option 2: Node.js Backend on Hostinger

**Deploy your server.js to Hostinger:**

1. **Upload your project files** to Hostinger
2. **Install Node.js** (if not available)
3. **Run your server** on Hostinger
4. **Connect to your local Ollama** through your tunnel

### Option 3: PHP Proxy (Recommended)

**Create a PHP file that proxies requests to your tunnel:**

```php
<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$tunnel_url = 'http://10.28.47.130:4000';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_SERVER['REQUEST_URI'] === '/api/prompt') {
    $input = json_decode(file_get_contents('php://input'), true);
    $prompt = $input['prompt'] ?? '';
    
    $response = file_get_contents($tunnel_url . '/api/prompt', false, stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/json',
            'content' => json_encode(['prompt' => $prompt])
        ]
    ]));
    
    echo $response;
} else {
    echo json_encode(['error' => 'Invalid request']);
}
?>
```

## 🚀 Step-by-Step Setup

### Step 1: Get Hostinger Account

1. **Sign up** at https://www.hostinger.com
2. **Choose a plan** (Shared Hosting starts at $1.99/month)
3. **Register a domain** or use subdomain

### Step 2: Upload Your Files

1. **Access File Manager** in Hostinger control panel
2. **Upload your files** to public_html folder
3. **Set permissions** (755 for folders, 644 for files)

### Step 3: Configure SSL

1. **Go to SSL section** in Hostinger control panel
2. **Enable free SSL certificate**
3. **Force HTTPS** redirect

### Step 4: Test Your Setup

**Your HTTPS URL will be:**
```
https://your-domain.com
```

**Test API:**
```bash
curl -X POST "https://your-domain.com/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello from HTTPS!"}'
```

## 🔧 Configuration Files

### .htaccess (for Apache)
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# CORS headers
Header always set Access-Control-Allow-Origin "*"
Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS"
Header always set Access-Control-Allow-Headers "Content-Type"
```

### index.html (Main Page)
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your AI Model - HTTPS</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
        .container { background: #f5f5f5; padding: 20px; border-radius: 10px; }
        input, button { padding: 10px; margin: 5px; }
        #response { background: white; padding: 15px; margin-top: 10px; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🤖 Your AI Model</h1>
        <p>Powered by ONEIT 28B - Secure HTTPS Connection</p>
        
        <input type="text" id="prompt" placeholder="Ask your AI model anything..." style="width: 70%;">
        <button onclick="sendPrompt()">Send</button>
        
        <div id="response"></div>
    </div>

    <script>
    async function sendPrompt() {
        const prompt = document.getElementById('prompt').value;
        if (!prompt) return;
        
        document.getElementById('response').innerHTML = 'Thinking...';
        
        try {
            const response = await fetch('/api/prompt', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({prompt: prompt})
            });
            
            const data = await response.json();
            document.getElementById('response').innerHTML = data.response;
        } catch (error) {
            document.getElementById('response').innerHTML = 'Error: ' + error.message;
        }
    }
    </script>
</body>
</html>
```

## 🌐 Your Final URLs

**After Hostinger setup:**
- **Main Website:** `https://your-domain.com`
- **API Endpoint:** `https://your-domain.com/api/prompt`
- **Local Tunnel:** `http://10.28.47.130:4000` (backend)

## 📱 Share Your HTTPS AI Model

**Professional URLs to share:**
- **Web Interface:** `https://your-domain.com`
- **API for Developers:** `https://your-domain.com/api/prompt`
- **Mobile Access:** Works on any device with HTTPS

## 🔒 Security Benefits

- **HTTPS Encryption** - All data encrypted
- **SSL Certificate** - Browser trust
- **Professional Domain** - No IP addresses
- **Global CDN** - Fast worldwide access
- **No Authentication** - Direct access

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

That securely connects to your local ONEIT 28B model through your custom tunnel!
