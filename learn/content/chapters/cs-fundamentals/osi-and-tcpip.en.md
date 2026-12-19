---
title: "OSI and TCP/IP"
slug: osi-and-tcpip
section: cs-fundamentals
description: "OSI is a seven-layer reference map while the real internet runs on the four-layer TCP/IP stack, adding and stripping headers at each hop."
tags: [osi, tcpip, layers, network]
template: concept
code: none
---

## Why it matters

When one service cannot reach another in production, debugging happens layer by layer: is the NIC/link up (Layer 1/2), is the IP route reachable (Layer 3), is the TCP port open (Layer 4), or is TLS/HTTP failing (Layer 7)? The OSI and TCP/IP models give you the exact vocabulary to reason about L4 vs L7 load balancers, firewalls, and `tcpdump` packet captures without guessing.

## Definition

The **OSI (Open Systems Interconnection)** model is a 7-layer conceptual reference dividing networking into Physical, Data Link, Network, Transport, Session, Presentation, and Application layers. **TCP/IP** is the practical 4-layer internet stack that combines the top three OSI layers into **Application** and the bottom two into **Link (Network Access)**, keeping **Transport** and **Internet** in between.

Think of sending a parcel: you write the letter (Application), put it in an envelope labeled with the apartment number (Port / Transport), place that inside a shipping box with city and postal code (IP / Internet), and hand it to a delivery van driving local roads (Ethernet Frame / Link).

## How it works

### Encapsulation and Decapsulation

When an application sends data (such as an HTTP `GET` request), the payload travels down the protocol stack. On the way down, each layer prepends its own header (and the Link layer appends a trailer/FCS) around the upper layer's payload — a process called **encapsulation**.

- **Application Layer (L7):** Protocols like HTTP, DNS, and SMTP produce raw message bytes.
- **Transport Layer (L4):** TCP or UDP adds port numbers, sequence numbers, and a checksum to form a **Segment** (or UDP Datagram).
- **Internet / Network Layer (L3):** IP adds source and destination IP addresses to create a **Packet**, which routers forward hop by hop.
- **Link & Physical Layer (L2/L1):** Ethernet or Wi-Fi adds next-hop MAC addresses and a CRC trailer to form a **Frame**, transmitted as bits over wire or radio.

At the destination, **decapsulation** runs in reverse: each layer validates and strips its own header before passing the remaining payload upward.

### L4 vs L7 Load Balancing and Routers

Network hardware and cloud load balancers operate at specific layers. An Ethernet switch forwards frames at Layer 2 using MAC addresses. A router forwards packets at Layer 3 using IP routing tables. An L4 load balancer inspects only IP and TCP/UDP ports to forward connections (fast, without decrypting TLS), whereas an L7 load balancer (like Nginx or an Application Load Balancer) terminates TLS and inspects HTTP paths, headers, or cookies to route traffic.

:::diagram
title: TCP/IP encapsulation from application to wire
caption: Each layer prepends its own header moving down the stack and strips it moving back up at the receiver.
lane: Application (HTTP Data) | Transport (TCP Header + Data) | Internet (IP Header + Segment) | Link (MAC Frame + FCS)
:::

### OSI vs TCP/IP comparison

| OSI Layer | TCP/IP Layer | PDU Name | Key Protocols & Devices |
| --- | --- | --- | --- |
| 7. Application, 6. Presentation, 5. Session | 4. Application | Data / Message | HTTP, HTTPS, TLS, DNS, gRPC, SSH |
| 4. Transport | 3. Transport | Segment (TCP) / Datagram (UDP) | TCP, UDP, QUIC; L4 Load Balancer |
| 3. Network | 2. Internet | Packet | IPv4, IPv6, ICMP, BGP; Routers |
| 2. Data Link, 1. Physical | 1. Link (Network Access) | Frame / Bits | Ethernet, Wi-Fi (802.11), ARP; Switches, NIC |

## Example

Running `tcpdump -e` on Linux lets you see Link-layer MAC addresses, Internet-layer IP addresses, and Transport-layer TCP flags in a single capture line.

```sh
tcpdump -i eth0 -nn -e -c 2 port 443
```

```output
11:04:12.184210 02:42:ac:11:00:02 > 02:42:ac:11:00:05, ethertype IPv4 (0x0800), length 74: 192.0.2.15.51422 > 203.0.113.10.443: Flags [S], seq 291840122, win 64240, options [mss 1460], length 0
11:04:12.185940 02:42:ac:11:00:05 > 02:42:ac:11:00:02, ethertype IPv4 (0x0800), length 74: 203.0.113.10.443 > 192.0.2.15.51422: Flags [S.], seq 881024911, ack 291840123, win 65160, options [mss 1460], length 0
```

Every layer is visible in this output: `02:42:ac:11:00:02 > 02:42:ac:11:00:05` are Layer 2 Ethernet MAC addresses; `ethertype IPv4` and `192.0.2.15 > 203.0.113.10` are Layer 3 IP headers; and `.51422 > .443: Flags [S]` is the Layer 4 TCP SYN segment. Once the TLS handshake finishes, Layer 7 HTTP bytes travel inside this TCP stream as encrypted ciphertext.

## Common mistakes

- Assuming the internet literally implements seven separate OSI layers in software. The internet runs on the four-layer TCP/IP stack, where Session and Presentation duties live inside Application-layer protocols such as TLS and HTTP.
- Mixing up MAC addresses and IP addresses. A MAC address only identifies the next hop on the local link and changes at every router, whereas the IP address identifies the end-to-end source and destination (barring NAT).
- Placing TLS at Layer 4. TLS runs on top of TCP (Layer 4) to encrypt and authenticate Application data, so it belongs to the Application layer (or OSI Layers 6/7).
- Jumping straight into application logs when a Layer 3 route or Layer 4 firewall rule is dropping packets before they even reach the server.

## Summary

- **Two models.** OSI is a 7-layer reference vocabulary, while TCP/IP is the practical 4-layer internet stack (Application, Transport, Internet, Link).
- **Encapsulation.** Moving down the stack, each layer wraps the payload with its own header (Message -> Segment -> Packet -> Frame) and strips it on arrival.
- **MAC vs IP.** MAC addresses handle local link-by-link delivery, while IP addresses handle end-to-end routing across networks.
- **L4 vs L7.** L4 load balancers route on IP and port without decrypting TLS; L7 proxies terminate TLS and route on HTTP paths, headers, or cookies.
- **Packet inspection.** `tcpdump -e` exposes L2 MAC, L3 IP, and L4 TCP flags together, making layer-by-layer network debugging concrete.

## Practice

1. When your laptop sends a packet through multiple routers to a remote server, which addresses change at every router hop and which stay the same (assuming no NAT)?

:::answer
Source and destination **MAC addresses** change at every router hop because a Layer 2 frame only travels across one local link at a time. The end-to-end source and destination **IP addresses** stay the same across hops because Layer 3 routing uses them to reach the final destination.
:::

2. `curl https://api.example.com` times out. In what order would you test Layer 3 and Layer 4 reachability using `ping` and `nc -zv`?

:::answer
First resolve DNS and run `ping` (or `traceroute`) to verify Layer 3 IP reachability. If packets reach the host, run `nc -zv api.example.com 443` to test whether Layer 4 TCP port 443 is open or blocked by a firewall before debugging Layer 7 TLS/HTTP with `curl -v`.
:::

## Interview Q&A

:::qa
What is the difference between the OSI and TCP/IP models?
---
OSI is a 7-layer conceptual reference model (Physical, Data Link, Network, Transport, Session, Presentation, Application). TCP/IP is the practical 4-layer stack that powers the internet, folding the top three OSI layers into Application and the bottom two into Link, with Transport and Internet in the middle.
:::

:::qa
What is encapsulation, and what is the PDU called at each TCP/IP layer?
---
Encapsulation is the process where each layer adds its own protocol header around the payload from the layer above. The data unit is called a Message/Data at the Application layer, a Segment (TCP) or Datagram (UDP) at the Transport layer, a Packet at the Internet layer, and a Frame at the Link layer.
:::

:::qa
How does an L4 load balancer differ from an L7 load balancer?
---
An L4 load balancer routes traffic using only IP addresses and TCP/UDP ports, so it is very fast and can pass encrypted TLS traffic through untouched. An L7 load balancer terminates TLS and inspects HTTP URLs, headers, and cookies to make content-aware routing decisions.
:::

:::qa
If ping succeeds to a server IP but HTTP requests fail, which layers are working and where could the fault be?
---
A successful `ping` (ICMP) confirms that Layers 1, 2, and 3 (physical link, local framing, and IP routing) are working. The failure is either at Layer 4 (port 80/443 blocked by a firewall or no process listening) or at Layer 7 (TLS handshake failure, bad Host header, or an application 5xx error).
:::
