# 🚀 Step-by-Step GCP Cloud Run Guide for Your LLM Project

## 📋 **What is GCP Cloud Run?**

**Cloud Run** is Google's serverless container platform that:
- ✅ **Runs your code in containers** without managing servers
- ✅ **Auto-scales** from 0 to thousands of instances
- ✅ **Pay only for usage** - no idle costs
- ✅ **Global deployment** with low latency
- ✅ **No server management** required

---

## 🎯 **How It Works for Your LLM Model:**

### **1. Container Deployment:**
```
Your Code → Docker Container → GCP Cloud Run → Public URL
```

### **2. Auto-Scaling:**
- **0 requests** = 0 instances (no cost)
- **1 request** = 1 instance starts
- **100 requests** = Multiple instances auto-scale
- **0 requests** = Scales back to 0

### **3. Cost Model:**
- **Request cost**: ~$0.40 per million requests
- **CPU time**: ~$0.024 per vCPU-hour
- **Memory**: ~$0.0025 per GB-hour
- **Idle time**: $0 (scales to zero)

---

## 🛠️ **Step-by-Step Setup:**

### **Step 1: Prerequisites**
```bash
# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash
exec -l $SHELL

# Login to Google Cloud
gcloud auth login

# Set your project (replace with your project ID)
gcloud config set project YOUR_PROJECT_ID
```

### **Step 2: Enable Required APIs**
```bash
# Enable Cloud Run API
gcloud services enable run.googleapis.com

# Enable Cloud Build API
gcloud services enable cloudbuild.googleapis.com

# Enable Container Registry API
gcloud services enable containerregistry.googleapis.com
```

### **Step 3: Deploy Your LLM Model**
```bash
# Navigate to your project
cd "/Users/prudhvi1/flder copy 2/gcp-deployment"

# Make deployment script executable
chmod +x deploy-cloud-run.sh

# Deploy to Cloud Run
./deploy-cloud-run.sh
```

### **Step 4: Test Your Deployment**
```bash
# Get your service URL
SERVICE_URL=$(gcloud run services describe llm-server --region=us-central1 --format='value(status.url)')

# Test health endpoint
curl $SERVICE_URL/api/health

# Test LLM prompt
curl -X POST $SERVICE_URL/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello! How are you?"}'
```

---

## 📊 **Your Project Structure:**

```
gcp-deployment/
├── Dockerfile              # Container configuration
├── server.js              # Your LLM API server
├── package.json           # Node.js dependencies
├── deploy-cloud-run.sh    # Deployment script
├── cloudbuild.yaml        # Build configuration
└── GCP_DEPLOYMENT_GUIDE.md # Complete documentation
```

---

## 🔧 **What Happens During Deployment:**

### **1. Build Process:**
```bash
# Docker builds your container
docker build -t gcr.io/YOUR_PROJECT/llm-server .

# Pushes to Google Container Registry
docker push gcr.io/YOUR_PROJECT/llm-server
```

### **2. Deploy Process:**
```bash
# Creates Cloud Run service
gcloud run deploy llm-server \
  --image gcr.io/YOUR_PROJECT/llm-server \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --memory 4Gi \
  --cpu 2
```

### **3. Your LLM Model:**
- ✅ **Ollama** runs inside the container
- ✅ **ONEIT models** are automatically downloaded
- ✅ **API endpoints** are exposed
- ✅ **Auto-scaling** based on demand

---

## 🌐 **After Deployment:**

### **You Get:**
- ✅ **Public URL** (e.g., `https://llm-server-xxx.run.app`)
- ✅ **Global access** from anywhere
- ✅ **Auto-scaling** based on demand
- ✅ **No server management** required
- ✅ **Pay only for usage**

### **API Endpoints:**
```
GET  https://your-service.run.app/api/health
GET  https://your-service.run.app/api/models
POST https://your-service.run.app/api/prompt
POST https://your-service.run.app/api/chat
```

---

## 💰 **Cost Examples:**

### **Light Usage (100 requests/day):**
- **Requests**: $0.0004/day
- **CPU time**: ~$0.50/day
- **Memory**: ~$0.25/day
- **Total**: ~$0.75/day (~$23/month)

### **Heavy Usage (10,000 requests/day):**
- **Requests**: $0.04/day
- **CPU time**: ~$5.00/day
- **Memory**: ~$2.50/day
- **Total**: ~$7.54/day (~$226/month)

### **No Usage:**
- **Cost**: $0 (scales to zero)

---

## 🧪 **Testing Your Deployment:**

### **1. Health Check:**
```bash
curl https://your-service.run.app/api/health
```

### **2. List Models:**
```bash
curl https://your-service.run.app/api/models
```

### **3. Send Prompt:**
```bash
curl -X POST https://your-service.run.app/api/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a Python function to calculate factorial"}'
```

### **4. Chat Interface:**
```bash
curl -X POST https://your-service.run.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello! How are you?", "conversation_id": "test-001"}'
```

---

## 🎯 **Benefits for Your LLM Model:**

### **✅ Scalability:**
- Handles 1 request or 10,000 requests
- Auto-scales based on demand
- No capacity planning needed

### **✅ Cost Efficiency:**
- Pay only when in use
- No idle server costs
- Scales to zero automatically

### **✅ Global Access:**
- Deploy to multiple regions
- Low latency worldwide
- CDN integration available

### **✅ No Management:**
- No server maintenance
- No OS updates
- No security patches
- Focus on your LLM model

---

## 🚀 **Ready to Deploy?**

**Your LLM model will:**
- ✅ **Run on Google's infrastructure**
- ✅ **Scale automatically** based on demand
- ✅ **Cost nothing** when not in use
- ✅ **Be accessible globally** with low latency
- ✅ **Require no server management**

**Start with:**
```bash
cd "/Users/prudhvi1/flder copy 2/gcp-deployment"
./deploy-cloud-run.sh
```

**Your LLM model will be live in minutes!** ☁️🤖✨
