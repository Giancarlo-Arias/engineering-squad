# syntax=docker/dockerfile:1
# Production image for a standalone engineering-squad node-typescript backend.
# Keep NODE_VERSION equal to .nvmrc. Adapt for workspaces before use.
ARG NODE_VERSION=24
FROM node:${NODE_VERSION}-slim AS base
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
# Bootstrap exact pnpm from packageManager (not app dependencies).
RUN npm install -g "$(node -p 'require("./package.json").packageManager.split("+")[0]')"

FROM base AS build
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN pnpm run build

FROM base AS deps
ENV NODE_ENV=production
# Review pnpm build-script allowlist in the project's configuration for native modules.
RUN pnpm install --prod --frozen-lockfile

FROM node:${NODE_VERSION}-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 3000
CMD ["node", "--enable-source-maps", "dist/main.js"]
