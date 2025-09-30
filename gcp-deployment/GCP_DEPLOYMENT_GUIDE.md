# ☁️ GCP Deployment Guide for LLM Model

## 🚀 **Deploy Your LLM Model to Google Cloud Platform**

### **✅ Available Deployment Options:**

1. **🖥️ Compute Engine** - Virtual machines for full control
2. **☁️ Cloud Run** - Serverless containers for auto-scaling
3. **🐳 Kubernetes Engine** - Container orchestration for production
4. **📦 Cloud Functions** - Serverless functions for lightweight tasks

---

## 🖥️ **Option 1: Compute Engine (Recommended for Heavy Models)**

### **Features:**
- ✅ Full control over the environment
- ✅ Persistent storage for models
- ✅ High-performance instances
- ✅ Cost-effective for continuous usage

### **Deployment Steps:**

**1. Set up GCP project:**
```bash
# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash
exec -l $SHELL

# Login and set project
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

**2. Deploy to Compute Engine:**
```bash
cd gcp-deployment
chmod +x deploy-compute-engine.sh
./deploy-compute-engine.sh
```

**3. Access your LLM model:**
```bash
# SSH into the instance
gcloud compute ssh llm-server --zone=us-central1-a

# Start the server
cd /app
./start-gcp-server.sh
```

---

## ☁️ **Option 2: Cloud Run (Serverless)**

### **Features:**
- ✅ Auto-scaling based on demand
- ✅ Pay only for usage
- ✅ No server management
- ✅ Global deployment

### **Deployment Steps:**

**1. Deploy to Cloud Run:**
```bash
cd gcp-deployment
chmod +x deploy-cloud-run.sh
./deploy-cloud-run.sh
```

**2. Test your deployment:**
```bash
# Get the service URL
SERVICE_URL=$(gcloud run services describe llm-server --region=us-central1 --format='value(status.url)')

# Test health
curl $SERVICE_URL/api/health

# Test prompt
curl -X POST $SERVICE_URL/api/prompt -d '{"prompt":"Hello!"}'
```

---

## 🐳 **Option 3: Kubernetes Engine (Production)**

### **Features:**
- ✅ High availability
- ✅ Auto-scaling
- ✅ Load balancing
- ✅ Production-ready

### **Deployment Steps:**

**1. Deploy to GKE:**
```bash
cd gcp-deployment
chmod +x deploy-kubernetes.sh
./deploy-kubernetes.sh
```

**2. Monitor your deployment:**
```bash
# Check pods
kubectl get pods -n llm-system

# Check services
kubectl get services -n llm-system

# Check logs
kubectl logs -f deployment/llm-server -n llm-system
```

---

## 💰 **Cost Estimation:**

### **Compute Engine:**
- **n1-standard-4**: ~$150/month (4 vCPUs, 15GB RAM)
- **n1-standard-8**: ~$300/month (8 vCPUs, 30GB RAM)
- **n1-highmem-4**: ~$200/month (4 vCPUs, 26GB RAM)

### **Cloud Run:**
- **Pay per request**: ~$0.40 per million requests
- **CPU time**: ~$0.024 per vCPU-hour
- **Memory**: ~$0.0025 per GB-hour

### **Kubernetes Engine:**
- **Cluster management**: ~$0.10 per hour
- **Node costs**: Same as Compute Engine
- **Load balancer**: ~$18/month

---

## 🔧 **Configuration Options:**

### **Environment Variables:**
```bash
# Model configuration
DEFAULT_MODEL=fghjmkkk/oneit28b:latest
OLLAMA_URL=http://localhost:11434

# GCP configuration
GCP_REGION=us-central1
GCP_PROJECT_ID=your-project-id
```

### **Resource Requirements:**
```yaml
# Minimum requirements
memory: 4Gi
cpu: 2
disk: 100GB

# Recommended for production
memory: 8Gi
cpu: 4
disk: 200GB
```

---

## 🧪 **Testing Your Deployment:**

### **Health Check:**
```bash
curl https://your-service-url/api/health
```

### **List Models:**
```bash
curl https://your-service-url/api/models
```

### **Send Prompt:**
```bash
curl -X POST https://your-service-url/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a Python function to calculate factorial"}'
```

### **Chat Interface:**
```bash
curl -X POST https://your-service-url/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello! How are you?", "conversation_id": "test-001"}'
```

---

## 📊 **Monitoring and Logging:**

### **Cloud Logging:**
```bash
# View logs
gcloud logging read "resource.type=cloud_run_revision"

# Filter by service
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=llm-server"
```

### **Cloud Monitoring:**
```bash
# Check metrics
gcloud monitoring metrics list

# Create alerts
gcloud alpha monitoring policies create --policy-from-file=alert-policy.yaml
```

---

## 🔒 **Security Best Practices:**

### **Authentication:**
```bash
# Enable IAM
gcloud services enable iam.googleapis.com

# Create service account
gcloud iam service-accounts create llm-service-account

# Grant permissions
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:llm-service-account@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/aiplatform.user"
```

### **Network Security:**
```bash
# Create VPC
gcloud compute networks create llm-network

# Create firewall rules
gcloud compute firewall-rules create allow-llm-traffic \
  --network llm-network \
  --allow tcp:8080 \
  --source-ranges 0.0.0.0/0
```

---

## 🚀 **Quick Start Commands:**

### **1. Compute Engine (Full Control):**
```bash
./deploy-compute-engine.sh
```

### **2. Cloud Run (Serverless):**
```bash
./deploy-cloud-run.sh
```

### **3. Kubernetes (Production):**
```bash
./deploy-kubernetes.sh
```

---

## 🎯 **What You Get:**

- ✅ **Scalable infrastructure** on Google Cloud
- ✅ **Global deployment** with low latency
- ✅ **Auto-scaling** based on demand
- ✅ **High availability** with redundancy
- ✅ **Cost optimization** with pay-per-use
- ✅ **Professional monitoring** and logging
- ✅ **Security** with IAM and VPC

---

## 🎉 **Ready to Deploy!**

Your LLM model can now run on:
- ✅ **Google Cloud Platform** with enterprise-grade infrastructure
- ✅ **Multiple deployment options** for different use cases
- ✅ **Auto-scaling** and high availability
- ✅ **Global access** with low latency
- ✅ **Cost-effective** solutions for any budget

**Choose your deployment option and start scaling your LLM model!** ☁️🤖✨
