# ETAPA 1: Build (Construcción del JAR)
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app


COPY pom.xml .
RUN mvn dependency:go-offline


COPY . .
RUN mvn clean package -DskipTests


FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Creamos usuario y grupo de sistema Mínimo privilegio
RUN addgroup -S springgroup && adduser -S springuser -G springgroup


COPY --from=build /app/target/*.jar app.jar


RUN chown springuser:springgroup app.jar

# Cambiamos al usuario no-root
USER springuser

# Exponemos el puerto 8080
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]