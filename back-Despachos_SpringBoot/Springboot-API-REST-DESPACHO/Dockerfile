
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app


COPY pom.xml .
RUN mvn dependency:go-offline

COPY . .
RUN mvn clean package -DskipTests


FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

# Creamos un grupo y usuario de sistema para no ejecutar como root
RUN groupadd -r spring && useradd -r -g spring spring


COPY --from=build /app/target/*.jar app.jar

# Aseguramos que el usuario spring sea dueño del archivo
RUN chown spring:spring app.jar

# Cambiamos al usuario no-root por seguridad
USER spring:spring

ENTRYPOINT ["java","-jar","app.jar"]