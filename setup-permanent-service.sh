#!/bin/bash

echo "🔧 Setting up Permanent Service..."

# Create launchd service for continuous operation
cat > ~/Library/LaunchAgents/com.ollama.tunnel.plist << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.ollama.tunnel</string>
    <key>ProgramArguments</key>
    <array>
        <string>/Users/prudhvi1/flder copy 2/keep-running.sh</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>/Users/prudhvi1/flder copy 2/tunnel-service.log</string>
    <key>StandardErrorPath</key>
    <string>/Users/prudhvi1/flder copy 2/tunnel-service.log</string>
</dict>
</plist>
EOF

echo "📝 Service file created"
echo "🔧 To start the service:"
echo "   launchctl load ~/Library/LaunchAgents/com.ollama.tunnel.plist"
echo ""
echo "🔍 To check service status:"
echo "   launchctl list | grep ollama"
echo ""
echo "🛑 To stop the service:"
echo "   launchctl unload ~/Library/LaunchAgents/com.ollama.tunnel.plist"
