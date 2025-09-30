module.exports = {
  apps: [{
    name: 'ollama-server-dev',
    script: 'server.js',
    instances: 1,
    autorestart: true,
    watch: ['server.js', 'public/'],
    ignore_watch: ['node_modules', 'logs'],
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development',
      PORT: 8080
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};

