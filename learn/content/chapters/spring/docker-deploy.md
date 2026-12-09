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

Laptop pe `java -jar` chal gaya, yeh deploy nahi hai. Doosri machine pe wahi Java, wahi port, aur wahi jar chahiye. Bina package ke aap yeh nahi keh sakte ki doosri machine wahi program chalayegi.

Interviewer image aur jar ka farq maangta hai, aur port environment se. Jar woh file hai jisme classes aur libraries hain. Image woh package hai jisme jar aur Java runtime dono hain.

Asli job mein ek process ek port pe sunti hai, yahan `8080`. `PortFromEnv` `9090` print karta hai, kyunki usne `server.port` set kiya. `ImagePort` `8080` aur `library ready` print karta hai. Learn site ka workflow `docker build` chalata hai. Woh container start nahi karta, isliye image ke andar ka log is page pe nahi hai.

## Definition

Docker app ko is tarah pack karta hai ki doosri machine wahi image chala sake. Image mein app ka jar aur Java runtime dono hote hain. Container us image ko ek baar chalane ka process hai. Is chapter mein image banti hai. Container start nahi hota.

Chhota example: `server.port` `9090` hai to process us port pe sunti hai aur `9090` print karti hai.

## How it works

### Port

Spring `server.port` padhta hai. Environment variable `SERVER_PORT` usi property ka naam hai, underscore ke saath. Sample apni process ka environment baad mein nahi badal sakta, isliye `PortFromEnv` seedha `server.port` set karta hai aur `local.server.port` `9090` print karta hai. `ImagePort` `8080` set karta hai, wahi number jo Dockerfile `ENV SERVER_PORT=8080` rakhti hai, aur `library ready` likhti hai. Dono programs image ke andar nahi chalte. Woh yeh dikhate hain ki Boot wahi property use karta hai jo image set karegi.

Dockerfile yeh hai, aur yahi file CI build karti hai:

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/spring-library-jpa-0.0.1-SNAPSHOT.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`FROM eclipse-temurin:21-jre` Java 21 ka runtime hai, compiler nahi. Runtime ka matlab program chalane wala Java, source compile karne wala nahi. `COPY` Boot ka repackaged jar hai, `mvn package` ke baad `target` mein. File ka naam `spring-library-jpa-0.0.1-SNAPSHOT.jar` hai. `EXPOSE 8080` document hai, bind nahi. Document ka matlab Docker ko batana ki process kis port pe sunne ki neeyat rakhti hai. Bind ka matlab process us port pe sach mein sunna. `ENTRYPOINT` `java -jar` hai. Workflow pehle `./mvnw -s .mvn/settings.xml -q -DskipTests package` chalata hai, phir `docker build -t learn-library:chapter .` Context `learn/projects/spring-library-jpa` hai. Tag `learn-library:chapter` us build ka naam hai.

### Kya verify hua

Is machine pe Docker installed nahi tha jab chapter likha gaya. GitHub ka Learn site workflow ubuntu-24.04 pe `docker build` chalata hai. Woh image banata hai. Woh `docker run` nahi karta. Isliye koi container log, koi health call image ke andar se, is page ka output nahi hai. Jo yahan chala, woh do Java programs hain, aur Maven ka package step CI mein image se pehle chalta hai. Agar workflow ka build step fail ho, to image nahi bani. Page yeh claim nahi karta ki container ne `library ready` bola. `ImagePort` yahi process hai, image nahi.

Jar akeli chalti hai jab machine pe JDK ho. JDK mein compiler bhi hota hai. Image apna JRE laati hai, isliye host pe JDK zaroori nahi. JRE sirf chalane ka runtime hai. Image badi hoti hai. Jar chhoti. Dono ka code wahi Boot app hai.

| | jar | image |
| --- | --- | --- |
| Kya hai | Classes aur libraries ek file | Jar plus Java runtime |
| Syntax | `java -jar app.jar` | `docker build` phir, alag se, `docker run` |
| Kab use karo | Ek machine jisme JDK 21 ho | Ek host jisme sirf Docker ho |
| Speed ya memory | Chhoti file, host ka JVM | Badi layers, apna JRE |
| Common pitfall | Galat JDK pe chalana | `EXPOSE` ko published port samajhna |

Kaun sa chunoon? Doosri machine pe image, taaki JRE version lock rahe. Apne test pe jar kaafi hai. Is course ka CI image build karta hai aur use start nahi karta. Port ka contract `9090` aur `8080` in programs mein hai.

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
