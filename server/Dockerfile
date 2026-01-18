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


EXPOSE 3000

CMD ["./entrypoint.sh"]
