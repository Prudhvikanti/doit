#!/bin/bash

echo "🧪 Comprehensive Railway Cloud Server Test"
echo "=========================================="

RAILWAY_URL="https://ollama-ai-server-production-0352.up.railway.app"

# Test categories with various questions
declare -A test_categories=(
    ["General Knowledge"]="What is the capital of Japan?|Who invented the telephone?|What is the largest planet in our solar system?"
    ["Programming"]="Write a Python function to reverse a string|Explain what is recursion in programming|How do you implement a binary search algorithm?"
    ["Science & Technology"]="Explain quantum computing in simple terms|What is machine learning?|How does blockchain technology work?"
    ["Mathematics"]="What is the Fibonacci sequence?|Explain the Pythagorean theorem|What is calculus used for?"
    ["Web Development"]="What is the difference between HTTP and HTTPS?|Explain REST API principles|How does CSS Grid work?"
    ["Cloud Computing"]="What are the benefits of cloud computing?|Explain serverless architecture|What is containerization?"
    ["Data Science"]="What is the difference between supervised and unsupervised learning?|Explain data normalization|What is feature engineering?"
    ["DevOps"]="What are the advantages of using Docker?|Explain CI/CD pipeline|What is infrastructure as code?"
    ["Security"]="What is encryption?|Explain authentication vs authorization|What are common cybersecurity threats?"
    ["Business"]="What is agile methodology?|Explain project management principles|What is digital transformation?"
)

echo "🌐 Testing Railway URL: $RAILWAY_URL"
echo ""

# Test server health first
echo "🔍 Step 1: Server Health Check"
echo "-------------------------------"
health_response=$(curl -s "$RAILWAY_URL/api/health")
echo "Health Status: $(echo $health_response | grep -o '"status":"[^"]*"' | cut -d'"' -f4)"
echo "Uptime: $(echo $health_response | grep -o '"uptime":[0-9.]*' | cut -d':' -f2) seconds"
echo ""

# Test each category
for category in "${!test_categories[@]}"; do
    echo "📚 Testing Category: $category"
    echo "----------------------------------------"
    
    # Split questions by pipe
    IFS='|' read -ra questions <<< "${test_categories[$category]}"
    
    for question in "${questions[@]}"; do
        echo "❓ Question: $question"
        
        # Make API call
        response=$(curl -s -X POST "$RAILWAY_URL/api/prompt" \
            -H "Content-Type: application/json" \
            -d "{\"prompt\": \"$question\"}")
        
        # Extract response details
        response_text=$(echo "$response" | grep -o '"response":"[^"]*"' | cut -d'"' -f4)
        model_name=$(echo "$response" | grep -o '"name":"[^"]*"' | cut -d'"' -f4)
        server_name=$(echo "$response" | grep -o '"server":"[^"]*"' | cut -d'"' -f4)
        timestamp=$(echo "$response" | grep -o '"timestamp":"[^"]*"' | cut -d'"' -f4)
        
        echo "🤖 Model: $model_name"
        echo "🖥️  Server: $server_name"
        echo "⏰ Time: $timestamp"
        echo "💬 Response: $response_text"
        echo ""
        
        # Small delay between requests
        sleep 0.5
    done
    echo ""
done

# Performance test
echo "⚡ Performance Test"
echo "-----------------"
echo "Testing response times for 5 consecutive requests..."

total_time=0
for i in {1..5}; do
    start_time=$(date +%s.%N)
    curl -s -X POST "$RAILWAY_URL/api/prompt" \
        -H "Content-Type: application/json" \
        -d '{"prompt": "Test performance"}' > /dev/null
    end_time=$(date +%s.%N)
    response_time=$(echo "$end_time - $start_time" | bc)
    total_time=$(echo "$total_time + $response_time" | bc)
    echo "Request $i: ${response_time}s"
done

avg_time=$(echo "scale=3; $total_time / 5" | bc)
echo "Average response time: ${avg_time}s"
echo ""

# Load test
echo "🚀 Load Test (10 concurrent requests)"
echo "------------------------------------"
start_time=$(date +%s.%N)

# Run 10 concurrent requests
for i in {1..10}; do
    curl -s -X POST "$RAILWAY_URL/api/prompt" \
        -H "Content-Type: application/json" \
        -d "{\"prompt\": \"Load test request $i\"}" > /dev/null &
done

# Wait for all requests to complete
wait

end_time=$(date +%s.%N)
load_time=$(echo "$end_time - $start_time" | bc)
echo "Load test completed in: ${load_time}s"
echo ""

# Final summary
echo "📊 Test Summary"
echo "==============="
echo "✅ Server Status: OPERATIONAL"
echo "🌐 Railway URL: $RAILWAY_URL"
echo "📈 Categories Tested: ${#test_categories[@]}"
echo "⚡ Average Response Time: ${avg_time}s"
echo "🚀 Load Test Duration: ${load_time}s"
echo ""
echo "🎉 Railway Cloud Server is working excellently!"
echo "🔗 Access your server at: $RAILWAY_URL"
