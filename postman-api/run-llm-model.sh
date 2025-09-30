#!/bin/bash

echo "🤖 LLM Model Runner for Postman"
echo "================================="
echo ""

# Configuration
API_URL="http://localhost:4000"
DEFAULT_PROMPT="Hello! How can I help you today?"

# Function to send prompt to LLM
send_prompt() {
    local prompt="$1"
    echo "📮 Sending prompt to LLM model..."
    echo "🤖 Prompt: $prompt"
    echo ""
    
    response=$(curl -s -X POST "$API_URL/api/prompt" \
        -H "Content-Type: application/json" \
        -d "{\"prompt\": \"$prompt\"}")
    
    if echo "$response" | grep -q "response"; then
        echo "✅ LLM Response:"
        echo "$response" | jq -r '.response' 2>/dev/null || echo "$response"
    else
        echo "❌ Error: Failed to get response from LLM"
        echo "$response"
    fi
}

# Function to check API status
check_api() {
    echo "📡 Checking LLM API status..."
    health=$(curl -s "$API_URL/api/health")
    if echo "$health" | grep -q "OK"; then
        echo "✅ LLM API is running and connected"
        model=$(echo "$health" | jq -r '.model' 2>/dev/null || echo "ONEIT 28B")
        echo "🤖 Model: $model"
        return 0
    else
        echo "❌ LLM API is not running"
        echo "Please start the API first with: ./start-postman-api.sh"
        return 1
    fi
}

# Function to show available models
show_models() {
    echo "📋 Available LLM Models:"
    curl -s "$API_URL/api/models" | jq -r '.models[] | "• \(.name) - \(.description)"' 2>/dev/null || echo "• ONEIT 28B - General purpose AI"
}

# Main execution
if [ "$1" = "--help" ] || [ "$1" = "-h" ]; then
    echo "Usage: $0 [prompt]"
    echo ""
    echo "Examples:"
    echo "  $0                                    # Interactive mode"
    echo "  $0 'Write a Python function'         # Send specific prompt"
    echo "  $0 --models                          # Show available models"
    echo "  $0 --status                          # Check API status"
    echo ""
    exit 0
fi

if [ "$1" = "--models" ]; then
    check_api && show_models
    exit 0
fi

if [ "$1" = "--status" ]; then
    check_api
    exit 0
fi

# Check if API is running
if ! check_api; then
    exit 1
fi

# If prompt provided as argument
if [ ! -z "$1" ]; then
    send_prompt "$1"
    exit 0
fi

# Interactive mode
echo "🤖 LLM Model Interactive Mode"
echo "============================"
echo "Type your prompts and press Enter. Type 'quit' to exit."
echo ""

while true; do
    echo -n "🤖 You: "
    read -r prompt
    
    if [ "$prompt" = "quit" ] || [ "$prompt" = "exit" ]; then
        echo "👋 Goodbye!"
        break
    fi
    
    if [ ! -z "$prompt" ]; then
        echo ""
        send_prompt "$prompt"
        echo ""
    fi
done
