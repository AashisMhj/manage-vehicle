#!/bin/sh
set -e

echo "Running database migrations..."
npx prisma migrate deploy

echo "Running seed..."
npx prisma db seed || true

echo "Starting server..."
exec node dist/src/server.js
