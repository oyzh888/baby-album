#!/bin/bash

# Baby Album MVP Startup Script

export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"

cd "$(dirname "$0")/server"

# Check if already running
if [ -f baby-album.pid ]; then
  PID=$(cat baby-album.pid)
  if ps -p $PID > /dev/null 2>&1; then
    echo "⚠️  Baby Album is already running (PID: $PID)"
    echo "🌐 URL: https://pluto-prod-zouyang-steve-train-1-0-41011.or2.colligo.dev"
    exit 0
  fi
fi

# Start server
echo "🚀 Starting Baby Album server..."
nohup node src/index.js > baby-album.log 2>&1 &
echo $! > baby-album.pid

sleep 2

# Verify startup
if curl -s http://localhost:41011/api/health > /dev/null 2>&1; then
  echo "✅ Baby Album started successfully!"
  echo "🌐 URL: https://pluto-prod-zouyang-steve-train-1-0-41011.or2.colligo.dev"
  echo "📊 Local: http://localhost:41011"
else
  echo "❌ Failed to start server"
  cat baby-album.log
  exit 1
fi
