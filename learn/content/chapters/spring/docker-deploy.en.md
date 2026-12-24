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

Running `java -jar` on your laptop is not a deployment. Another machine still needs the right Java version, the right port configuration, and the exact same JAR file—without packaging them together, you cannot guarantee the next machine will run the same program.

Interviewers ask for the difference between a JAR and a Docker image, as well as how port configuration comes from the environment. A JAR bundles your compiled classes and libraries, whereas an image packages that JAR together with its Java runtime.

Where you'll see this in a real job: each container process listens on a configured port, such as `8080`. Here, `PortFromEnv` prints `9090` by setting `server.port`, while `ImagePort` prints `8080` and `library ready`. Note that the Learn site CI workflow runs `docker build` to verify the image builds, without starting the container.

## Definition

Docker packages an application into an image containing both your app JAR and a Java runtime so another machine can run it identically. A container is a running instance of that image (this chapter builds the image without starting a container).

A tiny example: when `server.port` is set to `9090`, the Spring Boot process listens on that port and prints `9090`.

## How it works

### The port

Spring Boot reads `server.port`, which maps directly to the `SERVER_PORT` environment variable. Because a running Java sample cannot alter its own process environment afterward, `PortFromEnv` sets `server.port` to `9090` directly and prints `local.server.port`, while `ImagePort` sets `8080` (matching `ENV SERVER_PORT=8080` in the Dockerfile) and prints `library ready`. Neither program runs inside Docker—they demonstrate that Boot reads the same property the container image sets.

This is the Dockerfile that CI builds:

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/spring-library-jpa-0.0.1-SNAPSHOT.jar app.jar
ENV SERVER_PORT=8080
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

`FROM eclipse-temurin:21-jre` uses a Java 21 runtime (JRE) rather than a full compiler (JDK), because the container only needs to run the app, not compile source code. `COPY` pulls the repackaged Boot JAR (`spring-library-jpa-0.0.1-SNAPSHOT.jar`) from `target` after `mvn package`. `EXPOSE 8080` is documentation for Docker indicating which port the process intends to use, not an actual port publish. `ENTRYPOINT` runs `java -jar /app/app.jar`. In CI, the workflow runs `./mvnw -s .mvn/settings.xml -q -DskipTests package` followed by `docker build -t learn-library:chapter .` from `learn/projects/spring-library-jpa`.

### What was verified

Because Docker was not installed on the authoring machine, the GitHub Learn workflow on `ubuntu-24.04` runs `docker build` (without `docker run`), so no container logs or in-container health checks appear on this page. What actually ran here are the two Java programs alongside the Maven package step in CI—if the package step fails, no image is built. This page does not claim a running container printed `library ready`; `ImagePort` runs in this JVM process, not inside Docker.

A standalone JAR runs only when the host machine already has a compatible JDK installed, whereas a Docker image brings its own JRE so the host only needs Docker. The image is larger on disk while the JAR is smaller, though both run the exact same Spring Boot code.

| | jar | image |
| --- | --- | --- |
| What it is | Classes and libraries in one file | The jar plus a Java runtime |
| Syntax | `java -jar app.jar` | `docker build`, and separately `docker run` |
| When to use | A machine that already has JDK 21 | A host that has only Docker |
| Speed or memory | A small file, the host JVM | Larger layers, its own JRE |
| Common pitfall | Running it on the wrong JDK | Treating `EXPOSE` as a published port |

Which one should you pick? Use a Docker image when deploying to another machine so the JRE version stays locked, and use a plain JAR for quick local runs. In these examples, the port contract is `9090` and `8080`.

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
