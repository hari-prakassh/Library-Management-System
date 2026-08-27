# ==========================================
# Multi-Stage Production Dockerfile for LMS
# ==========================================

# Stage 1: Build Frontend Assets
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production Monolithic Server
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm install --only=production

# Copy built frontend bundle from builder
COPY --from=builder /app/dist ./dist
# Copy backend source and server entrypoint
COPY src ./src
COPY server.js ./

# Create persistent data directory for SQLite
RUN mkdir -p /app/data

EXPOSE 3000

CMD ["node", "server.js"]
