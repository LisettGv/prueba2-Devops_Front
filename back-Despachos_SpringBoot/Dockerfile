# Fase 1: Compilación
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

# Fase 2: Ejecución
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
# AQUÍ CAMBIAMOS AL PUERTO 8081 que configuraste
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]