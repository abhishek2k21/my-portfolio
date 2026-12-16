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

Join two containers through `localhost` and each one asks itself, not the other, and the app fails on the connection. An interviewer asks about a user-defined bridge, publish, and the mistake of copying an IP. Where you'll see this in a real job is the web published on loopback and the database left reachable only by name. Could not resolve host, connection refused, and timeout are three different faults. This chapter is that DNS and that publish.

## Definition

A Docker network places containers on a bridge and gives them addresses. The English term is user-defined bridge when you create it with `docker network create`. On that network the container's `--name` becomes a DNS name. A container named `api` is reached as `http://api:8080` from another container, when both are on the same network. That is not the host port. That is a name between containers.

A tiny example: `docker network create demo-net`, then `--network demo-net` on both `docker run` lines. The laptop does not know those names. The laptop needs `-p`.

## How it works

### The default bridge and a user-defined one

Each container gets its own network namespace by default. Inside it, `localhost` is only that container. Another container is not reached through `localhost`. The old default bridge does not give DNS by name. Old tutorials used `--link`. That is legacy. In new code use a user-defined network. `docker network create demo-net` creates a bridge. Give both containers `--network demo-net`. Then the name `api` works from inside `web`, when `api` is listening. Do not memorize the IP. The IP can change when the container is recreated. The name stays. Do not write an IP in config. Write the name.

Without `--name` the DNS name is random, so set a name. The name must be unique on that network. Two containers with the same `--name` error. DNS exists only inside that network. Your laptop does not know the names on `demo-net`, so do not use one URL for both a container and the host. `docker network ls` lists every network. The default named `bridge` is separate from `demo-net`.

`curl http://localhost:8080` inside `web` asks `web` itself. If `api` is another container, the URL should be `http://api:8080`, on the port `api` listens on inside. That port is not the host side of `-p`. `-p 8080:80` means host `8080` and container `80`. A container calls another container on the inside port. A test from the host, `curl http://127.0.0.1:8080`, uses the published mapping. `docker exec` is the inside test. A curl on the laptop is the outside test. The two fail for different reasons.

### Publish, host, and none

`-p 8080:80` can open `8080` on many interfaces. Other machines on the laptop's network can arrive if nothing blocks them. `-p 127.0.0.1:8080:80` opens only that machine's loopback. Loopback is safer for a demo. Publish works only when something inside the container is listening on that port. If the process binds `127.0.0.1` inside the container, publish looks broken from outside, because publish arrives on the container's interface, not on its `localhost`. The app should listen on `0.0.0.0` inside the container. That is the same idea as an earlier network chapter, now inside a separate namespace.

`--network host` does not give the container its own IP. It shares the host's ports. `-p` means nothing. Two containers cannot listen on the same port. Isolation is weaker. This is true on the Linux Docker Engine. Docker Desktop can differ, because it runs through a VM. In an interview, say host network only when you mean to drop isolation. `none` is for a container that needs no network, such as a batch job that only reads files.

An internal network does not open to the outside. Put the database there: `api` sees it by name, and the laptop does not. Publish only the web container. Do not put `-p` on the database, unless you need one look from the host. Then publish on `127.0.0.1`, not on `0.0.0.0`. Do not leave a demo password on a public port. This is local safety.

### Three errors and an unstable IP

`docker network inspect demo-net` lists the containers. If `api` is missing from the list, it is not on the network. `docker network connect demo-net api` can attach it later. Writing `--network` on the new run is clearer, so a script does not forget. Do not copy an IP from inspect into config.

Could not resolve host means the name is not on this network. Connection refused means the name resolved and nothing is listening on that port. A timeout means there is no path, or the network is wrong. Those three messages differ. Write down where the test ran: inside, or on the host.

People copy an IP from inspect into config. On the next start the IP changes and the app breaks. Keep env `API_BASE=http://api:8080`. That name travels with the network. Baking an IP into the image is two mistakes at once: an address in a layer, and an unstable address. Use runtime `-e`. A restart policy can start the container again after a crash. It does not make the IP stable. The name is the stable identifier. The IP is not.

Remove `demo-net` only when no container is attached. Do not remove the default `bridge`. No company subnet is invented here.

| | User-defined bridge | Default bridge |
| --- | --- | --- |
| What it is | Your network, with DNS by name | Docker's old shared bridge |
| Syntax | `docker network create demo-net` and `--network demo-net` | `docker run` with no `--network` |
| When to use | Two containers should find each other by name | One container, and you do not need a name |
| Speed or memory | DNS looks up the name, and the IP can change on recreate | The name does not resolve, so you would have to remember an IP |
| Common pitfall | Opening that name from the laptop | Treating `--link` as the current style |

Pick a user-defined bridge when two containers talk, because the name stays and the IP can change when the container is recreated.

## Example

Both containers are on the same user-defined network. `api` has no host publish. IPs are omitted here, because they are not stable. The text below is example output, not a live server.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

The text below is example output, not a live server.

```output
demo-net
web
api
```

This curl runs inside the `web` container. `localhost` would be wrong here. The name `api` is right. The text below is example output, not a live server.

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

The text below is example output, not a live server.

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
