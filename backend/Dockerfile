FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Express app runs on 5000 inside container
EXPOSE 5000

CMD ["npm", "start"]
