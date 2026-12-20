# stage 1: build the Angular SSR app
FROM mirror.gcr.io/library/node:26-slim AS builder

WORKDIR /app

RUN npm install -g pnpm@12.30.1

# Install dependencies (own layer, so unchanged deps skip reinstall)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
RUN pnpm install --frozen-lockfile

# Build the app
COPY . .
RUN pnpm nx build host

# stage 2: run the SSR server. The server bundle is self-contained.
FROM mirror.gcr.io/library/node:26-slim

WORKDIR /app

COPY --from=builder /app/dist/apps/host ./
# server.ts writes .github-cache.json next to itself: node may add files here, the app files stay root's.
RUN chown node:node /app
# environment.json differs per target: the deployment mounts it over this default.
ENV NODE_ENV=production
ENV PORT=80
# The node image ships an unprivileged `node` user; docker still lets it bind port 80.
USER node
CMD ["node", "server/server.mjs"]

EXPOSE 80
