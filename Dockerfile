# Build da aplicação
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
RUN npm run build

# Servidor estático — o Render define a variável PORT
FROM nginx:alpine
ENV PORT=10000

COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY docker/default.conf.template.vars /etc/nginx/templates/default.conf.template.vars
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 10000
