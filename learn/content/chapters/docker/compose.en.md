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

Running three separate `docker run` commands often leaves containers on different networks or with a forgotten volume, turning your next startup into a half-working stack. In interviews, you will be asked why `depends_on` does not mean a service is ready. Where you'll see this in a real job is a single `compose.yaml` that brings up web, api, and a database together as one project and tears them down cleanly with `down`. Remember that `service_started` only means the process started, while `service_healthy` requires an explicit check. This chapter covers that file structure and startup order.

## Definition

Compose is a YAML file that defines and runs multiple containers as a single project. The English term is Compose. Each service specifies an image or a build context along with its ports, environment variables, volumes, and networks. Running `docker compose up` reads that file and creates the network, volumes, and containers, while `docker compose down` stops and removes the containers and the file's network (the older `docker-compose` with a hyphen was v1, whereas today `docker compose` is a built-in plugin of the Docker CLI).

For example, you can define a `web` service with `image: nginx:1.27` and `"127.0.0.1:8080:80"` under `ports`. Compose manages a stack on one host; it is not a multi-machine scheduler.

## How it works

### Services, names, and the project

Under `services`, keys like `web` and `api` act as service names, and Compose creates containers from them with a project prefix. Those names automatically resolve via DNS on the project's network, so `api` can reach `web` by name. `image: nginx:1.27` pulls the image if it is missing locally, while `build: .` builds from a Dockerfile in the current directory (a service can even specify both). Here, `api` uses `image: demo-api:1`, assuming the image was already built—the YAML file itself does not run a compiler, and this page does not run `up`.

`ports` defines host port mappings, and quoting `"127.0.0.1:8080:80"` avoids YAML colon parsing issues while binding safely to loopback. `environment` sets runtime environment variables that override any `ENV` baked into the image; `APP_MODE: demo` is harmless, but never put real passwords in `compose.yaml` (store them in a gitignored `.env` file instead). Top-level `networks: shop` declares a network that Compose creates automatically during `up`, so you do not need to run `docker network create` manually. Keep `compose.yaml` in Git, never the built image.

Compose prefixes all resource names with the project name, which defaults to the folder name—meaning two folders with the same name can overwrite each other's containers. Pass `-p demo` to set an explicit prefix when needed, and expect to see that prefix in `docker ps`.

### Why depends_on is not ready

`depends_on` controls startup order, not readiness. `condition: service_started` only waits until the other container has started, not until the process inside is actually listening on its port. For a database or dependency that takes time to initialize, add a `healthcheck` (a test command, interval, and retries) and pair it with `condition: service_healthy`. Exit code `0` from the test command marks the container healthy, while repeated non-zero exits mark it unhealthy; without a `healthcheck` command, `service_healthy` never triggers. Even with a healthcheck, apps should still include connection retry logic to handle brief startup gaps.

Never create a dependency cycle where `web` depends on `api` and `api` depends on `web`, because startup can stall—dependencies must form a one-way graph, and mutual dependencies should rely on retries instead. (In our example, `api` depends on `web` only to illustrate ordering; in a real backend, `api` normally depends on the database.) Verify the port manually with `curl` before adding a healthcheck, and avoid overly tight intervals that waste CPU.

Running `docker compose config` prints the final resolved YAML before you run `up`, and the order of `-f` flags determines which override file wins. A local dev override can keep ports bound to loopback while keeping secrets out of the base file (the example below avoids `${}` variable substitution so the YAML parses directly).

### up, down, and one host

Running `docker compose up` in the foreground streams logs to your terminal until Ctrl-C stops the stack, while `docker compose up -d` runs it in the background. From there, `docker compose ps` checks status, `docker compose logs api` shows logs for `api` alone, and `-f` follows new output (Ctrl-C on `logs -f` detaches without stopping containers). `docker compose down` stops and removes containers along with the network, leaving volumes intact unless you pass `-v`. Re-running `up` reuses containers whose config hasn't changed and recreates any that changed.

`docker compose pull` fetches newer images without touching already-running containers—you must run `up -d` afterward to recreate them on the new image. For one-off tasks like running a database migration, use `docker compose run` instead of `up`.

If `up` complains that a port is already allocated, another project is using that mapping; check `docker ps`. Because Compose targets a single Docker host, it does not provide rolling updates or multi-node scheduling—if someone mentions production, first clarify whether they mean one host or multiple nodes (pods and nodes belong to Kubernetes in the next course).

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

The `depends_on` list here is start order, like `service_started`. Healthy needs a separate `healthcheck`.

```bash compose-up.sh
docker compose up -d
```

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
