# Fase 1: Construcción (Build)
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Fase 2: Servidor Web (Nginx)
FROM nginx:alpine
# Vite por defecto deja los archivos en la carpeta /dist
COPY --from=build /app/dist /usr/share/nginx/html
# Copiamos una configuración básica de Nginx para que las rutas de React funcionen
RUN echo "server { listen 80; location / { root /usr/share/nginx/html; index index.html; try_files \$uri \$uri/ /index.html; } }" > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]