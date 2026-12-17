FROM node:22-bookworm-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.ts tsconfig.json ./
RUN npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist

RUN mkdir -p /app/uploads && chown node:node /app/uploads
USER node
CMD ["node", "dist/index.js"]