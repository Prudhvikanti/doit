#!/bin/bash

echo "🚂 Railway AI Configuration Script"
echo "=================================="

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

echo "🔧 Railway AI Configuration Options"
echo "================================="
echo ""
echo "Choose your AI service:"
echo "1. OpenAI (Recommended for production)"
echo "2. Anthropic Claude (Best for reasoning)"
echo "3. Ollama Cloud (Use your own models)"
echo "4. Mock Mode (Testing only)"
echo ""

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🤖 Configuring OpenAI integration..."
        echo ""
        read -p "Enter your OpenAI API key: " openai_key
        
        if [ -z "$openai_key" ]; then
            echo "❌ OpenAI API key is required"
            exit 1
        fi
        
        echo "🔧 Setting environment variables..."
        railway variables --set "AI_SERVICE_TYPE=openai"
        railway variables --set "OPENAI_API_KEY=$openai_key"
        railway variables --set "DEFAULT_MODEL=gpt-3.5-turbo"
        
        echo "✅ OpenAI configuration completed!"
        echo "🌐 Your server will now use OpenAI for AI responses"
        ;;
        
    2)
        echo "🤖 Configuring Anthropic Claude integration..."
        echo ""
        read -p "Enter your Anthropic API key: " anthropic_key
        
        if [ -z "$anthropic_key" ]; then
            echo "❌ Anthropic API key is required"
            exit 1
        fi
        
        echo "🔧 Setting environment variables..."
        railway variables --set "AI_SERVICE_TYPE=anthropic"
        railway variables --set "ANTHROPIC_API_KEY=$anthropic_key"
        railway variables --set "DEFAULT_MODEL=claude-3-sonnet-20240229"
        
        echo "✅ Anthropic configuration completed!"
        echo "🌐 Your server will now use Anthropic Claude for AI responses"
        ;;
        
    3)
        echo "🤖 Configuring Ollama Cloud integration..."
        echo ""
        read -p "Enter your Ollama Cloud URL: " ollama_url
        
        if [ -z "$ollama_url" ]; then
            echo "❌ Ollama Cloud URL is required"
            exit 1
        fi
        
        echo "🔧 Setting environment variables..."
        railway variables --set "AI_SERVICE_TYPE=ollama-cloud"
        railway variables --set "OLLAMA_CLOUD_URL=$ollama_url"
        railway variables --set "DEFAULT_MODEL=fghjmkkk/oneit28b:latest"
        
        echo "✅ Ollama Cloud configuration completed!"
        echo "🌐 Your server will now use Ollama Cloud for AI responses"
        ;;
        
    4)
        echo "🤖 Configuring Mock Mode..."
        echo ""
        echo "🔧 Setting environment variables..."
        railway variables --set "AI_SERVICE_TYPE=mock"
        railway variables --set "DEFAULT_MODEL=fghjmkkk/oneit28b:latest"
        
        echo "✅ Mock mode configuration completed!"
        echo "🌐 Your server will continue to return mock responses"
        ;;
        
    *)
        echo "❌ Invalid choice. Please run the script again and choose 1-4."
        exit 1
        ;;
esac

echo ""
echo "🚀 Deploying updated configuration..."
railway up

echo ""
echo "✅ Configuration completed!"
echo "🌐 Your Railway server: https://ollama-ai-server-production-0352.up.railway.app"
echo "🧪 Test with: curl -X POST https://ollama-ai-server-production-0352.up.railway.app/api/prompt -H 'Content-Type: application/json' -d '{\"prompt\": \"Hello AI!\"}'"
echo ""
echo "📊 Check configuration status:"
echo "curl -s https://ollama-ai-server-production-0352.up.railway.app/ | jq ."
