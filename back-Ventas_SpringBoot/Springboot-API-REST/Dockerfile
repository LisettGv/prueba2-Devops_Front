
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Fase 2: Ejecución (Runtime - Basada en Alpine)
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app

# AQUÍ es donde creamos el usuario (IE1: Seguridad y mínimo privilegio)
RUN groupadd -r spring && useradd -r -g spring spring
USER spring:spring


COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]