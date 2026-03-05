FROM node:20-alpine

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

COPY index.js ./
ENV PORT=8082
EXPOSE 8082

CMD ["npm", "start"]