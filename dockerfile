FROM node:28-alpine

WORKDIR /app

COPY package*.json .

RUN npm install

COPY . .

CMD [ "node", "--watch", "app.js" ]