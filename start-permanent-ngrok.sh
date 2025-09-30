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

