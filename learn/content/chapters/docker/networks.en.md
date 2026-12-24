---
title: "Networks"
slug: networks
section: docker
description: "On a user-defined bridge, containers find each other by name. Publishing is a separate path for the host."
tags: ["docker", "network", "dns"]
code: none
template: concept
---

## Why it matters

If you connect two containers using `localhost`, each container ends up talking to itself instead of the other, and your app fails to connect. In interviews, you will be asked about user-defined bridges, port publishing, and why copying container IPs is a mistake. Where you'll see this in a real job is publishing the web service on loopback while keeping the database reachable only by service name. Knowing the difference between "could not resolve host," "connection refused," and a timeout helps you diagnose three distinct network faults. This chapter explains container DNS and port publishing.

## Definition

A Docker network places containers on a shared virtual bridge and assigns them addresses. The English term is user-defined bridge when you create one with `docker network create`. On that network, each container's `--name` acts as a DNS name, so a container named `api` can be reached at `http://api:8080` from another container on the same network—using the container's internal port, not the host port.

For example, you run `docker network create demo-net` and pass `--network demo-net` to both `docker run` commands. Your laptop does not resolve those internal names; your laptop reaches containers through `-p`.

## How it works

### The default bridge and a user-defined one

Every container gets its own network namespace by default, where `localhost` refers strictly to that single container rather than any sibling container. The legacy default `bridge` network does not provide automatic DNS resolution by container name (older tutorials used `--link`, which is deprecated), so always create a user-defined network instead. Running `docker network create demo-net` creates a bridge, and attaching both containers with `--network demo-net` lets `web` reach `api` by name whenever `api` is listening. Never hardcode a container's IP in config, because IPs change whenever a container is recreated, whereas the name stays stable.

Without `--name`, Docker assigns a random name, so always set an explicit, unique `--name` on that network. Remember that internal DNS works only inside `demo-net`—your laptop cannot resolve `http://api:8080`, so do not share one URL between container-to-container calls and host browser calls. `docker network ls` lists all networks, showing both the default `bridge` and your `demo-net`.

Running `curl http://localhost:8080` inside `web` queries `web` itself; to call `api`, use `http://api:8080` on the port `api` listens on internally, not the host side of `-p` (in `-p 8080:80`, host `8080` maps to container `80`). A host test such as `curl http://127.0.0.1:8080` goes through the published host mapping, whereas `docker exec` tests from inside the network, and the two fail for very different reasons.

### Publish, host, and none

Passing `-p 8080:80` binds port `8080` on all host interfaces (`0.0.0.0`), meaning other machines on your local network could reach it unless blocked. Using `-p 127.0.0.1:8080:80` binds only to your machine's loopback interface, which is much safer for local demos. Publishing only works if the process inside the container listens on `0.0.0.0`—if the app binds to `127.0.0.1` inside the container, external requests arriving via `-p` will fail because they enter through the container's network interface, not its loopback.

With `--network host`, the container shares the host's network stack directly instead of getting its own IP, so `-p` has no effect, two containers cannot bind the same port, and network isolation is dropped (note that on Docker Desktop this behaves differently than on Linux Engine because of the underlying VM). Use `--network host` only when you intentionally want to drop isolation, and use `--network none` for batch jobs that need no network at all.

An internal network keeps the database unexposed to the host: `api` reaches it by name, while your laptop cannot connect directly. Publish only the web container, and avoid putting `-p` on a database unless you temporarily need to inspect it on `127.0.0.1` (never on `0.0.0.0` with a `demo` password).

### Three errors and an unstable IP

`docker network inspect demo-net` lists every container attached to that network. If `api` is missing, you can attach it with `docker network connect demo-net api`, though passing `--network` in your `docker run` script is cleaner. Never copy an IP from `inspect` into your config.

Three common errors point to three different causes: "Could not resolve host" means the name is not on this network; "Connection refused" means the name resolved, but nothing is listening on that port; and a timeout means there is no route or the network is misconfigured. Always note whether you ran the test inside a container or on the host.

Copying an IP from `inspect` breaks as soon as the container is recreated with a new IP. Instead, pass `API_BASE=http://api:8080` at runtime via `-e`—baking an IP into the image creates two bugs at once (an address in an image layer, and an unstable one). Even a restart policy does not guarantee a stable IP across recreates; the container name is the stable identifier. Remove `demo-net` with `docker network rm` only after all containers are detached, and never remove the default `bridge`.

| | User-defined bridge | Default bridge |
| --- | --- | --- |
| What it is | Your network, with DNS by name | Docker's old shared bridge |
| Syntax | `docker network create demo-net` and `--network demo-net` | `docker run` with no `--network` |
| When to use | Two containers should find each other by name | One container, and you do not need a name |
| Speed or memory | DNS looks up the name, and the IP can change on recreate | The name does not resolve, so you would have to remember an IP |
| Common pitfall | Opening that name from the laptop | Treating `--link` as the current style |

Pick a user-defined bridge when two containers talk, because the name stays and the IP can change when the container is recreated.

## Example

Both containers are on the same user-defined network. `api` has no host publish. IPs are omitted here, because they are not stable.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

```output
demo-net
web
api
```

This curl runs inside the `web` container. `localhost` would be wrong here. The name `api` is right. 

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

```output
200
```

The first block creates the network and two names. `200` is an example status for the inside name.

Try it yourself. Why are resolve failure, refused, and timeout different?

:::answer
Could not resolve host means the name is not on this network. Connection refused means the name resolved and nothing is listening on the port. A timeout means no answer came back. A curl on the host sees the published port. `docker exec` sees the name inside.
:::

## Common mistakes

- Treating `localhost` inside a container as the other container. It is itself. Call the other one by name.
- Expecting DNS by name on the default bridge. The name resolves on a user-defined network. `--link` is legacy.
- Copying an IP from inspect into config. The IP can change on recreate. Keep `http://api:8080` in the environment.
- Publishing a database on `0.0.0.0`. Do not put a demo password on a public port. Give the web container a loopback `-p`.
- Binding the app to `127.0.0.1` inside the container. Publish arrives on the outside interface. Listen on `0.0.0.0` inside.

## Summary

- **Name.** On a user-defined bridge the container name is the DNS name. The IP can change on recreate.
- **localhost.** Inside a container it is that container. Call the other container by name and by the inside port.
- **Publish.** `-p` is the host socket. Loopback is tighter for a demo. The laptop does not know the network's names.
- **Errors.** A resolve failure means no name. Refused means no listener. A timeout means no path.
- **Edge.** Publish the web container. Leave the database unpublished. Host network drops isolation.

The next chapter, Compose, covers one YAML file for many containers, a network, and `depends_on`.

## Practice

1. Why does `http://localhost:8080` inside `web` miss `api`?

:::answer
`localhost` means the container where curl ran. `api` is in a separate network namespace. The URL should be `http://api:8080`, on the port `api` listens on inside. That is not the left side of `-p`. Both need the same user-defined network and a `--name`. The laptop does not receive that name. The laptop uses the published port.
:::

2. Why do you leave the database unpublished?

:::answer
`api` should see the database by name, such as `db:5432`. The laptop and the Wi-Fi should not. A password of `demo` on a public port is a risk. Give `-p` only to the web container, on loopback. If you need one look from the host, publish temporarily on `127.0.0.1`. This is local safety. The `none` network also cuts off a container that only reads files.
:::

## Interview Q&A

:::qa
How is a user-defined bridge different from the default bridge?
---
On a user-defined bridge the container name becomes a DNS name. `docker network create demo-net` creates the network. `--name` sets that name. On the default bridge the name does not resolve. `--link` is legacy.

The IP can change on recreate, so do not write an IP in config. DNS exists only inside that network. The laptop does not know those names. It needs `-p`.
:::

:::qa
Why is the published port different from the inside call?
---
`-p 127.0.0.1:8080:80` joins the host loopback `8080` to container `80`. Another container calls `http://web:80`, not `8080`, when `80` is the inside port. Publish is the host socket. The name is an address between containers.

A `-p` without an IP can open more interfaces. The app should listen on `0.0.0.0` inside the container. A bind to `127.0.0.1` inside makes publish blind from the outside.
:::

:::qa
What is the difference between could not resolve host and connection refused?
---
Could not resolve host means the name is not on this network. The container is on another network, or the name is wrong. Connection refused means the name resolved and nothing is listening on that port. A timeout means no answer came back.

On the host these messages are about the published port. Inside `docker exec` they are about the name. Write down where the test ran. Copying an IP does not make these errors stable.
:::

:::qa
When do you skip the host network?
---
When you want to keep isolation. `--network host` gives the container the host's ports. `-p` becomes useless. Two containers cannot listen on the same port. On the Linux Engine this is direct. On Docker Desktop the behavior can differ.

Everyday work is a user-defined bridge. `none` is for a job that needs no network, such as converting files. Leave the database unpublished. Publish the web container on loopback.
:::
