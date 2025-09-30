#!/bin/bash

echo "🔄 Starting Continuous Operation Script..."

# Function to check if server is running
check_server() {
    pm2 list | grep -q "ollama-server.*online"
    return $?
}

# Function to check if tunnel is running
check_tunnel() {
    ps aux | grep -q "cloudflared.*tunnel" | grep -v grep
    return $?
}

# Function to restart server
restart_server() {
    echo "🔄 Restarting server..."
    pm2 restart ollama-server
    sleep 5
}

# Function to restart tunnel
restart_tunnel() {
    echo "🔄 Restarting tunnel..."
    pkill -f cloudflared
    sleep 2
    cloudflared tunnel --url http://localhost:8080 > server_tunnel.log 2>&1 &
    sleep 5
    echo "✅ Tunnel restarted"
}

# Main monitoring loop
while true; do
    echo "🔍 Checking system status..."
    
    # Check server
    if ! check_server; then
        echo "❌ Server not running, restarting..."
        restart_server
    else
        echo "✅ Server running"
    fi
    
    # Check tunnel
    if ! check_tunnel; then
        echo "❌ Tunnel not running, restarting..."
        restart_tunnel
    else
        echo "✅ Tunnel running"
    fi
    
    # Wait 5 minutes before next check
    echo "⏰ Waiting 5 minutes before next check..."
    sleep 300
done
