#!/usr/bin/env bash
set -euo pipefail

# Colors for output
GREEN='\033[0;32m'
NC='\033[0m' # No Color

log() { echo -e "${GREEN}[down]${NC} $1"; }

log "Stopping all services..."

# Kill any running node processes from our app (backend/frontend)
pkill -f "node src/index.js" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

# Stop Docker containers
docker compose down

log "All services stopped."
