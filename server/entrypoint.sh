#!/bin/sh
set -e

echo $DATABASE_URL
echo "Running database migration"
npx prisma migrate deploy

echo "Running seed"
npx prisma db seed || true

echo "Starting Server"
exec node dist/src/server.js