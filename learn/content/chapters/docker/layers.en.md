---
title: "Layers and Cache"
slug: layers
section: docker
description: "Each Dockerfile instruction can make a layer. The cache is reused when the instruction and its input stay the same."
tags: ["docker", "layers", "cache"]
code: none
template: concept
---

## Why it matters

Putting `COPY` in the wrong order forces Docker to rerun your dependency download on every code edit, making builds slow even when your logic barely changed. In interviews, you will be asked about cache invalidation and why running `rm` in a later step does not shrink an earlier layer. Where you'll see this in a real job is checking `docker history` to spot an oversized layer and reordering your Dockerfile so stable files sit before source code. Seeing `CACHED` means Docker reused a layer, while the first step without `CACHED` shows where the cache broke. This chapter explains how that layer stack and cache reuse work.

## Definition

A Docker image is a stack of layers, where each layer is the result of an instruction such as `RUN`, `COPY`, or `ADD`. The English term is image layers. The lower layers are read-only and shared across many containers, while each running container gets a thin writable layer on top. The first time a process modifies a file from a lower layer, copy-on-write copies that file into the container's writable layer while leaving the base file untouched, so two containers never see each other's writes.

For example, if you run `COPY pom.xml`, then a `RUN` to download dependencies, and finally `COPY src`, editing your source code only invalidates the final layer while the dependency layer stays `CACHED`.

## How it works

### The read-only stack and history

Each layer's ID is derived from its content, so the same Dockerfile and build context produce the same layer IDs. A non-deterministic step like `RUN date` produces different output on every build and breaks the cache, so avoid that pattern. Running `docker history demo-api:1` shows each layer's command and the extra size it added (that size is per layer, not a cumulative total, and `0B` means the instruction added no files). Look closely at any large `RUN` layer, and pass `--no-trunc` if long commands get cut off.

You can inspect `docker history` without starting a container. If a password appears in `ENV`, treat the image as compromised—rotate the secret and fix the Dockerfile, keeping demo values like `APP_MODE=demo` only. Meanwhile, `docker diff` lists files modified inside a container's writable layer. Never store a database in that writable layer; use a volume instead (covered in the next chapter) so the image stays an immutable template.

### When the cache breaks

When an instruction and its inputs match a previous build, the builder reuses the cached layer and prints `CACHED`. For `COPY`, the input is the exact file bytes—changing even a single byte invalidates that layer and forces every subsequent layer to rebuild, even if their instructions did not change. Put the least-frequently changing files first: in Java, copy `pom.xml` and download dependencies before copying `src`; in Node, copy `package.json` and run `npm ci` before the rest of the source; in Python, copy your requirements file first. The principle is always the same: stable inputs first, changing inputs last.

Writing `COPY . .` at the top throws away that caching benefit because any file edit invalidates everything below it. If `.git` is not excluded in `.dockerignore`, every commit changes the build context and breaks the `COPY` cache on every build. Check `docker history` for any layer that rebuilds on every run—if it only downloads dependencies, your `COPY` order is wrong.

Because the build cache lives on the local builder, the first build on a fresh machine will naturally be slower; that is simply a cold cache, not a broken build. Pass `--no-cache` only when you suspect a stale layer is causing trouble, rather than on every commit. When reading a build log from top to bottom, every `CACHED` line had matching inputs, and the first line without `CACHED` is where invalidation happened.

### A delete does not erase the layer

Suppose you run `RUN echo demo > /tmp/x` followed by a later `RUN rm /tmp/x`. Even though the file is gone in the final container, `docker history` still shows the first layer's size, and anyone who extracts the image layers can still read those bytes. Never write a secret in a `RUN` instruction, and always clean up package caches inside the same `RUN` that installed them so no extra layer holds the deleted files. A later `rm` only hides the file in an upper layer; storage is saved only when creation and deletion happen in the same layer. Multi-stage builds solve this for build artifacts by not copying earlier stage layers into the final image, and since squash is not enabled by default on every builder, same-layer cleanup is the reliable rule.

Rebuilding an image does not update an already-running container—the build cache only speeds up builds, while old containers remain on their old layers until you start a new `docker run`. During local development, a bind mount can reflect live source edits without rebuilding, which is a runtime volume feature rather than the build cache. Rebuilding the same tag also leaves untagged old image IDs behind; `docker image prune` can clean those up when no container uses them, though it may also clear useful cache, so check `docker system df` before pruning blindly.

Keep one layer for dependencies, one layer for source code, and clean up caches in the same `RUN` that created them. Cramming everything into one giant `RUN` ruins caching because any small change forces the entire command to rerun.

| | `COPY . .` first | Dependencies first |
| --- | --- | --- |
| What it is | The whole source in one copy | A stable file, then the download, then the source |
| Syntax | `COPY . .` then `RUN mvn` | `COPY pom.xml` then `RUN`, then `COPY src` |
| When to use | A tiny image with no dependency step | The dependency download is expensive |
| Speed or memory | Every edit breaks the whole chain | A source edit breaks only the later layer |
| Common pitfall | `.git` breaks the cache on every commit | Still putting `COPY . .` before the download |

Pick dependencies first when the download is slow, because the source changes on every commit and a stable file keeps the cache alive.

## Example

The sizes are examples. A `0B` step is often `ENV` or `USER`. There is no secret in this output.

```bash image-history.sh
docker history demo-api:1
```

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

On a second build the dependency step can stay `CACHED` and the step after the source `COPY` can be new. 

```bash build-cache.sh
docker build -t demo-api:1 .
```

```output
=> CACHED [deps 1/1] RUN mvn -q dependency:go-offline
=> [build 2/2] COPY src src
=> exporting to image
```

The first table shows each layer's extra size. The second log shows reuse and a new step.

Try it yourself. Why does a later `rm` not shrink the image, and why are the lines after `CACHED` new?

:::answer
A delete hides the file in an upper layer. The earlier layer's bytes stay in the image. Clean up inside the same `RUN`. `CACHED` means the input was the same. The first line without `CACHED` rebuilds every layer after it, even if their text did not change.
:::

## Common mistakes

- Putting `COPY . .` before the dependency download. Every source edit breaks the slow layer.
- Leaving `.git` in the context. Every commit breaks the cache, even when the source logic is the same.
- Deleting a file in a later `RUN` and thinking the image got smaller. The old layer's size remains.
- Running `--no-cache` on every build. Use it when you suspect a bad layer. Daily use throws away reuse.
- Treating a new image as an update of the old container. New code needs a new `docker run`.

## Summary

- **Stack.** Lower layers are read-only and shared. The writable layer belongs to one container.
- **Cache.** The layer stays `CACHED` when the instruction and the input match. One changed file breaks everything after it.
- **Order.** Stable dependencies first, source later. `COPY . .` throws that benefit away.
- **Delete.** A later `rm` hides bytes. Clean up in the same `RUN` that installed.
- **History.** `0B` is often metadata. A large layer can be a package cache or a secret.

The next chapter, Volumes, covers a named volume and a bind mount.

## Practice

1. Two containers share one image, so why does a file written in one stay invisible in the other?

:::answer
They share the lower read-only layers. Each container has its own writable layer. The first write is copied up by copy-on-write. The base file does not change. `docker diff` shows that container's changes. A lot of writing fills the disk, because each container keeps its own copy. Do not keep a database in this layer.
:::

2. What should the `COPY` order be in a Java Dockerfile, and why?

:::answer
First `pom.xml` or the build file, then the dependency download, then the source. The dependency file changes when a library changes. The source can change on every commit. With this order a source edit does not rerun the download. `COPY . .` throws that benefit away. Ignore `.git`, or every commit changes the context. In Gradle the build file also comes first, and the source comes later.
:::

## Interview Q&A

:::qa
What is the difference between an image layer and the container writable layer?
---
Image layers are read-only, and many containers share them. The writable layer belongs to that one container. The first write is copied up by copy-on-write. The base file does not change, so two containers do not see each other's data.

A lot of writing can fill the disk. `docker diff` shows the changes. Do not leave a database in this layer. A volume is separate storage.
:::

:::qa
What is the rule of cache invalidation?
---
A layer stays `CACHED` when the instruction and the input are the same. The input of `COPY` is the file bytes. Change one byte and that layer, plus every layer after it, is rebuilt. Write the stable input first and the source later.

`--no-cache` breaks the whole chain. Use it when you suspect a bad layer, not on every commit. The first build on another machine can be slow, because the cache is local. Do not call a slow build a wrong build.
:::

:::qa
Why does the image stay large after you delete a file?
---
A later layer hides the file. The earlier layer's bytes stay in the image. The file is gone in the final container, and the size still shows in history. Anyone who extracts the layers can read that data.

Keep the install and the `rm` in one `RUN`. Do not write a secret in a separate layer. Do not depend on squash. Same-layer cleanup travels with the Dockerfile.
:::

:::qa
What does `docker history` tell you in a review?
---
Each layer's command and its extra size. `0B` is often `ENV`, `USER`, or `EXPOSE`. A large `RUN` can be a package cache or a secret. `--no-trunc` shows the full line.

If a password is in `ENV`, the image is a leak. Rotate it. You can read history without starting a container. This is not a Git diff. It is an audit of the image.
:::
