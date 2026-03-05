FROM node:20-alpine

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

COPY index.js ./
ENV PORT=8081
EXPOSE 8081

CMD ["npm", "start"]