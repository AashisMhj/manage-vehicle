console.log('pm2 instances')
console.log(process.env.PM2_INSTANCES)
module.exports = {
  apps: [
    {
      name: 'producer',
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
