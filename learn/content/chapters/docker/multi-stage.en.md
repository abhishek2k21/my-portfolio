---
title: "Multi-stage Builds"
slug: multi-stage
section: docker
code: none
description: "The build stage keeps the JDK. The final stage copies only the jar and the JRE, not the compiler."
tags: [docker, multi-stage, dockerfile]
---

## Introduction

A multi-stage Dockerfile has more than one FROM. The first stage builds. It can hold the JDK, Maven, and the source. The last FROM starts a new image, often only the JRE. COPY --from=build takes only the jar from that earlier stage. What you do not copy does not enter the final image. So the compiler, the source, and the Maven cache are not in the final container. The image is smaller and has fewer tools. The stage gets its name from AS build. Without a name you can use a number, 0 for the first stage. A name is easier to read.

The base of the final image can differ. The build can be a Debian JDK and the runtime only a JRE. The two operating systems should stay compatible, or the jar runs but a native library is missing. The sample uses eclipse-temurin on both stages, 21-jdk and 21-jre. mvnw is a wrapper that lives inside the project. If there is no wrapper, Maven has to be installed in the build stage, and it is still not copied to the final image. This site does not run docker build. The shape of the Dockerfile is what is shown. There is no company pipeline time here.

## 1. Two images

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Two images
subtitle: Like Netflix showing Two images
nodes: Build | Run | Name
captions: first | last | as
pill: ok | focus
step: 1. Build | The first FROM is the build stage. | focus: 0
step: 2. Run | The last FROM is the final image. | focus: 1
step: 3. Name | AS gives that stage a name. | focus: 2
:::

### 1.1 The AS name

:::steps
title: The AS name
subtitle: Like Netflix and The AS name
nodes: Build | Run | Name
captions: first | last | as
pill: ok | focus
step: 1. Build | The first FROM is the build stage. | focus: 0
step: 2. Run | The last FROM is the final image. | focus: 1
step: 3. Name | AS gives that stage a name. | focus: 2
:::

FROM eclipse-temurin:21-jdk AS build is the first image. COPY and RUN after it belong to that stage, until the next FROM. The second FROM eclipse-temurin:21-jre is a new empty image. Files from the old stage do not arrive by themselves. Only COPY --from brings them. People forget and think the second FROM stacks on the first. It does not. It is a new stack. In history you should not see Maven on the final image. If you do, you installed it in the final stage, or you copied the wrong stage.

docker build --target build stops at the build stage only. This is useful for debug when you want to see whether the jar was produced. Without --target, the final tag is the last stage. CI wants the last stage. Do not give --target build a production tag. Otherwise you will run the large image that still has the JDK. Put the tag demo-api:1 only on the final stage. Keep a separate tag for the build stage if you need debug, such as demo-api:build. The sample command shows the final tag.

### 1.2 COPY --from

:::steps
title: COPY --from
subtitle: Like Netflix and COPY --from
nodes: Path | Only | User
captions: jar | need | after
pill: ok | focus
step: 1. Path | The source path is inside that stage. | focus: 0
step: 2. Only | Copy only the file the runtime needs. | focus: 1
step: 3. User | USER comes after the copy and chown. | focus: 2
:::

COPY --from=build /src/target/app.jar app.jar brings the jar from the build stage target folder into final /app. A wrong path fails the build, no such file. Maven's default output is target/app.jar only when the artifact name is app. Look at finalName in your pom. The sample assumes app.jar. Do not copy the source tree, the tests, or the .m2 cache. Those make the final image large and hold an extra copy of dependency jars the runtime may not need, because they are inside the app jar or on a separate classpath. A fat jar is one file. A thin jar wants libs beside it. The sample assumes a fat jar.

In the final stage, useradd and chown run after the jar has arrived. USER appuser comes after that. The build stage can stay root, because it only compiles and is not what you run. The final stage should be non-root, as in the earlier chapter. Security of the build stage matters less than runtime, but installing from a remote script there is still a risk. A pinned mvnw wrapper inside the project is better. Pulling Maven with curl from the internet is a supply-chain question. The sample uses the wrapper.

## 2. The cache is still there

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: The cache is still there
subtitle: Like Netflix showing The cache is still there
nodes: Pom | Dep | Src
captions: first | run | last
pill: ok | focus
step: 1. Pom | Copy pom.xml first. | focus: 0
step: 2. Dep | The dependency download comes after that. | focus: 1
step: 3. Src | Source last, so the cache survives. | focus: 2
:::

### 2.1 Order inside the stage

:::steps
title: Order inside the stage
subtitle: Like Netflix and Order inside the stage
nodes: Pom | Dep | Src
captions: first | run | last
pill: ok | focus
step: 1. Pom | Copy pom.xml first. | focus: 0
step: 2. Dep | The dependency download comes after that. | focus: 1
step: 3. Src | Source last, so the cache survives. | focus: 2
:::

Multi-stage does not end the cache. Inside the build stage the order is the same: pom first, then the dependency goal, then source. A source edit does not rerun the Maven download. The final stage COPY --from breaks when the jar changes, which is correct. If you COPY . . first in the build stage, every edit breaks the whole dependency layer. Multi-stage does not save you from that mistake. You need both ideas: remove tools with stages, and keep cache order inside the stage.

BuildKit can run stages in parallel when they do not depend on each other. The last stage depends on the build stage, so the copy happens only after the jar. Parallel helps when there are two independent builds. In one Java app the benefit is small. Do not turn parallel into magic in an interview. Say the dependency graph. The final image starts only when the build stage output exists. If the build stage fails, COPY in the final stage is never reached.

### 2.2 A size check

:::steps
title: A size check
subtitle: Like Netflix and A size check
nodes: Hist | Jdk | Jar
captions: final | absent | present
pill: ok | focus
step: 1. Hist | Run history on the final image. | focus: 0
step: 2. Jdk | The JDK should not be in the final history. | focus: 1
step: 3. Jar | The jar layer should be there. | focus: 2
:::

docker history demo-api:1 shows the final layers. You should see COPY app.jar and USER, not mvn or an apt install of Maven. Compare docker images size with a single JDK stage. The difference is often hundreds of megabytes, but the exact number depends on the base. Do not turn it into a company metric. The idea is that the compiler is gone. The size will not be zero. The JRE itself is large. Distroless or jlink can go smaller. That is an optional next step, once basic multi-stage is clear.

If the jar is missing, COPY fails and history is never created. First use --target build and ls inside that image, docker run --rm --entrypoint ls demo-api:build target. Confirm the path. Then keep that path in the final stage. This debug uses a short container. The entrypoint override runs ls, not java. Do not leave the override on a production run. The sample final ENTRYPOINT is java.

## 3. What not to copy

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: What not to copy
subtitle: Like Netflix showing What not to copy
nodes: Test | M2 | Src
captions: no | no | no
pill: ok | focus
step: 1. Test | Tests do not belong in the final image. | focus: 0
step: 2. M2 | The Maven cache does not belong in the final image. | focus: 1
step: 3. Src | Source does not belong in the final image when the jar exists. | focus: 2
:::

### 3.1 Tests and the cache

:::steps
title: Tests and the cache
subtitle: Like Netflix and Tests and the cache
nodes: Test | M2 | Src
captions: no | no | no
pill: ok | focus
step: 1. Test | Tests do not belong in the final image. | focus: 0
step: 2. M2 | The Maven cache does not belong in the final image. | focus: 1
step: 3. Src | Source does not belong in the final image when the jar exists. | focus: 2
:::

The build stage can run tests, RUN ./mvnw test. Test classes have no job in the final image. Do not copy them. CI can run tests in a separate step, before the container. Both are fine. The sample shows -DskipTests so the shape stays small. A production pipeline does not skip tests. The skip is only so this Dockerfile example is easy to read. In an interview, say tests run, but they do not enter the final artifact. The artifact is what you run.

The .m2 folder is Maven's downloaded jars. It is useful for the build stage cache and not for the final image. Do not COPY it. If you run a thin jar, copy only the dependency directory that is the runtime classpath, not the whole .m2. In a fat jar those libs are inside. Know your packaging. A wrong copy takes an image from 200 MB to 800 MB with no extra feature. That is the reason for a large layer in history.

### 3.2 Secrets in the build

:::steps
title: Secrets in the build
subtitle: Like Netflix and Secrets in the build
nodes: Arg | Mount | Demo
captions: care | later | word
pill: ok | focus
step: 1. Arg | An ARG build-arg can show up in history. | focus: 0
step: 2. Mount | A secret mount is an advanced feature. | focus: 1
step: 3. Demo | There is no token in the sample. | focus: 2
:::

A private Maven repo may need a password. Writing it through ARG into the Dockerfile can leave it in history. A BuildKit secret mount can pass the password without saving it in a layer. That topic comes when a basic stage is clear. For now the sample assumes public dependencies, no private repo. If you need a token, do not write it in the file. Pass it from a CI secret at build time and do not make it an ENV in the final image.

ENV in the final stage should be a non-secret such as APP_MODE. A runtime password comes from docker run -e, not from the image. Multi-stage does not save this rule automatically. You can still write a bad ENV in the final stage. In the review checklist, read the final stage on its own. Do not mix a RUN from the build stage with ENV from the final stage. The two stages are two images. The review is two parts too.

## 4. Smaller variants

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Smaller variants
subtitle: Like Netflix showing Smaller variants
nodes: Jre | Jlink | Less
captions: ok | trim | care
pill: ok | focus
step: 1. Jre | A full JRE is fine first. | focus: 0
step: 2. Jlink | jlink can keep only the modules you need. | focus: 1
step: 3. Less | Less OS means fewer tools, and less debug too. | focus: 2
:::

### 4.1 jlink and distroless

:::steps
title: jlink and distroless
subtitle: Like Netflix and jlink and distroless
nodes: Jre | Jlink | Less
captions: ok | trim | care
pill: ok | focus
step: 1. Jre | A full JRE is fine first. | focus: 0
step: 2. Jlink | jlink can keep only the modules you need. | focus: 1
step: 3. Less | Less OS means fewer tools, and less debug too. | focus: 2
:::

jlink builds a custom runtime, not a full JRE. The image can be smaller. A wrong module list fails the app at start, class missing. Distroless images have no shell. docker exec sh does not work. Debug becomes hard. First run on a normal JRE, where exec is possible. Then cut the size. In an interview, say a small image is a tradeoff: less attack surface, fewer debugging tools. Know both. The sample keeps a JRE so you can learn logs and exec.

Java on Alpine sometimes fails in odd ways because of musl. Until you have tested it, keep Temurin Debian-based. Multi-stage does not automatically make Alpine correct. Choosing the base is a separate decision. The stage only means the compiler is not in the final image. A smaller base on top of that is optional. Compatibility first, size later. That order gives fewer surprises in production.

### 4.2 Review both stages

:::steps
title: Review both stages
subtitle: Like Netflix and Review both stages
nodes: Pin | Copy | User
captions: both | narrow | final
pill: ok | focus
step: 1. Pin | Both FROM lines are pinned. | focus: 0
step: 2. Copy | COPY --from is only the jar. | focus: 1
step: 3. User | The final USER is not root. | focus: 2
:::

In a pull request, find two FROM lines. If there is only one and it is the JDK, ask why the compiler is in the runtime. If there are two, see how wide COPY --from is. COPY --from=build /src /app will bring the whole source. Write only the jar path. Check the final USER. Final EXPOSE should be 8080, not 80, when non-root. ENTRYPOINT should be exec form. These five checks take one minute. A screenshot of a company pipeline is not needed here.

If the local build fails, start with the build stage. --target build. ls the jar. Then the final stage. The error no such file is a path error. If the error is useradd, ask whether that base image has useradd. Distroless does not. The sample JRE does. Use a tool on an image that contains it. This is part of review too: a RUN in the final base should actually run on that base.

## 5. Commands and config

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek team jaise Netflix build tools ko final image se bahar rakh sakti hai. Yeh Netflix ka private pipeline nahi hai, sirf multi-stage build ka idea hai.
en: A team like Netflix can keep build tools out of the final image. This is not a private pipeline from Netflix. It is the multi-stage build idea.
:::

:::steps
title: Config
subtitle: Like Netflix reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Netflix keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

There are two FROM lines. Maven does not enter the final image. skipTests is a limitation of the example, not a production pipeline rule. The app.jar name depends on finalName in the pom.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY pom.xml pom.xml
COPY src src
RUN ./mvnw -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser \
 && chown appuser:appuser /app/app.jar
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Example output, not run in CI:

```output
Successfully tagged demo-api:1
```

Final history should not contain mvn. Sizes are examples. This is not an audit of a company image.

```bash history-final.sh
docker history demo-api:1
```

Example output, not run in CI:

```output
IMAGE          CREATED BY                                      SIZE
abc123def456   ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   USER appuser                                     0B
456789abcdef   COPY --from=build /src/target/app.jar app.jar    18MB
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Netflix running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The second FROM starts a new image. It does not keep the JDK unless I copy it. | Use this as the definition of multi-stage.
line: I copy the jar, not the source tree and not the Maven cache. | Use this when a final image is huge.
line: Cache order still matters inside the build stage. | Use this when every edit downloads dependencies.
line: The production tag belongs on the last stage, not on the JDK stage. | Use this when someone runs the build target.
line: A build-arg password can remain in image history. | Use this before you pass a token as ARG.
line: A smaller base is a tradeoff. I start with a JRE I can debug. | Use this before jumping to distroless.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two images.** FROM eclipse-temurin:21-jdk AS build is the first image. COPY and RUN after it belong to that stage, until the next FROM. The second FROM eclipse-temurin:21-jre is a new empty image. Files from the old stage do not arrive by themselves. Only COPY --from brings them. People forget and think the second FROM stacks on the first. It does not. It is a new stack. In history you should not see Maven on the final image. If you do, you installed it in the final stage, or you copied the wrong stage.
- **2. The cache is still there.** Multi-stage does not end the cache. Inside the build stage the order is the same: pom first, then the dependency goal, then source. A source edit does not rerun the Maven download. The final stage COPY --from breaks when the jar changes, which is correct. If you COPY . . first in the build stage, every edit breaks the whole dependency layer. Multi-stage does not save you from that mistake. You need both ideas: remove tools with stages, and keep cache order inside the stage.
- **3. What not to copy.** The build stage can run tests, RUN ./mvnw test. Test classes have no job in the final image. Do not copy them. CI can run tests in a separate step, before the container. Both are fine. The sample shows -DskipTests so the shape stays small. A production pipeline does not skip tests. The skip is only so this Dockerfile example is easy to read. In an interview, say tests run, but they do not enter the final artifact. The artifact is what you run.
- **4. Smaller variants.** jlink builds a custom runtime, not a full JRE. The image can be smaller. A wrong module list fails the app at start, class missing. Distroless images have no shell. docker exec sh does not work. Debug becomes hard. First run on a normal JRE, where exec is possible. Then cut the size. In an interview, say a small image is a tradeoff: less attack surface, fewer debugging tools. Know both. The sample keeps a JRE so you can learn logs and exec.

## Practice Questions

1. Why does the second FROM not stack on the first stage?

:::answer
**Answer:** It starts a new image. Old files arrive only with COPY --from.

1. AS build is the stage name.
2. Maven should not show in the final history.
3. --target build is only the first stage.
4. Put the production tag on the last stage.

**Edges:** If history shows mvn, the wrong stage was copied or it was installed in the final stage.
:::

2. What happens when the COPY --from path is wrong?

:::answer
**Answer:** The build fails, no such file. The jar was not at that path.

1. The pom finalName can change the path.
2. Use --target build and ls.
3. A fat jar is one file.
4. A thin jar wants libs beside it.

**Edges:** Copying all of /src brings source and cache into the final image.
:::

3. Why does multi-stage not remove cache order?

:::answer
**Answer:** Inside the build stage, COPY order still breaks the cache.

1. pom first, source later.
2. A source edit does not rerun the dependency download.
3. COPY . . removes this benefit.
4. The final COPY breaks when the jar changes.

**Edges:** Parallel stages exist only when there is no dependency. The final stage depends on build.
:::

4. Why are tests not in the final image?

:::answer
**Answer:** Tests are not the artifact you run. They are the job of the build or of CI.

1. The sample skipTests only keeps the example small.
2. A production pipeline does not skip tests.
3. Do not copy .m2 into the final image.
4. The reason for a large layer is an extra copy.

**Edges:** jlink and distroless are smaller and also remove debug tools.
:::

5. Why is a password in a build-arg a risk?

:::answer
**Answer:** ARG can remain in history. A layer does not forget it.

1. A secret mount is an advanced option.
2. The sample assumes public deps.
3. Do not write a password in the final ENV.
4. Pass it with runtime -e.

**Edges:** Multi-stage does not automatically remove a bad ENV. Read the final stage on its own.
:::

6. Why not make Alpine the default of multi-stage?

:::answer
**Answer:** Java can fail in odd ways on musl until you test it.

1. Temurin Debian-based is safer first.
2. The point of a stage is to remove the compiler.
3. A smaller base after that is optional.
4. useradd is not in every base.

**Edges:** Distroless has no shell, so exec sh will not run.
:::

## Assignment

Write a Dockerfile with two FROM lines. The first is a JDK AS build, with a cache-friendly order of pom and src, and it packages. The second is a JRE, COPY --from only app.jar, a non-root USER, and an exec-form ENTRYPOINT. Think about docker history: should mvn appear or not. If Docker is present, confirm the jar path with --target build, then the final tag. If Docker is not present, write the five review checks. Do not write a token. Write down that skipTests is a limitation of the example.

## Q&A

:::qa
What does a multi-stage build save?
---
The compiler, the source, and the Maven cache do not enter the final image unless you COPY them. The second FROM is a new image, not a stack. COPY --from brings only the jar.

The image is smaller and has fewer tools. The JRE itself can be large. Exact megabytes depend on the base. The idea is that javac is not on the runtime.
:::

:::qa
How do you think about cache in the build stage versus the final stage?
---
Inside the build stage, pom first and source later, so the dependency layer survives. The final COPY is new when the jar changes. Multi-stage does not save a bad COPY . .

--target build lets you see the middle image. The production tag is the last stage. Parallel helps when stages are independent. Here the final stage depends on build.
:::

:::qa
What should not be in the final image?
---
Tests, the source tree, and the whole .m2. The runtime needs a fat jar or the libs of a thin jar, not Maven's cache. History should not show mvn.

Tests run in CI. The sample skipTests is only for reading. A production pipeline does not skip. A large layer is often an extra copy.
:::

:::qa
How should a stage handle a build-time secret?
---
ARG can remain in history. Do not write it in the Dockerfile. Pass a CI secret at build time. A BuildKit mount is advanced. Do not put a password in the final ENV.

The sample assumes public dependencies. Multi-stage does not automatically erase a bad ENV. Review the final stage separately.
:::

:::qa
Why is debug hard on distroless?
---
There is no shell. docker exec sh fails. jlink can give class missing on the wrong module. A normal JRE first, then size.

A small image is less attack surface and also fewer tools. Say the tradeoff. Do not make Alpine the default for Java without a musl test. useradd is not in every base.
:::

:::qa
What are the five review checks?
---
There are two FROM lines, or the JDK is alone. COPY --from is only the jar, not all of /src. The final USER is not root. EXPOSE is 8080 when non-root. ENTRYPOINT is a JSON array.

If the build fails, --target build and ls. no such file is a path. A missing useradd is the base. A company pipeline screenshot is not required.
:::

