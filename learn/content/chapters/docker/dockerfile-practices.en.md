---
title: "Dockerfile Practices"
slug: dockerfile-practices
section: docker
description: "A Dockerfile builds an image: a pinned FROM, COPY, a non-root USER, and an exec-form ENTRYPOINT."
tags: ["docker", "dockerfile", "build"]
code: none
template: concept
---

## Why it matters

Without a Dockerfile the image lives on one laptop, and another person cannot build it again. An interviewer asks for a pinned `FROM`, a non-root `USER`, and the exec form. Where you'll see this in a real job is a review with three questions: is the base `latest`, is the process root, and is the start command shell form. A successful build does not mean a container is running. This chapter is the everyday shape of that file, from the pinned base to the start command.

## Definition

A Dockerfile is a text file from which `docker build` makes an image. Each instruction adds a step to the image. The English term is Dockerfile. `FROM` chooses the base image. Without `FROM` the build does not start, because the other instructions run on top of that base. `COPY` brings a file from the build context. `RUN` runs a command at build time and creates a layer. `USER` is the runtime user. `ENTRYPOINT` or `CMD` is the start command.

A tiny example: `FROM eclipse-temurin:21-jre` chooses a Java 21 runtime, not the compiler. The file makes an image. The container is created later by `docker run`.

## How it works

### FROM, the context, and COPY

`eclipse-temurin:21-jre` is a Java 21 runtime. The JDK holds the compiler and extra tools. The final image often does not need `javac`, because it grows the size and keeps tools that help an attack. `latest` can take a different base today and tomorrow, with no change in your code. `21-jre` is still a tag and can move, but the purpose is clear. A digest is tighter in production. A pinned tag is enough for this lesson. Until you have tested a smaller base, keep Debian-based Temurin.

The last dot in `docker build -t demo-api:1 .` is the context, the current folder. Docker sends a snapshot of that folder to the build. A file outside the context is not copied. That is why an absolute path such as `/home/dev` ties the image to one machine. `.dockerignore` keeps the context small. Ignore `.git`, old jars, and `.env`. Ignore `.env` because a secret can show up in the build log. Do not ignore `app.jar` if `COPY` needs it. The error `no such file` is often the wrong context or an ignore rule.

`COPY app.jar app.jar` puts the context file into the `WORKDIR`. `ADD` can also fetch a URL or unpack a tar. For everyday work write `COPY`, so there is no surprise extract. `WORKDIR /app` keeps later lines in that folder. Without `WORKDIR` you write absolute paths and mistakes happen. `RUN` happens at build time, not when the container starts. Each `RUN` is a new layer. Join a package install and its cleanup in one `RUN` with `&&`. A delete in a later `RUN` does not erase the old layer's bytes. The Layers and Cache chapter opens that reason. For now the order is: write what changes least first.

`ENV APP_MODE=demo` stores a default in the image. `docker run -e` can override it. Do not make a password an `ENV`. `docker history` can show it, and the build log can be saved. The word demo is fine. A real token arrives at runtime.

### The order of USER

If you omit `USER`, the process starts as root. Root inside a container is not host root when a user namespace is on, but in many default setups container root is still strong on the host. The simple rule: create a separate app user. `useradd --uid 10001 appuser` creates the user in the image. A named user is clearer, because some apps look up a name from a number and fail. `chown /app` exists so the non-root process can read the jar.

`RUN` happens as root until `USER` appears above it. `COPY` and `chown` first, then `USER`, then `ENTRYPOINT`. A `RUN` after `USER` runs as that user and an install can fail. Order matters. Binding port `80` or `443` can require root. Let the app listen on `8080`. Do not copy nginx's root default onto every app. The sample uid `10001` is a demo, not an account id.

`EXPOSE 8080` is a document. It does not open a host port. Publishing is `docker run -p`. A successful build makes an image. The container appears when you run `docker run --rm -p 8080:8080 demo-api:1`. The sample has no jar, so a real build fails on `COPY` until you add the file. This page does not run the build.

### Why the exec form keeps the signal

`ENTRYPOINT ["java", "-jar", "app.jar"]` is the exec form. Java becomes PID 1. The `SIGTERM` from `docker stop` goes to that process. The shell form `ENTRYPOINT java -jar app.jar` makes the shell PID 1 and java its child. If the shell does not forward the signal, stop sends `SIGKILL` after about 10 seconds. The app gets no chance to exit cleanly. So write a JSON array. `CMD` can be exec form too. `ENTRYPOINT` is the fixed command. `CMD` is the default arguments, which the end of `docker run` can override.

`nginx` needs to stay in the foreground, or it goes to the background and the container exits. Java `-jar` is already foreground. Logs should go to stdout, not to a file, so `docker logs` can show them. A file log gets stuck inside the container unless you add a volume. Keep the Dockerfile in git. Do not keep the image in git. A tar from `docker save` does not show a diff.

| | Shell form | Exec form |
| --- | --- | --- |
| What it is | A command string, with a shell in the middle | A JSON array, and the app starts directly |
| Syntax | `ENTRYPOINT java -jar app.jar` | `ENTRYPOINT ["java", "-jar", "app.jar"]` |
| When to use | You truly need shell features, such as a pipe | You want the app to be PID 1 |
| Speed or memory | An extra shell process | One process, and the signal goes straight through |
| Common pitfall | `SIGTERM` may never reach the child, then `SIGKILL` | A missing comma or quote in the JSON |

Pick the exec form when the app should receive the stop signal, because the shell in the middle can swallow it and the process does not exit cleanly.

## Example

This is a one-stage image. You must supply `app.jar` yourself, or `COPY` fails. UID `10001` is a demo. There is no secret in this file.

```dockerfile Dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY app.jar app.jar
RUN useradd --uid 10001 --create-home --shell /usr/sbin/nologin appuser && chown -R appuser:appuser /app
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

The dot is the context. `-t` sets the name. The text below is example output, not a live server.

```bash build-api.sh
docker build -t demo-api:1 .
```

The text below is example output, not a live server.

```output
Successfully tagged demo-api:1
```

The tag line means the image received a name. A container does not start from that line. This page does not run the build.

Try it yourself. Why do you not put `USER` before `useradd`, and how does the shell form spoil a stop?

:::answer
After `USER`, `RUN` runs as that user, so `useradd` can fail. Create the user and `chown` as root first. The shell form makes the shell PID 1. If `SIGTERM` does not reach the app, stop later sends `SIGKILL`.
:::

## Common mistakes

- Leaving `FROM latest`. Today's base and tomorrow's base can differ, with no change in your code.
- Writing `USER` before the install. Later `RUN` lines run as non-root and a package can fail.
- Starting the app with the shell form. The stop signal does not reach the child, and the process dies on `SIGKILL`.
- Leaving `.env` in the context. A secret can land in a layer or in the build log. `.dockerignore` keeps it out.
- Treating a successful build as a running container. `EXPOSE` does not publish a port. `docker run -p` is a separate step.

## Summary

- **FROM.** It chooses the base. Pin the tag. Keep a JRE in the final image, not the compiler.
- **Context.** `docker build` sends only a snapshot of the folder. `.dockerignore` keeps `.git` and `.env` out.
- **USER.** The non-root user comes after `chown`. The app listens on `8080`, because `80` often wants root.
- **Exec form.** A JSON array makes the app PID 1, so `SIGTERM` reaches it directly.
- **Build.** It makes an image. The container comes from `docker run`. `EXPOSE` does not publish.

The next chapter, Layers and Cache, covers layer order and `CACHED`.

## Practice

1. Why does `COPY` refuse a file outside the context?

:::answer
`docker build` sends only a snapshot of the context folder, usually the dot at the end of the command. `COPY` reads only inside it. `.dockerignore` keeps `.git` and `.env` out so the context stays small and a secret does not sneak in. Do not ignore the jar you need to `COPY`. `no such file` is often that mistake. A host absolute path ties the image to one machine.
:::

2. Why can the browser stay empty after a successful build?

:::answer
The build makes an image. The container comes from `docker run`. `EXPOSE 8080` is only a document. The host port opens with `-p`. Without `-p` the laptop port does not open. The sample has no `app.jar` until you add the file, so `COPY` can fail too. A tag line means a name was set, not that a process started.
:::

## Interview Q&A

:::qa
What does each Dockerfile instruction do?
---
`FROM` chooses the base. `WORKDIR` sets the folder. `COPY` brings a file from the context. `RUN` is a build-time command. `ENV` is a default variable, not a secret. `EXPOSE` is a document, not a publish. `USER` is the runtime user. `ENTRYPOINT` or `CMD` is the start command.

Without `FROM` there is no build. After the build, `docker run` is separate. The image is made from the file. The container is the instance.
:::

:::qa
Why not run the app as root?
---
The default `USER` is root. In many setups container root is still strong on the host. Create a separate uid, `chown`, then write `USER`. After `USER`, `RUN` runs as that user, so install first.

Port `8080` can be listened on without root. Port `80` often wants root, so do not copy the nginx default onto every app. The sample uid `10001` is a demo.
:::

:::qa
What does the exec form save?
---
A JSON array makes the app PID 1. The `SIGTERM` from `docker stop` reaches the app directly. The shell form makes `sh` PID 1. If the signal does not reach the child, stop later sends `SIGKILL` and the app does not exit cleanly.

`ENTRYPOINT` is the fixed command. `CMD` is the default args, which the end of run can override. Java `-jar` is already foreground.
:::

:::qa
Where does a secret leak in a Dockerfile?
---
If `COPY` pulls `.env` into the context, a layer keeps it. An echo inside `RUN` also stays in a layer, even if a later line deletes the file. `ENV` can show up in `docker history`. The build log can be saved.

`.dockerignore` is the first stop. Runtime `-e` is the second. A demo value should be only the word `demo`. Do not write a token in the file.
:::
