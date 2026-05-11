# Fase 1: Compilación
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

# Fase 2: Ejecución
FROM openjdk:17-jdk-slim
WORKDIR /app
# Copiamos el archivo .jar generado en la fase anterior
COPY --from=build /app/target/*.jar app.jar
# Informamos que este contenedor usa el puerto 8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]