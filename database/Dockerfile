FROM mysql:8.0


ENV MYSQL_DATABASE=tienda_innovatech
ENV MYSQL_ROOT_PASSWORD=admin123


COPY init.sql /docker-entrypoint-initdb.d/


RUN chmod 644 /docker-entrypoint-initdb.d/init.sql

# Exponemos el puerto estándar de MySQL
EXPOSE 3306

# Comando para asegurar que use el método de autenticación compatible con Spring Boot y soporte UTF-8
CMD ["--default-authentication-plugin=mysql_native_password", "--character-set-server=utf8mb4", "--collation-server=utf8mb4_unicode_ci"]