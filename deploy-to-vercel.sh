#!/bin/bash

echo "🚀 Deploying to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Login to Vercel (if not already logged in)
echo "🔐 Checking Vercel authentication..."
vercel whoami 2>/dev/null || {
    echo "Please login to Vercel:"
    vercel login
}

# Deploy to Vercel
echo "📦 Deploying project to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🌐 Your project will be available at a Vercel URL"
echo "📝 Note: This will connect to your local Ollama instance"
echo "💡 Make sure your local server is running for the models to work"