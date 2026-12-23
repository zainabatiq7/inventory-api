FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY src ./src
COPY server.js ./
EXPOSE 3000
CMD ["node", "server.js"]