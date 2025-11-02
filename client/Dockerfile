# FROM node:22-alpine AS builder
# WORKDIR /app
# COPY package*.json ./
# COPY tsconfig.json ./
# RUN npm ci
# COPY . .
# RUN npm run build:prod
# EXPOSE 7777
# CMD ['npm', 'run', 'start:dev']     

FROM node:22-alpine AS builder
WORKDIR ./app
COPY package.json .
COPY package-lock.json .
RUN npm install
COPY . .
RUN npm run build:prod
EXPOSE 7777
CMD ["npm", "run", "start"]