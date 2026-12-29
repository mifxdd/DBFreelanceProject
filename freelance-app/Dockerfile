FROM node:20-alpine

WORKDIR /freelance-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start
