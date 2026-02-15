# =============================================================================
# Finance Tracker - Frontend Dockerfile (Development)
# =============================================================================
# Node 20 Alpine with Vite hot-reload
# Usage: docker-compose up web
# =============================================================================

FROM node:20-alpine

WORKDIR /app

# Install dependencies (cached layer)
COPY package.json package-lock.json* ./
RUN npm ci

# Copy application source
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Vite dev server with hot-reload (host 0.0.0.0 for Docker access)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
