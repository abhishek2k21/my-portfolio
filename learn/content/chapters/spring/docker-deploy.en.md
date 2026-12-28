---
title: Docker and deploy
slug: docker-deploy
section: spring
description: Write the deploy files now — multi-stage Dockerfile and Compose for app plus Postgres — then run and verify with actuator health after chapter 28 builds the app.
tags: [docker, compose, deploy, healthcheck]
template: concept
code: java
---

## Why it matters

Analogy first: you must send a home tiffin to another city. Send only the food and the other side has different vessels and a different stove, so the result changes. Pack it in a tiffin box and what was made here opens the same there. A Docker image is that tiffin box: the app JAR and the Java runtime sealed in one package.

Chapter 26 built the health endpoint. Now the app must eventually run outside your laptop: same Java version, same port, same database connection on another machine. Honest sequence first: the full library app under `src/` is built in chapter 28, so at the end of this chapter there is no complete app to run yet. Here you write and understand the deploy files — pom, config, Dockerfile, Compose, `.env` shape — and learn the proof to look for; after chapter 28 you come back to these same files, run the whole app with Postgres, and verify health `UP`.

An interviewer asks: JAR versus image, where secrets go, why a container must not run as root. In a real job, deploy means build, run, health check, and no request dying half-way when the app stops.

## Definition

Docker packs the app into an image that holds the JAR and the Java runtime together. A container is a running process of that image. Docker Compose runs several containers, like the app and Postgres, from one file, with their environment variables, ports and healthchecks.

Small example of the after-chapter-28 proof: once the chapter 28 app exists and you run `docker compose up --build -d` with this chapter's files, `curl http://localhost:8080/actuator/health` returns `{"groups":["liveness","readiness"],"status":"UP"}` — the Boot 4 body from chapter 26, groups included. That is the final proof, after chapter 28, not something you can run yet in this chapter.

## How it works

### First the pom and the config

The course runs Spring Boot 4.2.0. Interviews often use the Boot 3.x baseline: there the web starter is named `spring-boot-starter-web` and the oauth2 starter `spring-boot-starter-oauth2-resource-server`, same jobs. Not every other starter name is the same, though. In this pom, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`, `spring-boot-starter-security`, and `spring-boot-starter-actuator` keep the same names in Boot 3.x; but the test starters split in Boot 4 — this pom has `spring-boot-starter-webmvc-test` (see its comment below), where Boot 3.x had one `spring-boot-starter-test` for all tests. So, renamed in Boot 4: the web, oauth2-resource-server, and test starters; unchanged in this pom: data-jpa, validation, security, actuator. This pom is for the same library app that chapter 28 builds in full, so it also carries validation and security — the JWT and password variables in `.env` below are for them. At this point the pom, config, and deploy files exist, but the app source under `src/` does not yet; chapter 28 writes it, and only then can the Dockerfile's `COPY src` build anything. The `spring-boot-maven-plugin` is required: it builds the executable JAR that the Dockerfile runs with `java -jar`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.0</version>   <!-- course version; interview baseline 3.x -->
    <relativePath/>
  </parent>
  <groupId>dev.learn</groupId>
  <artifactId>library</artifactId>
  <version>0.0.1-SNAPSHOT</version>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <!-- Boot 3.x name for the same starter: spring-boot-starter-web -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    <!-- same name in Boot 3.x -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <!-- Boot 3.x name: spring-boot-starter-oauth2-resource-server -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>
    <dependency>
      <groupId>org.postgresql</groupId>
      <artifactId>postgresql</artifactId>
      <scope>runtime</scope>
    </dependency>
    <!-- Boot 3.x: one spring-boot-starter-test instead of the split test starters -->
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

No secret is hardcoded in config. Every value can come from an environment variable; some have a local default, the password does not. `server.shutdown: graceful` means: on a stop signal, finish the running requests first, then shut down.

```yaml
# application.yml - every value can come from the environment
server:
  port: ${SERVER_PORT:8080}
  shutdown: graceful            # finish running requests on SIGTERM
spring:
  lifecycle:
    timeout-per-shutdown-phase: 20s
  datasource:
    url: ${SPRING_DATASOURCE_URL:jdbc:postgresql://db:5432/library}
    username: ${SPRING_DATASOURCE_USERNAME:library}
    password: ${SPRING_DATASOURCE_PASSWORD}   # no default: must be set
  jpa:
    hibernate:
      ddl-auto: update          # demo only; real apps use migrations
management:
  endpoints:
    web:
      exposure:
        include: health          # only health, from chapter 26
  endpoint:
    health:
      show-details: never
library:
  jwt-secret: ${LIBRARY_JWT_SECRET}     # no default: must be set
  meera-password: ${MEERA_PASSWORD}     # no default: must be set
  ravi-password: ${RAVI_PASSWORD}       # no default: must be set
```

### Multi-stage Dockerfile

Compile in one stage, run in a second small stage. The build stage has Maven and the JDK; the run stage has only the JRE and the JAR. The image stays small, and source code and the compiler never reach production.

```dockerfile
# ---- stage 1: build (JDK + Maven live only here) ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -q dependency:go-offline   # cached layer: pom rarely changes
COPY src ./src
RUN mvn -q -DskipTests package     # tests run in CI, not in image build

# ---- stage 2: run (small JRE image, no compiler, no source) ----
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN apt-get update \
 && apt-get install -y --no-install-recommends curl \
 && rm -rf /var/lib/apt/lists/* \
 && groupadd -r app && useradd -r -g app app
COPY --from=build /app/target/*.jar app.jar
USER app                            # never run as root
ENV SERVER_PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --retries=5 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1
ENTRYPOINT ["java", "-jar", "/app/app.jar"]   # exec form: SIGTERM reaches Java
```

Note three things. One, `USER app`: the container does not run as root, so someone who breaks into the app does not own the machine. Two, `EXPOSE 8080` is only a note; `ports:` publishes the port. Three, `ENTRYPOINT` is in exec form, so Docker's stop signal reaches Java directly and graceful shutdown works. In shell form the signal gets stuck at the shell.

`.dockerignore` keeps the build context small. `target/` and `.env` must never enter the image: if `.env` gets in, the secret travels with every copy of the image.

```text
# .dockerignore - keep the build context small and secret-free
target/
.git/
.env
*.md
.idea/
```

### Compose: app plus Postgres

The app does not run alone; it needs a database. In Compose, the `db` service is Postgres and the `app` service is our image. The app calls the database by the host name `db`, because Compose gives every service DNS by its name. `localhost` would be wrong here: inside a container, localhost is the container itself.

```yaml
# compose.yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: library
      POSTGRES_USER: library
      POSTGRES_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD in .env}
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U library -d library"]
      interval: 5s
      timeout: 3s
      retries: 10
  app:
    build: .
    ports:
      - "8080:8080"               # host port : container port
    environment:
      SERVER_PORT: "8080"
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/library
      SPRING_DATASOURCE_USERNAME: library
      SPRING_DATASOURCE_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD in .env}
      LIBRARY_JWT_SECRET: ${LIBRARY_JWT_SECRET:?set a 32+ byte secret in .env}
      MEERA_PASSWORD: ${MEERA_PASSWORD:?set MEERA_PASSWORD in .env}
      RAVI_PASSWORD: ${RAVI_PASSWORD:?set RAVI_PASSWORD in .env}
    depends_on:
      db:
        condition: service_healthy  # wait for Postgres, not just its start
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/actuator/health"]
      interval: 10s
      timeout: 3s
      retries: 5
    stop_grace_period: 30s        # time for graceful shutdown to finish
    restart: unless-stopped
volumes:
  pgdata:
```

`depends_on` needs `condition: service_healthy`. Without it, the app starts when the Postgres container has started but the database is not ready for connections yet, and the app crashes. The healthcheck asks with `pg_isready` whether the database is truly ready.

Secrets live in a `.env` file that never goes to git. The Compose file asks for four variables, all four must be in `.env`, and `.env` must be created before `docker compose up`, in the same folder as `compose.yaml`. Here is the complete file — use your own values, and make `LIBRARY_JWT_SECRET` at least 32 bytes long:

```text
# .env - same folder as compose.yaml; create BEFORE docker compose up
# replace every value with your own; never commit this file to git
DB_PASSWORD=change-me-db-password
LIBRARY_JWT_SECRET=change-me-at-least-32-bytes-long-secret
MEERA_PASSWORD=change-me-meera-password
RAVI_PASSWORD=change-me-ravi-password
```

`${DB_PASSWORD:?...}` means: if the variable is not set, Compose stops right there instead of starting with an empty password. The credential flow is one path: `DB_PASSWORD` goes to Postgres and to the app's `SPRING_DATASOURCE_PASSWORD`, the database and user are both `library`, and the app connects to `db:5432/library` — so both sides always share one password.

| | JAR | Image | Compose |
| --- | --- | --- | --- |
| What it is | Classes and libraries, one file | JAR plus Java runtime | One file for many containers |
| Syntax | `java -jar app.jar` | `docker build`, then `docker run` | `docker compose up --build` |
| When to use | Local test, JDK present | One app on another machine | App together with a database |
| Pitfall | Wrong Java version | Sealing a secret into the image | `depends_on` without a health condition |

Which one? A JAR is enough locally. For deploy, use an image, and Compose when a database runs beside it. Kubernetes comes after this and is not in this chapter.

## Example

The real run — after chapter 28, not now. Do not run this yet: the Dockerfile copies `src/`, which chapter 28 builds, so running it now fails on missing source and teaches nothing about deploy. Finish chapter 28 first, come back to these files, first create the complete `.env` above — all four variables, `DB_PASSWORD`, a `LIBRARY_JWT_SECRET` longer than 32 bytes, `MEERA_PASSWORD`, and `RAVI_PASSWORD` — and only then run `docker compose up`. The output below is the expected/illustrative result of that after-chapter-28 run, not captured live here: times, container names, and the uid will differ on your machine, but both `(healthy)` statuses, the health body, and the empty cards list must match.

```bash
$ docker compose up --build -d
[+] Building 38.2s (14/14) FINISHED
[+] Running 3/3
 ✔ Volume "library_pgdata"  Created
 ✔ Container library-db-1   Healthy
 ✔ Container library-app-1  Started

$ docker compose ps
NAME             IMAGE         STATUS                    PORTS
library-app-1    library-app   Up 20 seconds (healthy)   0.0.0.0:8080->8080/tcp
library-db-1     postgres:16   Up 25 seconds (healthy)   5432/tcp

$ docker compose exec app id
uid=999(app) gid=999(app) groups=999(app)

$ curl -s http://localhost:8080/actuator/health
{"groups":["liveness","readiness"],"status":"UP"}

$ curl -s http://localhost:8080/cards?page=0\&size=2
{"content":[],"page":0,"size":2,"totalElements":0,"totalPages":0}
```

Line by line: `up --build -d` builds the image and runs both containers in the background. In `ps`, both are `(healthy)`, so the healthcheck passes; the process is not merely alive. `id` shows the app runs as user `app`, not root. Then health is `UP` and the cards list is empty: the app runs and is connected to Postgres, or the list call would fail.

Stopping, in that same after-chapter-28 run, is also part of deploy. `stop` sends SIGTERM first, the app finishes running requests and then exits, and `stop_grace_period` gives it that time. This output is also expected/illustrative; the two graceful-shutdown log lines must appear.

```bash
$ docker compose stop app
[+] Stopping 1/1
 ✔ Container library-app-1  Stopped
$ docker compose logs app | tail -2
library-app-1  | Commencing graceful shutdown. Waiting for active requests to complete
library-app-1  | Graceful shutdown complete
$ docker compose down          # containers stop; pgdata volume keeps the data
```

`docker compose down` removes containers but keeps the `pgdata` volume, so the data is back on the next `up`. `down -v` deletes the volume too: use it only when the data must really go.

Two small plain-Java programs model two decisions from this chapter: the default value when an environment variable is missing, and health `UP` only when both the app and the database answer. They do not run Docker or Actuator; the real proof is the Compose run above on your machine, after chapter 28 supplies the app. Guess: `8080` and `db`, then the `UP` and `DOWN` JSON.

```java EnvConfig.java run
package dev.learn.library;

import java.util.Map;

public class EnvConfig {
    public static void main(String[] args) {
        // Plain-Java model of ${VAR:default}: in the container this map is
        // System.getenv(); a fixed map keeps the output the same every run.
        Map<String, String> env = Map.of(
                "SPRING_DATASOURCE_URL", "jdbc:postgresql://db:5432/library");
        String port = env.getOrDefault("SERVER_PORT", "8080");
        String url = env.getOrDefault("SPRING_DATASOURCE_URL",
                "jdbc:postgresql://localhost:5432/library");
        String host = url.substring(url.indexOf("//") + 2, url.indexOf(':', url.indexOf("//")));
        System.out.println(port);
        System.out.println(host);
    }
}
```

**Expected output**

```output
8080
db
```

```java HealthStatus.java run
package dev.learn.library;

public class HealthStatus {
    static String status(boolean appUp, boolean dbUp) {
        // Plain-Java model of the health decision, not Actuator itself:
        // UP only when the app and its database both answer.
        return (appUp && dbUp)
                ? "{\"groups\":[\"liveness\",\"readiness\"],\"status\":\"UP\"}"
                : "{\"groups\":[\"liveness\",\"readiness\"],\"status\":\"DOWN\"}";
    }

    public static void main(String[] args) {
        System.out.println(status(true, true));
        System.out.println(status(true, false));
    }
}
```

**Expected output**

```output
{"groups":["liveness","readiness"],"status":"UP"}
{"groups":["liveness","readiness"],"status":"DOWN"}
```

Try it yourself. In that after-chapter-28 run, what happens if you write `localhost` instead of `db` in the app's `SPRING_DATASOURCE_URL`?

:::answer
The app fails at startup. Inside the container, localhost is the app container itself, and Postgres is not there. On the Compose network the database name is its service name, so the right host is `db`. Health will not come `UP` either, because the app never starts.
:::

## Common mistakes

- Writing a secret into `ENV` in the Dockerfile. It travels with every copy of the image. Give secrets through `.env` or a secret manager.
- Running the container as root. `USER app` is one line; always keep it.
- `depends_on` without `condition: service_healthy`. A started container and a ready database are different things.
- Treating `EXPOSE` as publishing a port. Publishing happens through `ports:` in Compose or `docker run -p`.
- Deploying one big JDK image. Multi-stage keeps the run image small and clean.
- Running `docker compose down -v` out of habit. It deletes the database volume too.

## Summary

- **Image.** Multi-stage build: compile in one stage, run in a JRE-only stage, as a non-root user.
- **Compose.** App and Postgres from one file, config from env vars, waiting on `service_healthy`.
- **Healthcheck.** `pg_isready` for the database, `curl -f` on actuator health for the app.
- **Verify (after chapter 28).** Both healthy in `ps`, `{"groups":["liveness","readiness"],"status":"UP"}` from `curl`, and the cards list working.
- **Shutdown.** Exec-form entrypoint plus graceful shutdown, so no request dies half-way.

Next, chapter 28 is the capstone: it builds this same app with full CRUD and JWT. When that source exists, come back to this chapter's files and do the real Compose run and verification above — that order is the runnable sequence.

## Practice

1. New input: port 8080 on the host is already busy. What do you change in Compose so the app is on host port 9090, with nothing changed inside the container?

:::answer
Change only `ports:` to `"9090:8080"`. The first number is the host port, the second is the container port. `SERVER_PORT` and `EXPOSE` stay 8080. Health then answers at `curl http://localhost:9090/actuator/health`.
:::

2. New input: you forgot `DB_PASSWORD` in `.env` and ran `docker compose up`. What happens, and why is that good?

:::answer
Compose stops at `${DB_PASSWORD:?set DB_PASSWORD in .env}` and prints an error. That is good because the app never starts quietly with an empty or default password. The mistake shows at deploy time, not later as a security hole.
:::

## Interview Q&A

:::qa
What is the difference between a JAR and a Docker image?
---
A JAR holds only the app classes and libraries, and the host needs the right Java to run it. An image seals the JAR together with the Java runtime, so the host only needs Docker. That is why we choose an image for deploy.
:::

:::qa
Why use a multi-stage build?
---
The build stage has Maven and the JDK, and the run stage copies only the JRE and the JAR. The final image stays small, and source code and the compiler never reach production. Our Dockerfile has exactly these two stages.
:::

:::qa
How do you give a secret to a container?
---
Never write it into the image, because it travels with every copy. In Compose the secret comes from a `.env` file as an environment variable — all four variables (`DB_PASSWORD`, `LIBRARY_JWT_SECRET`, `MEERA_PASSWORD`, `RAVI_PASSWORD`) must be in `.env` before `up` — and `${DB_PASSWORD:?...}` stops the deploy if one is missing. The `.env` file stays out of git and is also in `.dockerignore`.
:::

:::qa
How do you verify a deploy really works?
---
First, `docker compose ps` must show both app and db as healthy, not just Up. Then `curl http://localhost:8080/actuator/health` must return `{"groups":["liveness","readiness"],"status":"UP"}`, and one real API call, like the cards list, must also pass. Health `UP` plus a working data call means the deploy is right.
:::
