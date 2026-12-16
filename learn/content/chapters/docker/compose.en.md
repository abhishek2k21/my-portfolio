---
title: "Compose"
slug: compose
section: docker
description: "Compose starts many containers, a network, and a volume from one YAML file. depends_on does not wait until ready."
tags: ["docker", "compose", "yaml"]
code: none
template: concept
---

## Why it matters

Three separate `docker run` lines leave a different network and a forgotten volume, and the next start is a half stack. An interviewer asks why `depends_on` is not ready. Where you'll see this in a real job is one `compose.yaml` that brings up web, api, and a database as one project and removes them together with `down`. `service_started` is only process start, and healthy is a separate check. This chapter is that file and that order.

## Definition

Compose is a YAML file that runs many containers as one project. The English term is Compose. Each service is an image or a build, with ports, env, volumes, and networks. `docker compose up` reads the file and creates the network, the volume, and the containers. `docker compose down` removes the containers and the file's network. The old command `docker-compose`, with a hyphen, was the v1 tool. Today's command is `docker compose`, a plugin of the Docker CLI.

A tiny example: service `web` with `image: nginx:1.27` and `"127.0.0.1:8080:80"` under `ports`. This is a stack on one host. It is not a scheduler for many machines.

## How it works

### Services, names, and the project

Under `services` the keys `web` and `api` are the names. Compose creates containers from those names, with a project prefix. On the project's network those names resolve. From inside `api`, the name `web` works. `image: nginx:1.27` pulls if it is not local. Use `build: .` when the Dockerfile is in that folder. One service can have both an image and a build. The sample `api` uses `image: demo-api:1`, so the build is assumed to exist already. The file itself does not run a compiler. This page does not run `up`.

`ports` is the host mapping. The quotes in `"127.0.0.1:8080:80"` keep the colon safe and keep the demo on loopback. `environment` is runtime env. Treat it as an override of image `ENV`. `APP_MODE: demo` is not a secret. Do not put a real password in this file. A `.env` file can hold passwords, and it belongs in gitignore. Top-level `networks: shop` declares the network. Compose creates it with the project. You do not have to run `docker network create` yourself. `up` will. Keep the file in git. Do not keep the image there.

Compose prefixes resources with the project name. Two folders with the same project name can overwrite each other. `-p demo` sets the prefix. Locally the folder name is often enough. That prefix shows up in `docker ps`. The sample output is simplified. Your exact suffix can differ by version.

### Why depends_on is not ready

`depends_on` is start order, not health. `condition: service_started` means the other container has started. Whether the process is listening is a separate question. For a database write a `healthcheck`: a test command, an interval, and retries. Then `condition: service_healthy`. Without a test, healthy never happens. Exit `0` from the test is healthy. Non-zero across the retries is unhealthy. The image must contain that test command. Many apps still need their own connection retry, because a short gap can remain after ready. Do not treat Compose as a full replacement for readiness. A healthcheck is one signal. The app's retry is the second.

Do not make a cycle: `web` depends on `api` and `api` depends on `web`. The start can stall. The order should run one way. If both truly need each other, use a retry, not a cycle. In the sample, `api` depends on `web` only to show the order. In a real app, `api` usually depends on the database, not on the web container. Write the file like your graph. A tight interval spends CPU. Confirm the port with a manual curl first, then add a healthcheck.

`docker compose config` shows the resolved YAML before up. The order of `-f` decides the override. A dev file can keep ports local. Take secrets out of the base file. The YAML that `config` prints is the plan. The sample avoids `${}` so the file parses directly.

### up, down, and one host

`docker compose up` without `-d` shows logs in the terminal, and Ctrl-C stops it. `-d` leaves it in the background. Then `docker compose ps` shows status. `docker compose logs api` is only `api`. `-f` follows. Ctrl-C on a follow does not stop the container. `down` stops and removes the containers and removes the file's network. The volume stays until you pass `-v`. A second `up` reuses existing containers when the config is the same. A changed config recreates them.

`docker compose pull` updates images, not the containers that are already running. Then `up -d` can recreate them from the new image. Pull alone does not change the process. The rule is the same: a new image, a new container. `compose run` is a one-off container. The everyday start is `up`, not `run`. Use `run` when you want one command once, such as a migration.

If the port is busy, another project holds the same mapping. Look with `ps`. Compose runs on one Docker host. A rolling update and a scheduler for many machines are not here. If someone says production, ask first whether it is one node or many. For a single host this file is enough. A pod and a node are the next course. Their code is not in this chapter.

| | `service_started` | `service_healthy` |
| --- | --- | --- |
| What it is | The container process has started | The healthcheck test has passed |
| Syntax | `condition: service_started` | `condition: service_healthy` plus a `healthcheck` |
| When to use | Order is enough, and the app retries itself | A wait, such as a database, where the port must be ready |
| Speed or memory | Moves on at once | The interval and the retries spend CPU |
| Common pitfall | Calling it ready | Healthy never happens without a test command |

Pick `service_healthy` when the next process should wait for a port, because `service_started` only says the process has started.

## Example

`web` is published on loopback. `api` has no host port. `APP_MODE` is demo. There is no secret in this file.

```yaml compose.yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "127.0.0.1:8080:80"
    networks:
      - shop
  api:
    image: demo-api:1
    environment:
      APP_MODE: demo
    depends_on:
      - web
    networks:
      - shop
networks:
  shop:
```

The `depends_on` list here is start order, like `service_started`. Healthy needs a separate `healthcheck`. The text below is example output, not a live server.

```bash compose-up.sh
docker compose up -d
```

The text below is example output, not a live server.

```output
Network shop created
Container web started
Container api started
```

The YAML shows two services and one network. The output lines are examples. This page does not start the stack. Your name can differ once the project prefix is added.

Try it yourself. Why is `depends_on` not ready, and why does `down` leave the volume?

:::answer
The list form only says the `web` container starts first. Whether the port is listening is what a healthcheck reports. `down` removes containers and the network. It deletes the volume only when `-v` is set. Without `-v` the data stays.
:::

## Common mistakes

- Treating `depends_on` as ready. `service_started` is process start. A port needs a healthcheck.
- Building a cycle. If both services depend on each other, the start can stall. Use a retry.
- Pulling and thinking the running container changed. A new image needs `up -d` to recreate.
- Giving two folders the same project name. They become one project and can overwrite each other.
- Treating Compose as a scheduler for many machines. This file is one Docker host.

## Summary

- **File.** Services keep image, ports, env, and network in one YAML. `up` creates what is missing.
- **Name.** A service name resolves on the project network. `docker ps` shows the project prefix.
- **depends_on.** It is start order. `service_healthy` waits only when a healthcheck exists.
- **Commands.** `up -d` is background. `logs` takes the service name. `down` deletes a volume only with `-v`.
- **Host.** This is a stack on one machine. A new image does not slide into the old container by itself.

The next chapter, Multi-stage Builds, covers a build stage and a final JRE.

## Practice

1. Why can `api` get connection refused right after `web` starts?

:::answer
The `depends_on` list only says the `web` container has started. Whether nginx is listening is what a healthcheck reports. Without a test, `service_healthy` never happens. The app still needs a retry. Read `docker compose logs web` first. Then check the host port with curl. Refused means there is no listener yet.
:::

2. Why does the old container still show the old image after `docker compose pull`?

:::answer
`pull` updates the local image. A running container stays on the image it had at create time. `docker compose up -d` recreates when the config or the image changed. Pull alone does not change the process. Look at the image id with `ps`. A volume survives `down` without `-v`, so a recreate does not delete data when a volume is attached.
:::

## Interview Q&A

:::qa
What is a service in a Compose file?
---
A service is the description of a container: image or build, ports, env, networks. The name can be DNS on the project network. Compose creates resources with a project prefix. `up` creates what is missing.

`down` removes containers and the network. The volume stays until you pass `-v`. This is a tool for one host. It is not a scheduler for many nodes. The file is in git. The image is not.
:::

:::qa
Why should you not call `depends_on` ready?
---
`service_started` only means the container process has started. Whether it is listening is what a healthcheck reports. `service_healthy` waits for that check. Without a test, healthy never happens. Exit `0` from the test is healthy.

The app still needs a retry. Do not build a cycle. A tight interval spends CPU. Curl by hand first, then add a healthcheck. The sample list shows order, not ready.
:::

:::qa
What do you look at after `docker compose up -d`?
---
`docker compose ps` shows status. `logs` takes the service name and shows output. `-f` follows. Ctrl-C on a follow does not stop the container. Without `-d`, up keeps logs in the terminal and Ctrl-C stops it.

If the port is busy, another project holds the same mapping. The project name prefix shows up in `docker ps`. Two folders with the same name can become one project. `-p` sets a different prefix.
:::

:::qa
Why is Compose not Kubernetes?
---
It runs on one Docker host. It is not a scheduler for many machines. A rolling update is not here. A pod and a node are the next course. For a single host this file is enough.

`pull` fetches the image. `up -d` can recreate the container from the new image. Pull alone does not change the running process. If someone says production, ask first whether it is one node or many.
:::
