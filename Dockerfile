FROM node:18-slim

RUN apt-get update && apt-get install -y \
    chromium \
    --no-install-recommends && \
    rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
ENV DATA_DIR=/app/data

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN mkdir -p /tmp/chromium-data && chmod 777 /tmp/chromium-data

EXPOSE 3000
CMD ["node", "--max-old-space-size=512", "index.js"]
