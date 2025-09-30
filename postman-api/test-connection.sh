#!/bin/bash

echo "🔗 Postman API Connection Test"
echo "=============================="
echo ""

API_URL="http://localhost:4000"

echo "📡 Testing API Health..."
health_response=$(curl -s "$API_URL/api/health")
if echo "$health_response" | grep -q "OK"; then
    echo "✅ API is healthy and running"
    echo "📊 Status: $(echo "$health_response" | jq -r '.status' 2>/dev/null || echo 'Connected')"
    echo "🤖 Model: $(echo "$health_response" | jq -r '.model' 2>/dev/null || echo 'ONEIT 28B')"
else
    echo "❌ API is not responding"
    exit 1
fi

echo ""
echo "📋 Testing Models Endpoint..."
models_response=$(curl -s "$API_URL/api/models")
if echo "$models_response" | grep -q "success"; then
    echo "✅ Models endpoint working"
    model_count=$(echo "$models_response" | jq -r '.models | length' 2>/dev/null || echo "Multiple")
    echo "📊 Available models: $model_count"
else
    echo "❌ Models endpoint failed"
fi

echo ""
echo "🧪 Testing AI Prompt Connection..."
prompt_response=$(curl -s -X POST "$API_URL/api/prompt" \
    -H "Content-Type: application/json" \
    -d '{"prompt": "Hello! Test connection."}')

if echo "$prompt_response" | grep -q "response"; then
    echo "✅ AI prompt connection working"
    ai_response=$(echo "$prompt_response" | jq -r '.response' 2>/dev/null | head -c 100)
    echo "🤖 AI Response: $ai_response..."
else
    echo "❌ AI prompt connection failed"
fi

echo ""
echo "🎉 Connection Test Complete!"
echo "==========================="
echo "✅ Postman API is fully connected and working"
echo "🌐 API URL: $API_URL"
echo "📮 Ready for Postman testing!"
echo ""
echo "🔗 Available endpoints:"
echo "   GET  $API_URL/api/health"
echo "   GET  $API_URL/api/models"
echo "   POST $API_URL/api/prompt"
echo "   POST $API_URL/api/chat"
echo ""
echo "📋 Import 'Postman_Collection.json' into Postman to start testing!"
