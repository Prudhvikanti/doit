#!/bin/bash

echo "☁️ GCP Kubernetes Engine Deployment for LLM Model"
echo "=================================================="
echo ""

# Configuration
PROJECT_ID="your-gcp-project-id"
CLUSTER_NAME="llm-cluster"
ZONE="us-central1-a"
NODE_COUNT="3"
MACHINE_TYPE="n1-standard-4"

echo "🔧 Configuration:"
echo "   Project ID: $PROJECT_ID"
echo "   Cluster: $CLUSTER_NAME"
echo "   Zone: $ZONE"
echo "   Nodes: $NODE_COUNT"
echo "   Machine Type: $MACHINE_TYPE"
echo ""

# Set the project
echo "📋 Setting GCP project..."
gcloud config set project $PROJECT_ID

# Enable required APIs
echo "🔌 Enabling required APIs..."
gcloud services enable container.googleapis.com
gcloud services enable compute.googleapis.com

# Create GKE cluster
echo "🚀 Creating GKE cluster..."
gcloud container clusters create $CLUSTER_NAME \
    --zone=$ZONE \
    --num-nodes=$NODE_COUNT \
    --machine-type=$MACHINE_TYPE \
    --disk-size=100GB \
    --enable-autoscaling \
    --min-nodes=1 \
    --max-nodes=10 \
    --enable-autorepair \
    --enable-autoupgrade

echo "✅ GKE cluster created!"
echo ""

# Get cluster credentials
echo "🔐 Getting cluster credentials..."
gcloud container clusters get-credentials $CLUSTER_NAME --zone=$ZONE

# Create namespace
echo "📦 Creating namespace..."
kubectl create namespace llm-system

# Create deployment
echo "🚀 Creating deployment..."
cat <<EOF | kubectl apply -f -
apiVersion: apps/v1
kind: Deployment
metadata:
  name: llm-server
  namespace: llm-system
spec:
  replicas: 2
  selector:
    matchLabels:
      app: llm-server
  template:
    metadata:
      labels:
        app: llm-server
    spec:
      containers:
      - name: llm-server
        image: gcr.io/$PROJECT_ID/llm-server:latest
        ports:
        - containerPort: 8080
        - containerPort: 11434
        env:
        - name: OLLAMA_URL
          value: "http://localhost:11434"
        - name: DEFAULT_MODEL
          value: "fghjmkkk/oneit28b:latest"
        resources:
          requests:
            memory: "4Gi"
            cpu: "2"
          limits:
            memory: "8Gi"
            cpu: "4"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 8080
          initialDelaySeconds: 60
          periodSeconds: 30
        readinessProbe:
          httpGet:
            path: /api/health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
EOF

# Create service
echo "🌐 Creating service..."
cat <<EOF | kubectl apply -f -
apiVersion: v1
kind: Service
metadata:
  name: llm-server-service
  namespace: llm-system
spec:
  selector:
    app: llm-server
  ports:
  - port: 80
    targetPort: 8080
  type: LoadBalancer
EOF

# Wait for deployment
echo "⏳ Waiting for deployment to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/llm-server -n llm-system

echo "✅ Deployment ready!"
echo ""

# Get service details
echo "🌐 Service Details:"
kubectl get services -n llm-system
echo ""

# Get external IP
EXTERNAL_IP=$(kubectl get service llm-server-service -n llm-system -o jsonpath='{.status.loadBalancer.ingress[0].ip}')

echo "🧪 Test your LLM model:"
echo "   Health: http://$EXTERNAL_IP/api/health"
echo "   Models: http://$EXTERNAL_IP/api/models"
echo "   Prompt: curl -X POST http://$EXTERNAL_IP/api/prompt -d '{\"prompt\":\"Hello!\"}'"
echo ""
echo "🎉 GCP Kubernetes deployment complete!"
