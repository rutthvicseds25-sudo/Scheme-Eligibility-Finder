module.exports = {
  apps: [
    {
      name: "scheme-finder-app",
      script: "npm",
      args: "start",
      cwd: "c:\\Users\\rutth\\OneDrive\\Documents\\GitHub\\scheme-finder-app",
      env: {
        NODE_ENV: "production",
        PORT: 3000
      },
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "200M",
      error_file: "logs/err.log",
      out_file: "logs/out.log",
      log_file: "logs/combined.log"
    }
  ]
};
