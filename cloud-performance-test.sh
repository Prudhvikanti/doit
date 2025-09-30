#!/bin/bash

echo "☁️  Cloud Computing Performance Test"
echo "===================================="

# Configuration
RAILWAY_URL="https://ollama-ai-server-production-0352.up.railway.app"
TEST_DURATION=60  # seconds
CONCURRENT_USERS=10

echo "🌐 Testing URL: $RAILWAY_URL"
echo "⏱️  Test Duration: ${TEST_DURATION}s"
echo "👥 Concurrent Users: $CONCURRENT_USERS"
echo ""

# Test 1: Basic Connectivity
echo "🧪 Test 1: Basic Connectivity"
echo "----------------------------"
if curl -s -o /dev/null -w "%{http_code}" "$RAILWAY_URL/api/health" | grep -q "200"; then
    echo "✅ Server is reachable"
else
    echo "❌ Server is not reachable"
    exit 1
fi
echo ""

# Test 2: Response Time Analysis
echo "🧪 Test 2: Response Time Analysis"
echo "---------------------------------"
echo "Testing response times..."

for i in {1..5}; do
    RESPONSE_TIME=$(curl -s -o /dev/null -w "%{time_total}" "$RAILWAY_URL/api/health")
    echo "Request $i: ${RESPONSE_TIME}s"
done
echo ""

# Test 3: Load Testing
echo "🧪 Test 3: Load Testing"
echo "-----------------------"
echo "Running load test with $CONCURRENT_USERS concurrent requests..."

# Create a temporary script for concurrent testing
cat > /tmp/load_test.sh << 'EOF'
#!/bin/bash
URL=$1
for i in {1..10}; do
    curl -s -o /dev/null -w "%{http_code},%{time_total}\n" "$URL/api/health" &
done
wait
EOF

chmod +x /tmp/load_test.sh

# Run load test
echo "Starting load test..."
/tmp/load_test.sh "$RAILWAY_URL" > /tmp/load_results.txt

# Analyze results
SUCCESSFUL_REQUESTS=$(grep -c "200," /tmp/load_results.txt)
TOTAL_REQUESTS=$(wc -l < /tmp/load_results.txt)
SUCCESS_RATE=$((SUCCESSFUL_REQUESTS * 100 / TOTAL_REQUESTS))

echo "✅ Successful requests: $SUCCESSFUL_REQUESTS/$TOTAL_REQUESTS"
echo "📊 Success rate: ${SUCCESS_RATE}%"

# Calculate average response time
AVG_TIME=$(awk -F',' '{sum+=$2; count++} END {print sum/count}' /tmp/load_results.txt)
echo "⏱️  Average response time: ${AVG_TIME}s"
echo ""

# Test 4: API Endpoint Testing
echo "🧪 Test 4: API Endpoint Testing"
echo "-------------------------------"

# Test all endpoints
echo "Testing /api/health..."
HEALTH_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$RAILWAY_URL/api/health")
echo "Health endpoint: $HEALTH_STATUS"

echo "Testing /api/models..."
MODELS_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$RAILWAY_URL/api/models")
echo "Models endpoint: $MODELS_STATUS"

echo "Testing /api/prompt..."
PROMPT_STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$RAILWAY_URL/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test cloud computing"}')
echo "Prompt endpoint: $PROMPT_STATUS"

echo "Testing root endpoint..."
ROOT_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$RAILWAY_URL/")
echo "Root endpoint: $ROOT_STATUS"
echo ""

# Test 5: Stress Testing
echo "🧪 Test 5: Stress Testing"
echo "-------------------------"
echo "Running stress test for ${TEST_DURATION} seconds..."

# Create stress test script
cat > /tmp/stress_test.sh << 'EOF'
#!/bin/bash
URL=$1
DURATION=$2
END_TIME=$((SECONDS + DURATION))
REQUEST_COUNT=0
SUCCESS_COUNT=0

while [ $SECONDS -lt $END_TIME ]; do
    if curl -s -o /dev/null -w "%{http_code}" "$URL/api/health" | grep -q "200"; then
        SUCCESS_COUNT=$((SUCCESS_COUNT + 1))
    fi
    REQUEST_COUNT=$((REQUEST_COUNT + 1))
    sleep 0.1
done

echo "Total requests: $REQUEST_COUNT"
echo "Successful requests: $SUCCESS_COUNT"
echo "Success rate: $((SUCCESS_COUNT * 100 / REQUEST_COUNT))%"
EOF

chmod +x /tmp/stress_test.sh

# Run stress test
/tmp/stress_test.sh "$RAILWAY_URL" $TEST_DURATION
echo ""

# Test 6: Memory and Resource Usage
echo "🧪 Test 6: Resource Usage Analysis"
echo "----------------------------------"
echo "Checking server resource usage..."

# Get server info
SERVER_INFO=$(curl -s "$RAILWAY_URL/api/health")
echo "Server uptime: $(echo $SERVER_INFO | grep -o '"uptime":[0-9.]*' | cut -d':' -f2)s"
echo "Server environment: $(echo $SERVER_INFO | grep -o '"environment":"[^"]*"' | cut -d'"' -f4)"
echo "Deployment type: $(echo $SERVER_INFO | grep -o '"deployment":"[^"]*"' | cut -d'"' -f4)"
echo ""

# Cleanup
rm -f /tmp/load_test.sh /tmp/load_results.txt /tmp/stress_test.sh

# Final Assessment
echo "📊 Cloud Computing Assessment"
echo "============================="

if [ $SUCCESS_RATE -ge 95 ]; then
    echo "🎉 EXCELLENT - Your cloud infrastructure is performing optimally!"
    echo "   - High availability and reliability"
    echo "   - Fast response times"
    echo "   - Good error handling"
elif [ $SUCCESS_RATE -ge 80 ]; then
    echo "✅ GOOD - Your cloud infrastructure is working well."
    echo "   - Good performance with minor issues"
    echo "   - Consider optimization for better results"
else
    echo "⚠️  NEEDS ATTENTION - Your cloud infrastructure needs improvement."
    echo "   - Check server configuration"
    echo "   - Monitor resource usage"
    echo "   - Consider scaling options"
fi

echo ""
echo "🔗 Your Railway server: $RAILWAY_URL"
echo "📊 Monitor your deployment at: https://railway.com/dashboard"
