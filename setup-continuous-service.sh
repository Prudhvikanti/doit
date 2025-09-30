#!/bin/bash

echo "🔧 Setting up Continuous Tunnel Service..."

# Create a systemd service for continuous operation
cat > /tmp/ollama-tunnel.service << 'EOF'
[Unit]
Description=Ollama Tunnel Service
After=network.target

[Service]
Type=simple
User=prudhvi1
WorkingDirectory=/Users/prudhvi1/flder copy 2
ExecStart=/Users/prudhvi1/flder copy 2/start-continuous-tunnel.sh
Restart=always
RestartSec=5
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
EOF

echo "📝 Service file created"
echo "🔧 To install the service:"
echo "   sudo cp /tmp/ollama-tunnel.service /etc/systemd/system/"
echo "   sudo systemctl daemon-reload"
echo "   sudo systemctl enable ollama-tunnel"
echo "   sudo systemctl start ollama-tunnel"
echo ""
echo "🔍 To check status:"
echo "   sudo systemctl status ollama-tunnel"
echo ""
echo "📋 To view logs:"
echo "   sudo journalctl -u ollama-tunnel -f"
