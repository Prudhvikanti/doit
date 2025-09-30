const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || 'fghjmkkk/oneit28b:latest';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Function to format response (text first, then code)
function formatResponse(text) {
    const codeBlockRegex = /(```[\s\S]*?```)/g;
    const parts = text.split(codeBlockRegex);
    let formattedText = '';
    let codeBlocks = [];

    parts.forEach(part => {
        if (part.startsWith('```') && part.endsWith('```')) {
            codeBlocks.push(part);
        } else {
            formattedText += part;
        }
    });

    return formattedText.trim() + (codeBlocks.length > 0 ? '\n\n' + codeBlocks.join('\n\n') : '');
}

// Health check endpoint
app.get('/api/health', async (req, res) => {
    try {
        const ollamaHealth = await axios.get(`${OLLAMA_URL}/api/tags`, { timeout: 5000 });
        res.json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            server: 'Railway LLM Server',
            ollama_url: OLLAMA_URL,
            ollama_status: ollamaHealth.status === 200 ? 'connected' : 'disconnected',
            model: DEFAULT_MODEL,
            environment: 'railway-production',
            platform: 'Railway',
            uptime: process.uptime()
        });
    } catch (error) {
        console.error('Ollama health check failed:', error.message);
        res.status(500).json({
            status: 'ERROR',
            timestamp: new Date().toISOString(),
            server: 'Railway LLM Server',
            ollama_url: OLLAMA_URL,
            ollama_status: 'disconnected',
            error: error.message,
            environment: 'railway-production'
        });
    }
});

// Models endpoint
app.get('/api/models', async (req, res) => {
    try {
        const response = await axios.get(`${OLLAMA_URL}/api/tags`, { timeout: 5000 });
        const models = response.data.models.map(m => ({
            name: m.name,
            id: m.name,
            size: m.size,
            modified_at: m.modified_at,
            digest: m.digest,
            specialization: m.name.includes('oneit32b') ? 'coding' :
                            m.name.includes('oneit28b') ? 'general' :
                            m.name.includes('oneit150b') ? 'other' : 'general',
            description: m.name.includes('oneit32b') ? 'Advanced AI specialized for programming and technical tasks' :
                         m.name.includes('oneit28b') ? 'General-purpose AI for comprehensive knowledge and analysis' :
                         m.name.includes('oneit150b') ? 'Ultra-advanced AI for any other tasks and complex reasoning' : 'General purpose AI model'
        }));

        res.json({
            success: true,
            models: models,
            default_model: DEFAULT_MODEL,
            server: 'Railway LLM Server',
            environment: 'railway-production',
            platform: 'Railway',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error fetching models from Ollama:', error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch models from Ollama.',
            details: error.message
        });
    }
});

// Simple model selection logic
function selectModel(prompt) {
    // For now, always use DEFAULT_MODEL as per user's latest request for all tasks
    return DEFAULT_MODEL;
}

// Prompt endpoint
app.post('/api/prompt', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
    }

    const selectedModel = selectModel(prompt);

    console.log(`📥 Railway server received prompt: ${prompt.substring(0, 50)}...`);
    console.log(`🤖 Calling Ollama at: ${OLLAMA_URL}`);

    try {
        const ollamaResponse = await axios.post(`${OLLAMA_URL}/api/generate`, {
            model: selectedModel,
            prompt: prompt,
            stream: false,
            options: {
                num_thread: 8,
                num_gpu: 1,
                num_ctx: 4096,
                num_predict: -1,
                temperature: 0.7,
                top_p: 0.9,
                top_k: 10,
                repeat_penalty: 1.1,
            }
        }, {
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 300000 // 5 minutes timeout
        });

        console.log('✅ Railway server received response from Ollama');
        const formattedResponse = formatResponse(ollamaResponse.data.response);

        res.json({
            response: formattedResponse,
            model: {
                name: selectedModel,
                specialization: 'general',
                description: 'General-purpose AI for comprehensive knowledge and analysis',
                score: 2
            },
            server: 'Railway LLM Server',
            environment: 'railway-production',
            platform: 'Railway',
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Error calling Ollama:', error.message);
        if (error.response) {
            console.error('Ollama error response:', error.response.data);
            res.status(error.response.status).json({
                error: 'Error from Ollama API',
                details: error.response.data,
                message: error.message
            });
        } else if (error.code === 'ECONNREFUSED') {
            res.status(500).json({
                error: 'Failed to connect to Ollama. Is it running?',
                details: error.message
            });
        } else {
            res.status(500).json({
                error: 'An unexpected error occurred.',
                details: error.message
            });
        }
    }
});

// Chat endpoint (for conversational AI)
app.post('/api/chat', async (req, res) => {
    const { message, conversation_id } = req.body;
    if (!message) {
        return res.status(400).json({ error: 'Message is required.' });
    }

    const selectedModel = selectModel(message);

    try {
        const ollamaResponse = await axios.post(`${OLLAMA_URL}/api/chat`, {
            model: selectedModel,
            messages: [{ role: 'user', content: message }],
            stream: false,
            options: {
                num_thread: 8,
                num_gpu: 1,
                num_ctx: 4096,
                num_predict: -1,
                temperature: 0.7,
                top_p: 0.9,
                top_k: 10,
                repeat_penalty: 1.1,
            }
        }, {
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 300000
        });

        const formattedResponse = formatResponse(ollamaResponse.data.message.content);

        res.json({
            response: formattedResponse,
            model: {
                name: selectedModel,
                specialization: 'general',
                description: 'General-purpose AI for comprehensive knowledge and analysis',
                score: 2
            },
            conversation_id: conversation_id || `chat-${Date.now()}`,
            server: 'Railway LLM Server',
            environment: 'railway-production',
            platform: 'Railway',
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Error calling Ollama chat API:', error.message);
        if (error.response) {
            console.error('Ollama chat error response:', error.response.data);
            res.status(error.response.status).json({
                error: 'Error from Ollama Chat API',
                details: error.response.data,
                message: error.message
            });
        } else if (error.code === 'ECONNREFUSED') {
            res.status(500).json({
                error: 'Failed to connect to Ollama. Is it running?',
                details: error.message
            });
        } else {
            res.status(500).json({
                error: 'An unexpected error occurred.',
                details: error.message
            });
        }
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('🚂 Railway LLM Server Starting...');
    console.log(`📡 Ollama URL: ${OLLAMA_URL}`);
    console.log(`🤖 Model: ${DEFAULT_MODEL}`);
    console.log(`🌐 Server running on http://0.0.0.0:${PORT}`);
    console.log(`🚂 Platform: Railway`);
    console.log(`🌍 Environment: Production`);
    console.log(`📊 Port: ${PORT}`);
});
