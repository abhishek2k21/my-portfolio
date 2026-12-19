---
title: "Ports and sockets"
slug: ports-and-sockets
section: cs-fundamentals
description: "An IP address identifies a host and a port identifies a service on that host. Every active TCP connection is uniquely identified by its 4-tuple socket pair."
tags: [port, socket, listen, ephemeral]
template: concept
code: none
---

## Why it matters

When Nginx (port 443), PostgreSQL (port 5432), and a Java backend (port 8080) run on the same Linux host, the OS uses ports to deliver every incoming packet to the right process. When production throws `Address already in use` or `Too many open files`, the root cause lies in listening sockets, ephemeral port exhaustion, or file descriptor limits. Interviewers regularly test `listen()` vs `accept()`, 4-tuple uniqueness, and reading `ss -tulnp`.

## Definition

A **port** is a 16-bit unsigned integer (`0` to `65535`) that identifies a specific service or endpoint on a host. A **socket** is an OS kernel communication endpoint (backed by a file descriptor) that binds an IP address, port, and transport protocol together; an active TCP connection is uniquely identified by its **4-tuple** `(source_ip, source_port, dest_ip, dest_port)`.

Think of an apartment building: the street address is the **IP**, and each apartment number is the **port**. When a courier (TCP packet) arrives at the building, the apartment number routes it to the right household (process), and two callers contacting the same apartment stay separate because their return addresses (client IP + ephemeral port) differ.

## How it works

### Port Ranges and Ephemeral Ports

The 16-bit port space is divided into three ranges:
- **Well-known ports (`0–1023`):** Reserved for standard services such as `22` (SSH), `53` (DNS), `80` (HTTP), and `443` (HTTPS). Binding these on Linux requires root or `CAP_NET_BIND_SERVICE`.
- **Registered ports (`1024–49151`):** Commonly used by databases and application servers, such as `3306` (MySQL), `5432` (PostgreSQL), `6379` (Redis), and `8080` (HTTP alt).
- **Dynamic / Ephemeral ports (`49152–65535`, Linux default `32768–60999`):** Automatically assigned by the OS as the source port for outgoing client connections.

### Server Socket Lifecycle: bind, listen, accept

A TCP server starts with four syscalls: `socket()` creates a kernel socket object, `bind(0.0.0.0:443)` attaches it to a local IP and port, `listen()` turns it into a **listening socket** with kernel SYN and Accept queues, and `accept()` pulls a completed 3-way handshake from the queue and returns a new **connected socket** (a new file descriptor).

Crucially, a single server on port `443` can serve 50,000+ concurrent clients at once. Why? Because the listening socket only accepts incoming handshakes, while each client gets its own connected socket identified by a distinct **4-tuple** `(client_ip, client_port, server_ip, 443)`. The real ceiling is file descriptors (`ulimit -n`), RAM, and CPU — not the port number.

Inside the kernel, `listen(fd, backlog)` manages two queues: the **SYN queue** for half-open connections awaiting the final `ACK`, and the **Accept queue** for completed 3-way handshakes waiting for the application to call `accept()`. If the application's event loop or worker threads fall behind, the Accept queue fills up and new client connections start timing out or receiving `RST` packets even though the process is still alive.

:::diagram
title: Server socket lifecycle and 4-tuple connection
caption: The listening socket waits on port 443 while accept() creates a dedicated 4-tuple connected socket per client.
lane: socket() + bind(:443) | listen() (SYN & Accept Queue) | accept() -> Connected FD | 4-Tuple (ClientIP:51515 -> ServerIP:443)
:::

### Listening Socket vs Connected Socket

| Aspect | Listening Socket | Connected (Accepted) Socket |
| --- | --- | --- |
| Kernel state | `LISTEN` | `ESTABLISHED` (later `CLOSE_WAIT` / `TIME_WAIT`) |
| Tuple identity | Local IP + Local Port (`0.0.0.0:443`) | Full 4-tuple (`srcIP:srcPort -> dstIP:dstPort`) |
| Purpose | Accepts incoming TCP 3-way handshakes | Reads and writes actual application bytes |
| Count per service | Usually 1 per bound port | 1 per active client connection |
| `ss` flag | Shown with `ss -l` (`LISTEN`) | Shown with `ss -t` (`ESTAB`) |

## Example

On Linux, `ss -tulnp` lists all listening TCP/UDP ports and their owning processes, while `ss -tanp` inspects active `ESTAB` 4-tuple connections.

```sh
ss -tulnp | head -n 6
```

```output
Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0      4096   0.0.0.0:443         0.0.0.0:*         users:(("nginx",pid=912,fd=6))
tcp   LISTEN 0      128    127.0.0.1:5432      0.0.0.0:*         users:(("postgres",pid=2104,fd=5))
tcp   LISTEN 0      1024   0.0.0.0:8080        0.0.0.0:*         users:(("java",pid=1842,fd=42))
udp   UNCONN 0      0      127.0.0.53%lo:53    0.0.0.0:*         users:(("systemd-resolve",pid=510,fd=13))
```

Notice three key details in this output: `nginx` listens on `0.0.0.0:443` with `Send-Q=4096` (its accept backlog limit). `postgres` is bound to `127.0.0.1:5432`, meaning it accepts connections only from localhost, never from external hosts. And `java` (`pid=1842`) listens on port `8080` via `fd=42`; each incoming client handshake produces a new `fd` in `ESTAB` state.

## Common mistakes

- Thinking a server on port `443` can serve only one client at a time. Thousands of clients can connect to port `443` simultaneously because each connection is distinguished by its full 4-tuple `(srcIP, srcPort, dstIP, dstPort)`.
- Confusing `0.0.0.0:8080` with `127.0.0.1:8080`. Binding `127.0.0.1` accepts traffic only from the local loopback interface; external clients or load balancers require binding `0.0.0.0` (all interfaces) or the host's routable IP.
- Assuming `Address already in use` always means another process is running. Leftover `TIME_WAIT` sockets after a restart can block `bind()` if `SO_REUSEADDR` is not enabled.
- Ignoring ephemeral port exhaustion on proxies or load generators: opening and closing tens of thousands of short-lived connections from one source IP to one `dstIP:dstPort` can exhaust local ephemeral ports (`32768–60999`) sitting in `TIME_WAIT`.

## Summary

- **Port vs Socket.** A port is a 16-bit service number (`0–65535`); a socket is a kernel endpoint (file descriptor) combining IP, port, and protocol.
- **4-tuple uniqueness.** Every TCP connection is identified by `(srcIP, srcPort, dstIP, dstPort)`, allowing hundreds of thousands of concurrent clients on port `443`.
- **Server lifecycle.** A server runs `socket() -> bind() -> listen() -> accept()`, where `accept()` returns a fresh connected FD per client.
- **Bind address matters.** `127.0.0.1` restricts access to localhost, whereas `0.0.0.0` listens across all network interfaces.
- **Linux inspection.** `ss -tulnp` immediately reveals listening ports, accept backlog (`Send-Q`), bind IP, and owning `pid`/`fd`.

## Practice

1. Two different clients (`192.0.2.10` and `192.0.2.11`) connect to your server `203.0.113.10:443` at the same time, and both happen to pick ephemeral source port `51515`. Will the server hit a socket collision? Why or why not?

:::answer
No collision occurs. The first client's 4-tuple is `(192.0.2.10, 51515, 203.0.113.10, 443)` and the second's is `(192.0.2.11, 51515, 203.0.113.10, 443)`. Because the source IP addresses differ, both 4-tuples are unique and the kernel routes them to separate connected sockets.
:::

2. You start a web server inside a Docker container bound to `127.0.0.1:8080` and publish `-p 8080:8080`, yet `curl localhost:8080` from the host fails. What will `ss -tulnp` show inside the container, and how do you fix it?

:::answer
`ss -tulnp` will show the server listening only on `127.0.0.1:8080` (the container's internal loopback), so forwarded traffic arriving on the container's `eth0` interface is rejected. Binding the server to `0.0.0.0:8080` fixes the issue immediately.
:::

## Interview Q&A

:::qa
How does a web server on a single port 443 handle thousands of concurrent users?
---
Port `443` is only the local port of the passive listening socket. For each incoming client handshake, `accept()` returns a separate connected socket file descriptor identified by the full 4-tuple `(clientIP, clientPort, serverIP, 443)`. As long as 4-tuples are unique and file descriptors (`ulimit -n`) are available, thousands of connections share port `443`.
:::

:::qa
What is the difference between `listen()` and `accept()`?
---
`listen()` converts a bound socket into a passive listening socket and allocates the kernel SYN and Accept queues for incoming handshakes. `accept()` dequeues one completed TCP connection from the Accept queue and returns a new connected socket file descriptor used for `read()` and `write()`.
:::

:::qa
What is the difference between binding to `0.0.0.0` and `127.0.0.1`?
---
`127.0.0.1` is the loopback address, meaning only processes on the same host can connect (useful for local-only services). `0.0.0.0` is the IPv4 wildcard address, which binds to all network interfaces on the host so external clients and load balancers can connect.
:::

:::qa
When does ephemeral port exhaustion happen and how do you prevent it?
---
It happens when a client or reverse proxy rapidly opens and closes tens of thousands of short-lived connections to the same `dstIP:dstPort`, filling the OS ephemeral port range (`32768–60999` on Linux) with `TIME_WAIT` sockets. You prevent it with HTTP keep-alive connection pooling, adding source/destination IPs, or tuning port ranges.
:::
