#!/bin/bash

echo "🌐 Starting Serveo.net Tunnel..."

# Function to get current Serveo URL
get_current_url() {
    if [ -f current_serveo_url.txt ]; then
        cat current_serveo_url.txt
    else
        echo ""
    fi
}

# Function to start Serveo tunnel
start_serveo_tunnel() {
    echo "📡 Starting Express server..."
    cd /Users/prudhvi1/flder\ copy\ 2
    npm run pm2:start
    sleep 3
    
    # Check if we already have a URL saved
    if [ -f current_serveo_url.txt ] && [ ! -z "$(cat current_serveo_url.txt)" ]; then
        EXISTING_URL=$(cat current_serveo_url.txt)
        echo "✅ Using existing Serveo URL: $EXISTING_URL"
        echo "💾 URL preserved: $EXISTING_URL"
    else
        echo "🌐 Starting Serveo tunnel..."
        
        # Kill any existing ssh processes for serveo
        pkill -f "ssh.*serveo" 2>/dev/null
        sleep 2
        
        # Start Serveo tunnel and capture URL
        nohup ssh -R 80:localhost:8080 serveo.net > serveo.log 2>&1 &
        sleep 5
        
        # Extract and save URL
        if [ -f serveo.log ]; then
            SERVEO_URL=$(grep -o 'https://[^[:space:]]*\.serveo\.net' serveo.log | head -1)
            if [ ! -z "$SERVEO_URL" ]; then
                echo "$SERVEO_URL" > current_serveo_url.txt
                echo "✅ Serveo tunnel started: $SERVEO_URL"
                echo "💾 URL saved to current_serveo_url.txt"
            else
                echo "❌ Failed to get Serveo URL"
                # Try alternative method
                sleep 3
                SERVEO_URL=$(grep -o 'https://[^[:space:]]*\.serveo\.net' serveo.log | head -1)
                if [ ! -z "$SERVEO_URL" ]; then
                    echo "$SERVEO_URL" > current_serveo_url.txt
                    echo "✅ Serveo tunnel started (retry): $SERVEO_URL"
                else
                    echo "❌ Failed to get Serveo URL after retry"
                fi
            fi
        fi
    fi
    
    echo "🔄 Starting continuous monitoring..."
    
    # Monitor and restart if needed
    while true; do
        # Check if server is running
        if ! pm2 list | grep -q "ollama-server.*online"; then
            echo "⚠️  Server down, restarting..."
            npm run pm2:restart
        fi
        
        # Check if serveo tunnel is running
        if ! ps aux | grep -q "ssh.*serveo"; then
            echo "⚠️  Serveo tunnel down, restarting..."
            
            # Preserve existing URL before restart
            if [ -f current_serveo_url.txt ]; then
                BACKUP_URL=$(cat current_serveo_url.txt)
                echo "💾 Preserving URL: $BACKUP_URL"
            fi
            
            pkill -f "ssh.*serveo" 2>/dev/null
            sleep 2
            nohup ssh -R 80:localhost:8080 serveo.net > serveo.log 2>&1 &
            sleep 5
            
            # Only update URL if we don't have one saved
            if [ ! -f current_serveo_url.txt ] || [ -z "$(cat current_serveo_url.txt)" ]; then
                if [ -f serveo.log ]; then
                    NEW_URL=$(grep -o 'https://[^[:space:]]*\.serveo\.net' serveo.log | head -1)
                    if [ ! -z "$NEW_URL" ]; then
                        echo "$NEW_URL" > current_serveo_url.txt
                        echo "✅ New Serveo URL: $NEW_URL"
                    fi
                fi
            else
                echo "✅ URL preserved: $(cat current_serveo_url.txt)"
            fi
        fi
        
        # Show current status
        CURRENT_URL=$(get_current_url)
        if [ ! -z "$CURRENT_URL" ]; then
            echo "✅ Server running - URL: $CURRENT_URL"
        else
            echo "⚠️  Server running but no URL available"
        fi
        
        # Wait before next check
        sleep 30
    done
}

# Start the continuous server
start_serveo_tunnel



