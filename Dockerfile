FROM node:18-slim

RUN apt-get update && apt-get install -y \
    chromium \
    --no-install-recommends && \
    rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN mkdir -p media .wwebjs_auth_1 .wwebjs_auth_2

EXPOSE 3000
CMD ["node", "index.js"]
