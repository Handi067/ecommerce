FROM node:22-alpine AS server
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY server .
EXPOSE 5000
CMD ["npm", "run", "start"]
