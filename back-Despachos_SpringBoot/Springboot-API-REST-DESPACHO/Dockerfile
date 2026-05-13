FROM maven:3.8.5-openjdk-17 AS build
COPY . .
RUN mvn clean package -DskipTests

# Etapa 2: Ejecución (aquí va lo que ya tenías)
FROM openjdk:17-jdk-slim
COPY --from=build /target/*.jar app.jar

# Creamos un usuario de sistema para no correr como root
RUN groupadd -r spring && useradd -r -g spring spring
USER spring:spring
ENTRYPOINT ["java","-jar","/app.jar"]