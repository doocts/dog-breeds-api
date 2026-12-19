# Use the Node official image
FROM node:26-alpine AS base

# OpenSSL for Prisma; python3, make and g++ build better-sqlite3 when no prebuilt binary
# matches this Node version.
RUN apk add --no-cache openssl python3 make g++

# Node 25 and later no longer bundle corepack; it reads the pnpm version from package.json.
RUN npm install --global corepack && corepack enable

# Create and change to the app directory
WORKDIR /app

# Copy package files
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=node:node worker/package.json ./worker/

# Install packages
RUN pnpm install --frozen-lockfile

# Copy the rest of the code
COPY --chown=node:node . ./

# .env files are excluded from the build context; prisma.config.ts only needs a
# placeholder URL to generate the client. The real value comes from the runtime env.
ENV DATABASE_URL="file:./prisma/dev.db"

# Generate Prisma Client and build
RUN pnpm prisma:generate && pnpm build

# A place for the database outside /app, where a bind mount may sit in development
RUN mkdir /data && chown node:node /data

# Use non-root user
USER node

###################
# DEVELOPMENT
###################
FROM base AS development

# Start the development server
# Seeding upserts, so this also brings an existing database up to date with the seed files.
CMD ["sh", "-c", "pnpm prisma:push && pnpm prisma:seed && pnpm start:dev"]

###################
# PRODUCTION
###################
FROM base AS production

# Start the production server
CMD ["sh", "-c", "pnpm prisma:push && pnpm start"]
