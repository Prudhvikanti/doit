#!/bin/bash

echo "🧪 Testing Public Access Configuration"
echo "====================================="
echo ""

# Your network information
PUBLIC_IP="117.99.207.32"
LOCAL_IP="10.28.47.130"
TUNNEL_PORT="4000"

echo "📊 Testing All Access Methods:"
echo "=============================="
echo ""

echo "1. Local Access Test:"
LOCAL_TEST=$(curl -s "http://localhost:$TUNNEL_PORT/health" 2>/dev/null)
if echo "$LOCAL_TEST" | grep -q "OK"; then
    echo "   ✅ Local access working: http://localhost:$TUNNEL_PORT"
else
    echo "   ❌ Local access failed"
fi
echo ""

echo "2. Network Access Test:"
NETWORK_TEST=$(curl -s "http://$LOCAL_IP:$TUNNEL_PORT/health" 2>/dev/null)
if echo "$NETWORK_TEST" | grep -q "OK"; then
    echo "   ✅ Network access working: http://$LOCAL_IP:$TUNNEL_PORT"
else
    echo "   ❌ Network access failed"
fi
echo ""

echo "3. Public Access Test:"
PUBLIC_TEST=$(curl -s --connect-timeout 5 "http://$PUBLIC_IP:$TUNNEL_PORT/health" 2>/dev/null)
if echo "$PUBLIC_TEST" | grep -q "OK"; then
    echo "   ✅ Public access working: http://$PUBLIC_IP:$TUNNEL_PORT"
    echo "   🎉 Your AI model is publicly accessible!"
else
    echo "   ❌ Public access failed - router configuration needed"
    echo "   🔧 Configure your router to forward port $TUNNEL_PORT to $LOCAL_IP"
fi
echo ""

echo "🌐 Your Public URLs:"
echo "===================="
echo ""
echo "   Main URL: http://$PUBLIC_IP:$TUNNEL_PORT"
echo "   API URL: http://$PUBLIC_IP:$TUNNEL_PORT/api/prompt"
echo ""

echo "🔧 Router Configuration Required:"
echo "=================================="
echo ""
echo "To enable public access:"
echo "1. Go to: http://192.168.1.1 or http://10.0.0.1"
echo "2. Find 'Port Forwarding' settings"
echo "3. Add rule:"
echo "   - External Port: $TUNNEL_PORT"
echo "   - Internal IP: $LOCAL_IP"
echo "   - Internal Port: $TUNNEL_PORT"
echo "   - Protocol: TCP"
echo "4. Save and test again"
echo ""

echo "📱 Share Your AI Model:"
echo "======================="
echo ""
echo "Once router is configured, share:"
echo "   http://$PUBLIC_IP:$TUNNEL_PORT"
echo ""
echo "Anyone can access your AI model from anywhere!"
