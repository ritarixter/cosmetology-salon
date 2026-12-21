# syntax=docker/dockerfile:1

# React Router 8 требует Node >= 22.22
ARG NODE_VERSION=22-alpine

# ─── deps: все зависимости для сборки ────────────────────────────────────────
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ─── prod-deps: только runtime-зависимости ───────────────────────────────────
FROM node:${NODE_VERSION} AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# ─── builder: сборка SSR-приложения ──────────────────────────────────────────
FROM node:${NODE_VERSION} AS builder
WORKDIR /app

# Адрес API вшивается в клиентский бандл на этапе сборки.
# По умолчанию — относительный /api/v1 (проксируется на бэкенд).
ARG VITE_API_URL=/api/v1
ENV VITE_API_URL=${VITE_API_URL}

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ─── runner: финальный образ ─────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000

COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node --from=prod-deps /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/build ./build

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/" > /dev/null || exit 1

# Запуск напрямую (без npm) — корректная обработка SIGTERM
CMD ["node_modules/.bin/react-router-serve", "./build/server/index.js"]
