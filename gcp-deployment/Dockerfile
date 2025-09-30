# GCP Deployment Dockerfile for LLM Model
FROM ubuntu:22.04

# Set environment variables
ENV DEBIAN_FRONTEND=noninteractive
ENV OLLAMA_HOST=0.0.0.0
ENV OLLAMA_PORT=11434

# Install dependencies
RUN apt-get update && apt-get install -y \
    curl \
    wget \
    git \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install Ollama
RUN curl -fsSL https://ollama.ai/install.sh | sh

# Create app directory
WORKDIR /app

# Copy application files
COPY server.js .
COPY package.json .
COPY public/ ./public/

# Install Node.js dependencies
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
    && apt-get install -y nodejs

RUN npm install

# Create startup script
RUN echo '#!/bin/bash\n\
echo "🚀 Starting LLM Model on GCP"\n\
echo "============================="\n\
echo ""\n\
echo "📡 Starting Ollama service..."\n\
ollama serve &\n\
sleep 10\n\
echo "✅ Ollama started"\n\
echo ""\n\
echo "🤖 Pulling ONEIT models..."\n\
ollama pull fghjmkkk/oneit28b:latest\n\
ollama pull fghjmkkk/oneit32b:latest\n\
ollama pull fghjmkkk/oneit150b:latest\n\
echo "✅ Models ready"\n\
echo ""\n\
echo "🌐 Starting API server..."\n\
node server.js\n\
' > /app/start.sh && chmod +x /app/start.sh

# Expose ports
EXPOSE 8080 11434

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD curl -f http://localhost:8080/api/health || exit 1

# Start the application
CMD ["/app/start.sh"]
