#!/bin/bash

echo "☁️ GCP Cloud Run Deployment for LLM Model"
echo "=========================================="
echo ""

# Configuration
PROJECT_ID="your-gcp-project-id"
SERVICE_NAME="llm-server"
REGION="us-central1"
IMAGE_NAME="gcr.io/$PROJECT_ID/llm-server"

echo "🔧 Configuration:"
echo "   Project ID: $PROJECT_ID"
echo "   Service: $SERVICE_NAME"
echo "   Region: $REGION"
echo "   Image: $IMAGE_NAME"
echo ""

# Set the project
echo "📋 Setting GCP project..."
gcloud config set project $PROJECT_ID

# Enable required APIs
echo "🔌 Enabling required APIs..."
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com

# Build and push the Docker image
echo "🐳 Building Docker image..."
gcloud builds submit --tag $IMAGE_NAME .

# Deploy to Cloud Run
echo "🚀 Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
    --image $IMAGE_NAME \
    --region $REGION \
    --platform managed \
    --allow-unauthenticated \
    --memory 4Gi \
    --cpu 2 \
    --timeout 3600 \
    --max-instances 10 \
    --port 8080 \
    --set-env-vars OLLAMA_URL=http://localhost:11434,DEFAULT_MODEL=fghjmkkk/oneit28b:latest

echo "✅ Cloud Run deployment complete!"
echo ""

# Get the service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region=$REGION --format='value(status.url)')

echo "🌐 Service Details:"
echo "   Service: $SERVICE_NAME"
echo "   Region: $REGION"
echo "   URL: $SERVICE_URL"
echo ""

echo "🧪 Test your LLM model:"
echo "   Health: $SERVICE_URL/api/health"
echo "   Models: $SERVICE_URL/api/models"
echo "   Prompt: curl -X POST $SERVICE_URL/api/prompt -d '{\"prompt\":\"Hello!\"}'"
echo ""
echo "🎉 GCP Cloud Run deployment complete!"
