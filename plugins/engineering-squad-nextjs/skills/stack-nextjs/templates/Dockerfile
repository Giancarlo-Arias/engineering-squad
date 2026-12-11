# Optional standalone Next.js server. Set output: 'standalone' in next.config.
# Match Node to .nvmrc and pin the base image digest. Adapt for workspaces before use.
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
# Bootstrap the exact pnpm declared in packageManager; npm is not used for app dependencies.
RUN npm install -g "$(node -p 'require("./package.json").packageManager.split("+")[0]')" \
    && pnpm install --frozen-lockfile
FROM deps AS build
COPY . .
RUN pnpm run build
FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
