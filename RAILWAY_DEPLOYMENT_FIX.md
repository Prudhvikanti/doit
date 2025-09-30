# Railway Deployment Fix Guide

## Issues Found and Fixed

### 1. **Wrong Start Command**
- **Problem**: Railway config was pointing to `cloud-backend.js` which tries to connect to local Ollama
- **Fix**: Created `railway-server.js` with Railway-optimized code
- **Fix**: Updated `railway.json` to use `node railway-server.js`

### 2. **Health Check Timeout Too Short**
- **Problem**: 100ms timeout was too fast for Railway
- **Fix**: Increased to 30000ms (30 seconds)

### 3. **Missing PORT Binding**
- **Problem**: Server wasn't binding to `0.0.0.0` for Railway
- **Fix**: Updated server to bind to `0.0.0.0:${PORT}`

### 4. **Dependency Issues**
- **Problem**: `cloud-backend.js` tries to connect to local Ollama which won't work on Railway
- **Fix**: Created Railway-specific server with mock responses for testing

## Files Created/Modified

### New Files:
- `railway-server.js` - Railway-optimized server
- `deploy-railway-fixed.sh` - Deployment script
- `test-railway-deployment.js` - Testing script
- `railway-simple-deploy.sh` - Simple deployment script

### Modified Files:
- `railway.json` - Fixed configuration
- `package.json` - Updated start command

## Deployment Steps

### Option 1: Manual Deployment
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login to Railway
railway login

# 3. Initialize project
railway init --name "ollama-ai-server"

# 4. Deploy
railway up
```

### Option 2: Using Scripts
```bash
# Run the fixed deployment script
./deploy-railway-fixed.sh

# Or run the simple deployment script
./railway-simple-deploy.sh
```

## Testing Your Deployment

### 1. Health Check
```bash
curl -X GET "https://your-app.railway.app/api/health"
```

### 2. Test Prompt Endpoint
```bash
curl -X POST "https://your-app.railway.app/api/prompt" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello Railway!"}'
```

### 3. Test Models Endpoint
```bash
curl -X GET "https://your-app.railway.app/api/models"
```

## Railway Configuration

The `railway.json` file now contains:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "node railway-server.js",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 30000,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

## Key Features of Railway Server

1. **Health Check**: `/api/health` - Returns server status
2. **Models**: `/api/models` - Lists available models
3. **Prompt**: `/api/prompt` - Processes prompts (mock responses for testing)
4. **Root**: `/` - Server information

## Troubleshooting

### If deployment fails:
1. Check Railway logs: `railway logs`
2. Verify the start command in `railway.json`
3. Ensure all dependencies are in `package.json`
4. Check if the server binds to `0.0.0.0:${PORT}`

### If health check fails:
1. Verify the health endpoint returns 200 status
2. Check if the server starts without errors
3. Ensure the PORT environment variable is set

## Next Steps

1. **Deploy**: Run the deployment script
2. **Test**: Use the test script to verify functionality
3. **Monitor**: Check Railway dashboard for logs and status
4. **Integrate**: Connect to your local Ollama system for real AI responses

## Environment Variables (Optional)

You can set these in Railway dashboard:
- `NODE_ENV=production`
- `DEFAULT_MODEL=fghjmkkk/oneit28b:latest`
- `PORT=3000`

## Success Indicators

✅ Server starts without errors
✅ Health check returns 200 status
✅ All endpoints respond correctly
✅ Railway shows "Healthy" status
✅ No more "1/1 replicas never became healthy" error
