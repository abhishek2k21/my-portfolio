---
title: "Multi-stage Builds"
slug: multi-stage
section: docker
description: "The build stage keeps the JDK. The final stage copies only the jar and a JRE, not the compiler."
tags: ["docker", "multi-stage", "dockerfile"]
code: none
template: concept
---

## Why it matters

A single-stage JDK image leaves the compiler, source code, and Maven cache inside the production container, bloating image size and leaving unnecessary tools behind. In interviews, you will be asked about using multiple `FROM` instructions and `COPY --from`. Where you'll see this in a real job is separating a build stage that compiles the app from a final stage that runs only the jar. Checking `docker history` on the final image should never show `mvn`, because the compiler does not belong in runtime. This chapter explains how those two separate image stacks work together.

## Definition

A multi-stage Dockerfile contains more than one `FROM` instruction. The English term is multi-stage build. The first stage compiles the application and can include the JDK, Maven, and source code, while the final `FROM` starts a fresh image—often containing only a JRE. Using `COPY --from=build` copies only the compiled jar from the earlier stage, so anything you do not explicitly copy never enters the final image (the stage name comes from `AS build`).

For example, you write `FROM eclipse-temurin:21-jdk AS build`, followed by `FROM eclipse-temurin:21-jre`, and then `COPY --from=build /src/target/app.jar app.jar`. The second `FROM` does not stack on top of the first; it starts a brand-new image stack.

## How it works

### Two FROM lines, two images

`FROM eclipse-temurin:21-jdk AS build` starts the first image, and every `COPY` and `RUN` below it belongs to that stage until the next `FROM`. The second `FROM eclipse-temurin:21-jre` begins a fresh, empty image—files from the first stage do not carry over automatically, and only `COPY --from` brings them across. A common misconception is that the second `FROM` adds layers on top of the first, which is false; if `mvn` appears in the final image's history, you either installed it in the final stage or copied the wrong stage.

Running `docker build --target build` stops at the build stage, which is handy when debugging whether the jar was produced. Without `--target`, the build tags the final stage. Never apply your production tag like `demo-api:1` to `--target build`, or you will ship the large JDK image; keep a separate debug tag such as `demo-api:build` if you need one.

`COPY --from=build /src/target/app.jar app.jar` copies the jar from the build stage into `/app` in the final image. If that path is wrong, the build fails with a "no such file" error—Maven only outputs `app.jar` when `finalName` in `pom.xml` is set to `app`. Copy only the jar itself, not the source tree, test classes, or `.m2` cache (`COPY --from=build /src /app` would pull in the entire source directory).

### The cache still lives inside the stage

Multi-stage builds do not eliminate layer caching rules. Inside the build stage, keep the same order: copy `pom.xml` first, run the dependency download, and copy `src` last so source edits do not rerun Maven downloads. The final stage's `COPY --from` naturally invalidates whenever the jar changes, which is expected. If you put `COPY . .` at the top of the build stage, every edit still breaks the dependency layer—multi-stage removes build tools, so you still need proper layer ordering inside the stage.

Because the final stage depends on the build stage, Docker ensures the jar exists before `COPY --from` runs, and if the build stage fails, the final `COPY` is never reached. Think of multi-stage builds as a dependency graph rather than magic parallelism.

In the final stage, run `useradd` and `chown` after the jar has been copied, then switch with `USER appuser`. The build stage can remain root since it only compiles and never runs in production, whereas the final runtime stage should be non-root. Using a pinned `./mvnw` wrapper inside the project is straightforward, `EXPOSE 8080` documents the port, and exec-form `ENTRYPOINT` ensures Java runs as PID 1.

### What not to copy

Your build stage can run tests, but test classes have no place in the final image, so never copy them over. (The example below uses `-DskipTests` only to keep the snippet short, not as a production rule—in interviews, explain that tests run during the build or CI and stay out of the final artifact.) Likewise, `.m2` holds Maven's downloaded jars, which is great for build-stage caching and useless in the final image; copying it bloats the image with no runtime benefit.

The example assumes public dependencies and avoids tokens in the Dockerfile. Keep final-stage `ENV` values limited to non-secrets like `APP_MODE`, and pass runtime passwords via `docker run -e`—multi-stage builds do not strip out a bad `ENV` in the final stage because both stages are independent images.

Running `docker history demo-api:1` on the final image should show `COPY app.jar` and `USER`, with no `mvn` step. The final size will still be non-zero because the JRE itself has weight, but the compiler is completely gone; stick with Debian-based Temurin until you have tested a smaller base. If `COPY` fails because the jar is missing, confirm the output path with `--target build` first, and never leave an entrypoint override on a production run.

| | Single-stage JDK | Multi-stage final |
| --- | --- | --- |
| What it is | One `FROM`, and the compiler stays in the final image | A separate build stage, and the final image is only the runtime |
| Syntax | `FROM eclipse-temurin:21-jdk` | Two `FROM` lines, and `COPY --from=build` |
| When to use | A small demo where the tools should stay inside | The image you actually run |
| Speed or memory | The JDK, the source, and the cache stay in the image | The final image holds the jar and a JRE, not the compiler |
| Common pitfall | Leaving `javac` in production | Bringing all of `/src` with `COPY --from` |

Pick the final stage for the image you run, because the compiler and the Maven cache are not needed at runtime and they make the image larger.

## Example

There are two `FROM` lines. Maven does not enter the final image. `skipTests` is a limit of this example, not a production pipeline rule. The name `app.jar` depends on `finalName` in the `pom`.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY pom.xml pom.xml
COPY src src
RUN ./mvnw -q -DskipTests package
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser && chown appuser:appuser /app/app.jar
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Final history should not show `mvn`. The sizes are examples.

```bash history-final.sh
docker history demo-api:1
```

```output
IMAGE          CREATED BY                                      SIZE
abc123def456   ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   USER appuser                                     0B
456789abcdef   COPY --from=build /src/target/app.jar app.jar    18MB
```

The Dockerfile shows two stacks. History shows only the final layers. This page does not run the build.

Try it yourself. Why does the second `FROM` not bring the first stage's files by itself, and why is `--target build` not the production tag?

:::answer
The second `FROM` is a new stack. Only `COPY --from` brings a file. `--target build` stops on the JDK stage. Do not tag that as `demo-api:1`. Put the final tag on the last stage, which holds the JRE and the jar.
:::

## Common mistakes

- Treating the second `FROM` as a stack on the first stage. It is a new image. Files arrive with `COPY --from`.
- Writing `COPY --from=build /src /app`. The whole source and cache enter the final image. Write only the jar path.
- Giving `--target build` the production tag. You would run the large JDK image.
- Putting `COPY . .` first in the build stage. Multi-stage does not save a bad cache order. `pom` first, source later.
- Writing a password `ENV` in the final stage. Multi-stage does not remove a secret for you. Use runtime `-e`.

## Summary

- **Two stacks.** Each `FROM` is a new image. The name comes from `AS build`. Number `0` is the first stage.
- **COPY --from.** Only the path you write arrives. Take the jar. Do not take the source, the tests, or `.m2`.
- **Cache.** Inside the stage the stable file still comes first. A source edit does not rerun the dependency download.
- **Final.** A JRE, a non-root `USER`, and an exec-form `ENTRYPOINT`. History should not show `mvn`.
- **Target.** `--target build` is for debug. Put the production tag on the last stage.

The next chapter, Debugging Containers, covers logs, the exit code, and `OOMKilled`.

## Practice

1. Why should `mvn` be absent from the final image?

:::answer
`mvn` runs in the build stage. The final `FROM` is a new JRE image. `COPY --from` brings only `app.jar`. The compiler, the source, and `.m2` are not copied. `docker history demo-api:1` shows `COPY app.jar` and `USER`. If `mvn` appears, you installed it in the final stage, or the `COPY` was too wide. Do not give `--target build` the production tag.
:::

2. Why can a source edit still rerun the dependency download after you switch to multi-stage?

:::answer
The cache follows the order inside the stage. If `COPY . .` comes first, every file change breaks the dependency layer. Copy `pom.xml` first, then the dependency goal, then `COPY src`. The final `COPY --from` breaks when the jar changes. Multi-stage removes tools. It does not save a wrong order. Ignore `.git`, or the context changes on every commit.
:::

## Interview Q&A

:::qa
What does a multi-stage build save?
---
Two `FROM` lines are two images. The build stage keeps the JDK and Maven. The final stage starts from a JRE and `COPY --from` takes only the jar. The compiler, the source, and `.m2` do not enter the final image, so the image is smaller and holds fewer extra tools.

The second `FROM` is not a stack on the first. What you did not copy does not show in the final history. The size is not zero. The JRE itself is large.
:::

:::qa
What happens when `COPY --from` has the wrong path?
---
The build fails with no such file. Maven's output depends on `finalName` in the `pom`. The sample assumes `app.jar`. `COPY --from=build /src /app` brings the whole tree, not only the jar.

Confirm the jar path with `--target build` first. Then write that same path in the final stage. Keep the production tag on the last stage. Keep the build-stage tag separate.
:::

:::qa
Why is the final stage non-root when the build stage is root?
---
The build stage compiles and does not run. The final stage is the image that starts the process. `useradd` and `chown` run after the jar arrives. Then `USER appuser`. Port `8080` can be listened on without root.

`ENTRYPOINT` is exec form so Java becomes PID 1. `EXPOSE` does not publish. UID `10001` is a demo. Distroless has no `useradd`. The sample JRE does.
:::

:::qa
Why do tests stay out of the final image?
---
Tests run in the build stage or in a CI step. The final artifact is the jar you run. Copying test classes makes the image larger with no runtime benefit. The sample `-DskipTests` only keeps this file short. A production pipeline does not skip tests.

`.m2` stays out of the final image too. A fat jar already holds its libs. A thin jar wants a separate runtime directory. Know your packaging, and do not copy the whole cache.
:::
