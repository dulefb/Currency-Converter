# 1. Faza: Izgradnja Angular aplikacije
FROM node:18 AS build

WORKDIR /app

# Kopiranje package fajlova i instalacija
COPY package*.json ./
RUN npm install

# Kopiranje celog koda i build aplikacije
COPY . .
RUN npm run build -- --configuration production

# 2. Faza: Hostovanje uz NGINX
FROM nginx:alpine

# Obriši default nginx konfiguraciju
RUN rm -rf /etc/nginx/conf.d/default.conf

# Kopiraj custom nginx.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Kopiraj Angular build u nginx web direktorijum
COPY --from=build /app/dist/CurrencyConverterFront /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
