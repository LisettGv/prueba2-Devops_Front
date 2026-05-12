# Fase 1: Construcción (Build)
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app

# Copiamos los archivos necesarios para la compilación
# Al haber ajustado el contexto en el docker-compose, estos archivos se buscan 
# directamente en la carpeta del microservicio.
COPY pom.xml .
COPY src ./src

# Omitimos la copia de .mvn y mvnw para evitar errores de "File Not Found"
# y problemas de permisos en Windows/Docker.

# Compilamos usando el Maven que ya viene instalado en la imagen base (instrucción 'mvn')
# Esto reemplaza al uso de './mvnw' y es mucho más estable en Docker.
RUN mvn clean package -DskipTests

# Fase 2: Ejecución (Runtime)
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app

# Copiamos el archivo .jar generado en la fase anterior desde la carpeta target
COPY --from=build /app/target/*.jar app.jar

# Exponemos el puerto (8081 para despachos, verifica si ventas usa el 8080)
EXPOSE 8081

# Comando para ejecutar la aplicación
ENTRYPOINT ["java", "-jar", "app.jar"]