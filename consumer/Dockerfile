FROM node:24-alpine

WORKDIR /app
RUN npm install -g pm2
COPY package*.json ./
COPY yarn.lock ./

RUN yarn
COPY . .

CMD ["pm2-runtime", "ecosystem.config.js"]
