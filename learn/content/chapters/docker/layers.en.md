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

A `COPY` in the wrong order reruns the dependency download on every edit, and the build gets slow with no change in the logic. An interviewer asks about cache invalidation and why a later `rm` does not shrink the old layer. Where you'll see this in a real job is `docker history` pointing at a large layer, and a stable file placed before the source. `CACHED` means reuse, and the first line without it is the reason. This chapter is that stack and its reuse.

## Definition

An image is a stack of layers. Each layer is the result of one instruction, often `RUN`, `COPY`, or `ADD`. The English term is image layers. The lower layers are read-only and many containers share them. On top of a container sits a thin writable layer. The first time a process writes a file from a lower layer, the change is copied into that writable layer. The base file stays as it was. Because of this copy-on-write, two containers do not see each other's writes.

A tiny example: `COPY pom.xml`, then a dependency `RUN`, then `COPY src`. When the source changes, only the later layer breaks. The earlier layer stays `CACHED`.

## How it works

### The read-only stack and history

A layer id comes from the content. The same Dockerfile and the same context can produce the same ids. A small difference, such as `RUN date`, produces new output every time and breaks the cache. Avoid that kind of `RUN`. `docker history demo-api:1` shows each layer's command and its extra size. The size is that layer's own extra, not the whole image total on every line. `0B` means the step added no files. Look at a large `RUN`. `--no-trunc` shows the full command, because a long line can be cut.

You can read history without starting a container. If a password sits in `ENV`, treat the image as a leak. Rotate the secret and fix the Dockerfile. A demo history should hold only `APP_MODE=demo`. `docker diff` shows files changed in the container's writable layer. Do not leave a database in this layer. A volume is the next chapter. The image stays an immutable template.

### When the cache breaks

If the instruction and its inputs are the same, the builder reuses the old layer and prints `CACHED`. The input of `COPY` is the file bytes. Change one byte and that layer, plus every layer after it, is rebuilt, even if their text did not change. So write what changes least first. In Java, copy `pom.xml` first, then the dependency download, then the source. In Node, `package.json` first, then `npm ci`, then the rest of the source. In Python, requirements first. The idea is the same: stable input first, changing input later. The order matters more than the exact tool goal.

`COPY . .` in one line throws away the benefit of the order. That line breaks on every file change. If `.git` is not ignored, every commit changes the context and the `COPY` cache breaks every time. Then look at history for the layer that is new on every build. If that layer only downloads dependencies, the order is wrong.

The cache belongs to the local builder, so the first build on another machine is slow. That is missing reuse, not a wrong build. `--no-cache` rebuilds the whole chain. Use it when you suspect an old layer is wrong, not on every commit. Read the build log from the top. While you see `CACHED`, the inputs were the same. The first line without `CACHED` is the invalidation. A slow build is not an error. The reason is the order.

### A delete does not erase the layer

`RUN echo demo > /tmp/x` and a later `RUN rm /tmp/x`. The file is gone in the final container. In `docker history` the first layer's size is still there. Anyone who extracts the image layers can read those bytes. So do not write a secret in `RUN`. The same rule covers a package cache: `rm` inside the same `RUN` that installed, so a separate layer is not created. An upper layer hides the file. The storage goes away only when the delete happens inside that same layer creation. A multi-stage final image does not copy the old stage's layers. That is a later chapter. Same-layer cleanup is enough here. Squash is not the default on every builder. Do not depend on it.

A new image does not update the old container. The cache only speeds the build. The old container stays on the old layers. New code needs a new `docker run`. A bind mount can show source live during development. That is a volume, not the layer cache. Do not mix them. Cache is build time. A mount is run time. Building the same tag again can leave the old image id behind. `docker image prune` can remove those ids when no container uses them, and it can remove useful cache too. Look at `docker system df` or the image list first. Do not prune every day without looking.

One layer for dependencies, one layer for source, and cleanup in the same layer as the install. One giant `RUN` wastes the cache, because any change reruns the whole command.

| | `COPY . .` first | Dependencies first |
| --- | --- | --- |
| What it is | The whole source in one copy | A stable file, then the download, then the source |
| Syntax | `COPY . .` then `RUN mvn` | `COPY pom.xml` then `RUN`, then `COPY src` |
| When to use | A tiny image with no dependency step | The dependency download is expensive |
| Speed or memory | Every edit breaks the whole chain | A source edit breaks only the later layer |
| Common pitfall | `.git` breaks the cache on every commit | Still putting `COPY . .` before the download |

Pick dependencies first when the download is slow, because the source changes on every commit and a stable file keeps the cache alive.

## Example

The sizes are examples. A `0B` step is often `ENV` or `USER`. There is no secret in this output. The text below is example output, not a live server.

```bash image-history.sh
docker history demo-api:1
```

The text below is example output, not a live server.

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

On a second build the dependency step can stay `CACHED` and the step after the source `COPY` can be new. The text below is example output, not a live server.

```bash build-cache.sh
docker build -t demo-api:1 .
```

The text below is example output, not a live server.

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
