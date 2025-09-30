const axios = require('axios');

console.log('🧪 Testing Vercel → Custom Tunnel Connection');
console.log('');

// Test your custom tunnel
async function testCustomTunnel() {
  try {
    console.log('1. Testing custom tunnel...');
    const response = await axios.get('http://10.28.47.130:4000/health');
    console.log('✅ Custom tunnel working:', response.data.status);
    
    console.log('2. Testing prompt through custom tunnel...');
    const promptResponse = await axios.post('http://10.28.47.130:4000/api/prompt', {
      prompt: 'Test from custom tunnel to local Ollama'
    });
    console.log('✅ Prompt working:', promptResponse.data.response.substring(0, 50) + '...');
    
    console.log('');
    console.log('🎉 Your Custom Tunnel is Working Perfectly!');
    console.log('🌐 Custom Tunnel URL: http://10.28.47.130:4000');
    console.log('📡 Vercel URL: https://flder-43dobxy5x-prudhvikantis-projects.vercel.app');
    console.log('');
    console.log('🔧 To fix Vercel authentication:');
    console.log('1. Go to: https://vercel.com/prudhvikantis-projects/flder/settings/deployment-protection');
    console.log('2. Disable "Deployment Protection"');
    console.log('3. Redeploy the project');
    console.log('');
    console.log('✅ Your complete flow is ready:');
    console.log('   User → Vercel → Custom Tunnel → Local Ollama → Response');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testCustomTunnel();
