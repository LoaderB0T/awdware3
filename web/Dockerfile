# stage 1: build the Angular SSR app
FROM mirror.gcr.io/library/node:24-slim AS builder

WORKDIR /app

RUN corepack enable

# Install dependencies (own layer, so unchanged deps skip reinstall)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json .npmrc ./
RUN pnpm install --frozen-lockfile

# Build the app
COPY . .
RUN pnpm nx build host

# stage 2: run the SSR server. The server bundle is self-contained.
FROM mirror.gcr.io/library/node:24-slim

WORKDIR /app

COPY --from=builder /app/dist/apps/host ./
# environment.json differs per target: the deployment mounts it over this default.
ENV NODE_ENV=production
ENV PORT=80
# The node image ships an unprivileged `node` user; docker still lets it bind port 80.
USER node
CMD ["node", "server/server.mjs"]

EXPOSE 80
