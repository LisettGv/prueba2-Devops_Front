
FROM node:18-alpine AS build
WORKDIR /app


COPY package*.json ./
RUN npm install


COPY . .
RUN npm run build

#Servidor Web
FROM nginx:alpine

# Configuramos directorios para que Nginx pueda correr como usuario no-root
RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d


COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html


COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf

# Cambiamos al usuario nginx Mínimo Privilegio
USER nginx

# Puerto estándar para la web
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]