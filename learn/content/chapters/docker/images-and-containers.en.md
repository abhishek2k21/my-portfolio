---
title: "Images and Containers"
slug: images-and-containers
section: docker
description: "An image is a read-only template. A container is a running or stopped instance of that image, with its own writable layer."
tags: ["docker", "image", "container"]
code: none
template: concept
---

## Why it matters

Mix up an image and a container, and you will restart a template or delete a process you still need. An interviewer asks how a container differs from a virtual machine, and which side of `-p` is the host. Where you'll see this in a real job is `docker pull`, `docker run`, and `docker ps` bringing a public image onto one machine. A stopped container stays on disk until `docker rm`. This chapter is those two objects and the everyday commands.

## Definition

An image is a read-only template. It holds file layers and start config: which command will run, which env vars exist, and which port the app will try to listen on. The English term is image. An image itself is not a running process. You identify it with a name and a tag, such as `nginx:1.27`, or with a digest, which is a hash of the content.

A container is an instance of that image. It can be running or stopped. It has a writable layer, its own main process, and by default its own network namespace. A tiny example: `docker run --name web -p 8080:80 nginx:1.27` creates one container. The image stays the template. The instance starts separately.

## How it works

### Name, tag, and the local cache

`nginx:1.27` means the image name `nginx` and the tag `1.27`. A tag is a label. Someone in a registry can move that label onto another image. `latest` moves the most. The bytes behind `latest` today can be different tomorrow, with no change in your command. A digest, such as `nginx@sha256:` followed by a hash, locks the content. The digest changes only when the content changes. `1.27` here is an example pin.

`docker pull nginx:1.27` brings the layers into the local cache. The first time they download. The next time the same tag can come from the cache. `docker images` lists local images, not running apps. `IMAGE ID` is a short hash. The same ID means the same local content. `docker rmi` removes the tag. If a container was created from that image, Docker can refuse to remove the image until you remove the container. Many containers can come from one image. Each instance keeps its own writes.

### When a container stays alive

`docker run` creates a container from the image and starts the main process. The image holds a default command, `CMD` or `ENTRYPOINT`. When that process ends, the container exits. A container stays alive only while its main process stays alive. A script that prints and finishes does not keep the container alive. `nginx` stays in the foreground, so the container stays.

`docker run --name web` sets the name. Without a name, Docker picks a random one. Run the same `--name` again and you get name already in use, even if the old container is stopped. After `docker rm` the name is free. `docker stop web` signals the main process. `docker start web` runs that same container again and does not pull a new image. New image content needs a new `docker run`. The old container stays on the image it had at create time.

`--rm` removes the container on exit. That is clean for a demo. Data that lived only in the writable layer goes with it. Do not run a database that way. `docker ps` shows only running containers. `docker ps -a` also shows stopped ones, with status `Exited` and an exit code. Exit code `0` is a clean exit. Non-zero is a failure. The container status is the process status. A stopped container stays on disk until `docker rm`.

### Kernel, port, and what stays out of the image

A container is not a virtual machine. A VM runs its own kernel inside. A container shares the host kernel. Namespaces separate the view of process, network, and filesystem, so the container sees its own PID 1 and its own root filesystem. That is isolation of the view, not a separate machine. cgroups limit memory and CPU. `docker run --memory 256m` is a small example, not a fixed team number. Past the limit, the process can be killed. `uname` inside the container shows the host kernel. The interview sentence is: a container is process isolation, not hardware virtualization.

In `-p 8080:80` the left side is the host port and the right side is the container port. The browser opens `localhost:8080`. The app listens on `80` inside the container. Reversing them is a common bug. `docker port web` shows the mapping. `EXPOSE` is Dockerfile metadata and does not open a host port. Publishing is a runtime choice, done with `-p`. Without `-p` the laptop port does not open. Inside the container, `localhost` is the container itself, not your laptop. Two containers do not find each other through `localhost`.

Image layers can go to a registry. A secret written by `RUN` can remain in an old layer even after a later line deletes the file. Pass a secret at runtime. A demo password is only the word `demo`. A host absolute path ties the image to one machine, because the build context is only the folder you give to `docker build`. An image is code and runtime files, not a secret.

| | Image | Container |
| --- | --- | --- |
| What it is | A read-only template of layers and start config | A running or stopped instance of that template |
| Syntax | `nginx:1.27` or a digest, `docker pull`, `docker images` | `docker run --name web -p 8080:80`, `docker ps -a` |
| When to use | You need to lock files and the default command | You need to start, stop, or remove a process |
| Speed or memory | Layers are shared, and there is no process | A writable layer plus a process, with an optional cgroup limit |
| Common pitfall | Treating `latest` as stable content | Treating stop as delete, or keeping data with `--rm` |

Pick the image when you need the template, and the container when you need the process, because the template does not run and only the instance listens on a port.

## Example

`docker pull` fetches the image. `docker run --rm` removes the container on exit. The text below is example output, not a live server.

```bash pull-nginx.sh
docker pull nginx:1.27
```

The text below is example output, not a live server.

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

`docker ps` shows only running containers. The id and the time will differ on your machine. The text below is example output, not a live server.

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

The text below is example output, not a live server.

```output
NAMES   IMAGE        STATUS
web     nginx:1.27   Up 8 seconds
```

The first block is pull status. The second table shows one name, one image, and one status. This page does not start Docker.

Try it yourself. In `-p 8080:80`, which port is the host, and why does `EXPOSE` not publish?

:::answer
Left `8080` is the host. Right `80` is the container. The browser opens the host port. `EXPOSE` is only metadata. Publishing is done with `-p`. Without `-p` the laptop port does not open.
:::

## Common mistakes

- Treating `latest` as a pin. A tag can move, so today's image and tomorrow's image can differ.
- Treating a container as a small VM. It shares the host kernel. A second kernel does not boot inside.
- Reversing `-p`. Left is the host. Right is the container. The browser then hits the wrong number.
- Treating `EXPOSE` as publish. It is a document. The host port opens with `-p`.
- Writing a secret into an image layer. A later delete does not erase the old layer from a registry.

## Summary

- **Image.** Read-only layers and start config. A tag can move. A digest locks the content.
- **Container.** An instance of the image, running or stopped, with its own writable layer and main process.
- **Life.** When the main process ends, the container exits. `ps` shows running. `ps -a` also shows stopped.
- **Port.** The left of `-p` is the host, the right is the container. `EXPOSE` is metadata and does not open a host port.
- **Kernel.** A container shares the host kernel. This is process isolation, not a separate machine.

The next chapter, Dockerfile Practices, covers a pinned `FROM`, a non-root `USER`, and the exec form.

## Practice

1. `docker ps` is empty and you think the container vanished. What is the first check?

:::answer
Run `docker ps -a`. A stopped container shows as `Exited` with an exit code. `docker ps` hides it. With `--rm`, the container was already removed from disk on exit. Without `--rm`, the name stays busy until `docker rm`. Exit code `0` is a clean finish. Non-zero is a failure. The pull can still have succeeded if the main process ended at once.
:::

2. How can two containers come from one image, and why do their writes stay apart?

:::answer
An image is a read-only template. Each `docker run` creates a new instance, with its own writable layer. The lower layers are shared. A file changed inside one container goes into that container's writable layer, not into the other. `docker start` is the old instance. New image content needs a new `docker run`. `docker images` does not list apps. It lists local templates.
:::

## Interview Q&A

:::qa
Define an image and a container.
---
An image is a read-only template: file layers and start config. It is not a running process. A name and tag, such as `nginx:1.27`, or a digest, identify it. A tag can move. A digest is a hash of the content.

A container is an instance of that image, running or stopped. It has a writable layer and a main process. When the main process ends, the container exits. Many containers can come from one image.
:::

:::qa
How is a container different from a VM?
---
A VM runs its own kernel. A container shares the host kernel. Namespaces separate the view of process, network, and filesystem. cgroups limit CPU and memory. `uname` inside the container shows the host kernel.

That is why a container is lighter and still depends on the host kernel. A Linux image wants a Linux host. In an interview, say process isolation, not hardware virtualization.
:::

:::qa
What is the difference between `-p` and `EXPOSE`?
---
`EXPOSE` is Dockerfile metadata. It does not open a port on the host. `-p 8080:80` maps host `8080` to container `80`. Left is the host. Right is the container. The browser opens the host port.

Without a publish, the container can listen on its own network, but the laptop `localhost` does not show that port. Inside the container, `localhost` is not the host. It is the container itself.
:::

:::qa
What is the first check when a container exits at once?
---
Look at the exit code with `docker ps -a`. The main process probably ended. The pull can still have succeeded. A script that prints and exits does not keep the container alive. `nginx` stays because it stays in the foreground.

`docker logs` is that container's stdout. A stopped container stays on disk until `rm`. A new image does not slide into the old container by itself. New code needs a new `docker run`.
:::
