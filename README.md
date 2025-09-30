# Ollama Express Server

A simple Express server that integrates with Ollama to provide LLM functionality through a web interface.

## Features

- 🚀 Express server with REST API
- 🤖 Ollama LLM integration
- 💻 Beautiful web interface
- 🔄 Model selection and management
- ⚡ Real-time responses

## Prerequisites

1. **Node.js** (v14 or higher)
2. **Ollama** installed and running locally

### Installing Ollama

```bash
# Install Ollama (macOS)
curl -fsSL https://ollama.ai/install.sh | sh

# Start Ollama service
ollama serve

# Pull a model (e.g., llama2)
ollama pull llama2
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server (Continuous Running):**
   ```bash
   # Quick start with PM2 (recommended for continuous running)
   ./start-server.sh
   
   # Or manually with PM2
   npm run pm2:start
   
   # For development only
   npm run dev
   ```

3. **Access your server:**
   - **Local access:** `http://localhost:3000`
   - **Public access:** `http://YOUR_IP:3000`
   - **Find your IP:** `./get-ip.sh`

## Continuous Running & Public Access

### PM2 Process Management
```bash
# Start server (runs continuously)
npm run pm2:start

# Check status
npm run pm2:status

# View logs
npm run pm2:logs

# Restart server
npm run pm2:restart

# Stop server
npm run pm2:stop
```

### Public Access Setup
1. **Find your IP address:**
   ```bash
   ./get-ip.sh
   ```

2. **Access from other devices:**
   - Use your local IP: `http://YOUR_IP:3000`
   - Make sure your laptop and other devices are on the same network

3. **For external access (optional):**
   - **Port forwarding:** Configure your router to forward port 3000
   - **ngrok:** `ngrok http 3000` (temporary public URL)
   - **Cloud deployment:** Deploy to AWS, DigitalOcean, etc.

## API Endpoints

### POST /api/prompt
Send a prompt to the LLM and get a response.

**Request Body:**
```json
{
  "prompt": "Your prompt here",
  "model": "llama2"  // optional, defaults to llama2
}
```

**Response:**
```json
{
  "success": true,
  "prompt": "Your prompt here",
  "response": "LLM response text",
  "model": "llama2",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### GET /api/health
Check server and Ollama connection status.

### GET /api/models
Get list of available Ollama models.

## Configuration

You can modify the following in `server.js`:

- `PORT`: Server port (default: 3000)
- `OLLAMA_BASE_URL`: Ollama API URL (default: http://localhost:11434)
- `DEFAULT_MODEL`: Default model to use (default: llama2)

## Usage

1. Make sure Ollama is running: `ollama serve`
2. Start the Express server: `npm start`
3. Open `http://localhost:3000` in your browser
4. Enter your prompt and select a model
5. Click "Send to LLM" to get the response

## Troubleshooting

- **Connection Error**: Make sure Ollama is running on port 11434
- **Model Not Found**: Pull the model first with `ollama pull <model-name>`
- **Port Already in Use**: Change the PORT in server.js or kill the process using the port

## Example Models

```bash
# Pull popular models
ollama pull llama2
ollama pull codellama
ollama pull mistral
ollama pull neural-chat
```
# flider
# doit
