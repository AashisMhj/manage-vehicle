FROM node:24-alpine AS build

WORKDIR /app

# Install dependencies
COPY package.json yarn.lock ./
RUN yarn

# Copy source
COPY . .

# Build the app
RUN yarn build

# ---------- Production stage ----------
FROM node:24-alpine

WORKDIR /app

# Install only production dependencies
COPY package.json yarn.lock ./
RUN yarn install --production

# Copy built files
COPY --from=build /app/dist ./dist
COPY ./prisma ./prisma
COPY ./prisma.config.ts ./
COPY ./src/generated/ ./src/generated/
COPY entrypoint.sh ./
RUN yarn global add tsx
RUN chmod +x /app/entrypoint.sh

EXPOSE 3000

# CMD ["node", "dist/src/server.js"]
CMD ["./entrypoint.sh"]
