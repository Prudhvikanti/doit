#!/bin/bash

echo "☁️ GCP Compute Engine Deployment for LLM Model"
echo "==============================================="
echo ""

# Configuration
PROJECT_ID="your-gcp-project-id"
INSTANCE_NAME="llm-server"
ZONE="us-central1-a"
MACHINE_TYPE="n1-standard-4"
DISK_SIZE="100GB"
IMAGE_FAMILY="ubuntu-2204-lts"
IMAGE_PROJECT="ubuntu-os-cloud"

echo "🔧 Configuration:"
echo "   Project ID: $PROJECT_ID"
echo "   Instance: $INSTANCE_NAME"
echo "   Zone: $ZONE"
echo "   Machine Type: $MACHINE_TYPE"
echo "   Disk Size: $DISK_SIZE"
echo ""

# Set the project
echo "📋 Setting GCP project..."
gcloud config set project $PROJECT_ID

# Create the instance
echo "🚀 Creating Compute Engine instance..."
gcloud compute instances create $INSTANCE_NAME \
    --zone=$ZONE \
    --machine-type=$MACHINE_TYPE \
    --boot-disk-size=$DISK_SIZE \
    --boot-disk-type=pd-standard \
    --image-family=$IMAGE_FAMILY \
    --image-project=$IMAGE_PROJECT \
    --tags=llm-server \
    --metadata=startup-script='#!/bin/bash
        apt-get update
        apt-get install -y curl wget git build-essential
        curl -fsSL https://ollama.ai/install.sh | sh
        curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
        apt-get install -y nodejs
        mkdir -p /app
        cd /app
        echo "Instance ready for deployment"
    '

echo "✅ Instance created successfully!"
echo ""

# Wait for instance to be ready
echo "⏳ Waiting for instance to be ready..."
sleep 60

# Get the external IP
EXTERNAL_IP=$(gcloud compute instances describe $INSTANCE_NAME --zone=$ZONE --format='get(networkInterfaces[0].accessConfigs[0].natIP)')

echo "🌐 Instance Details:"
echo "   Name: $INSTANCE_NAME"
echo "   Zone: $ZONE"
echo "   External IP: $EXTERNAL_IP"
echo ""

# Create firewall rule
echo "🔥 Creating firewall rule..."
gcloud compute firewall-rules create allow-llm-server \
    --allow tcp:8080,tcp:11434 \
    --source-ranges 0.0.0.0/0 \
    --target-tags llm-server \
    --description "Allow LLM server traffic"

echo "✅ Firewall rule created!"
echo ""

echo "📋 Next Steps:"
echo "1. SSH into the instance:"
echo "   gcloud compute ssh $INSTANCE_NAME --zone=$ZONE"
echo ""
echo "2. Upload your application files:"
echo "   gcloud compute scp --recurse ./gcp-deployment $INSTANCE_NAME:/app --zone=$ZONE"
echo ""
echo "3. Install dependencies and start the server:"
echo "   cd /app"
echo "   npm install"
echo "   ./start-gcp-server.sh"
echo ""
echo "4. Access your LLM model at:"
echo "   http://$EXTERNAL_IP:8080"
echo ""
echo "🎉 GCP Compute Engine setup complete!"
