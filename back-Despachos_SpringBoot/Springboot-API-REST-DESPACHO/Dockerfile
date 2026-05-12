
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app


COPY pom.xml .
COPY src ./src

# Creamos un usuario de sistema para no correr como root (Punto clave IE1)
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring


FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app


COPY --from=build /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]