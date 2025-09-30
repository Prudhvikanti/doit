<?php
// CORS headers for cross-origin requests
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Your tunnel URL - update this to your actual tunnel URL
$tunnel_url = 'http://10.28.47.130:4000';

// Check if this is a POST request to /api/prompt
if ($_SERVER['REQUEST_METHOD'] === 'POST' && strpos($_SERVER['REQUEST_URI'], '/api/prompt') !== false) {
    
    // Get the JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['prompt'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Prompt is required']);
        exit();
    }
    
    $prompt = $input['prompt'];
    
    // Prepare the request to your tunnel
    $postData = json_encode(['prompt' => $prompt]);
    
    // Create context for the HTTP request
    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/json',
            'content' => $postData,
            'timeout' => 60
        ]
    ]);
    
    // Make request to your tunnel
    $response = @file_get_contents($tunnel_url . '/api/prompt', false, $context);
    
    if ($response === false) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to connect to AI model']);
        exit();
    }
    
    // Return the response from your tunnel
    echo $response;
    
} else {
    // Health check endpoint
    if ($_SERVER['REQUEST_URI'] === '/health' || $_SERVER['REQUEST_URI'] === '/api/health') {
        echo json_encode([
            'status' => 'OK',
            'timestamp' => date('c'),
            'tunnel_url' => $tunnel_url,
            'message' => 'HTTPS AI Model Proxy is running'
        ]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
    }
}
?>
