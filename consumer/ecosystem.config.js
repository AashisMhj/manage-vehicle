module.exports = {
  apps: [
    {
      name: 'consumer',
      script: 'index.js',
      exec_mode: 'cluster',
      instances: process.env.PM2_INSTANCES || 1,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
