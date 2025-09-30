#!/bin/bash

echo "🚀 Starting FastAPI Server"
echo "=========================="

# Check if Python is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed. Please install Python3 first."
    exit 1
fi

# Install dependencies if requirements.txt exists
if [ -f "requirements.txt" ]; then
    echo "📦 Installing Python dependencies..."
    pip3 install -r requirements.txt
fi

# Start FastAPI server
echo "🌐 Starting FastAPI server on port 8080..."
echo "📡 Server will be available at: http://0.0.0.0:8080"
echo "🔗 Local access: http://localhost:8080"
echo "🌍 Public access: http://YOUR_IP:8080"
echo ""
echo "Press Ctrl+C to stop the server"

python3 fastapi_server.py


