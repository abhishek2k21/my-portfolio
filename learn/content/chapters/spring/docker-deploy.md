---
title: Docker aur deploy
slug: docker-deploy
section: spring
description: Deploy files abhi likho — app aur Postgres ke liye multi-stage Dockerfile aur Compose — phir chapter 28 mein app banne ke baad chala kar actuator health se verify karo.
tags: [docker, compose, deploy, healthcheck]
template: concept
code: java
---

## Why it matters

Analogy pehle: ghar ka tiffin doosre sheher bhejna hai. Sirf khana bhejo to wahan bartan, gas, sab alag milega aur taste badal sakta hai. Tiffin box mein khana band karke bhejo to jo yahan bana, wahi wahan khulega. Docker image wahi tiffin box hai: app ka JAR aur Java runtime ek package mein band.

Chapter 26 mein health endpoint bana. Ab app ko aakhir mein apne laptop se bahar chalana hai: doosri machine par wahi Java version, wahi port, wahi database connection. Pehle sequence saaf rakho: `src/` ke andar poora library app chapter 28 mein banta hai, isliye is chapter ke aakhir mein chalane ko poora app hai hi nahi. Yahan tum deploy files likhte aur samajhte ho — pom, config, Dockerfile, Compose, `.env` ka shape — aur woh proof seekhte ho jo dekhna hai; chapter 28 ke baad inhi files par wapas aakar poora app Postgres ke saath chala kar health `UP` verify karoge.

Interviewer poochta hai: JAR aur image mein farq, secret kahan rakho, container root se kyun na chale. Asli job mein deploy ka matlab hai: build, run, health check, aur band karte time request aadhi na mare.

## Definition

Docker app ko ek image mein pack karta hai jisme JAR aur Java runtime dono hote hain. Container us image ka chalta hua process hai. Docker Compose ek file se kai containers, jaise app aur Postgres, ek saath chalata hai, unke environment variables, ports aur healthchecks ke saath.

Chapter-28-ke-baad wale proof ka chhota example: jab chapter 28 ka app ban jaaye aur tum is chapter ki files se `docker compose up --build -d` chalao, to `curl http://localhost:8080/actuator/health` par `{"groups":["liveness","readiness"],"status":"UP"}` aata hai — chapter 26 wali Boot 4 body, groups ke saath. Yahi final proof hai, chapter 28 ke baad; is chapter mein abhi yeh chalaya nahi ja sakta.

## How it works

### Pehle pom aur config

Course Spring Boot 4.2.0 par hai. Interview mein aksar Boot 3.x ka naam aata hai: wahan web starter ka naam `spring-boot-starter-web` aur oauth2 starter ka naam `spring-boot-starter-oauth2-resource-server` hai, kaam wahi hai. Par baaki har starter naam ek jaisa nahi hai. Is pom mein `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`, `spring-boot-starter-security`, aur `spring-boot-starter-actuator` ke naam Boot 3.x mein bhi wahi hain; par test starter Boot 4 mein split ho gaye — is pom mein `spring-boot-starter-webmvc-test` hai (neeche uska comment dekho), jahan Boot 3.x mein saare tests ke liye ek `spring-boot-starter-test` tha. Matlab Boot 4 mein naam badle: web, oauth2-resource-server, aur test starter; is pom mein naam wahi rahe: data-jpa, validation, security, actuator. Yeh pom usi library app ke liye hai jo chapter 28 mein poora banta hai, isliye ismein validation aur security bhi hain — neeche `.env` ke JWT aur password variable inhi ke liye hain. Abhi pom, config, aur deploy files hain, par `src/` ke andar app ka source abhi nahi hai; chapter 28 woh likhta hai, aur tabhi Dockerfile ka `COPY src` kuch build kar sakega. `spring-boot-maven-plugin` zaroori hai: wahi executable JAR banata hai jo Dockerfile `java -jar` se chalata hai.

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

Config mein koi secret hardcode nahi hai. Har value environment variable se aati hai, kuch ke paas local default hai, password ke paas nahi. `server.shutdown: graceful` ka matlab hai: band hone ka signal mile to pehle chalti requests poori karo, phir band ho.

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

Ek stage mein compile karo, doosri chhoti stage mein sirf chalao. Build stage mein Maven aur JDK hain, run stage mein sirf JRE aur JAR. Isse image chhoti rehti hai aur source code ya compiler production image mein nahi jaata.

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

Teen baatein note karo. Ek, `USER app`: container root se nahi chalta, taaki app mein ghusne wala poori machine ka malik na bane. Do, `EXPOSE 8080` sirf note hai, port publish `ports:` karta hai. Teen, `ENTRYPOINT` exec form mein hai, isliye Docker ka stop signal seedha Java ko milta hai aur graceful shutdown kaam karta hai. Shell form mein signal shell par atak jaata hai.

`.dockerignore` build context ko chhota rakhta hai. `target/` aur `.env` image mein kabhi nahi jaane chahiye: `.env` gaya to secret image ke saath har jagah ghumega.

```text
# .dockerignore - keep the build context small and secret-free
target/
.git/
.env
*.md
.idea/
```

### Compose: app plus Postgres

App akela nahi chalta, use database chahiye. Compose mein `db` service Postgres hai, `app` service hamari image. App database ko host naam `db` se bulata hai, kyunki Compose har service ko uske naam se DNS deta hai. `localhost` yahan galat hoga: container ke andar localhost khud container hai.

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

`depends_on` ke saath `condition: service_healthy` zaroori hai. Bina iske app tab start ho jaata hai jab Postgres ka container start hua ho, par database abhi connection lene ko taiyaar nahi hota, aur app crash ho jaata hai. Healthcheck `pg_isready` se poochta hai ki database sach mein taiyaar hai ya nahi.

Secret `.env` file mein rehte hain, jo git mein nahi jaati. Compose file chaar variable maangti hai, chaaron `.env` mein hone chahiye, aur `.env` `docker compose up` se pehle, `compose.yaml` wale folder mein banni chahiye. Poori file yeh hai — har value apni rakho, `LIBRARY_JWT_SECRET` kam-se-kam 32 byte lamba ho:

```text
# .env - same folder as compose.yaml; create BEFORE docker compose up
# replace every value with your own; never commit this file to git
DB_PASSWORD=change-me-db-password
LIBRARY_JWT_SECRET=change-me-at-least-32-bytes-long-secret
MEERA_PASSWORD=change-me-meera-password
RAVI_PASSWORD=change-me-ravi-password
```

`${DB_PASSWORD:?...}` ka matlab hai: variable set nahi hai to Compose wahin ruk jaaye, khali password se aage na badhe. Credentials ka flow ek hai: `DB_PASSWORD` Postgres ko bhi jaata hai aur app ke `SPRING_DATASOURCE_PASSWORD` ko bhi, database aur user dono `library` hain, aur app `db:5432/library` par judta hai — isliye dono taraf password hamesha ek rehta hai.

| | JAR | Image | Compose |
| --- | --- | --- | --- |
| Kya hai | Classes aur libraries, ek file | JAR plus Java runtime | Kai containers ki ek file |
| Syntax | `java -jar app.jar` | `docker build` phir `docker run` | `docker compose up --build` |
| Kab use karo | Local test, JDK maujood ho | Ek app doosri machine par | App ke saath database bhi |
| Pitfall | Galat Java version | Secret image mein band kar dena | `depends_on` bina health condition ke |

Kaun sa chunoon? Local par JAR kaafi hai. Deploy ke liye image, aur database saath ho to Compose. Kubernetes iske aage ka topic hai, is chapter mein nahi hai.

## Example

Asli run — chapter 28 ke baad, abhi nahi. Yeh abhi mat chalao: Dockerfile `src/` copy karta hai, jo chapter 28 banata hai, isliye abhi chalane par missing source par fail hoga aur deploy kuch nahi seekhoge. Pehle chapter 28 khatam karo, in files par wapas aao, pehle upar wali poori `.env` banao — chaaron variable, `DB_PASSWORD`, 32 byte se lamba `LIBRARY_JWT_SECRET`, `MEERA_PASSWORD`, `RAVI_PASSWORD` — phir hi `docker compose up` karo. Neeche ka output usi chapter-28-ke-baad wale run ka expected/illustrative result hai, yahan live capture nahi kiya gaya: time, container naam aur uid tumhari machine par alag honge, par dono `(healthy)`, health body aur khali cards list waisi hi aani chahiye.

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

Line by line: `up --build -d` image banata hai aur dono container background mein chalata hai. `ps` mein dono `(healthy)` hain, matlab healthcheck pass hai, sirf process zinda nahi hai. `id` dikhata hai ki app `app` user se chal raha hai, root se nahi. Phir health `UP` aur cards ki khali list: app bhi chal raha hai aur Postgres se jud bhi gaya hai, warna list wala call fail hota.

Usi chapter-28-ke-baad wale run mein band karna bhi deploy ka hissa hai. `stop` pehle SIGTERM bhejta hai, app chalti requests poori karke band hota hai, `stop_grace_period` use utna time deta hai. Yeh output bhi expected/illustrative hai; log ki do graceful-shutdown linein aani chahiye.

```bash
$ docker compose stop app
[+] Stopping 1/1
 ✔ Container library-app-1  Stopped
$ docker compose logs app | tail -2
library-app-1  | Commencing graceful shutdown. Waiting for active requests to complete
library-app-1  | Graceful shutdown complete
$ docker compose down          # containers stop; pgdata volume keeps the data
```

`docker compose down` container hatata hai par `pgdata` volume rakhta hai, isliye data agle `up` par wapas milta hai. `down -v` volume bhi uda deta hai: woh sirf tab jab data sach mein khatam karna ho.

Do chhote plain-Java program isi chapter ke do faisle model karte hain: environment variable na mile to default value, aur health `UP` sirf tab jab app aur database dono jawab dein. Yeh Docker ya Actuator nahi chalate; asli proof tumhari machine par upar wala Compose run hai, chapter 28 ke app dene ke baad. Guess: `8080` aur `db`, phir `UP` aur `DOWN` wala JSON.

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

Khud try karo. Usi chapter-28-ke-baad wale run mein app ke `SPRING_DATASOURCE_URL` mein `db` ki jagah `localhost` likh do to kya hoga?

:::answer
App start hote hi fail hoga. Container ke andar localhost khud app container hai, wahan Postgres nahi hai. Compose network mein database ka naam uski service ka naam hai, isliye sahi host `db` hai. Health bhi `UP` nahi aayega kyunki app hi nahi chalega.
:::

## Common mistakes

- Secret Dockerfile ke `ENV` mein likh dena. Woh image ki har copy ke saath ghumta hai. Secret `.env` ya secret manager se do.
- Container root se chalana. `USER app` ek line hai, use hamesha rakho.
- `depends_on` bina `condition: service_healthy` ke. Container start hona aur database taiyaar hona alag baatein hain.
- `EXPOSE` ko port publish samajhna. Publish Compose ke `ports:` ya `docker run -p` se hota hai.
- Ek hi stage mein JDK wali badi image deploy karna. Multi-stage se run image chhoti aur saaf rehti hai.
- `docker compose down -v` aadat se chalana. Woh database ka volume bhi delete kar deta hai.

## Summary

- **Image.** Multi-stage build: compile alag stage mein, run sirf JRE wali stage mein, non-root user ke saath.
- **Compose.** App aur Postgres ek file se, env vars se config, `service_healthy` par wait.
- **Healthcheck.** Database ke liye `pg_isready`, app ke liye actuator health par `curl -f`.
- **Verify (chapter 28 ke baad).** `ps` mein dono healthy, `curl` par `{"groups":["liveness","readiness"],"status":"UP"}`, cards list chalti hui.
- **Shutdown.** Exec-form entrypoint aur graceful shutdown se request aadhi nahi marti.

Agla chapter 28 capstone hai: woh yahi app, poora CRUD aur JWT ke saath, banata hai. Jab woh source ban jaaye, is chapter ki files par wapas aakar upar wala asli Compose run aur verification karo — yahi runnable sequence hai.

## Practice

1. Naya input: host par port 8080 pehle se busy hai. Compose mein kya badloge taaki app host ke 9090 par mile, container ke andar kuch na badle?

:::answer
Sirf `ports:` badlo: `"9090:8080"`. Pehla number host ka hai, doosra container ka. `SERVER_PORT` aur `EXPOSE` 8080 hi rahenge. Phir health `curl http://localhost:9090/actuator/health` par milega.
:::

2. Naya input: `.env` mein `DB_PASSWORD` likhna bhool gaye aur `docker compose up` chalaya. Kya hoga aur kyun yeh achha hai?

:::answer
Compose `${DB_PASSWORD:?set DB_PASSWORD in .env}` par wahin ruk jaayega aur error dega. Yeh achha hai kyunki app khali ya default password se chupchaap start nahi hota. Galti deploy ke time dikhti hai, baad mein security hole bankar nahi.
:::

## Interview Q&A

:::qa
JAR aur Docker image mein farq kya hai?
---
JAR mein sirf app ki classes aur libraries hoti hain, use chalane ke liye host par sahi Java chahiye. Image mein JAR ke saath Java runtime bhi band hota hai, isliye host par sirf Docker kaafi hai. Isi liye deploy ke liye image chunte hain.
:::

:::qa
Multi-stage build kyun karte hain?
---
Build stage mein Maven aur JDK hote hain, run stage mein sirf JRE aur JAR copy hota hai. Isse final image chhoti rehti hai aur source code ya compiler production mein nahi jaata. Hamari Dockerfile mein yahi do stage hain.
:::

:::qa
Secret container ko kaise dete ho?
---
Secret image mein kabhi nahi likhte, kyunki image ki har copy ke saath woh ghumega. Compose mein secret `.env` file se environment variable bankar aata hai — chaaron variable (`DB_PASSWORD`, `LIBRARY_JWT_SECRET`, `MEERA_PASSWORD`, `RAVI_PASSWORD`) `up` se pehle `.env` mein hone chahiye — aur variable na ho to `${DB_PASSWORD:?...}` deploy wahin rok deta hai. `.env` git mein nahi jaati aur `.dockerignore` mein bhi hai.
:::

:::qa
Deploy verify kaise karoge ki app sach mein chal raha hai?
---
Pehle `docker compose ps` mein app aur db dono healthy dikhne chahiye, sirf Up nahi. Phir `curl http://localhost:8080/actuator/health` par `{"groups":["liveness","readiness"],"status":"UP"}` aur ek asli API call, jaise cards list, dono pass hone chahiye. Health `UP` aur data call dono milein tab deploy sahi hai.
:::
