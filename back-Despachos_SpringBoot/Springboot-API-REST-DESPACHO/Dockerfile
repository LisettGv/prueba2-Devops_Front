FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests


FROM eclipse-temurin:17-jre-jammy
WORKDIR /app


RUN groupadd -r spring && useradd -r -g spring spring


COPY --from=build /app/target/*.jar app.jar


RUN chown spring:spring app.jar

# Cambiamos al usuario no-root por seguridad
USER spring:spring

ENTRYPOINT ["java","-jar","app.jar"]