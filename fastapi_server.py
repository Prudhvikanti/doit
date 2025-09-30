from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
import httpx
import uvicorn
from datetime import datetime
import os

# Create FastAPI app
app = FastAPI(title="Ollama FastAPI Server", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ollama configuration
OLLAMA_BASE_URL = "http://localhost:11434"
DEFAULT_MODEL = "fghjmkkk/oneit32b:latest"

# Pydantic models
class PromptRequest(BaseModel):
    prompt: str
    model: str = DEFAULT_MODEL

class PromptResponse(BaseModel):
    response: str
    model: str
    timestamp: str

class HealthResponse(BaseModel):
    status: str
    timestamp: str
    ollama_url: str

class ModelInfo(BaseModel):
    name: str
    size: int
    modified_at: str

# Health check endpoint
@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Check if the server and Ollama are running"""
    return HealthResponse(
        status="OK",
        timestamp=datetime.now().isoformat(),
        ollama_url=OLLAMA_BASE_URL
    )

# List available models
@app.get("/api/models")
async def list_models():
    """Get list of available Ollama models"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{OLLAMA_BASE_URL}/api/tags")
            if response.status_code == 200:
                data = response.json()
                models = []
                for model in data.get("models", []):
                    models.append({
                        "name": model.get("name", ""),
                        "size": model.get("size", 0),
                        "modified_at": model.get("modified_at", "")
                    })
                return {"models": models}
            else:
                raise HTTPException(status_code=response.status_code, detail="Failed to fetch models")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error connecting to Ollama: {str(e)}")

# Process prompt with Ollama
@app.post("/api/prompt", response_model=PromptResponse)
async def process_prompt(request: PromptRequest):
    """Send a prompt to Ollama and return the response"""
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            # Prepare the request data
            data = {
                "model": request.model,
                "prompt": request.prompt,
                "stream": False
            }
            
            # Send request to Ollama
            response = await client.post(f"{OLLAMA_BASE_URL}/api/generate", json=data)
            
            if response.status_code == 200:
                result = response.json()
                return PromptResponse(
                    response=result.get("response", ""),
                    model=request.model,
                    timestamp=datetime.now().isoformat()
                )
            else:
                raise HTTPException(status_code=response.status_code, detail="Ollama API error")
                
    except httpx.TimeoutException:
        raise HTTPException(status_code=408, detail="Request timeout - Ollama took too long to respond")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing prompt: {str(e)}")

# Serve the main page
@app.get("/", response_class=HTMLResponse)
async def main_page():
    """Serve the main HTML page"""
    html_content = """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Ollama FastAPI Server</title>
        <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            .container { background: #f5f5f5; padding: 20px; border-radius: 10px; }
            .form-group { margin-bottom: 15px; }
            label { display: block; margin-bottom: 5px; font-weight: bold; }
            input, select, textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
            button { background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; }
            button:hover { background: #0056b3; }
            .response { background: #e9ecef; padding: 15px; border-radius: 5px; margin-top: 20px; }
            .loading { color: #007bff; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🤖 Ollama FastAPI Server</h1>
            <p>Send prompts to your local Ollama model</p>
            
            <div class="form-group">
                <label for="model">Model:</label>
                <select id="model">
                    <option value="fghjmkkk/oneit32b:latest">fghjmkkk/oneit32b:latest</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="prompt">Prompt:</label>
                <textarea id="prompt" rows="4" placeholder="Enter your prompt here..."></textarea>
            </div>
            
            <button onclick="sendPrompt()">Send Prompt</button>
            
            <div id="response" class="response" style="display: none;">
                <h3>Response:</h3>
                <div id="responseText"></div>
            </div>
        </div>

        <script>
            async function sendPrompt() {
                const prompt = document.getElementById('prompt').value;
                const model = document.getElementById('model').value;
                const responseDiv = document.getElementById('response');
                const responseText = document.getElementById('responseText');
                
                if (!prompt.trim()) {
                    alert('Please enter a prompt');
                    return;
                }
                
                responseDiv.style.display = 'block';
                responseText.innerHTML = '<div class="loading">Processing...</div>';
                
                try {
                    const response = await fetch('/api/prompt', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            prompt: prompt,
                            model: model
                        })
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        responseText.innerHTML = `<pre>${data.response}</pre>`;
                    } else {
                        const error = await response.json();
                        responseText.innerHTML = `<div style="color: red;">Error: ${error.detail}</div>`;
                    }
                } catch (error) {
                    responseText.innerHTML = `<div style="color: red;">Error: ${error.message}</div>`;
                }
            }
        </script>
    </body>
    </html>
    """
    return HTMLResponse(content=html_content)

# Start server
if __name__ == "__main__":
    port = int(os.getenv("PORT", 8080))
    uvicorn.run(
        "fastapi_server:app",
        host="0.0.0.0",
        port=port,
        reload=True,
        log_level="info"
    )


