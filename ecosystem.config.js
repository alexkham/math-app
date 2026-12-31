// PM2 setup for LearnMathClass.
//
// Two copies of the site run on the same port (cluster mode).
// "pm2 reload math-app" replaces them one at a time, so one copy
// always answers and a deploy has no gap.
//
// First start on the server (one time):
//   pm2 delete math-app
//   pm2 start ecosystem.config.js
//   pm2 save
//
// Go back to the old single-process setup:
//   pm2 delete math-app
//   pm2 start npm --name math-app -- start
//   pm2 save

module.exports = {
  apps: [
    {
      name: 'math-app',
      cwd: '/var/www/learnmathclass/math-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start --port 3007',
      exec_mode: 'cluster',
      instances: 2,
      // A new copy must start listening within this time,
      // otherwise PM2 keeps the old copy running.
      listen_timeout: 30000,
      // Time given to an old copy to finish open requests.
      kill_timeout: 5000,
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
