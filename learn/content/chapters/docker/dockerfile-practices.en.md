---
title: "Dockerfile Practices"
slug: dockerfile-practices
section: docker
code: none
description: "A Dockerfile builds an image: a pinned FROM, COPY, a non-root USER, and an exec-form ENTRYPOINT."
tags: [docker, dockerfile, build]
---

## Introduction

A Dockerfile is a text file from which docker build makes an image. Each instruction adds a step to the image. FROM chooses the base image. Without FROM, the file is not treated as a Dockerfile. WORKDIR sets the folder inside. COPY brings a file from the host build context into the image. RUN runs a command inside the image and creates a layer. ENV sets a variable. EXPOSE only documents a port. USER chooses the user the process will start as. CMD or ENTRYPOINT is the start command. This file is a recipe, not a container. After the build you still need docker run separately.

The good habits are short. Pin the base tag. Do not leave latest. Write what changes least first, so the cache survives. Do not run the app as root when it can listen above port 1024. The exec form, a JSON array, is better than the shell form because signals reach the process. Use .dockerignore to keep the git folder and secrets out of the build context. The sample image is eclipse-temurin:21-jre, a public Java runtime. app.jar is a demo name. A company jar is not here. The build does not run in CI.

## 1. FROM and the context

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: FROM and the context
subtitle: Like Zomato showing FROM and the context
nodes: From | Tag | Digest
captions: base | pin | lock
pill: ok | focus
step: 1. From | FROM should be the first instruction. | focus: 0
step: 2. Tag | The tag is a version, not latest. | focus: 1
step: 3. Digest | A digest locks the bytes. | focus: 2
:::

### 1.1 Pin the base

:::steps
title: Pin the base
subtitle: Like Zomato and Pin the base
nodes: From | Tag | Digest
captions: base | pin | lock
pill: ok | focus
step: 1. From | FROM should be the first instruction. | focus: 0
step: 2. Tag | The tag is a version, not latest. | focus: 1
step: 3. Digest | A digest locks the bytes. | focus: 2
:::

eclipse-temurin:21-jre means a Java 21 runtime, not the compiler. The JDK belongs on the build machine, and often not in the final image. The multi-stage chapter will keep the compiler in a separate stage. One stage is enough for now. Writing latest can make today's build and tomorrow's build take different bases. 21-jre is still a tag and can move, but it is more stable than latest. A digest is better in production. A pinned tag is enough for this lesson. You can make the version a variable with ARG, but learn a simple FROM first.

docker build -t demo-api:1 . The last dot is the context, the current folder. Docker sends a snapshot of that folder to the build. A file outside the context is not copied. So you do not pull /home/dev/secrets into the image unless it sits inside the context. .dockerignore keeps the context small. Ignore .git, old jars under target, and .env. Ignore .env because a secret can show up in build logs. The ignore file syntax is like gitignore, but it is not Git's file. Keep the two apart.

### 1.2 COPY and RUN

:::steps
title: COPY and RUN
subtitle: Like Zomato and COPY and RUN
nodes: Copy | Run | Order
captions: files | cmd | cache
pill: ok | focus
step: 1. Copy | COPY brings a file from the context into the image. | focus: 0
step: 2. Run | RUN runs a command during the build. | focus: 1
step: 3. Order | Write the line that changes least first. | focus: 2
:::

COPY app.jar app.jar puts the context file app.jar into the WORKDIR. The source must be inside the context. RUN useradd ... creates a user inside the image. That command runs at build time, not when the container starts. Each RUN is a new layer. Joining commands with && in one RUN is useful when you want one layer, such as a package install and its cleanup. A separate RUN for cleanup can leave the package cache in the old layer. In the Java demo, useradd and chown are one RUN. The && from the shell chapter works here too.

ADD is like COPY and can also fetch a URL or extract a tar. For everyday work write COPY, so there is no surprise extract. WORKDIR /app keeps later COPY and RUN in that folder. Without WORKDIR you have to write absolute paths and mistakes happen. ENV APP_MODE=demo stores a default in the image. At runtime, docker run -e APP_MODE=demo can override it. Do not bake a secret into ENV. The word demo is fine. A real token will arrive at runtime, not committed in the file.

## 2. User and start

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: User and start
subtitle: Like Zomato showing User and start
nodes: User | Port | Own
captions: uid | 8080 | files
pill: ok | focus
step: 1. User | USER appuser sets the process uid. | focus: 0
step: 2. Port | A port above 1024 can be listened on by non-root. | focus: 1
step: 3. Own | The app needs ownership only of its own files. | focus: 2
:::

### 2.1 Do not run as root

:::steps
title: Do not run as root
subtitle: Like Zomato and Do not run as root
nodes: User | Port | Own
captions: uid | 8080 | files
pill: ok | focus
step: 1. User | USER appuser sets the process uid. | focus: 0
step: 2. Port | A port above 1024 can be listened on by non-root. | focus: 1
step: 3. Own | The app needs ownership only of its own files. | focus: 2
:::

If you omit USER, the process starts as root. Root inside a container is not host root when a user namespace is on, but in many default setups container root is still powerful on the host. The simple rule: create a separate app user. Binding port 80 or 443 can require root. So let the app listen on 8080 and map host 80 with a reverse proxy. Official nginx often starts as root so it can bind 80. Do not copy that and make every app root. The Java sample uses 8080 and uid 10001.

useradd --uid 10001 appuser creates the user in the image. A numeric USER 10001 can also work without a name, but some apps look up a name and fail. A named user is clearer. chown /app exists so the non-root process can read the jar. RUN happens as root until USER appears above it. So COPY and chown first, then USER, then ENTRYPOINT. A RUN after USER runs as that user and an install can fail. Order matters.

### 2.2 Exec form

:::steps
title: Exec form
subtitle: Like Zomato and Exec form
nodes: Json | Shell | Signal
captions: exec | wrap | pid1
pill: ok | focus
step: 1. Json | A JSON array is the exec form. | focus: 0
step: 2. Shell | The shell form puts sh -c in the middle. | focus: 1
step: 3. Signal | The exec form lets a signal reach the app directly. | focus: 2
:::

ENTRYPOINT ["java", "-jar", "app.jar"] is the exec form. Java becomes PID 1. docker stop sends SIGTERM to that process. The shell form ENTRYPOINT java -jar app.jar makes the shell PID 1 and java its child. If the shell does not forward the signal, stop sends SIGKILL after about 10 seconds. The app gets no chance to exit cleanly. So write a JSON array. CMD can be exec form too. ENTRYPOINT is the fixed command. CMD is the default arguments, which the end of docker run can override.

nginx needs daemon off so it stays in the foreground. Otherwise it goes to the background and the container exits. That is the rule from the first chapter: keep the main process alive. Java -jar is already foreground. It does not need an extra flag. A HEALTHCHECK can live in the Dockerfile, but that is an orchestration topic. For now, get the start command right. Logs should go to stdout, not to a file, so docker logs can show them. A file log gets stuck inside the container unless you add a volume.

## 3. The build command

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: The build command
subtitle: Like Zomato showing The build command
nodes: Tag | Dot | File
captions: -t | ctx | -f
pill: ok | focus
step: 1. Tag | -t gives the image a name. | focus: 0
step: 2. Dot | The last dot is the context folder. | focus: 1
step: 3. File | -f chooses another Dockerfile. | focus: 2
:::

### 3.1 Tag and context

:::steps
title: Tag and context
subtitle: Like Zomato and Tag and context
nodes: Tag | Dot | File
captions: -t | ctx | -f
pill: ok | focus
step: 1. Tag | -t gives the image a name. | focus: 0
step: 2. Dot | The last dot is the context folder. | focus: 1
step: 3. File | -f chooses another Dockerfile. | focus: 2
:::

docker build -t demo-api:1 . builds an image from the current folder and names it demo-api:1. A file named Dockerfile is expected. If the name differs, pass -f and the path. Sending the context is slow when .git or node_modules is inside. dockerignore stops that. The build output shows steps, and CACHED when a layer was reused. CACHED means the old layer was still valid. After a source change, steps after COPY do not stay cached. The next chapter opens layers in detail. Here, remember the shape of the command.

A successful build does not mean a container is running. You still need docker run --rm -p 8080:8080 demo-api:1. The port does not map itself from EXPOSE. Put *.env and secrets/ in .dockerignore. Do not ignore app.jar, or COPY will fail. The error says no such file and talks about the context. First use ls to see the file is in the folder. Then build. The sample has no jar, so a build here fails until you create a small jar yourself. The shape of the file is still correct.

### 3.2 A review checklist

:::steps
title: A review checklist
subtitle: Like Zomato and A review checklist
nodes: Pin | User | Exec
captions: base | not-root | json
pill: ok | focus
step: 1. Pin | FROM is pinned. | focus: 0
step: 2. User | USER is not root. | focus: 1
step: 3. Exec | ENTRYPOINT is a JSON array. | focus: 2
:::

In a pull request, read a Dockerfile with three questions. Is the base latest? Is the process root? Is the start command shell form? Then the context: is .env being copied? Is there a curl piped to bash inside RUN that you did not verify? An install through a pipe is common and a supply-chain risk. In this course useradd is direct, with no remote script. If you need a package, pin it and clean up in the same RUN. These questions matter to a reviewer more than the layer count.

Keep the Dockerfile in git. Do not keep the image in git. The image lives in a registry or in the local cache. docker save makes a tar, which is sometimes for transfer, not for source control. The tar is large and does not show a diff. The source of truth is the Dockerfile. The build should be reproducible. If the image exists only on your laptop and there is no Dockerfile, another person cannot build it again. In the assignment, write the file, even if the build does not run.

## 4. A smaller image

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: A smaller image
subtitle: Like Zomato showing A smaller image
nodes: Jre | Jdk | Size
captions: run | build | less
pill: ok | focus
step: 1. Jre | A runtime is enough in the final image. | focus: 0
step: 2. Jdk | The compiler stays in the build stage. | focus: 1
step: 3. Size | Fewer tools means a smaller attack surface. | focus: 2
:::

### 4.1 JRE, not the JDK

:::steps
title: JRE, not the JDK
subtitle: Like Zomato and JRE, not the JDK
nodes: Jre | Jdk | Size
captions: run | build | less
pill: ok | focus
step: 1. Jre | A runtime is enough in the final image. | focus: 0
step: 2. Jdk | The compiler stays in the build stage. | focus: 1
step: 3. Size | Fewer tools means a smaller attack surface. | focus: 2
:::

The JDK has the compiler and extra tools. A production container does not need javac. A JRE or a distroless-style runtime is enough. This sample uses eclipse-temurin:21-jre. If you use a JDK base, the image is larger and contains tools that help an attack. Size is not only disk. Fewer binaries means fewer things to exploit. Multi-stage will complete this idea: build with the JDK, run with the JRE. Even in one stage, do not pick the wrong base.

Alpine is small and uses musl libc. Some Java builds fail in odd ways on it. Until you know, a Debian-based Temurin image is fine. Do not break compatibility in the chase for a tiny image. In an interview, say you choose the base on purpose: a runtime, a known libc, and a pin. You do not copy a random latest alpine. Reading the Dockerfile of an official image is useful, but do not blindly copy its root default onto your app.

### 4.2 The ignore list

:::steps
title: The ignore list
subtitle: Like Zomato and The ignore list
nodes: Git | Env | Jar
captions: skip | skip | keep
pill: ok | focus
step: 1. Git | .git should not enter the context. | focus: 0
step: 2. Env | .env can carry a secret. | focus: 1
step: 3. Jar | Do not ignore the jar you need to COPY. | focus: 2
:::

Each line of .dockerignore is a pattern. *.env drops all env files. secrets/ drops that folder. With ! you can keep an exception, but keep a simple list first. The size of the build context shows at the start of docker build. If it is hundreds of megabytes and the project is small, the ignore is broken. Ignore node_modules or target when you build inside the container. If you build the jar outside and COPY it, do not ignore app.jar. Both styles are valid. The sample copies a jar built outside.

If a secret still enters the context, a layer can keep it for good. Ignore is the first line of defense. The second is not to print a secret inside RUN. The build log is saved in CI. docker history can also show ENV. So do not make a password an ENV. Demo APP_MODE is fine. If a team asks for a build-time secret, a BuildKit secret mount is a separate feature. Learn it when a basic Dockerfile is clear. For now, ignore and runtime -e are enough.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Dockerfile mein base image pin kar sakti hai. Yeh Zomato ka private file nahi hai, sirf Dockerfile ki aadat hai.
en: A team like Zomato can pin a base image in a Dockerfile. This is not a private file from Zomato. It is an ordinary Dockerfile habit.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a one-stage image. You must supply app.jar yourself, or the build fails on COPY. UID 10001 is a demo. There is no secret in this file.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser \
 && chown -R appuser:appuser /app
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Example output, not run in CI:

```output
Successfully tagged demo-api:1
```

The dot is the context. -t sets the name. The build runs only when app.jar is in that folder. This site does not run the build.

```bash build-api.sh
docker build -t demo-api:1 .
```

Example output, not run in CI:

```output
Successfully tagged demo-api:1
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: FROM chooses the base image. Without it, this is not a Dockerfile. | Use this when a file is missing its first line.
line: I pin the tag. I do not leave latest. | Use this in a Dockerfile review.
line: The app user is not root, and the port is 8080. | Use this when someone copies a root nginx default.
line: The exec form lets the stop signal reach the app. | Use this when the JSON array looks fussy.
line: EXPOSE does not publish the port. docker run -p does. | Use this so the two ideas stay apart.
line: I keep secrets out of the build context. | Use this before COPY of an env file.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. FROM and the context.** eclipse-temurin:21-jre means a Java 21 runtime, not the compiler. The JDK belongs on the build machine, and often not in the final image. The multi-stage chapter will keep the compiler in a separate stage. One stage is enough for now. Writing latest can make today's build and tomorrow's build take different bases. 21-jre is still a tag and can move, but it is more stable than latest. A digest is better in production. A pinned tag is enough for this lesson. You can make the version a variable with ARG, but learn a simple FROM first.
- **2. User and start.** If you omit USER, the process starts as root. Root inside a container is not host root when a user namespace is on, but in many default setups container root is still powerful on the host. The simple rule: create a separate app user. Binding port 80 or 443 can require root. So let the app listen on 8080 and map host 80 with a reverse proxy. Official nginx often starts as root so it can bind 80. Do not copy that and make every app root. The Java sample uses 8080 and uid 10001.
- **3. The build command.** docker build -t demo-api:1 . builds an image from the current folder and names it demo-api:1. A file named Dockerfile is expected. If the name differs, pass -f and the path. Sending the context is slow when .git or node_modules is inside. dockerignore stops that. The build output shows steps, and CACHED when a layer was reused. CACHED means the old layer was still valid. After a source change, steps after COPY do not stay cached. The next chapter opens layers in detail. Here, remember the shape of the command.
- **4. A smaller image.** The JDK has the compiler and extra tools. A production container does not need javac. A JRE or a distroless-style runtime is enough. This sample uses eclipse-temurin:21-jre. If you use a JDK base, the image is larger and contains tools that help an attack. Size is not only disk. Fewer binaries means fewer things to exploit. Multi-stage will complete this idea: build with the JDK, run with the JRE. Even in one stage, do not pick the wrong base.

## Practice Questions

1. Why is a file not a Dockerfile without FROM?

:::answer
**Answer:** FROM chooses the base image. The other instructions run on top of it.

1. The build starts from that base.
2. Pin a tag. Do not leave latest.
3. The JRE is the runtime. The JDK is the compiler.
4. A digest locks the content.

**Edges:** You can pull the version out with ARG, but write a direct FROM first.
:::

2. Why does COPY not take a file outside the context?

:::answer
**Answer:** docker build sends only a snapshot of the context folder.

1. The last dot is usually the current folder.
2. .dockerignore keeps the context small.
3. Ignore .env.
4. Do not ignore the jar if COPY needs it.

**Edges:** No such file is often the wrong context or an ignore rule.
:::

3. Why do you not put USER before RUN while installs remain?

:::answer
**Answer:** After USER, RUN runs as that user and an install can fail.

1. Do packages and chown as root first.
2. Then USER appuser.
3. Then ENTRYPOINT.
4. Port 8080 can be listened on without root.

**Edges:** Port 80 often wants root. Keep the app on 8080.
:::

4. Why is the exec form better than the shell form?

:::answer
**Answer:** A JSON array makes the app PID 1, so SIGTERM reaches it directly.

1. The shell form keeps sh in the middle.
2. Stop can then fall through to SIGKILL.
3. CMD is arguments. ENTRYPOINT is the command.
4. Java -jar is already foreground.

**Edges:** nginx needs daemon off, or it goes to the background and the container dies.
:::

5. Why is a successful build not a started container?

:::answer
**Answer:** The build makes an image. docker run makes a container.

1. -t gives the image a name.
2. EXPOSE does not publish a port.
3. -p is the mapping at runtime.
4. CACHED shows layer reuse.

**Edges:** The sample has no jar, so a real build fails until you create the file.
:::

6. Why is .env in .dockerignore?

:::answer
**Answer:** It can carry a secret and can show up in the build log.

1. .git should not be in the context either.
2. An old layer can remain even after a later delete.
3. Do not put a password in ENV.
4. APP_MODE=demo is fine.

**Edges:** docker history can show ENV. A secret should not be there.
:::

## Assignment

In a folder, write a Dockerfile that starts FROM eclipse-temurin:21-jre, uses /app, copies app.jar, creates a user with uid 10001, sets USER, and sets an exec-form ENTRYPOINT of java -jar. Put .git and .env in .dockerignore, not app.jar. Run docker build only when a jar exists. If it does not, write a review of the file with three questions: pinned FROM, non-root USER, exec form. Do not add a company base-image URL or a token.

## Q&A

:::qa
What does each Dockerfile instruction do?
---
FROM chooses the base. WORKDIR sets the folder. COPY brings a file from the context. RUN is a build-time command. ENV is a default variable. EXPOSE is a document, not a publish. USER is the runtime user. ENTRYPOINT or CMD is the start command.

Without FROM there is no build. After the build, docker run is separate. The image is the recipe. The container is the instance.
:::

:::qa
Why not run the app as root?
---
The default USER is root. In many setups container root is still strong on the host. Create a separate uid. Port 8080 can be listened on without root. Port 80 often wants root, so do not copy the nginx default onto every app.

chown before USER. After USER, RUN runs as that user. The wrong order fails an install. The sample uid is 10001, not a company account.
:::

:::qa
What does the exec form save?
---
A JSON array makes the app PID 1. The SIGTERM from docker stop reaches the app directly. The shell form makes sh PID 1. If the signal does not reach the child, stop later sends SIGKILL and the app does not exit cleanly.

ENTRYPOINT is the fixed command. CMD is the default args, which the end of run can override. nginx needs daemon off so it stays in the foreground.
:::

:::qa
What is the build context?
---
It is the folder whose snapshot docker build receives, usually the dot at the end of the command. COPY reads only inside it. .dockerignore keeps .git and .env out so the context stays small and a secret does not sneak in.

Do not put the jar you need to COPY into the ignore list. No such file is often that mistake. A large context makes the build slow. The source of truth is the Dockerfile, not a tar from docker save.
:::

:::qa
What is wrong with the latest tag?
---
latest is a moving label. Today's base and tomorrow's base can differ. A build that passed yesterday can fail today, or the reverse, without a change in your code. A pinned tag is better. A digest is tighter still.

21-jre is still a tag, but the purpose is clear: a Java 21 runtime. Do not leave the JDK in the final image. The compiler increases the attack surface. Multi-stage will later separate build and run.
:::

:::qa
Where does a secret leak in a Dockerfile?
---
If COPY pulls .env into the context, a layer keeps it. An echo inside RUN also stays in a layer, even if a later line deletes the file. ENV can show up in docker history. The build log is saved in CI.

.dockerignore is the first stop. Runtime -e or a secret mount is the second. A demo value should be only the word demo. Do not write a company token in the sample.
:::

