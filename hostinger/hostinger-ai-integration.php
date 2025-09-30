<?php
// AI Integration for Hostinger Website
// This file connects your Hostinger frontend to your local AI system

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

// Your local AI tunnel URL - update this to your actual tunnel URL
$ai_tunnel_url = 'http://10.28.47.130:4000';

// Check if this is a POST request to /ai-chat
if ($_SERVER['REQUEST_METHOD'] === 'POST' && strpos($_SERVER['REQUEST_URI'], '/ai-chat') !== false) {
    
    // Get the JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['prompt'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Prompt is required']);
        exit();
    }
    
    $prompt = $input['prompt'];
    
    // Prepare the request to your local AI system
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
    
    // Make request to your local AI system
    $response = @file_get_contents($ai_tunnel_url . '/api/prompt', false, $context);
    
    if ($response === false) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to connect to AI system']);
        exit();
    }
    
    // Return the response from your local AI system
    echo $response;
    
} else {
    // Health check endpoint
    if ($_SERVER['REQUEST_URI'] === '/ai-health' || $_SERVER['REQUEST_URI'] === '/ai-status') {
        echo json_encode([
            'status' => 'OK',
            'timestamp' => date('c'),
            'ai_system' => 'ONEIT 28B',
            'tunnel_url' => $ai_tunnel_url,
            'message' => 'AI system connected and ready'
        ]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
    }
}
?>
