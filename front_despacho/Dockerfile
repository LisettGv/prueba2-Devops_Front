FROM node:18-alpine AS build

WORKDIR /app


COPY package*.json ./


RUN npm install


COPY . .

# Ahora Vite sí estará disponible para este comando
RUN npm run build

# Fase 2: Servidor Web Seguro (Nginx)
FROM nginx:alpine

# Configuramos permisos para seguridad
RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d

# Copiamos solo los archivos construidos
COPY --from=build /app/dist /usr/share/nginx/html

# Copiamos la configuración de Nginx
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
USER nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]