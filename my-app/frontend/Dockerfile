FROM node:20 AS build-stage

WORKDIR /usr/src/app

COPY package.json ./

RUN npm install

COPY . .

ARG VITE_BACKEND_URL=/api
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm run build

FROM nginx:alpine

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
