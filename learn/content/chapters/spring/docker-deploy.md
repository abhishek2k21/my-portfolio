---
title: Docker aur deploy
slug: docker-deploy
section: spring
description: Docker app ko is tarah pack karta hai ki doosri machine wahi image chala sake.
tags: [docker, jar, deploy]
template: concept
code: java
---

## Why it matters

Laptop par `java -jar` chal jaana deployment nahi hota. Doosri machine par bhi wahi Java version, wahi port configuration, aur wahi exact JAR file chahiye hoti hai—bina inhe ek package mein bandhe aap yeh guarantee nahi de sakte ki agle server par bhi program bilkul waise hi chalega.

Interviewer aapse JAR aur Docker image ke beech ka farq poochta hai, aur yeh bhi ki port environment variable se kaise aata hai. JAR woh file hai jisme aapki compiled classes aur libraries hoti hain, jabki image woh package hai jisme us JAR ke saath Java runtime bhi shamil hota hai.

Asli job mein: har container process ek configured port par listen karta hai, jaise `8080`. Yahan `PortFromEnv` `server.port` set karke `9090` print karta hai, jabki `ImagePort` `8080` aur `library ready` print karta hai. Learn site ka CI workflow sirf `docker build` chalata hai, container start nahi karta, isliye is page par container ke andar ka koi log nahi hai.

## Definition

Docker aapki application ko ek aisi image mein pack karta hai jisme app JAR aur Java runtime dono hote hain, taaki koi bhi doosri machine use bilkul ek jaisa chala sake. Container us image ka ek chalta hua process hota hai (is chapter mein hum sirf image banate hain, container start nahi karte).

Chhota example: jab `server.port` `9090` par set hota hai, toh process usi port par listen karta hai aur `9090` print karta hai.

## How it works

### Port

Spring Boot `server.port` padhta hai, jo environment variable `SERVER_PORT` se seedha map hota hai. Kyunki chalta hua sample program baad mein apna process environment nahi badal sakta, `PortFromEnv` seedha `server.port` ko `9090` set karke `local.server.port` print karta hai, aur `ImagePort` `8080` set karta hai (jo Dockerfile ke `ENV SERVER_PORT=8080` se match karta hai) aur `library ready` print karta hai. Dono programs image ke andar nahi chalte—yeh bas dikhate hain ki Boot wahi property padhta hai jo container image set karti hai.

CI yahi Dockerfile build karta hai:

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/spring-library-jpa-0.0.1-SNAPSHOT.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`FROM eclipse-temurin:21-jre` Java 21 ka runtime (JRE) leta hai, poora compiler (JDK) nahi, kyunki container ko sirf app chalana hai, code compile nahi karna. `COPY` `mvn package` ke baad `target` folder se repackaged Boot JAR (`spring-library-jpa-0.0.1-SNAPSHOT.jar`) uthata hai. `EXPOSE 8080` sirf Docker ke liye ek note hai jo batata hai ki process kis port par listen karne ke liye bana hai, yeh port ko host par publish nahi karta. `ENTRYPOINT` `java -jar /app/app.jar` chalata hai. CI workflow pehle `./mvnw -s .mvn/settings.xml -q -DskipTests package` chalata hai aur phir `learn/projects/spring-library-jpa` context mein `docker build -t learn-library:chapter .` run karta hai.

### Kya verify hua

Chapter likhte waqt local machine par Docker installed nahi tha, isliye GitHub ka Learn workflow `ubuntu-24.04` par `docker build` chalata hai (bina `docker run` ke)—is wajah se is page par koi container log ya container ke andar ka health check output nahi hai. Yahan sirf do Java programs chale hain aur CI mein image build se pehle Maven package step chalta hai; agar package step fail ho jaaye toh image nahi banti. Yeh page yeh daava nahi karta ki kisi running container ne `library ready` print kiya hai—`ImagePort` isi JVM process mein chalta hai, image ke andar nahi.

Ek akeli JAR tabhi chalti hai jab host machine par pehle se sahi JDK installed ho, jabki Docker image apna khud ka JRE saath laati hai isliye host par sirf Docker hona kaafi hai. Image size mein badi hoti hai aur JAR chhoti, par dono mein chalne wala Spring Boot code ek hi hota hai.

| | jar | image |
| --- | --- | --- |
| Kya hai | Classes aur libraries ek file | Jar plus Java runtime |
| Syntax | `java -jar app.jar` | `docker build` phir, alag se, `docker run` |
| Kab use karo | Ek machine jisme JDK 21 ho | Ek host jisme sirf Docker ho |
| Speed ya memory | Chhoti file, host ka JVM | Badi layers, apna JRE |
| Common pitfall | Galat JDK pe chalana | `EXPOSE` ko published port samajhna |

Kaun sa chunoon? Doosri machine par deploy karne ke liye Docker image chuno taaki JRE version lock rahe, aur local testing ke liye plain JAR kaafi hai. In programs mein port ka contract `9090` aur `8080` hai.

## Example

Pehle `9090`. Phir image wala `8080` aur ready line. Guess wahi do outputs.

```java PortFromEnv.java run
package dev.learn.ports;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PortFromEnv {
    public static void main(String[] args) {
        // server.port is what SERVER_PORT becomes inside the image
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
        // 8080 is the SERVER_PORT the image publishes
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

`PortFromEnv` `server.port` `9090` karta hai aur bound port print karta hai. `ImagePort` `8080` karta hai, phir `library ready`. Dono isi JVM mein chalte hain. Dockerfile unhe copy nahi karti. Woh library module ka Boot jar copy karti hai.

Line by line, `PortFromEnv` property set karta hai, context start karta hai, aur `local.server.port` print karta hai. `ImagePort` `8080` set karta hai, wahi number image `ENV` mein rakhti hai, phir ready line likhta hai. Koi `docker run` in lines mein nahi hai.

Khud try karo. `EXPOSE 8080` process ko us port pe kyun nahi baithata?

:::answer
EXPOSE sirf document hai. Process tab sunti hai jab SERVER_PORT ya server.port 8080 ho. ImagePort woh property set karke 8080 print karta hai. docker run is chapter mein hota hi nahi, isliye koi container port publish nahi hota.
:::

## Common mistakes

- `EXPOSE` ko "port khul gaya" samajhna. Bind `server.port` karta hai.
- Image chalne ka claim karna jab sirf `docker build` hua ho. Yahan run nahi hua.
- JDK image use karna jab JRE kaafi hai. Compiler image mein nahi chahiye.
- Jar ka naam `COPY` mein galat rakhna. File `spring-library-jpa-0.0.1-SNAPSHOT.jar` hai.
- Host ka `8080` aur container ka `8080` ek hi socket samajhna. Publish alag flag hai, aur woh yahan chalta hi nahi.
- Secret ko `ENV` mein Dockerfile pe likh dena. Port number secret nahi hai. Key nahi likhni.

## Summary

- **9090.** `PortFromEnv` `server.port` set karta hai aur wahi number print karta hai.
- **8080.** `ImagePort` image wala port set karta hai aur `library ready` likhta hai.
- **Dockerfile.** `FROM eclipse-temurin:21-jre`, jar copy, `SERVER_PORT=8080`.
- **Build.** CI `mvn package` ke baad `docker build` karta hai.
- **Run nahi.** Container start nahi hota. Image ke andar ka log is page pe nahi hai.

Agla chapter likhne pe token maangta hai, padhne pe nahi, aur health UP dikhata hai.

## Practice

1. `PortFromEnv` `9090` kyun print karta hai, `8080` kyun nahi?

:::answer
Usne server.port 9090 set kiya, image wala 8080 nahi. local.server.port wahi bound port hai. Dockerfile ka ENV is program pe apply nahi hota, kyunki yeh container ke andar nahi chal raha.
:::

2. Image verify hue aur start hone mein farq kya hai?

:::answer
docker build layers banata hai aur tag learn-library:chapter deta hai. docker run process start karta hai. Workflow sirf build karta hai. ImagePort ka library ready isi JVM ka hai, container ka nahi.
:::

## Interview Q&A

:::qa
Jar aur image mein farq kya hai?
---
Jar classes aur libraries hai. java -jar use tab chalata hai jab host pe Java 21 ho. Image mein woh jar aur eclipse-temurin 21 JRE dono hain. Docker app ko is tarah pack karta hai ki doosri machine wahi image chala sake. Host pe JDK zaroori nahi rehta. Image badi hai. Dono ka application wahi Boot process hai. Is chapter ka CI image banata hai. Container start nahi hota.
:::

:::qa
SERVER_PORT aur server.port ek hi kyun hain?
---
Spring environment variable SERVER_PORT ko property server.port se jodta hai. Program apna environment baad mein nahi badal sakta, isliye PortFromEnv seedha server.port 9090 set karta hai aur 9090 print karta hai. Image ENV SERVER_PORT=8080 rakhti hai. ImagePort wahi number property se set karke 8080 print karta hai. Yeh dono isi process mein hain, container mein nahi.
:::

:::qa
EXPOSE 8080 kya nahi karta?
---
Woh Docker ko batata hai ki process 8080 sunne ki neeyat rakhti hai. Woh host pe port publish nahi karta. Publish docker run -p se hota, aur woh command is workflow mein hai hi nahi. Process tab bind karti hai jab server.port 8080 ho. ImagePort yahi dikhata hai, bina container ke.
:::

:::qa
Is chapter ne image ke andar kya verify kiya?
---
Kuch nahi, kyunki container start nahi hua. Verify yeh hai: Dockerfile ka text, Maven package jo jar banata hai, aur CI ka docker build. Java programs port binding dikhate hain. Agar build step red ho, to image nahi bani. Page yeh nahi kehta ki health image ke andar UP tha.
:::

:::qa
JRE image, JDK image kyun nahi?
---
Chalane ke liye java -jar kaafi hai. Compiler image mein extra size hai aur zaroori nahi. eclipse-temurin:21-jre wahi version hai jo course JDK 21 se program chalata hai, compile alag ho chuka hota hai. Maven package pehle ho chuka hai. Image us jar ko copy karti hai.
:::
