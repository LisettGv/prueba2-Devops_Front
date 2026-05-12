# Fase 1: Compilación (Build)
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app

# Copiamos los archivos esenciales
# Al haber ajustado el contexto en el docker-compose, estos archivos se buscan 
# directamente en la carpeta del microservicio.
COPY pom.xml .
COPY src ./src

# Omitimos la copia de .mvn y mvnw para evitar los errores de "not found" 
# que estuvimos teniendo con las carpetas ocultas.

# Compilamos usando el Maven global de la imagen base (instrucción 'mvn')
# Esto es mucho más estable en Docker y soluciona el problema de permisos de Windows.
RUN mvn clean package -DskipTests

# Fase 2: Ejecución (Runtime)
FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app

# Copiamos el jar resultante desde la fase de build
COPY --from=build /app/target/*.jar app.jar

# Exponemos el puerto (8080 para Ventas)
EXPOSE 8080

# Comando para ejecutar la aplicación
ENTRYPOINT ["java", "-jar", "app.jar"]