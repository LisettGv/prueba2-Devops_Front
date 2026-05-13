
FROM node:18-alpine AS build
WORKDIR /app


COPY package*.json ./
RUN npm install


COPY . .
RUN npm run build


FROM nginx:alpine

# Configuramos permisos y archivos necesarios para que Nginx corra sin privilegios de root
RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d


COPY --from=build /app/dist /usr/share/nginx/html


COPY nginx.conf /etc/nginx/conf.d/default.conf

# Cambiamos al usuario nginx (seguridad)
USER nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]