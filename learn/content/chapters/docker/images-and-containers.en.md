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

If you mix up an image and a container, you end up restarting a template or deleting a process you still need. In interviews, you will often be asked how a container differs from a virtual machine and which side of `-p` maps to the host. Where you'll see this in a real job is using `docker pull`, `docker run`, and `docker ps` to bring a public image onto a machine and run it. Remember that a stopped container stays on disk until you remove it with `docker rm`. This chapter covers both concepts and the everyday commands to manage them.

## Definition

An image is a read-only template that holds file layers and startup configuration: which command runs, which environment variables exist, and which port the app listens on. The English term is image, and it is not a running process on its own. You identify an image with a name and a tag, such as `nginx:1.27`, or with a digest, which is a cryptographic hash of its content.

A container is a running or stopped instance of that image. It has its own writable layer, its own main process, and by default its own network namespace. For example, running `docker run --name web -p 8080:80 nginx:1.27` creates a single container: the image stays untouched as the template, while the instance starts separately.

## How it works

### Name, tag, and the local cache

In `nginx:1.27`, `nginx` is the image name and `1.27` is the tag. A tag is just a mutable label, so a maintainer in a registry can point that same label to a newer image over time. The `latest` tag moves the most—the bytes behind `latest` today can be completely different tomorrow without any change to your command. A digest, such as `nginx@sha256:` followed by a hash, locks the exact content and only changes when the underlying bytes change (`1.27` here is an example version pin).

Running `docker pull nginx:1.27` downloads the image layers into your local cache the first time, and subsequent runs with that tag can reuse them from the cache. `docker images` lists your local images rather than running apps, where `IMAGE ID` is a short hash and matching IDs mean identical local content. `docker rmi` removes a tag, though Docker will refuse to remove an image if a container still references it until you remove that container first. Many containers can be created from a single image, and each instance keeps its own separate writes.

### When a container stays alive

`docker run` creates a container from an image and starts its main process using the image's default `CMD` or `ENTRYPOINT`. A container stays alive only as long as its main process is running; once that process finishes, the container exits. A script that prints a line and exits will not keep the container up, whereas `nginx` stays in the foreground so the container keeps running.

`docker run --name web` assigns a custom name instead of letting Docker pick a random one. If you run the same `--name` again, Docker will return a "name already in use" error even if the old container is stopped, until you free the name with `docker rm`. `docker stop web` sends a stop signal to the main process, and `docker start web` restarts that same container without pulling a new image. To pick up new image content, you must run a new `docker run`, because an existing container stays tied to the image it was created from.

Adding `--rm` removes the container automatically when it exits, which is convenient for quick demos. However, any data written only to the container's writable layer disappears with it, so never run a database that way. `docker ps` shows only running containers, while `docker ps -a` also lists stopped ones with an `Exited` status and an exit code (`0` for a clean exit, non-zero for a failure). The container's status reflects its main process, and a stopped container remains on disk until you run `docker rm`.

### Kernel, port, and what stays out of the image

A container is not a virtual machine: a VM boots its own guest kernel, whereas a container shares the host kernel. Linux namespaces isolate the view of processes, networking, and the filesystem, so a container sees its own PID 1 and root filesystem without being a separate machine. Meanwhile, cgroups limit resources like memory and CPU—for example, `docker run --memory 256m` caps memory, and the process can be killed if it exceeds that limit. Running `uname` inside a container prints the host kernel version, which is why the standard interview summary is that a container provides process isolation, not hardware virtualization.

In `-p 8080:80`, the left side is the host port and the right side is the container port. Your browser connects to `localhost:8080`, and the app listens on port `80` inside the container; reversing these two numbers is a common mistake. You can inspect active mappings with `docker port web`. Note that `EXPOSE` in a Dockerfile is only metadata and does not open a host port—publishing happens at runtime via `-p`, and without `-p` your laptop's port stays closed. Inside a container, `localhost` refers to the container itself rather than your host machine, so two containers cannot reach each other over `localhost`.

Because image layers can be pushed to a registry, a secret written during a `RUN` step can still be recovered from an older layer even if a later line deletes the file. Always pass secrets at runtime instead (a demo password in examples should just be a placeholder like `demo`). Likewise, avoid hardcoding host absolute paths, because the build context only includes the folder you pass to `docker build`. An image should contain code and runtime dependencies, never secrets.

| | Image | Container |
| --- | --- | --- |
| What it is | A read-only template of layers and start config | A running or stopped instance of that template |
| Syntax | `nginx:1.27` or a digest, `docker pull`, `docker images` | `docker run --name web -p 8080:80`, `docker ps -a` |
| When to use | You need to lock files and the default command | You need to start, stop, or remove a process |
| Speed or memory | Layers are shared, and there is no process | A writable layer plus a process, with an optional cgroup limit |
| Common pitfall | Treating `latest` as stable content | Treating stop as delete, or keeping data with `--rm` |

Pick the image when you need the template, and the container when you need the process, because the template does not run and only the instance listens on a port.

## Example

`docker pull` fetches the image. `docker run --rm` removes the container on exit.

```bash pull-nginx.sh
docker pull nginx:1.27
```

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

`docker ps` shows only running containers. The id and the time will differ on your machine. 

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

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
