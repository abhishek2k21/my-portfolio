---
title: Docker and deploy
slug: docker-deploy
section: spring
description: Multi-stage Dockerfile, compose.yaml with Postgres healthcheck, docker compose up/run output, and environment-driven Spring Boot config.
tags: [docker, compose, postgres, deploy]
template: concept
code: java
---

## Why it matters

Running `java -jar` on your laptop is not a deployment. Another machine still needs Java 21, the right environment variables, and a matching PostgreSQL database—without packaging them together, "works on my machine" breaks in production.

Interviewers ask for the difference between a JAR and a Docker image, why multi-stage Dockerfiles use a JDK to build and a JRE to run, and how `compose.yaml` wires an app to Postgres with a healthcheck.

Where you'll see this in a real job: CI builds a slim JRE image from a multi-stage `Dockerfile`, and `compose.yaml` starts Postgres and the Spring Boot app together. Here, `PortFromEnv` binds `9090`, `ImagePort` binds `8080` and prints `library ready`, and the `Dockerfile` + `compose.yaml` show the full container setup.

## Definition

Think of Docker like a sealed tiffin box: instead of asking the next kitchen if they have the right bowl and spices, you pack the cooked dish and its exact utensils together so it tastes identical everywhere.

Docker packages an application JAR together with its Java 21 runtime into an immutable **image**, and a **container** is a running instance of that image configured via environment variables.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x uses spring-boot-starter-web instead of webmvc) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
```

### Multi-stage `Dockerfile`

A single-stage JDK image ships the compiler and Maven cache (~450 MB+). A **multi-stage** `Dockerfile` compiles inside `eclipse-temurin:21-jdk`, then copies only the fat JAR into a lean `eclipse-temurin:21-jre` runtime stage as a non-root user:

```dockerfile
# Stage 1: Build the fat JAR with JDK 21
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN ./mvnw -q -DskipTests dependency:go-offline
COPY src src
RUN ./mvnw -q -DskipTests package

# Stage 2: Run with slim JRE 21 (no compiler, non-root user)
FROM eclipse-temurin:21-jre
RUN addgroup --system app && adduser --system --ingroup app app
USER app:app
WORKDIR /app
COPY --from=build /workspace/target/*.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`EXPOSE 8080` is metadata only; publishing the port happens with `-p 8080:8080` or `ports:` in Compose.

### `compose.yaml` with Postgres `healthcheck`

Use `compose.yaml` to run the app alongside PostgreSQL and wait until Postgres is ready before starting Spring Boot:

```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: library
      POSTGRES_USER: library
      POSTGRES_PASSWORD: ${DB_PASSWORD:-localpass}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U library -d library"]
      interval: 5s
      timeout: 3s
      retries: 5
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      SERVER_PORT: 8080
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/library
      SPRING_DATASOURCE_USERNAME: library
      SPRING_DATASOURCE_PASSWORD: ${DB_PASSWORD:-localpass}
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy
```

Running `docker compose up --build` (or `docker run -p 8080:8080 -e SERVER_PORT=8080 learn-library:chapter`) produces realistic startup logs like:

```text
$ docker compose up --build
[+] Running 2/2
 ✔ Container library-db-1   Healthy
 ✔ Container library-app-1  Started
library-app-1  | Tomcat initialized with port 8080 (http)
library-app-1  | Started LibraryApplication in 1.842 seconds
```

| | Plain JAR | Multi-stage Docker image |
| --- | --- | --- |
| What it is | Compiled classes and libraries | Fat JAR + JRE 21 + OS layer |
| Run command | `java -jar app.jar` | `docker run -p 8080:8080` or `docker compose up` |
| Host requirement | Matching JDK/JRE installed | Only Docker Engine |
| Pitfall | Wrong local Java version | Baking secrets into `ENV` or `EXPOSE` without `-p` |

## Example

These two standalone Java programs verify the same `server.port` binding that `SERVER_PORT` sets inside the container: `9090`, then `8080` and `library ready`.

```java PortFromEnv.java run
package dev.learn.ports;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PortFromEnv {
    public static void main(String[] args) {
        // server.port is what SERVER_PORT maps to inside a container
        System.setProperty("server.port", "9090");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(PortFromEnv.class, args)) {
            System.out.println(ctx.getEnvironment().getProperty("local.server.port"));
        }
    }
}
```

**Expected output**

```output
9090
```

```java ImagePort.java run
package dev.learn.image;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ImagePort {
    public static void main(String[] args) {
        // 8080 matches SERVER_PORT=8080 in the Dockerfile and compose.yaml
        System.setProperty("server.port", "8080");
        System.setProperty("spring.main.banner-mode", "off");
        System.setProperty("logging.level.root", "OFF");
        System.setProperty("spring.main.log-startup-info", "false");
        try (var ctx = SpringApplication.run(ImagePort.class, args)) {
            System.out.println(ctx.getEnvironment().getProperty("local.server.port"));
            System.out.println("library ready");
        }
    }
}
```

**Expected output**

```output
8080
library ready
```

Try it yourself. Why does `compose.yaml` use `condition: service_healthy` instead of plain `depends_on: [db]`?

:::answer
Plain depends_on only waits for the Postgres container process to start, not for PostgreSQL to finish initializing and accept TCP connections. Using healthcheck with pg_isready and condition: service_healthy ensures Spring Boot starts only after Postgres is ready.
:::

## Common mistakes

- Using a single-stage `jdk` image in production, shipping compilers and build caches inside the runtime container.
- Baking secrets like `JWT_SECRET` or DB passwords into `ENV` inside the `Dockerfile` instead of passing them at runtime.
- Treating `EXPOSE 8080` as publishing the port—you still need `docker run -p 8080:8080` or `ports:` in `compose.yaml`.
- Using `localhost:5432` inside the app container to reach Postgres—in Compose, the hostname is the service name (`db:5432`).
- Running the container as `root` instead of creating a non-root `USER`.

## Summary

- **Multi-stage build.** Compile with `eclipse-temurin:21-jdk` and copy only the JAR into `eclipse-temurin:21-jre` as a non-root user.
- **Compose + Postgres.** Wire `app` to `db:5432` with a `pg_isready` `healthcheck` and `condition: service_healthy`.
- **Runtime config.** Pass `SERVER_PORT`, `SPRING_DATASOURCE_URL`, and `JWT_SECRET` via environment variables, never baked into the image.
- **Port binding.** `PortFromEnv` (`9090`) and `ImagePort` (`8080`, `library ready`) verify Spring Boot's `server.port` binding.
- **Run commands.** `docker compose up --build` starts both services; `docker run -p 8080:8080` publishes the container port.

The next chapter brings testing, security, actuator, and Docker together in a full CRUD Library Service project.

## Practice

1. You run `docker run -e SERVER_PORT=8080 learn-library:chapter` without `-p 8080:8080`. Can your host browser reach `http://localhost:8080`? Why?

:::answer
No. SERVER_PORT=8080 tells Spring Boot to listen on 8080 inside the container, and EXPOSE 8080 is only documentation. Without -p 8080:8080, Docker does not publish the port to the host.
:::

2. In `compose.yaml`, `app` fails on startup with `Connection refused: localhost:5432` even though `db` is healthy. What is wrong?

:::answer
The app container is using localhost instead of the Compose service name. Inside the Compose network, localhost refers to the app container itself; SPRING_DATASOURCE_URL must use jdbc:postgresql://db:5432/library.
:::

## Interview Q&A

:::qa
Why use a multi-stage Dockerfile instead of a single JDK image?
---
A multi-stage Dockerfile uses a JDK image in the build stage to compile and package the JAR, then copies only the built JAR into a slim JRE image (eclipse-temurin:21-jre). This cuts image size dramatically and removes build tools and compilers from the production container.
:::

:::qa
How does compose.yaml ensure Spring Boot does not crash while Postgres is still booting?
---
Define a healthcheck on the db service using pg_isready -U library -d library, and configure depends_on: db: condition: service_healthy on the app service. Compose waits until the healthcheck passes before starting Spring Boot.
:::

:::qa
What is the difference between EXPOSE 8080, SERVER_PORT=8080, and -p 8080:8080?
---
SERVER_PORT=8080 configures Spring Boot (server.port) to bind port 8080 inside the container. EXPOSE 8080 is metadata documenting that port. -p 8080:8080 (or ports: in compose.yaml) actually publishes container port 8080 to host port 8080.
:::

### Say this in the interview:

- "We use a multi-stage `Dockerfile`—compiling in `eclipse-temurin:21-jdk` and copying only the fat JAR into a non-root `eclipse-temurin:21-jre` runtime image."
- "In `compose.yaml`, we pair the app with a `postgres:16-alpine` service using a `pg_isready` `healthcheck` and `depends_on: condition: service_healthy`."
- "Secrets like `JWT_SECRET` and DB passwords are injected at runtime via environment variables—never baked into `Dockerfile` `ENV` layers."
