---
title: Docker and deploy
slug: docker-deploy
section: spring
description: Docker packages the app so another machine can run the same image.
tags: [docker, jar, deploy]
template: concept
code: java
---

## Why it matters

`java -jar` on a laptop is not a deploy. The next machine needs the same Java, the same port, and the same jar. Without a package you cannot say the next machine will run the same program.

An interviewer wants the difference between an image and a jar, and the port from the environment. A jar is the file of classes and libraries. An image is the package that holds the jar and a Java runtime.

Where you'll see this in a real job: one process listens on one port, here `8080`. `PortFromEnv` prints `9090` because it set `server.port`. `ImagePort` prints `8080` and `library ready`. The Learn site workflow runs `docker build`. It does not start the container, so there is no log from inside the image on this page.

## Definition

Docker packages the app so another machine can run the same image. The image holds the app jar and a Java runtime. A container is one running process of that image. This chapter builds the image. It does not start the container.

A tiny example: when `server.port` is `9090`, the process listens there and prints `9090`.

## How it works

### The port

Spring reads `server.port`. The environment variable `SERVER_PORT` is that same property, with an underscore. A sample cannot change its own environment later, so `PortFromEnv` sets `server.port` directly and prints `local.server.port` as `9090`. `ImagePort` sets `8080`, the number the Dockerfile stores as `ENV SERVER_PORT=8080`, and then writes `library ready`. Neither program runs inside the image. They show that Boot uses the property the image would set.

This is the Dockerfile, and it is the file CI builds:

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/spring-library-jpa-0.0.1-SNAPSHOT.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`FROM eclipse-temurin:21-jre` is a Java 21 runtime, not a compiler. A runtime runs the program. It does not compile source. `COPY` takes the repackaged Boot jar from `target` after `mvn package`. The file name is `spring-library-jpa-0.0.1-SNAPSHOT.jar`. `EXPOSE 8080` is a note, not a bind. A note tells Docker which port the process intends to listen on. A bind is the process actually listening. `ENTRYPOINT` is `java -jar`. The workflow runs `./mvnw -s .mvn/settings.xml -q -DskipTests package`, then `docker build -t learn-library:chapter .` The context is `learn/projects/spring-library-jpa`. The tag `learn-library:chapter` is the name of that build.

### What was verified

Docker was not installed on the machine where this chapter was written. The GitHub Learn site workflow, on ubuntu-24.04, runs `docker build`. That builds the image. It does not run `docker run`. So no container log, and no health call from inside the image, is output on this page. What ran here are the two Java programs, and the Maven package step runs in CI before the image build. If that build step fails, the image was not built. This page does not claim the container printed `library ready`. `ImagePort` is this process, not the image.

A jar runs when the machine has a JDK. A JDK includes a compiler. An image brings its own JRE, so the host does not need a JDK. A JRE is only the runtime that runs the program. The image is larger. The jar is smaller. The code in both is the same Boot app.

| | jar | image |
| --- | --- | --- |
| What it is | Classes and libraries in one file | The jar plus a Java runtime |
| Syntax | `java -jar app.jar` | `docker build`, and separately `docker run` |
| When to use | A machine that already has JDK 21 | A host that has only Docker |
| Speed or memory | A small file, the host JVM | Larger layers, its own JRE |
| Common pitfall | Running it on the wrong JDK | Treating `EXPOSE` as a published port |

Which one should you pick? An image for the next machine, so the JRE version stays locked. A jar is enough for a local test. This course's CI builds the image and does not start it. The port contract is `9090` and `8080` in these programs.

## Example

`9090` first. Then the image port `8080` and the ready line. Guess those two outputs.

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

`PortFromEnv` sets `server.port` to `9090` and prints the bound port. `ImagePort` sets `8080`, then prints `library ready`. Both run in this JVM. The Dockerfile does not copy these two classes. It copies the library module's Boot jar.

Line by line, `PortFromEnv` sets the property, starts the context, and prints `local.server.port`. `ImagePort` sets `8080`, the number the image keeps in `ENV`, and then writes the ready line. There is no `docker run` in these lines.

Try it yourself. Why does `EXPOSE 8080` not make the process listen?

:::answer
EXPOSE is only a note. The process listens when SERVER_PORT or server.port is 8080. ImagePort sets that property and prints 8080. docker run does not happen in this chapter, so no container port is published.
:::

## Common mistakes

- Treating `EXPOSE` as "the port is open." `server.port` does the bind.
- Claiming the image ran when only `docker build` ran. There is no run here.
- Using a JDK image when a JRE is enough. The compiler does not belong in the image.
- Getting the jar name wrong in `COPY`. The file is `spring-library-jpa-0.0.1-SNAPSHOT.jar`.
- Treating the host `8080` and the container `8080` as one socket. Publish is a separate flag, and it does not run here.
- Putting a secret in `ENV` in the Dockerfile. A port number is not a secret. A key does not belong there.

## Summary

- **9090.** `PortFromEnv` sets `server.port` and prints that number.
- **8080.** `ImagePort` sets the image port and writes `library ready`.
- **Dockerfile.** `FROM eclipse-temurin:21-jre`, the jar copy, and `SERVER_PORT=8080`.
- **Build.** CI runs `docker build` after `mvn package`.
- **No run.** The container is not started. A log from inside the image is not on this page.

The next chapter asks for a token on a write, not on a read, and shows health UP.

## Practice

1. Why does `PortFromEnv` print `9090` and not `8080`?

:::answer
It set server.port to 9090, not the image value 8080. local.server.port is that bound port. The Dockerfile ENV does not apply to this program, because it is not running inside a container.
:::

2. What is the difference between the image being verified and the image being started?

:::answer
docker build creates the layers and the tag learn-library:chapter. docker run starts a process. The workflow only builds. The library ready line from ImagePort belongs to this JVM, not to a container.
:::

## Interview Q&A

:::qa
What is the difference between a jar and an image?
---
A jar is classes and libraries. java -jar runs it when the host has Java 21. An image holds that jar and the eclipse-temurin 21 JRE. Docker packages the app so another machine can run the same image. The host does not need a JDK. The image is larger. The application in both is the same Boot process. This chapter's CI builds the image. It does not start a container.
:::

:::qa
Why are SERVER_PORT and server.port the same setting?
---
Spring binds the environment variable SERVER_PORT to the property server.port. A program cannot change its own environment later, so PortFromEnv sets server.port to 9090 and prints 9090. The image sets ENV SERVER_PORT=8080. ImagePort sets that same number as a property and prints 8080. Both of those runs are in this process, not in a container.
:::

:::qa
What does EXPOSE 8080 not do?
---
It tells Docker that the process intends to listen on 8080. It does not publish that port on the host. Publishing is docker run -p, and that command is not in this workflow. The process binds when server.port is 8080. ImagePort shows that, without a container.
:::

:::qa
What was verified inside the image?
---
Nothing, because the container was not started. What is verified is the Dockerfile text, the Maven package that produces the jar, and the CI docker build. The Java programs show the port binding. If the build step is red, the image was not built. This page does not say that health was UP inside the image.
:::

:::qa
Why a JRE image, and not a JDK image?
---
java -jar is enough to run. A compiler in the image is extra size and is not needed. eclipse-temurin:21-jre is the same major version this course uses to run programs, after compile has already finished. Maven package has already run. The image copies that jar.
:::
