// Next.js Frontend Integration for Ollama Server
// Server URL: http://172.20.10.3:8080

// ===========================================
// 1. API UTILITY FUNCTIONS
// ===========================================

const SERVER_URL = 'http://172.20.10.3:8080';

// Send prompt to LLM
export async function sendPromptToLLM(prompt, model = 'fghjmkkk/oneit32b:latest') {
  try {
    const response = await fetch(`${SERVER_URL}/api/prompt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        model: model
      })
    });

    const data = await response.json();
    
    if (data.success) {
      return {
        success: true,
        response: data.response,
        timestamp: data.timestamp
      };
    } else {
      return {
        success: false,
        error: data.error
      };
    }
  } catch (error) {
    return {
      success: false,
      error: `Network error: ${error.message}`
    };
  }
}

// Get available models
export async function getAvailableModels() {
  try {
    const response = await fetch(`${SERVER_URL}/api/models`);
    const data = await response.json();
    
    if (data.success) {
      return data.models;
    } else {
      return [];
    }
  } catch (error) {
    console.error('Error fetching models:', error);
    return [];
  }
}

// Check server health
export async function checkServerHealth() {
  try {
    const response = await fetch(`${SERVER_URL}/api/health`);
    const data = await response.json();
    return data.status === 'OK';
  } catch (error) {
    return false;
  }
}

// ===========================================
// 2. REACT COMPONENT
// ===========================================

import React, { useState, useEffect } from 'react';

export default function LLMChat() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('fghjmkkk/oneit32b:latest');
  const [serverStatus, setServerStatus] = useState(false);

  // Load models on component mount
  useEffect(() => {
    loadModels();
    checkHealth();
  }, []);

  const loadModels = async () => {
    const availableModels = await getAvailableModels();
    setModels(availableModels);
    if (availableModels.length > 0) {
      setSelectedModel(availableModels[0].name);
    }
  };

  const checkHealth = async () => {
    const isHealthy = await checkServerHealth();
    setServerStatus(isHealthy);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setLoading(true);
    setOutput('');

    const result = await sendPromptToLLM(input, selectedModel);
    
    if (result.success) {
      setOutput(result.response);
    } else {
      setOutput(`Error: ${result.error}`);
    }
    
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>🤖 LLM Chat Interface</h1>
      
      {/* Server Status */}
      <div style={{ 
        padding: '10px', 
        marginBottom: '20px',
        backgroundColor: serverStatus ? '#d4edda' : '#f8d7da',
        border: `1px solid ${serverStatus ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '5px'
      }}>
        Server Status: {serverStatus ? '✅ Connected' : '❌ Disconnected'}
      </div>

      {/* Model Selection */}
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="model">Model:</label>
        <select 
          id="model"
          value={selectedModel} 
          onChange={(e) => setSelectedModel(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '10px', 
            marginTop: '5px',
            border: '1px solid #ccc',
            borderRadius: '5px'
          }}
        >
          {models.map((model) => (
            <option key={model.name} value={model.name}>
              {model.name}
            </option>
          ))}
        </select>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="prompt">Your Prompt:</label>
          <textarea
            id="prompt"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your prompt here..."
            style={{
              width: '100%',
              height: '120px',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              resize: 'vertical'
            }}
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={loading || !serverStatus}
          style={{
            width: '100%',
            padding: '15px',
            backgroundColor: loading ? '#6c757d' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px'
          }}
        >
          {loading ? '⏳ Processing...' : '🚀 Send to LLM'}
        </button>
      </form>

      {/* Output */}
      {output && (
        <div style={{ 
          marginTop: '20px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '5px'
        }}>
          <h3>🤖 AI Response:</h3>
          <div style={{ 
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6'
          }}>
            {output}
          </div>
        </div>
      )}
    </div>
  );
}

// ===========================================
// 3. API ROUTE (Next.js API Route)
// ===========================================

// pages/api/llm.js or app/api/llm/route.js
export async function POST(request) {
  try {
    const { prompt, model } = await request.json();
    
    const response = await fetch('http://172.20.10.3:8080/api/prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        model: model || 'fghjmkkk/oneit32b:latest'
      })
    });

    const data = await response.json();
    
    return Response.json(data);
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// ===========================================
// 4. USAGE IN YOUR NEXT.JS PAGE
// ===========================================

// pages/chat.js or app/chat/page.js
import LLMChat from '../components/LLMChat';

export default function ChatPage() {
  return (
    <div>
      <LLMChat />
    </div>
  );
}

// ===========================================
// 5. CUSTOM HOOK (Optional)
// ===========================================

import { useState } from 'react';

export function useLLM() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendPrompt = async (prompt, model = 'fghjmkkk/oneit32b:latest') => {
    setLoading(true);
    setError(null);

    try {
      const result = await sendPromptToLLM(prompt, model);
      
      if (result.success) {
        return result.response;
      } else {
        setError(result.error);
        return null;
      }
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { sendPrompt, loading, error };
}

// ===========================================
// 6. USAGE WITH CUSTOM HOOK
// ===========================================

function MyComponent() {
  const { sendPrompt, loading, error } = useLLM();
  const [response, setResponse] = useState('');

  const handleSend = async () => {
    const result = await sendPrompt('Hello, how are you?');
    if (result) {
      setResponse(result);
    }
  };

  return (
    <div>
      <button onClick={handleSend} disabled={loading}>
        {loading ? 'Processing...' : 'Send Message'}
      </button>
      {error && <div>Error: {error}</div>}
      {response && <div>{response}</div>}
    </div>
  );
}



