#!/bin/bash

echo "🤖 Random Questions Test - Railway Cloud Model"
echo "=============================================="

RAILWAY_URL="https://ollama-ai-server-production-0352.up.railway.app"

# Array of random questions
questions=(
    "What is the capital of France?"
    "Write a Python function to calculate fibonacci numbers"
    "Explain quantum computing in simple terms"
    "What are the benefits of cloud computing?"
    "Create a JavaScript function to sort an array"
    "How does machine learning work?"
    "What is the difference between HTTP and HTTPS?"
    "Explain the concept of recursion in programming"
    "What are the advantages of using Docker?"
    "How do you implement a binary search algorithm?"
    "What is the purpose of a database index?"
    "Explain the MVC pattern in software development"
    "What is the difference between SQL and NoSQL databases?"
    "How does a REST API work?"
    "What are the principles of object-oriented programming?"
)

echo "🧪 Testing ${#questions[@]} random questions..."
echo ""

# Test each question
for i in "${!questions[@]}"; do
    question="${questions[$i]}"
    echo "📝 Question $((i+1)): $question"
    
    # Make the API call
    response=$(curl -s -X POST "$RAILWAY_URL/api/prompt" \
        -H "Content-Type: application/json" \
        -d "{\"prompt\": \"$question\"}")
    
    # Extract the response text
    response_text=$(echo "$response" | grep -o '"response":"[^"]*"' | cut -d'"' -f4)
    
    # Extract the model info
    model_name=$(echo "$response" | grep -o '"name":"[^"]*"' | cut -d'"' -f4)
    server_name=$(echo "$response" | grep -o '"server":"[^"]*"' | cut -d'"' -f4)
    
    echo "🤖 Model: $model_name"
    echo "🖥️  Server: $server_name"
    echo "💬 Response: $response_text"
    echo ""
    
    # Add a small delay between requests
    sleep 1
done

echo "✅ Random questions test completed!"
echo "📊 Total questions tested: ${#questions[@]}"
echo "🌐 Railway URL: $RAILWAY_URL"
