#!/bin/bash

echo "🚀 Setting up Serveo.net Tunnel..."

# Function to start server
start_server() {
    echo "📡 Starting Express server..."
    cd /Users/prudhvi1/flder\ copy\ 2
    npm run pm2:start
    sleep 3
    echo "✅ Server started"
}

# Function to start Serveo tunnel
start_serveo() {
    echo "🌐 Starting Serveo tunnel..."
    
    # Kill any existing ssh processes for serveo
    pkill -f "ssh.*serveo" 2>/dev/null
    sleep 2
    
    # Start Serveo tunnel
    echo "🔗 Connecting to serveo.net..."
    ssh -R 80:localhost:8080 serveo.net
}

# Start everything
start_server
start_serveo



