---
title: "Images and Containers"
slug: images-and-containers
section: docker
code: none
description: "An image is a read-only template, and a container is a running or stopped instance of that image."
tags: [docker, image, container]
---

## Introduction

An image is a read-only template. It holds file layers and config: which command will start, which env vars exist, and which port the app will try to listen on. An image itself is not a running process. You name it with a name and a tag, such as nginx:1.27, or with a digest, which is a hash of the content. A container is an instance of that image. It can be running or stopped. It has a writable layer, its own process, and by default its own network namespace. Think of the image as a recipe. The container is one plate made from that recipe, empty or in use.

A container is not a virtual machine. A VM has its own kernel inside. A container shares the host kernel and separates processes with namespaces and cgroups. That is why a container is lighter than a VM, and also why it is not fully independent of the host kernel. docker pull brings an image into the local cache. docker run starts a container from that image. docker ps shows running containers. docker ps -a also shows stopped containers. A stopped container stays on disk until you docker rm it. --rm removes the container on exit. This site does not start Docker. The commands are examples.

## 1. What an image is

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: What an image is
subtitle: Like Swiggy showing What an image is
nodes: Layers | Config | Name
captions: files | start | tag
pill: ok | focus
step: 1. Layers | Layers are the read-only files. | focus: 0
step: 2. Config | Config says how the process starts. | focus: 1
step: 3. Name | The name and the tag choose the image. | focus: 2
:::

### 1.1 A template, not a process

:::steps
title: A template, not a process
subtitle: Like Swiggy and A template, not a process
nodes: Layers | Config | Name
captions: files | start | tag
pill: ok | focus
step: 1. Layers | Layers are the read-only files. | focus: 0
step: 2. Config | Config says how the process starts. | focus: 1
step: 3. Name | The name and the tag choose the image. | focus: 2
:::

nginx:1.27 means the image named nginx, tag 1.27. The latest tag can work, but it is a moving label. What latest is today can be another image tomorrow. A pinned tag is better in a demo. A digest, such as nginx@sha256:..., locks the content. Someone can overwrite a tag in a registry. A digest changes only when the content changes. In an interview, say an image is files plus metadata, not a container. docker images lists local images. That list is not the running apps. Many containers can come from one image, like many plates from one recipe.

Inside the image there is a default command, CMD or ENTRYPOINT. docker run starts a process from that command. If that process ends, the container exits. This matters. A container stays alive only while its main process stays alive. Do not assume SSH is the default inside a container. You start a process. The later debug chapter shows docker exec, which is an extra process, not the main one. Editing an image does not create a new container by itself. You build a new image or pull another tag.

### 1.2 Registry and the local cache

:::steps
title: Registry and the local cache
subtitle: Like Swiggy and Registry and the local cache
nodes: Pull | Local | Rmi
captions: download | cache | remove
pill: ok | focus
step: 1. Pull | docker pull brings layers from a registry. | focus: 0
step: 2. Local | The local cache does not download them again. | focus: 1
step: 3. Rmi | docker rmi removes an image when no container uses it. | focus: 2
:::

Docker Hub is a public registry. A company can keep a private registry. This chapter does not invent a company registry URL. docker pull nginx:1.27 takes a public image. The first time, layers download. The second time can be a cache hit. docker images shows a short IMAGE ID hash. The same ID means the same local image content. A tag is only a pointer, similar to a Git branch, but here it points at an image. docker rmi nginx:1.27 removes the tag. If a container was created from that image, Docker can refuse to remove the image until you remove the container or pass -f.

An offline demo works only when the image is already local. CI in this course does not docker pull. Run it on your machine only when Docker is installed and you understand the network. Trusting a public image tag is also a choice. Official images can change too. Pin the tag, and a digest is better in production. Here 1.27 is an example pin, not a promise that the tag will always keep the same bytes. A digest locks the content. In an interview, say this difference between a tag and a digest.

## 2. What a container is

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: What a container is
subtitle: Like Swiggy showing What a container is
nodes: Run | Write | Rm
captions: start | layer | gone
pill: ok | focus
step: 1. Run | docker run starts a container from an image. | focus: 0
step: 2. Write | Writes go into the container writable layer. | focus: 1
step: 3. Rm | docker rm removes that layer too. | focus: 2
:::

### 2.1 Instance and the writable layer

:::steps
title: Instance and the writable layer
subtitle: Like Swiggy and Instance and the writable layer
nodes: Run | Write | Rm
captions: start | layer | gone
pill: ok | focus
step: 1. Run | docker run starts a container from an image. | focus: 0
step: 2. Write | Writes go into the container writable layer. | focus: 1
step: 3. Rm | docker rm removes that layer too. | focus: 2
:::

docker run --name web -p 8080:80 nginx:1.27 creates a container named web. -p joins host port 8080 to container port 80. A browser opens the host port at localhost:8080. Inside the container the app listens on 80. Those are two different ports. --name is optional. Without a name, Docker picks a random one. docker stop web signals the main process. docker start web runs that same container again. It does not pull a new image. The writable layer remains after stop. A file written inside the container stays until you rm it.

docker run --rm deletes the container on exit. That is clean for a demo, because old containers do not pile up. Data that lived only in the writable layer goes away with --rm. Do not run a database that way. Volumes are a later chapter. docker ps does not show a stopped container. docker ps -a does, with status Exited and an exit code. Exit code 0 is a clean exit. Non-zero is a failure. That is the same idea as in the shell chapter. The container status is the process status.

### 2.2 Shared kernel, not a VM

:::steps
title: Shared kernel, not a VM
subtitle: Like Swiggy and Shared kernel, not a VM
nodes: Kernel | Ns | Limit
captions: host | isol | cg
pill: ok | focus
step: 1. Kernel | A container uses the host kernel. | focus: 0
step: 2. Ns | A namespace makes process, network, and files look separate. | focus: 1
step: 3. Limit | A cgroup can limit CPU and memory. | focus: 2
:::

If you run uname inside a container, you see the host kernel. A different Linux distro's files can sit in the image, but the kernel is not replaced. That is why a Windows container and a Linux container are not the same story. Here we mean Linux containers. Because of namespaces, the container sees its own PID 1, its own network, and its own root filesystem. That is isolation of the view, not a separate machine. A host admin can see the containers. In an interview this sentence is enough: a container is process isolation, not hardware virtualization.

With a cgroup you can set a memory limit, such as docker run --memory 256m. After the limit, the process can be killed if it takes more. It feels like a VM memory allocation, but the mechanism is a cgroup. A CPU limit can be set too. In a demo, run without a limit until you understand it. In production, one container without a limit can fill the host. There is no company number here. 256m is a small example. Choose it for your machine, and do not fill the host with swap.

## 3. Everyday commands

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Everyday commands
subtitle: Like Swiggy showing Everyday commands
nodes: Ps | Stop | Rm
captions: list | signal | name
pill: ok | focus
step: 1. Ps | ps is the running list. ps -a is all statuses. | focus: 0
step: 2. Stop | stop signals the main process. | focus: 1
step: 3. Rm | rm removes the container object. | focus: 2
:::

### 3.1 run, ps, stop, rm

:::steps
title: run, ps, stop, rm
subtitle: Like Swiggy and run, ps, stop, rm
nodes: Ps | Stop | Rm
captions: list | signal | name
pill: ok | focus
step: 1. Ps | ps is the running list. ps -a is all statuses. | focus: 0
step: 2. Stop | stop signals the main process. | focus: 1
step: 3. Rm | rm removes the container object. | focus: 2
:::

Remember the sequence. docker pull. docker run. docker ps. docker logs comes later. docker stop. docker ps -a. docker rm. If you forget and run --name web again, you get the name already in use. The old container still exists, even if it is stopped. After rm the name is free. docker rm -f stops and removes. Do not make -f a habit when you do not understand the data. Stop first, read the logs, then rm. This is the same thinking as kill -15. Let the process stop cleanly first.

docker rename and docker update are used less often. Most of the time you start a new container. When you want a new image, pull a new tag and start a new container. The old container does not receive the new image by itself. This confuses people. docker start is the old container, with the image snapshot from create time. New code needs a new run. Compose will later do this replace from a file. For now, understand one container by hand.

### 3.2 Port and name

:::steps
title: Port and name
subtitle: Like Swiggy and Port and name
nodes: Host | Cont | Bind
captions: 8080 | 80 | both
pill: ok | focus
step: 1. Host | The host port belongs to your laptop. | focus: 0
step: 2. Cont | The container port is inside the image. | focus: 1
step: 3. Bind | -p host:container joins them. | focus: 2
:::

In -p 8080:80 the left side is the host and the right side is the container. Reversing them is a common bug. You open 80 in the browser while the app published 8080, or the reverse. docker port web shows the mapping. EXPOSE in a Dockerfile is only documentation. EXPOSE does not publish the port by itself. -p or Compose ports publish it. Say this difference in an interview. EXPOSE is metadata. Publishing is a runtime choice. Without -p, the container can listen on its own network, but your laptop does not open that port.

localhost:8080 is on your host. Inside the container, localhost is the container itself, not your laptop. Two containers do not find each other through localhost, unless they share a network namespace, which is not normal. Finding by name happens on a user-defined network. That is the networks chapter. For now there is one container. To test from the host, run curl against the host port, not the port inside the container, unless you go inside with docker exec.

## 4. First mistakes

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: First mistakes
subtitle: Like Swiggy showing First mistakes
nodes: Tag | Ps | Rm
captions: pin | all | data
pill: ok | focus
step: 1. Tag | Do not treat latest as a production pin. | focus: 0
step: 2. Ps | Without ps -a, a stopped container stays hidden. | focus: 1
step: 3. Rm | rm takes the writable-layer data with it. | focus: 2
:::

### 4.1 Latest and stopped

:::steps
title: Latest and stopped
subtitle: Like Swiggy and Latest and stopped
nodes: Tag | Ps | Rm
captions: pin | all | data
pill: ok | focus
step: 1. Tag | Do not treat latest as a production pin. | focus: 0
step: 2. Ps | Without ps -a, a stopped container stays hidden. | focus: 1
step: 3. Rm | rm takes the writable-layer data with it. | focus: 2
:::

A build can pass today and fail tomorrow with latest, because the tag moved. Write a version even in a demo. nginx:1.27 is enough for this lesson. People forget stopped containers and the disk fills up. Run docker ps -a sometimes. docker container prune removes stopped containers. Run prune only when you are sure they hold no data you need. Volume prune is a different command and can do more damage. Do not run it in this chapter. Look at the list first.

An immediate exit after docker run means the main process ended. It is not a failed image pull. docker ps -a shows the exit code. docker logs is that container's stdout. Often the command is wrong, such as a shell script that echoes and finishes. There is no init in the background unless you kept a process in the foreground. nginx runs in the foreground, so the container stays alive. Your app should be in the foreground too. The debug chapter will open this exit.

### 4.2 What not to put in the image

:::steps
title: What not to put in the image
subtitle: Like Swiggy and What not to put in the image
nodes: Secret | Data | Host
captions: no | vol | one
pill: ok | focus
step: 1. Secret | Do not bake a password into an image layer. | focus: 0
step: 2. Data | Database files are not part of the image. | focus: 1
step: 3. Host | Do not tie the image to one host path. | focus: 2
:::

Image layers are shared and can be pushed to a registry. A secret you write with RUN echo can remain in a layer even if a later line deletes the file. The old layer is still in the history. Pass a secret as env or as a runtime secret, not inside the image. Keep a demo password as the word demo and call it an example. Customer data, a token, and a private key do not belong in the image. This will also connect to a Kubernetes secret later. For now the rule is short: an image is code and runtime files, not a secret.

COPY of a host absolute path ties the image to that machine. The build context is the folder you give to docker build. A file outside it is not copied. So build from the project root and drop junk with .dockerignore. The next chapter writes the Dockerfile. For now, remember the image should be portable. One laptop's /home/dev path does not exist on another machine. The container sees that path only when you mount a volume. A mount is config, not image content.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy ek app ko image se container mein chala sakti hai. Yeh Swiggy ka private cluster nahi hai, sirf Docker ka ordinary idea hai.
en: A team like Swiggy can run an app as a container from an image. This is not a private cluster from Swiggy. It is the ordinary Docker idea.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

Run this only when Docker is installed. --rm removes the container on exit. The container id in the output is an example.

```bash run-nginx.sh
docker pull nginx:1.27
docker run --name web --rm -p 8080:80 nginx:1.27
```

Example output, not run in CI:

```output
1.27: Pulling from library/nginx
Status: Downloaded newer image for nginx:1.27
```

docker ps shows only running containers. ps -a also shows stopped ones. The id and the time will differ on your machine.

```bash list-containers.sh
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

Example output, not run in CI:

```output
NAMES   IMAGE        STATUS
web     nginx:1.27   Up 8 seconds
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: An image is a read-only template. A container is one instance of it. | Use this as the opening definition.
line: A container shares the host kernel. It is not a virtual machine. | Use this when someone says Docker is a small VM.
line: The container lives only as long as its main process. | Use this when a container exits at once.
line: Left of -p is the host port. Right is the container port. | Use this when the browser hits the wrong port.
line: EXPOSE does not publish a port. -p does. | Use this when a Dockerfile looks like it opened a port.
line: I do not bake a secret into an image layer. | Use this before a Dockerfile copies a token.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What an image is.** nginx:1.27 means the image named nginx, tag 1.27. The latest tag can work, but it is a moving label. What latest is today can be another image tomorrow. A pinned tag is better in a demo. A digest, such as nginx@sha256:..., locks the content. Someone can overwrite a tag in a registry. A digest changes only when the content changes. In an interview, say an image is files plus metadata, not a container. docker images lists local images. That list is not the running apps. Many containers can come from one image, like many plates from one recipe.
- **2. What a container is.** docker run --name web -p 8080:80 nginx:1.27 creates a container named web. -p joins host port 8080 to container port 80. A browser opens the host port at localhost:8080. Inside the container the app listens on 80. Those are two different ports. --name is optional. Without a name, Docker picks a random one. docker stop web signals the main process. docker start web runs that same container again. It does not pull a new image. The writable layer remains after stop. A file written inside the container stays until you rm it.
- **3. Everyday commands.** Remember the sequence. docker pull. docker run. docker ps. docker logs comes later. docker stop. docker ps -a. docker rm. If you forget and run --name web again, you get the name already in use. The old container still exists, even if it is stopped. After rm the name is free. docker rm -f stops and removes. Do not make -f a habit when you do not understand the data. Stop first, read the logs, then rm. This is the same thinking as kill -15. Let the process stop cleanly first.
- **4. First mistakes.** A build can pass today and fail tomorrow with latest, because the tag moved. Write a version even in a demo. nginx:1.27 is enough for this lesson. People forget stopped containers and the disk fills up. Run docker ps -a sometimes. docker container prune removes stopped containers. Run prune only when you are sure they hold no data you need. Volume prune is a different command and can do more damage. Do not run it in this chapter. Look at the list first.

## Practice Questions

1. What is the difference between an image and a container?

:::answer
**Answer:** An image is a read-only template. A container is a running or stopped instance of it, with a writable layer.

1. An image does not have a running process.
2. docker images lists images, not apps.
3. docker run creates a container.
4. Many containers can come from one image.

**Edges:** A tag can be a moving label. A digest locks the content.
:::

2. How is a container different from a VM?

:::answer
**Answer:** A container shares the host kernel. A VM has its own kernel inside.

1. Namespaces separate the view.
2. cgroups can set limits.
3. uname inside a container shows the host kernel.
4. This is not hardware virtualization.

**Edges:** A Linux container and a Windows container are not the same kernel story.
:::

3. What is the difference between docker ps and docker ps -a?

:::answer
**Answer:** ps shows only running containers. ps -a also shows stopped containers.

1. A stopped container stays on disk.
2. --rm removes it on exit.
3. The name stays busy until rm.
4. The exit code is the process status.

**Edges:** docker start is the old container. New image content needs a new run.
:::

4. In -p 8080:80, which port is the host port?

:::answer
**Answer:** The left side, 8080, is the host. The right side, 80, is the container.

1. The browser opens the host port.
2. EXPOSE does not publish.
3. Without -p, the laptop port does not open.
4. docker port shows the mapping.

**Edges:** Inside the container, localhost is not the host. It is the container itself.
:::

5. Why does a container exit immediately?

:::answer
**Answer:** Its main process ended. The container stays alive with that process.

1. This is not a pull failure.
2. ps -a shows the exit code.
3. logs shows stdout.
4. The app should run in the foreground.

**Edges:** A script that echoes and exits does not keep the container alive.
:::

6. Why do you not put a secret in an image layer?

:::answer
**Answer:** The layer can go to a registry, and a later delete line does not erase the old layer.

1. Pass the secret at runtime.
2. Call a demo value demo.
3. A private key does not belong in the image.
4. A file outside the build context is not copied.

**Edges:** A host absolute path ties the image to one machine.
:::

## Assignment

If Docker is installed, pull nginx:1.27 and run it with docker run --name web --rm -p 8080:80. See the container in docker ps and check host port 8080 with curl. Stop it and confirm with docker ps -a that --rm left no container. Then, without --rm, run a tiny container that exits at once, write the exit code, and rm it. If Docker is not installed, write the difference between an image and a container in your own words, and label the left and right of -p. Do not write a company registry URL or a secret.

## Q&A

:::qa
Define an image.
---
An image is a read-only template: file layers and start config. It is not a running process. A name and tag, such as nginx:1.27, or a digest, identify it. A tag can move. A digest locks the content.

docker images shows the local cache. docker pull brings layers from a registry. Many containers can come from one image. Do not bake a secret into an image, because an old layer can remain in the history.
:::

:::qa
Define a container.
---
A container is an instance of an image, running or stopped. It has a writable layer, its own main process, and by default its own network namespace. When the main process ends, the container exits.

docker run starts it. docker stop sends a signal. docker rm removes the container and its writable layer. --rm removes it on exit. docker start is the old container, not new image content.
:::

:::qa
What is the difference between a container and a VM?
---
A VM runs its own kernel. A container shares the host kernel. Namespaces separate the view of process, network, and filesystem. cgroups limit CPU and memory.

That is why a container is lighter and depends on the host kernel. A Linux image wants a Linux host. uname inside the container shows the host kernel. In an interview, say process isolation, not hardware virtualization.
:::

:::qa
What is the difference between -p and EXPOSE?
---
EXPOSE is Dockerfile metadata. It does not open a port on the host. -p 8080:80 maps host 8080 to container 80. Left is the host. Right is the container.

Without a publish, the container can listen on its own network, but the laptop localhost does not show that port. docker port shows the mapping. Inside the container, localhost is not the host.
:::

:::qa
Why does a stopped container fill the disk?
---
Stop halts the process. It does not delete the writable layer. docker ps hides it. docker ps -a shows Exited. rm or --rm removes the layer.

The name stays taken too. prune only when you do not need the data. Volume prune is different and can delete data. Look at the list first. A new image does not slide into the old container by itself.
:::

:::qa
What is the first check when a container stops at once?
---
Look at the exit code with ps -a and read the logs. The main process probably ended. The pull can still have succeeded. The app did not stay in the foreground, or the command was wrong.

A script that echoes and exits does not save the container. nginx stays because it stays in the foreground. Read the logs before you signal. Do not paste a company incident log here.
:::

