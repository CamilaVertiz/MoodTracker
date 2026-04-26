#!/usr/bin/env bash
set -euo pipefail

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

log() { echo -e "${GREEN}[up:site]${NC} $1"; }
warn() { echo -e "${YELLOW}[up:site]${NC} $1"; }
err() { echo -e "${RED}[up:site]${NC} $1" >&2; }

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

# Step 0: Ensure dependencies are installed
if [ ! -d "node_modules" ]; then
  log "Installing root dependencies..."
  npm install
fi

if [ ! -d "server/node_modules" ]; then
  log "Installing server dependencies..."
  (cd server && npm install)
fi

# Step 1: Start MariaDB
log "Starting MariaDB container..."
docker compose up -d db

# Step 2: Wait for database readiness (use Docker healthcheck for full init)
log "Waiting for database to be ready..."
MAX_RETRIES=60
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

# Ensure mood user has CREATE permission for Prisma shadow database
docker compose exec -T db mariadb -u root -prootmood -e "GRANT CREATE, ALTER, DROP, REFERENCES ON *.* TO 'mood'@'%'; FLUSH PRIVILEGES;" 2>/dev/null || true

# Step 3: Run migrations
log "Running database migrations..."
cd server

if [ -d "prisma/migrations" ] && [ "$(ls -A prisma/migrations 2>/dev/null)" ]; then
  # Migrations exist, deploy them
  npx prisma migrate deploy
else
  # No migrations yet, create initial migration
  npx prisma migrate dev --name init
fi
log "Migrations complete!"

# Step 4: Seed the database (seed is idempotent — deletes then recreates predefined emotions)
log "Seeding database..."
node prisma/seed.js
log "Seeding complete!"

# Step 5: Start backend server
log "Starting backend server..."
node src/index.js &
BACKEND_PID=$!
log "Backend started (PID: $BACKEND_PID)"

# Wait a moment for backend to bind
sleep 2

cd ..

# Step 6: Start frontend server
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
