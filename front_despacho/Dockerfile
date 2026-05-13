FROM node:18-alpine AS build

WORKDIR /app


COPY package*.json ./

# CAMBIO CLAVE: Usamos install en lugar de ci para mayor flexibilidad
RUN npm install --omit=dev


COPY . .
RUN npm run build

# Fase 2: Servidor Web Seguro (Nginx)
FROM nginx:alpine

# Configuramos permisos para que Nginx pueda correr como usuario no-root
RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d


COPY --from=build /app/dist /usr/share/nginx/html

# Copiamos la configuración de Nginx
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

# Cambiamos al usuario de menor privilegio por seguridad
USER nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]