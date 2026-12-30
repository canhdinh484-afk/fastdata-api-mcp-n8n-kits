FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY src ./src

RUN chmod +x /app/src/index.mjs && chown -R node:node /app

USER node

ENV NODE_ENV=production

ENTRYPOINT ["node", "/app/src/index.mjs"]
