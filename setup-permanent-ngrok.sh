#!/bin/bash

echo "🚀 Setting up Permanent Ngrok URL..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to log with timestamp
log() {
    echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')]${NC} $1"
}

log "${GREEN}🔧 Setting up Ngrok for permanent URL...${NC}"

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    log "${RED}❌ Ngrok not found. Installing...${NC}"
    brew install ngrok/ngrok/ngrok
fi

log "${GREEN}✅ Ngrok is installed${NC}"

# Check if user is authenticated
if ngrok config check &> /dev/null; then
    log "${GREEN}✅ Ngrok is already authenticated${NC}"
else
    log "${YELLOW}🔑 Ngrok authentication required${NC}"
    echo ""
    echo "To get a permanent URL, you need to:"
    echo "1. Go to: https://dashboard.ngrok.com/get-started/your-authtoken"
    echo "2. Sign up for a free account"
    echo "3. Copy your authtoken"
    echo "4. Run: ngrok config add-authtoken YOUR_TOKEN"
    echo ""
    echo "After authentication, run this script again."
    exit 1
fi

# Create ngrok configuration for permanent URL
log "${YELLOW}📝 Creating ngrok configuration...${NC}"

# Create ngrok config file
cat > ngrok.yml << EOF
version: "2"
authtoken_from_env: true
tunnels:
  ollama-server:
    proto: http
    addr: 8080
    subdomain: ollama-server-$(date +%s)
    inspect: false
EOF

log "${GREEN}✅ Ngrok configuration created${NC}"

# Create permanent URL script
cat > start-permanent-ngrok.sh << 'EOF'
#!/bin/bash

echo "🚀 Starting Permanent Ngrok Tunnel..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to log with timestamp
log() {
    echo -e "${BLUE}[$(date '+%Y-%m-%d %H:%M:%S')]${NC} $1"
}

# Function to start server
start_server() {
    log "${YELLOW}Starting Express server...${NC}"
    cd /Users/prudhvi1/flder
    npm run pm2:start
    sleep 3
    
    if pm2 list | grep -q "ollama-server.*online"; then
        log "${GREEN}✅ Express server started${NC}"
        return 0
    else
        log "${RED}❌ Failed to start Express server${NC}"
        return 1
    fi
}

# Function to start ngrok tunnel
start_ngrok() {
    log "${YELLOW}Starting Ngrok tunnel...${NC}"
    
    # Kill any existing ngrok processes
    pkill -f ngrok 2>/dev/null
    sleep 2
    
    # Start ngrok with permanent URL
    nohup ngrok start ollama-server --config ngrok.yml > ngrok.log 2>&1 &
    sleep 5
    
    # Extract URL from ngrok API
    sleep 3
    NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*"' | head -1 | cut -d'"' -f4)
    
    if [ ! -z "$NGROK_URL" ]; then
        log "${GREEN}✅ Ngrok tunnel started: $NGROK_URL${NC}"
        echo "$NGROK_URL" > permanent_url.txt
        log "${GREEN}💾 Permanent URL saved to permanent_url.txt${NC}"
        return 0
    else
        log "${RED}❌ Failed to get Ngrok URL${NC}"
        return 1
    fi
}

# Function to monitor services
monitor_services() {
    log "${GREEN}🔄 Starting continuous monitoring...${NC}"
    
    while true; do
        # Check server status
        if ! pm2 list | grep -q "ollama-server.*online"; then
            log "${RED}⚠️  Server down, restarting...${NC}"
            start_server
        fi
        
        # Check ngrok status
        if ! ps aux | grep -q "ngrok.*start"; then
            log "${RED}⚠️  Ngrok tunnel down, restarting...${NC}"
            start_ngrok
        fi
        
        # Display current status
        if [ -f permanent_url.txt ]; then
            CURRENT_URL=$(cat permanent_url.txt)
            log "${GREEN}✅ Server running - Permanent URL: $CURRENT_URL${NC}"
        else
            log "${YELLOW}⚠️  Server running but no URL available${NC}"
        fi
        
        # Wait before next check
        sleep 30
    done
}

# Start everything
log "${GREEN}🚀 Starting permanent server setup...${NC}"
start_server
start_ngrok

if [ -f permanent_url.txt ]; then
    PERMANENT_URL=$(cat permanent_url.txt)
    log "${GREEN}🎉 Permanent URL created: $PERMANENT_URL${NC}"
    log "${GREEN}💾 URL saved to permanent_url.txt${NC}"
    
    echo ""
    echo "=========================================="
    echo "🎉 PERMANENT URL CREATED!"
    echo "=========================================="
    echo "URL: $PERMANENT_URL"
    echo "File: permanent_url.txt"
    echo "=========================================="
    echo ""
    
    # Start monitoring
    monitor_services
else
    log "${RED}❌ Failed to create permanent URL${NC}"
    exit 1
fi
EOF

chmod +x start-permanent-ngrok.sh

log "${GREEN}✅ Permanent Ngrok script created${NC}"

# Create API documentation
cat > PERMANENT_URL_API.md << EOF
# 🔗 **Permanent URL API Documentation**

## ✅ **Permanent URL Created:**

### **URL:** \`https://your-permanent-url.ngrok.io\`
### **File:** \`permanent_url.txt\`

## 🚀 **How to Start:**

### **1. Start Permanent Server:**
\`\`\`bash
./start-permanent-ngrok.sh
\`\`\`

### **2. Check Current URL:**
\`\`\`bash
cat permanent_url.txt
\`\`\`

## 📡 **API Endpoints:**

### **Base URL:** \`https://your-permanent-url.ngrok.io\`

### **1. Health Check:**
\`\`\`bash
curl https://your-permanent-url.ngrok.io/api/health
\`\`\`

### **2. Send Prompt:**
\`\`\`bash
curl -X POST https://your-permanent-url.ngrok.io/api/prompt \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "Hello, AI!"}'
\`\`\`

### **3. Get Models:**
\`\`\`bash
curl https://your-permanent-url.ngrok.io/api/models
\`\`\`

## 🔧 **Features:**

- ✅ **Permanent URL:** Same URL every time
- ✅ **24/7 Operation:** Runs continuously
- ✅ **Auto-restart:** Restarts if server goes down
- ✅ **Monitoring:** Checks every 30 seconds
- ✅ **Logging:** Comprehensive logs

## 📱 **For Your Website:**

### **JavaScript Integration:**
\`\`\`javascript
const API_BASE_URL = 'https://your-permanent-url.ngrok.io';

// Send prompt
fetch(\`\${API_BASE_URL}/api/prompt\`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    prompt: 'Your question here'
  })
})
.then(response => response.json())
.then(data => {
  console.log('AI Response:', data.response);
});
\`\`\`

### **React Integration:**
\`\`\`jsx
import React, { useState } from 'react';

const AIComponent = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  
  const sendPrompt = async () => {
    const res = await fetch('https://your-permanent-url.ngrok.io/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    const data = await res.json();
    setResponse(data.response);
  };
  
  return (
    <div>
      <input 
        value={prompt} 
        onChange={(e) => setPrompt(e.target.value)} 
        placeholder="Ask AI anything..."
      />
      <button onClick={sendPrompt}>Send</button>
      <div>{response}</div>
    </div>
  );
};
\`\`\`

### **Next.js Integration:**
\`\`\`javascript
// pages/api/ai.js
export default async function handler(req, res) {
  const { prompt } = req.body;
  
  const response = await fetch('https://your-permanent-url.ngrok.io/api/prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  
  const data = await response.json();
  res.json(data);
}
\`\`\`

## 🎉 **Ready for Permanent Operation!**

Your server now has a **permanent URL** that will:
- ✅ **Stay the same** every time you restart
- ✅ **Run continuously** 24/7
- ✅ **Auto-restart** if anything goes down
- ✅ **Provide stable API** for your website

**To start:** \`./start-permanent-ngrok.sh\`
**To check URL:** \`cat permanent_url.txt\`
EOF

log "${GREEN}✅ API documentation created${NC}"

echo ""
echo "=========================================="
echo "🎉 PERMANENT URL SETUP COMPLETE!"
echo "=========================================="
echo "✅ Ngrok installed and configured"
echo "✅ Permanent URL script created"
echo "✅ API documentation created"
echo ""
echo "Next steps:"
echo "1. Run: ./start-permanent-ngrok.sh"
echo "2. Get your permanent URL from permanent_url.txt"
echo "3. Use the URL in your website"
echo "=========================================="

