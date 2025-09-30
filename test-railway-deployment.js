const axios = require('axios');

// Test Railway deployment
async function testRailwayDeployment() {
  console.log('🧪 Testing Railway Deployment');
  console.log('============================');
  
  // You'll need to replace this with your actual Railway URL
  const RAILWAY_URL = process.env.RAILWAY_URL || 'https://your-app-name.railway.app';
  
  try {
    // Test 1: Health check
    console.log('📊 Testing health endpoint...');
    const healthResponse = await axios.get(`${RAILWAY_URL}/api/health`, { timeout: 10000 });
    console.log('✅ Health check passed:', healthResponse.data);
    
    // Test 2: Models endpoint
    console.log('\n📊 Testing models endpoint...');
    const modelsResponse = await axios.get(`${RAILWAY_URL}/api/models`, { timeout: 10000 });
    console.log('✅ Models endpoint passed:', modelsResponse.data);
    
    // Test 3: Prompt endpoint
    console.log('\n📊 Testing prompt endpoint...');
    const promptResponse = await axios.post(`${RAILWAY_URL}/api/prompt`, {
      prompt: 'Hello Railway! This is a test.'
    }, {
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('✅ Prompt endpoint passed:', promptResponse.data);
    
    // Test 4: Root endpoint
    console.log('\n📊 Testing root endpoint...');
    const rootResponse = await axios.get(`${RAILWAY_URL}/`, { timeout: 10000 });
    console.log('✅ Root endpoint passed:', rootResponse.data);
    
    console.log('\n🎉 All tests passed! Railway deployment is working correctly.');
    console.log(`🌐 Your Railway server is available at: ${RAILWAY_URL}`);
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure your Railway URL is correct');
    console.log('2. Check if the deployment is still building');
    console.log('3. Verify the health endpoint is responding');
    console.log('4. Check Railway logs for errors');
  }
}

// Run the test
if (require.main === module) {
  testRailwayDeployment();
}

module.exports = { testRailwayDeployment };
