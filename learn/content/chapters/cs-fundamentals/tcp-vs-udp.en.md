---
title: "TCP and UDP"
slug: tcp-vs-udp
section: cs-fundamentals
description: "TCP delivers a reliable ordered byte stream via a 3-way handshake, sequence numbers, and congestion control, while UDP sends low-latency datagrams."
tags: [tcp, udp, handshake, datagram]
template: concept
code: none
---

## Why it matters

On a live video call, skipping one dropped frame is better than freezing the stream, whereas on a bank transfer or SQL query, losing or reordering a single byte breaks correctness. Understanding TCP's handshake, `TIME_WAIT` states, and head-of-line blocking is essential for debugging production latency and answering backend or distributed-systems interview questions. Interviewers routinely test the 3-way handshake, flow vs congestion control, and why protocols like DNS and QUIC choose UDP.

## Definition

**TCP (Transmission Control Protocol)** is a connection-oriented, reliable transport protocol that establishes a session with a 3-way handshake and guarantees an ordered, lossless byte stream using sequence numbers, acknowledgements (ACKs), retransmissions, flow control, and congestion control. **UDP (User Datagram Protocol)** is a connectionless transport protocol that sends independent datagrams with no handshake, no retries, and no ordering guarantees to keep latency and header overhead minimal.

Think of TCP as registered courier mail: sender and receiver confirm readiness first, every box is numbered, and any missing box is resent. UDP is a live radio broadcast: packets that arrive play immediately, and dropped packets are never paused for.

## How it works

### TCP 3-Way Handshake and Reliable Delivery

Before sending application bytes, client and server synchronize their initial sequence numbers via a **3-way handshake**:

1. **SYN:** The client sends a segment with its initial sequence number (`seq = x`) and enters `SYN_SENT`.
2. **SYN-ACK:** The server replies with its own `seq = y` and `ack = x + 1`, entering `SYN_RCVD`.
3. **ACK:** The client replies with `ack = y + 1`, and both sides move to `ESTABLISHED`.

Closing a connection uses a 4-way teardown (`FIN` -> `ACK` -> `FIN` -> `ACK`), after which the side that initiated the close stays in `TIME_WAIT` briefly so delayed packets from the old connection cannot corrupt a new one on the same ports.

### Flow Control vs Congestion Control and UDP

TCP protects two different bottlenecks. **Flow Control** protects the receiver: every ACK advertises `rwnd` (receive window) so a fast sender never overflows a slow receiver's buffer. **Congestion Control** protects the network path: the sender maintains `cwnd` (congestion window), ramps up via slow start, and backs off when packet loss or ECN signals congestion.

**UDP** adds only an 8-byte header (source port, destination port, length, checksum) compared to TCP's minimum 20 bytes. It avoids handshakes and transport-level head-of-line blocking; when a protocol like **HTTP/3 (QUIC)** wants reliability over UDP, it implements per-stream recovery in user space.

Because UDP has no built-in congestion control, applications that send high-volume UDP streams (such as video conferencing over WebRTC or custom game protocols) must implement application-level rate adaptation and pacing. Otherwise, a fast UDP sender can flood intermediate router queues and trigger severe packet loss for both itself and neighboring TCP traffic sharing the link.

:::diagram
title: TCP 3-way handshake sequence
caption: Client and server exchange SYN, SYN-ACK, and ACK to synchronize sequence numbers before application bytes flow.
lane: Client (SYN seq=x) | Server (SYN-ACK seq=y, ack=x+1) | Client (ACK ack=y+1) | ESTABLISHED Stream
:::

### TCP vs UDP comparison

| Aspect | TCP | UDP |
| --- | --- | --- |
| Connection setup | Connection-oriented (3-way handshake) | Connectionless (0-RTT send) |
| Reliability | Guaranteed delivery via ACKs and retries | Best-effort; lost packets are not retried |
| Ordering | Strict in-order byte stream | No ordering; packets may arrive out of order |
| Header overhead | 20 to 60 bytes | Fixed 8 bytes |
| Traffic control | Flow control (`rwnd`) + Congestion control (`cwnd`) | None built-in |
| Common protocols | HTTP/1.1, HTTP/2, SSH, PostgreSQL, Kafka | DNS, QUIC (HTTP/3), WebRTC, VoIP, Gaming |

## Example

Using `tcpdump`, you can inspect the exact `[S]`, `[S.]`, `[.]`, and payload segments of a live TCP connection on the wire.

```sh
tcpdump -i eth0 -nn -c 4 'host 203.0.113.10 and port 80'
```

```output
14:22:01.001120 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [S], seq 1000, win 64240, options [mss 1460], length 0
14:22:01.019450 IP 203.0.113.10.80 > 192.0.2.15.52410: Flags [S.], seq 5000, ack 1001, win 65160, options [mss 1460], length 0
14:22:01.019510 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [.], ack 5001, win 64240, length 0
14:22:01.045890 IP 192.0.2.15.52410 > 203.0.113.10.80: Flags [P.], seq 1001:1079, ack 5001, win 64240, length 78
```

The first three lines are the 3-way handshake: `Flags [S]` (`seq 1000`), the server's `Flags [S.]` (`seq 5000, ack 1001`), and the client's `Flags [.]` (`ack 5001`). On the fourth line, the client sends 78 bytes of HTTP data (`seq 1001:1079`). Notice `win 64240` and `mss 1460`, which advertise the receive window and maximum segment size right inside the handshake.

## Common mistakes

- Treating flow control and congestion control as the same mechanism. Flow control (`rwnd`) protects the receiver's buffer; congestion control (`cwnd`) protects intermediate routers and network links from overload.
- Assuming UDP delivers corrupted bytes because it is unreliable. UDP includes a checksum and drops corrupted packets — it simply does not retransmit lost ones.
- Thinking of TCP as message-framed. TCP is a raw **byte stream**, so two separate `write()` calls on the sender can arrive merged in one `read()` on the receiver unless the application adds framing or delimiters.
- Panicking over `TIME_WAIT` entries in `ss` or `netstat`. `TIME_WAIT` is normal TCP behavior that prevents delayed packets from corrupting a future connection; connection pooling and `SO_REUSEADDR` handle port reuse.

## Summary

- **TCP guarantees.** A 3-way handshake, sequence numbers, ACKs, and retransmissions provide a reliable, ordered byte stream.
- **UDP speed.** With no handshake and an 8-byte header, UDP minimizes latency and never stalls for lost packets.
- **Flow vs Congestion.** Flow control (`rwnd`) prevents receiver overflow, while congestion control (`cwnd`) prevents network link saturation.
- **Head-of-line blocking.** A single lost TCP packet stalls all subsequent bytes in the stream; QUIC/HTTP/3 runs over UDP to isolate packet loss per stream.
- **Wire inspection.** `tcpdump` exposes `[S]`, `[S.]`, `[.]`, `seq`, `ack`, and `win` fields so you can verify handshakes and window sizes directly.

## Practice

1. During a TCP 3-way handshake, the client chooses `seq = 4000` and the server chooses `seq = 9000`. What `ack` numbers appear in the server's `SYN-ACK` and the client's final `ACK`?

:::answer
The server's `SYN-ACK` carries `seq = 9000` and `ack = 4001` (because `SYN` consumes one sequence number). The client's final `ACK` carries `seq = 4001` and `ack = 9001`.
:::

2. You are building a real-time multiplayer game that broadcasts player coordinates 30 times per second. Would you choose TCP or UDP, and why?

:::answer
Choose UDP. In a real-time game, retransmitting a 100 ms-old player position is pointless because a newer coordinate update is already on the way. TCP's retransmissions and head-of-line blocking cause visible lag spikes, whereas UDP delivers the latest state without waiting.
:::

## Interview Q&A

:::qa
Why does TCP need a 3-way handshake instead of a 2-way handshake?
---
A 3-way handshake proves to both sides that they can both send and receive segments, and synchronizes initial sequence numbers (`ISN`) in both directions. In a 2-way handshake, the server would have no confirmation that the client actually received its `SYN-ACK` and initial sequence number.
:::

:::qa
What is the difference between TCP flow control and congestion control?
---
Flow control is end-to-end receiver protection where the receiver advertises its available buffer (`rwnd`) so the sender does not overwhelm it. Congestion control is network-wide protection where the sender adjusts `cwnd` to avoid overwhelming intermediate routers and links.
:::

:::qa
Why did HTTP/3 move from TCP to UDP via QUIC?
---
HTTP/2 multiplexes multiple streams over a single TCP connection, so one lost TCP packet stalls all streams at the OS kernel level (TCP head-of-line blocking). QUIC runs over UDP and handles loss recovery independently per stream, while combining transport and TLS 1.3 setup into 1-RTT or 0-RTT.
:::

:::qa
Why does `TIME_WAIT` exist in TCP?
---
The side that initiates the close stays in `TIME_WAIT` for 2 * MSL (Maximum Segment Lifetime) for two reasons: to retransmit the final `ACK` if the peer resends `FIN`, and to ensure any delayed packets still wandering the network expire before a new connection reuses the same IP and port tuple.
:::
