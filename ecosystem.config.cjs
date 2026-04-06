module.exports = {
  apps: [
    {
      name: 'hyre-frontend-app-3001',
      script: 'node',
      args: 'server.js',
      env: {
        NODE_ENV: 'production',
        PORT: '3001',
      },
      watch: false,             // Do not restart on file changes
      autorestart: true,        // Restart only if the process crashes
      max_restarts: 5,          // Maximum 5 restarts on failure
      restart_delay: 2000,      // 2-second delay between restarts
      updateEnv: true           // Always load updated environment variables
    },
  ],
};

