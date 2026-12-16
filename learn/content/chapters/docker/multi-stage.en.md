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

A single JDK image leaves the compiler, the source, and the Maven cache in the production container, so the size grows and extra tools remain. An interviewer asks about two `FROM` lines and `COPY --from`. Where you'll see this in a real job is a build stage that compiles and a final stage that runs only the jar. `docker history` on the final image should not show `mvn`, because the compiler does not belong at runtime. This chapter is those two separate image stacks.

## Definition

A multi-stage Dockerfile has more than one `FROM`. The English term is multi-stage build. The first stage builds. It can hold the JDK, Maven, and the source. The last `FROM` starts a new image, often only a JRE. `COPY --from=build` takes only the jar from the earlier stage. What you do not copy does not enter the final image. The stage name comes from `AS build`.

A tiny example: first `FROM eclipse-temurin:21-jdk AS build`, then `FROM eclipse-temurin:21-jre`, then `COPY --from=build /src/target/app.jar app.jar`. The second `FROM` is not a stack on top of the first. It is a new stack.

## How it works

### Two FROM lines, two images

`FROM eclipse-temurin:21-jdk AS build` is the first image. The `COPY` and `RUN` after it belong to this stage, until the next `FROM`. The second `FROM eclipse-temurin:21-jre` is a new empty image. Files from the old stage do not arrive by themselves. Only `COPY --from` brings them. People think the second `FROM` adds layers on top of the first. It does not. History on the final image should not show Maven. If it does, you installed it in the final stage, or you copied the wrong stage.

`docker build --target build` stops at the build stage. That is useful when you want to see whether the jar was produced. The final tag, with no `--target`, is the last stage. Do not give `--target build` the production tag. You would run the large JDK image. Put the tag `demo-api:1` only on the final stage. Keep a separate tag for the build stage if you need it for debug, such as `demo-api:build`.

`COPY --from=build /src/target/app.jar app.jar` brings the jar from the build stage output into final `/app`. A wrong path fails the build with no such file. Maven's default output is `app.jar` only when the artifact name is `app`. Look at `finalName` in your `pom`. Do not copy the source tree, the tests, or the `.m2` cache. The sample assumes a fat jar. `COPY --from=build /src /app` would bring the whole source. Write only the jar path.

### The cache still lives inside the stage

Multi-stage does not end the cache. Inside the build stage the order is the same: `pom.xml` first, then the dependency goal, then the source. A source edit does not rerun the Maven download. The final `COPY --from` breaks when the jar changes, which is correct. If you put `COPY . .` first in the build stage, every edit breaks the whole dependency layer. Multi-stage does not save you from that mistake. You need both ideas: remove the tools with a stage, and keep the cache order inside the stage.

The last stage depends on the build stage, so the copy happens only after the jar exists. If the build stage fails, the final `COPY` is never reached. Do not treat parallel stages as magic. Say the dependency graph.

`useradd` and `chown` in the final stage run after the jar has arrived. `USER appuser` comes after that. The build stage can stay root, because it only compiles and does not run. The final stage should be non-root. A pinned `mvnw` wrapper inside the project is direct. The sample uses the wrapper. `EXPOSE 8080` is a document. `ENTRYPOINT` is exec form, so Java becomes PID 1.

### What not to copy

The build stage can run tests. Test classes have no job in the final image. Do not copy them. The sample shows `-DskipTests` so the shape stays short. That is not a production pipeline rule. In an interview, say the tests run, and they do not enter the final artifact. The artifact is what you run. The `.m2` folder is Maven's downloaded jars. It is useful as cache in the build stage and useless in the final image. Do not `COPY` it. A wrong copy makes the image much larger with no extra feature. That is what a large layer in history often is.

The sample assumes public dependencies. Do not write a token in the file. Final-stage `ENV` should be a non-secret such as `APP_MODE`. A runtime password arrives with `docker run -e`. Multi-stage does not remove a bad `ENV` for you. The two stages are two images.

`docker history demo-api:1` shows the final layers. You should see `COPY app.jar` and `USER`, not `mvn`. The size will not be zero, because the JRE itself is large. The idea is that the compiler is gone. Until you have tested a smaller base, keep Debian-based Temurin.

If the jar is missing, `COPY` fails. Confirm the path with `--target build` first. Do not leave an entrypoint override on a production run. This page does not run `docker build`.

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

Final history should not show `mvn`. The sizes are examples. The text below is example output, not a live server.

```bash history-final.sh
docker history demo-api:1
```

The text below is example output, not a live server.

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
