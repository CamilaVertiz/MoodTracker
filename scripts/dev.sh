#!/usr/bin/env bash
set -euo pipefail

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

log() { echo -e "${GREEN}[dev]${NC} $1"; }
warn() { echo -e "${YELLOW}[dev]${NC} $1"; }
err() { echo -e "${RED}[dev]${NC} $1" >&2; }

# Track PIDs for cleanup
BACKEND_PID=""
FRONTEND_PID=""

cleanup() {
  echo ""
  log "Shutting down..."
  [ -n "$BACKEND_PID" ] && kill "$BACKEND_PID" 2>/dev/null && log "Backend stopped"
  [ -n "$FRONTEND_PID" ] && kill "$FRONTEND_PID" 2>/dev/null && log "Frontend stopped"
  log "Done."
  exit 0
}
trap cleanup SIGINT SIGTERM

# Step 1: Ensure DB container is running (no rebuild)
log "Starting database container..."
docker compose up -d --no-build db

# Step 2: Wait for database readiness
log "Waiting for database to be ready..."
MAX_RETRIES=30
RETRY_COUNT=0
until docker compose exec -T db healthcheck.sh --connect --innodb_initialized >/dev/null 2>&1; do
  RETRY_COUNT=$((RETRY_COUNT + 1))
  if [ $RETRY_COUNT -ge $MAX_RETRIES ]; then
    err "Database failed to become ready after $MAX_RETRIES attempts"
    exit 1
  fi
  sleep 1
done
log "Database is ready!"

# Step 3: Start backend with hot reload (node --watch)
log "Starting backend server (watch mode)..."
(cd server && node --watch src/index.js) &
BACKEND_PID=$!
log "Backend started (PID: $BACKEND_PID)"

# Wait a moment for backend to bind
sleep 2

# Step 4: Start frontend with Vite HMR
log "Starting frontend server..."
npx vite &
FRONTEND_PID=$!
log "Frontend started (PID: $FRONTEND_PID)"

echo ""
log "🚀 Mood Tracker is running!"
log "   Frontend: http://localhost:5173"
log "   Backend:  http://localhost:4000"
log "   Press Ctrl+C to stop all services"
echo ""

# Wait for either process to exit
wait -n "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true

# If we get here, one of the processes died
err "A server process exited unexpectedly. Cleaning up..."
cleanup
