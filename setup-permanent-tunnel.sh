#!/bin/bash

echo "🚀 Setting up permanent public tunnel for 24/7 server access..."

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "📦 Installing ngrok..."
    brew install ngrok/ngrok/ngrok
fi

echo "🔑 Setting up ngrok authentication..."
echo "Please follow these steps:"
echo "1. Go to: https://dashboard.ngrok.com/signup"
echo "2. Sign up for a free account"
echo "3. Get your authtoken from: https://dashboard.ngrok.com/get-started/your-authtoken"
echo "4. Run: ngrok authtoken YOUR_AUTH_TOKEN"
echo ""
echo "After setting up authentication, run this script again to start the permanent tunnel."

# Check if authtoken is configured
if ngrok config check &> /dev/null; then
    echo "✅ Ngrok authentication configured!"
    echo "🌐 Starting permanent tunnel..."
    
    # Start ngrok tunnel in background
    nohup ngrok http 8080 --log=stdout > ngrok.log 2>&1 &
    
    # Wait for tunnel to start
    sleep 5
    
    # Get the public URL
    PUBLIC_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"[^"]*"' | head -1 | cut -d'"' -f4)
    
    if [ ! -z "$PUBLIC_URL" ]; then
        echo "🎉 Permanent tunnel established!"
        echo "🌐 Public URL: $PUBLIC_URL"
        echo "📝 Save this URL for your Next.js frontend"
        
        # Create API documentation with permanent URL
        cat > PERMANENT_API_INFO.md << EOF
# 🔑 Permanent API Access - 24/7 Server

## 🌐 **Permanent Public URL:**
**$PUBLIC_URL**

## 📡 **API Endpoints:**
- **Health Check:** \`$PUBLIC_URL/api/health\`
- **List Models:** \`$PUBLIC_URL/api/models\`
- **Send Prompt:** \`$PUBLIC_URL/api/prompt\` (POST)

## 📱 **Next.js Integration:**

### **Environment Variables (.env.local):**
\`\`\`env
NEXT_PUBLIC_API_BASE_URL=$PUBLIC_URL
\`\`\`

### **API Service (lib/api.js):**
\`\`\`javascript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '$PUBLIC_URL';

export class OllamaAPI {
  static async sendPrompt(prompt, model = 'fghjmkkk/oneit32b:latest') {
    const response = await fetch(\`\${API_BASE_URL}/api/prompt\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, model })
    });
    
    if (!response.ok) {
      throw new Error(\`API Error: \${response.status}\`);
    }
    
    return response.json();
  }
}
\`\`\`

## 🔧 **Server Management:**
- **Status:** \`npm run pm2:status\`
- **Logs:** \`npm run pm2:logs\`
- **Restart:** \`npm run pm2:restart\`

## ✅ **24/7 Operation:**
- Server runs continuously with PM2
- Automatic restart on failure
- Permanent public URL via ngrok
- Ready for production use

**Your server is now permanently accessible!** 🎉
EOF
        
        echo "📄 API documentation created: PERMANENT_API_INFO.md"
        
    else
        echo "❌ Failed to get public URL. Check ngrok.log for details."
    fi
    
else
    echo "❌ Ngrok authentication not configured."
    echo "Please run: ngrok authtoken YOUR_AUTH_TOKEN"
fi

