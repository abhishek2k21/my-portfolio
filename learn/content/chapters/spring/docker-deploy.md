---
title: Docker and deploy
slug: docker-deploy
section: spring
description: Multi-stage Dockerfile, Postgres healthcheck ke saath compose.yaml, docker compose up/run output, aur environment-driven Spring Boot config.
tags: [docker, compose, postgres, deploy]
template: concept
code: java
---

## Why it matters

Laptop par `java -jar` chalana deployment nahi hai. Doosri machine par bhi Java 21, sahi environment variables, aur matching PostgreSQL database chahiye—inhe saath pack kiye bina "mere laptop par chalta hai" production mein toot jaata hai.

Interviewers JAR aur Docker image mein farak poochte hain, yeh poochte hain ki multi-stage Dockerfile build ke liye JDK aur run ke liye JRE kyun use karta hai, aur `compose.yaml` Postgres ko healthcheck ke saath kaise wire karta hai.

Asli job mein: CI multi-stage `Dockerfile` se ek slim JRE image banata hai, aur `compose.yaml` Postgres aur Spring Boot app ko saath start karta hai. Yahan `PortFromEnv` `9090` bind karta hai, `ImagePort` `8080` bind karke `library ready` print karta hai, aur `Dockerfile` + `compose.yaml` poora container setup dikhate hain.

## Definition

Docker ko ek sealed tiffin box ki tarah samjho: agle kitchen se yeh poochne ke bajaye ki unke paas sahi bartan aur masale hain ya nahi, aap pakka hua khana aur zaroori saman saath pack karte ho taaki har jagah bilkul wahi result mile.

Docker aapke application JAR ko uske Java 21 runtime ke saath ek immutable **image** mein pack karta hai, aur **container** us image ka running instance hota hai jo environment variables se configure hota hai.

## How it works

### Dependency setup: Boot 4.2.0 vs Boot 3.x

```xml
<!-- Spring Boot 4.2.0 (Boot 3.x mein webmvc ki jagah spring-boot-starter-web) -->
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

Single-stage JDK image mein compiler aur Maven cache (~450 MB+) bhi aa jaate hain. **Multi-stage** `Dockerfile` `eclipse-temurin:21-jdk` mein compile karta hai, aur phir sirf fat JAR ko slim `eclipse-temurin:21-jre` runtime stage mein ek non-root user ke saath copy karta hai:

```dockerfile
# Stage 1: JDK 21 se fat JAR build karo
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN ./mvnw -q -DskipTests dependency:go-offline
COPY src src
RUN ./mvnw -q -DskipTests package

# Stage 2: Slim JRE 21 par chalao (bina compiler, non-root user)
FROM eclipse-temurin:21-jre
RUN addgroup --system app && adduser --system --ingroup app app
USER app:app
WORKDIR /app
COPY --from=build /workspace/target/*.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`EXPOSE 8080` sirf metadata hai; port publish `-p 8080:8080` ya Compose ke `ports:` se hota hai.

### Postgres `healthcheck` ke saath `compose.yaml`

App ko PostgreSQL ke saath chalane aur Postgres ready hone tak wait karne ke liye `compose.yaml` use karo:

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

`docker compose up --build` (ya `docker run -p 8080:8080 -e SERVER_PORT=8080 learn-library:chapter`) chalane par aisa realistic startup output milta hai:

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
| Kya hai | Compiled classes aur libraries | Fat JAR + JRE 21 + OS layer |
| Run command | `java -jar app.jar` | `docker run -p 8080:8080` ya `docker compose up` |
| Host requirement | Matching JDK/JRE installed | Sirf Docker Engine |
| Pitfall | Galat local Java version | Secrets ko `ENV` mein daalna ya `-p` bhoolna |

## Example

Yeh do standalone Java programs wahi `server.port` binding verify karte hain jo container ke andar `SERVER_PORT` set karta hai: pehle `9090`, phir `8080` aur `library ready`.

```java PortFromEnv.java run
package dev.learn.ports;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PortFromEnv {
    public static void main(String[] args) {
        // Container ke andar SERVER_PORT isi server.port se bind hota hai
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
        // 8080 Dockerfile aur compose.yaml ke SERVER_PORT=8080 se match karta hai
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

Khud try karo. `compose.yaml` mein sirf `depends_on: [db]` ki jagah `condition: service_healthy` kyun lagate hain?

:::answer
Simple depends_on sirf Postgres container ke start hone ka wait karta hai, is baat ka nahi ki PostgreSQL initialize hokar TCP connections lene ke liye ready hai. pg_isready healthcheck aur condition: service_healthy lagane se Spring Boot tabhi start hota hai jab Postgres ready ho.
:::

## Common mistakes

- Production mein single-stage `jdk` image use karna, jisse compiler aur build cache container mein aa jaate hain.
- `JWT_SECRET` ya DB password ko `Dockerfile` ke `ENV` mein hardcode karna, jabki unhe runtime par pass karna chahiye.
- `EXPOSE 8080` ko port publish samajh lena—host par kholne ke liye `docker run -p 8080:8080` ya `compose.yaml` mein `ports:` zaroori hai.
- App container ke andar Postgres ke liye `localhost:5432` likhna—Compose network mein service name (`db:5432`) use hota hai.
- Container ko `root` user par chalana, jabki non-root `USER` banana chahiye.

## Summary

- **Multi-stage build.** `eclipse-temurin:21-jdk` mein compile karo aur sirf JAR ko non-root `eclipse-temurin:21-jre` mein copy karo.
- **Compose + Postgres.** `pg_isready` `healthcheck` aur `condition: service_healthy` ke saath `app` ko `db:5432` se jodo.
- **Runtime config.** `SERVER_PORT`, `SPRING_DATASOURCE_URL`, aur `JWT_SECRET` environment variables se do, image mein bake mat karo.
- **Port binding.** `PortFromEnv` (`9090`) aur `ImagePort` (`8080`, `library ready`) Spring Boot ki `server.port` binding verify karte hain.
- **Run commands.** `docker compose up --build` dono services chalata hai; `docker run -p 8080:8080` container port publish karta hai.

Agla chapter testing, security, actuator, aur Docker ko ek full CRUD Library Service project mein ek saath laata hai.

## Practice

1. Aap bina `-p 8080:8080` ke `docker run -e SERVER_PORT=8080 learn-library:chapter` chalate ho. Kya host browser `http://localhost:8080` par pahunch payega? Kyun?

:::answer
Nahi. SERVER_PORT=8080 Spring Boot ko container ke andar 8080 par listen karata hai, aur EXPOSE 8080 sirf documentation hai. Bina -p 8080:8080 ke Docker host par port publish nahi karta.
:::

2. `compose.yaml` mein `db` healthy hone ke bawajood `app` startup par `Connection refused: localhost:5432` deta hai. Kya galti hai?

:::answer
App container service name ki jagah localhost use kar raha hai. Compose network mein localhost app container khud hota hai; SPRING_DATASOURCE_URL mein jdbc:postgresql://db:5432/library hona chahiye.
:::

## Interview Q&A

:::qa
Single JDK image ki jagah multi-stage Dockerfile kyun use karte hain?
---
Multi-stage Dockerfile build stage mein JDK image se code compile aur package karta hai, phir sirf final JAR ko slim JRE image (eclipse-temurin:21-jre) mein copy karta hai. Isse image size kaafi kam hota hai aur production container mein compiler ya build tools nahi rehte.
:::

:::qa
compose.yaml kaise ensure karta hai ki Postgres boot hote waqt Spring Boot crash na ho?
---
db service par pg_isready -U library -d library ke saath healthcheck lagao, aur app service par depends_on: db: condition: service_healthy set karo. Compose tab tak Spring Boot start nahi karta jab tak healthcheck pass na ho.
:::

:::qa
EXPOSE 8080, SERVER_PORT=8080, aur -p 8080:8080 mein kya farak hai?
---
SERVER_PORT=8080 Spring Boot (server.port) ko container ke andar 8080 par bind karta hai. EXPOSE 8080 sirf port document karne ka metadata hai. -p 8080:8080 (ya compose.yaml mein ports:) asal mein container port 8080 ko host ke 8080 par publish karta hai.
:::

### Interview me ye bolo:

- "Hum multi-stage `Dockerfile` use karte hain—`eclipse-temurin:21-jdk` mein build karke sirf fat JAR ko non-root `eclipse-temurin:21-jre` runtime image mein copy karte hain."
- "`compose.yaml` mein app ko `postgres:16-alpine` se `pg_isready` `healthcheck` aur `depends_on: condition: service_healthy` ke saath wire karte hain."
- "`JWT_SECRET` aur DB passwords jaise secrets runtime par environment variables se aate hain—`Dockerfile` ke `ENV` mein kabhi bake nahi hote."
