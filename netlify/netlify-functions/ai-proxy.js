// Netlify Serverless Function - AI Proxy
// This runs on Netlify's servers and connects to your local system

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    // Your local AI tunnel URL (update this with your actual URL)
    const LOCAL_AI_URL = 'http://10.28.47.130:4000';
    
    // Determine the target endpoint
    let targetEndpoint = '/api/prompt';
    if (event.path.includes('/ai-health')) {
      targetEndpoint = '/health';
    } else if (event.path.includes('/api/models')) {
      targetEndpoint = '/api/models';
    }

    const fullUrl = `${LOCAL_AI_URL}${targetEndpoint}`;

    // Make request to your local AI system
    const response = await fetch(fullUrl, {
      method: event.httpMethod,
      headers: {
        'Content-Type': 'application/json',
      },
      body: event.httpMethod === 'POST' ? event.body : undefined,
      timeout: 60000 // 60 second timeout
    });

    const data = await response.text();
    
    return {
      statusCode: response.status,
      headers,
      body: data
    };

  } catch (error) {
    console.error('Error connecting to local AI:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Failed to connect to local AI system. Make sure your tunnel is running on port 4000.',
        details: error.message
      })
    };
  }
};
