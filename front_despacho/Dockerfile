
FROM node:18-alpine AS build

WORKDIR /app


COPY package*.json ./
RUN npm ci --only=production


COPY . .
RUN npm run build

# Fase 2: Servidor Web Seguro (Nginx)
FROM nginx:alpine


RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid /var/cache/nginx /var/log/nginx /etc/nginx/conf.d


COPY --from=build /app/dist /usr/share/nginx/html


COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

# Cambiamos al usuario de menor privilegio
USER nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]