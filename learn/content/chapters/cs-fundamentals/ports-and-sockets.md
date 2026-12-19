---
title: "Port aur socket"
slug: ports-and-sockets
section: cs-fundamentals
description: "IP machine ko pehchaanta hai aur port us machine par chal rahi service ko. Ek TCP connection 4-tuple socket pair se uniquely identify hota hai."
tags: [port, socket, listen, ephemeral]
template: concept
code: none
---

## Why it matters

Jab ek hi Linux server par Nginx (port 443), PostgreSQL (port 5432), aur aapka Java backend (port 8080) ek saath chal rahe hote hain, to OS ports ke zariye hi har incoming packet ko sahi process tak pahunchaata hai. Aur jab production mein `Address already in use` ya `Too many open files` error aata hai, to uske peeche listening sockets, ephemeral port exhaustion, ya file descriptor limits hote hain. Interviewer `listen()` vs `accept()`, 4-tuple uniqueness, aur `ss -tulnp` reading zaroor test karte hain.

## Definition

**Port** ek 16-bit unsigned integer (`0` se `65535`) hai jo ek host ke andar specific network service ya endpoint ko identify karta hai. **Socket** OS kernel ka ek communication endpoint (aur file descriptor) hai jo IP address, port, aur transport protocol ko jodta hai; ek active TCP connection apne **4-tuple** `(source_ip, source_port, dest_ip, dest_port)` se uniquely identify hota hai.

Socho ek apartment building: building ka street address **IP** hai, aur har flat ka door number **Port** hai. Jab ek courier (TCP packet) building par aata hai, to flat number dekh kar sahi ghar (process) ko milta hai; aur jab do alag clients ek hi flat par call karte hain, to dono ke return address (client IP + ephemeral port) alag hone se baatcheet mix nahi hoti.

## How it works

### Port Ranges aur Ephemeral Ports

16-bit port space teen ranges mein bat-ta hai:
- **Well-known ports (`0–1023`):** Standard services ke liye reserved, jaise `22` (SSH), `53` (DNS), `80` (HTTP), `443` (HTTPS). Linux par inhe bind karne ke liye root ya `CAP_NET_BIND_SERVICE` chahiye.
- **Registered ports (`1024–49151`):** Databases aur app servers ke liye commonly used, jaise `3306` (MySQL), `5432` (PostgreSQL), `6379` (Redis), `8080` (HTTP alt).
- **Dynamic / Ephemeral ports (`49152–65535`, Linux default `32768–60999`):** Jab client outgoing connection kholta hai, to OS automatically ek free ephemeral port assign karta hai.

### Server Socket Lifecycle: bind, listen, accept

Ek TCP server chaar syscalls se start hota hai: `socket()` ek kernel socket object banata hai, `bind(0.0.0.0:443)` use local IP aur port par chipkaata hai, `listen()` use **listening socket** bana kar SYN aur Accept queues kholta hai, aur `accept()` queue se complete 3-way handshake nikaal kar ek naya **connected socket** (naya file descriptor) return karta hai.

Zaroori baat: ek hi port `443` par server 50,000 concurrent clients handle kar sakta hai! Kyun? Kyunki listening socket sirf naye connections accept karta hai, jabki har client ka connected socket ek alag **4-tuple** `(client_ip, client_port, server_ip, 443)` rakhta hai. Limit port number nahi, balki file descriptors (`ulimit -n`), RAM, aur CPU hoti hai.

:::diagram
title: Server socket lifecycle and 4-tuple connection
caption: Listening socket port 443 par wait karta hai; accept() har client ke liye alag 4-tuple connected socket banata hai.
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

Linux par `ss -tulnp` se saare listening TCP/UDP ports aur unhe hold karne wale processes dikhte hain, aur `ss -tanp` se active `ESTAB` 4-tuple connections dikhte hain.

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

Is output mein teen zaroori baatein dekho: `nginx` `0.0.0.0:443` par listen kar raha hai (`Send-Q=4096` uska accept backlog limit hai). `postgres` `127.0.0.1:5432` par bind hai — matlab woh sirf localhost se connections accept karega, bahar ke network se nahi. Aur `java` (`pid=1842`) port `8080` par `fd=42` ke zariye listen kar raha hai; jab koi client connect karega, to kernel `accept()` par ek naya `fd` dega aur connection `ESTAB` state mein dikhega.

## Common mistakes

- Yeh sochna ki ek server port `443` par ek waqt mein sirf ek hi client connect kar sakta hai. Ek listening port par hazaaron clients connect ho sakte hain kyunki har connection apne 4-tuple `(srcIP, srcPort, dstIP, dstPort)` se alag hota hai.
- `0.0.0.0:8080` aur `127.0.0.1:8080` ko ek hi samajhna. `127.0.0.1` sirf local machine (loopback) se traffic leta hai; bahar ke clients ya load balancer ko connect karne ke liye `0.0.0.0` (all interfaces) ya host IP par bind karna padta hai.
- `Address already in use` error ko sirf "doosra process chal raha hai" samajhna. Kai baar purane sockets `TIME_WAIT` mein hote hain aur server restart par `SO_REUSEADDR` set na hone par `bind()` fail ho jaata hai.
- Outgoing proxy ya load-tester par ephemeral port exhaustion bhool jaana: ek single client IP se ek single `dstIP:dstPort` par lagbhag 28,000–64,000 connections ke baad ephemeral ports khatam ho sakte hain agar `TIME_WAIT` jama ho jaaye.

## Summary

- **Port vs Socket.** Port 16-bit service number (`0–65535`) hai; socket IP, port, aur protocol ka kernel endpoint (file descriptor) hai.
- **4-tuple uniqueness.** Har TCP connection `(srcIP, srcPort, dstIP, dstPort)` se identify hota hai, isliye port `443` par laakhon concurrent connections chal sakte hain.
- **Server lifecycle.** Server `socket() -> bind() -> listen() -> accept()` chalata hai; `accept()` har client ke liye naya connected FD deta hai.
- **Bind address matters.** `127.0.0.1` sirf localhost allow karta hai, jabki `0.0.0.0` saare network interfaces par listen karta hai.
- **Linux inspection.** `ss -tulnp` listening ports, backlog (`Send-Q`), bind IP, aur owning `pid`/`fd` turant dikha deta hai.

## Practice

1. Agar do alag clients (`192.0.2.10` aur `192.0.2.11`) ek hi waqt par aapke server `203.0.113.10:443` se connect karein, aur dono ka OS unhe same ephemeral port `51515` de de, to kya server par socket collision hoga? Kyun ya kyun nahi?

:::answer
Collision nahi hoga. Pehle client ka 4-tuple `(192.0.2.10, 51515, 203.0.113.10, 443)` hai aur doosre ka `(192.0.2.11, 51515, 203.0.113.10, 443)`. Kyunki source IP alag hai, dono 4-tuples unique hain aur kernel dono ko alag connected sockets par route karega.
:::

2. Aapne Docker container ke andar ek web server `127.0.0.1:8080` par start kiya aur host se `-p 8080:8080` publish kiya, phir bhi host se `curl localhost:8080` fail ho raha hai. `ss -tulnp` mein kya problem dikhegi aur fix kya hai?

:::answer
`ss -tulnp` dikhayega ki server `127.0.0.1:8080` (sirf container ke loopback interface) par listen kar raha hai, isliye container ke eth0 interface se aane wala host traffic reject ho raha hai. Server ko `0.0.0.0:8080` par bind karne se problem turant solve ho jaayegi.
:::

## Interview Q&A

:::qa
Ek single port 443 par web server hazaaron concurrent users ko kaise handle karta hai?
---
Port `443` sirf listening socket ka local port hai jo naye handshakes accept karta hai. Har incoming connection ke liye `accept()` ek naya connected socket file descriptor banata hai jo poore 4-tuple `(clientIP, clientPort, serverIP, 443)` se identify hota hai. Jab tak 4-tuples unique hain aur file descriptors (`ulimit -n`) available hain, port `443` par hazaaron connections ek saath chal sakte hain.
:::

:::qa
`listen()` aur `accept()` syscalls mein kya difference hai?
---
`listen()` ek bound socket ko passive listening mode mein daalta hai aur kernel mein SYN queue aur Accept queue banata hai. `accept()` us Accept queue se ek completed TCP connection nikaal kar ek naya connected socket file descriptor return karta hai jis par `read()` aur `write()` chalta hai.
:::

:::qa
`bind()` karte waqt `0.0.0.0` aur `127.0.0.1` mein kya farq hai?
---
`127.0.0.1` loopback address hai — is par bind service sirf usi machine ke andar se reachable hoti hai (jaise local database). `0.0.0.0` wildcard address hai jo machine ke saare network interfaces (loopback, LAN, public IP) par incoming connections accept karta hai.
:::

:::qa
Ephemeral port exhaustion kab hota hai aur ise kaise avoid karte hain?
---
Jab ek client ya reverse proxy ek hi destination `IP:Port` par har second hazaaron short-lived TCP connections kholta aur band karta hai, to uske local ephemeral ports (`32768–60999`) `TIME_WAIT` mein bhar sakte hain. Ise HTTP keep-alive connection pooling, multiple local/destination IPs, ya TCP reuse tuning se avoid kiya jaata hai.
:::
