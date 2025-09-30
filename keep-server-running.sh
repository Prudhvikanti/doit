#!/bin/bash

echo "🚀 Starting Continuous Server Management Script..."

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

# Function to check if server is running
check_server() {
    if pm2 list | grep -q "ollama-server.*online"; then
        return 0
    else
        return 1
    fi
}

# Function to check if cloudflared is running
check_cloudflared() {
    if ps aux | grep -q "cloudflared.*tunnel"; then
        return 0
    else
        return 1
    fi
}

# Function to start server
start_server() {
    log "${YELLOW}Starting Express server...${NC}"
    cd /Users/prudhvi1/flder
    npm run pm2:start
    sleep 3
    
    if check_server; then
        log "${GREEN}✅ Express server started successfully${NC}"
        return 0
    else
        log "${RED}❌ Failed to start Express server${NC}"
        return 1
    fi
}

# Function to start cloudflared tunnel
start_cloudflared() {
    log "${YELLOW}Starting Cloudflare tunnel...${NC}"
    cd /Users/prudhvi1/flder
    
    # Check if we already have a URL saved
    if [ -f current_cloudflare_url.txt ] && [ ! -z "$(cat current_cloudflare_url.txt)" ]; then
        EXISTING_URL=$(cat current_cloudflare_url.txt)
        log "${GREEN}✅ Using existing URL: $EXISTING_URL${NC}"
        return 0
    fi
    
    # Kill any existing cloudflared processes
    pkill -f cloudflared 2>/dev/null
    sleep 2
    
    # Start cloudflared in background
    nohup cloudflared tunnel --url http://localhost:8080 > cloudflared.log 2>&1 &
    sleep 5
    
    # Extract URL from log
    if [ -f cloudflared.log ]; then
        CLOUDFLARE_URL=$(grep -o 'https://[^[:space:]]*\.trycloudflare\.com' cloudflared.log | head -1)
        if [ ! -z "$CLOUDFLARE_URL" ]; then
            log "${GREEN}✅ Cloudflare tunnel started: $CLOUDFLARE_URL${NC}"
            echo "$CLOUDFLARE_URL" > current_cloudflare_url.txt
            return 0
        else
            log "${RED}❌ Failed to get Cloudflare URL${NC}"
            return 1
        fi
    else
        log "${RED}❌ Failed to start Cloudflare tunnel${NC}"
        return 1
    fi
}

# Function to restart everything
restart_all() {
    log "${YELLOW}Restarting all services...${NC}"
    
    # Save current URL before restart
    if [ -f current_cloudflare_url.txt ]; then
        BACKUP_URL=$(cat current_cloudflare_url.txt)
        log "${GREEN}💾 Preserving URL: $BACKUP_URL${NC}"
    fi
    
    # Stop everything
    pkill -f cloudflared 2>/dev/null
    npm run pm2:stop 2>/dev/null
    sleep 3
    
    # Start everything
    start_server
    start_cloudflared
}

# Function to monitor and maintain services
monitor_services() {
    log "${GREEN}🔄 Starting continuous monitoring...${NC}"
    
    while true; do
        # Check server status
        if ! check_server; then
            log "${RED}⚠️  Express server is down, restarting...${NC}"
            start_server
        fi
        
        # Check cloudflared status
        if ! check_cloudflared; then
            log "${RED}⚠️  Cloudflare tunnel is down, restarting...${NC}"
            # Preserve existing URL before restart
            if [ -f current_cloudflare_url.txt ]; then
                BACKUP_URL=$(cat current_cloudflare_url.txt)
                log "${GREEN}💾 Preserving URL: $BACKUP_URL${NC}"
            fi
            start_cloudflared
        fi
        
        # Display current status
        if [ -f current_cloudflare_url.txt ]; then
            CURRENT_URL=$(cat current_cloudflare_url.txt)
            log "${GREEN}✅ Server running - URL: $CURRENT_URL${NC}"
        else
            log "${YELLOW}⚠️  Server running but no Cloudflare URL available${NC}"
        fi
        
        # Wait before next check
        sleep 30
    done
}

# Function to show status
show_status() {
    echo -e "\n${BLUE}📊 Current Status:${NC}"
    echo "=================="
    
    if check_server; then
        echo -e "Express Server: ${GREEN}✅ Running${NC}"
    else
        echo -e "Express Server: ${RED}❌ Not Running${NC}"
    fi
    
    if check_cloudflared; then
        echo -e "Cloudflare Tunnel: ${GREEN}✅ Running${NC}"
    else
        echo -e "Cloudflare Tunnel: ${RED}❌ Not Running${NC}"
    fi
    
    if [ -f current_cloudflare_url.txt ]; then
        CURRENT_URL=$(cat current_cloudflare_url.txt)
        echo -e "Current URL: ${GREEN}$CURRENT_URL${NC}"
    else
        echo -e "Current URL: ${RED}Not Available${NC}"
    fi
    
    echo ""
}

# Function to show help
show_help() {
    echo -e "${BLUE}Usage: $0 [command]${NC}"
    echo ""
    echo "Commands:"
    echo "  start     - Start server and tunnel"
    echo "  stop      - Stop server and tunnel"
    echo "  restart   - Restart everything"
    echo "  monitor   - Start continuous monitoring"
    echo "  status    - Show current status"
    echo "  help      - Show this help"
    echo ""
    echo "Examples:"
    echo "  $0 start"
    echo "  $0 monitor"
    echo "  $0 status"
}

# Main script logic
case "$1" in
    "start")
        log "${GREEN}🚀 Starting server and tunnel...${NC}"
        start_server
        start_cloudflared
        show_status
        ;;
    "stop")
        log "${YELLOW}🛑 Stopping all services...${NC}"
        pkill -f cloudflared 2>/dev/null
        npm run pm2:stop 2>/dev/null
        log "${GREEN}✅ All services stopped${NC}"
        ;;
    "restart")
        restart_all
        show_status
        ;;
    "monitor")
        log "${GREEN}🔄 Starting continuous monitoring...${NC}"
        monitor_services
        ;;
    "status")
        show_status
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    "")
        log "${GREEN}🚀 Starting server management...${NC}"
        start_server
        start_cloudflared
        show_status
        log "${YELLOW}💡 Use '$0 monitor' to start continuous monitoring${NC}"
        log "${YELLOW}💡 Use '$0 help' to see all commands${NC}"
        ;;
    *)
        echo -e "${RED}❌ Unknown command: $1${NC}"
        show_help
        exit 1
        ;;
esac
