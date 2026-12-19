#!/bin/sh
set -e

cd /app

if [ ! -f package.json ]; then
  exit 1
fi

deps_hash() {
  cat package.json package-lock.json 2>/dev/null | sha256sum | cut -d' ' -f1
}

mkdir -p node_modules

if [ "$(deps_hash)" != "$(cat node_modules/.deps-hash 2>/dev/null || true)" ]; then
  npm install
  deps_hash > node_modules/.deps-hash
fi

if [ "$PRISMA" = "true" ] && { [ -f prisma/schema.prisma ] || [ -f prisma.config.ts ]; }; then
  echo "[dev] Prisma: generate"
  npx prisma generate

  if [ -d prisma/migrations ]; then
    echo "[dev] Prisma: migrate deploy"
    npx prisma migrate deploy
  fi
fi

exec "$@"