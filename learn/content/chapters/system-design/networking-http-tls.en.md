---
title: "DNS, TCP/UDP, HTTP and TLS"
slug: networking-http-tls
section: system-design
description: "Four hops of 20, 30, 40, and 10 ms sum to 100 ms. 18 requests take 3 waves on HTTP/1.1 versus 1 wave on HTTP/2."
tags: ["dns","tcp","tls"]
code: none
---

## Why it matters

A user opens a fee page and blames the server, when the wait often happens before any server response leaves. The browser starts with a domain name, not an IP address. It resolves DNS, opens a TCP connection, negotiates TLS keys, and finally sends the HTTP request. In this lesson, those four hops (`20, 30, 40, 10` ms) sum to `100 ms`, and `18` page assets take `3` waves across 6 HTTP/1.1 connections versus `1` wave on HTTP/2.

## Definition

DNS translates a hostname into an IP address, and subsequent requests to the same host reuse the cached address. TCP provides a reliable, ordered byte stream via a 3-way handshake (`SYN, SYN-ACK, ACK`) and retransmits lost packets. UDP sends standalone datagrams with no handshake — acceptable for a live score tick, never for a fee receipt.

TLS negotiates encryption keys before HTTP bytes flow (`40 ms` sits inside the `100 ms` total here, never double-counted on top). Practical HTTP/1.1 handles one response at a time per connection, so browsers open roughly `6` connections per host. HTTP/2 multiplexes many streams over one TCP connection (`1` wave), but a single lost TCP packet stalls all streams (TCP head-of-line blocking). HTTP/3 runs over QUIC (UDP-based) with independent per-stream ordering, so one lost packet does not freeze other streams.

| | TCP | UDP | QUIC (HTTP/3) |
| --- | --- | --- | --- |
| What it is | Reliable ordered stream | Standalone datagram, no order | Per-stream reliability over UDP |
| Handshake | Yes (`SYN, SYN-ACK, ACK`) | No | Combined crypto + transport handshake |
| Packet loss | Stalls stream to retransmit | Can drop silently | Only the affected stream waits |
| When to use | Fee pages, APIs, receipts | Live telemetry, loss-tolerant ticks | HTTP/3 on mobile/lossy networks |

## Example

Brute is opening a fresh TCP+TLS connection without keep-alive for every asset: every request pays the `100 ms` cold setup cost and 18 files crawl across sequential rounds.

Better is using HTTP/1.1 keep-alive across 6 parallel connections: DNS, TCP, and TLS are reused, yet 18 assets still require `ceil(18 / 6) = 3` waves.

Optimal is HTTP/2 multiplexing (all 18 assets in `1` wave on one connection) while advertising HTTP/3 (QUIC) via `Alt-Svc` for lossy mobile networks.

:::diagram
title: Four hops before the fee byte
caption: The four lesson hops — DNS (20 ms), TCP handshake (30 ms), TLS (40 ms), and HTTP byte (10 ms) — sum to 100 ms.
lane: browser | DNS | TLS | origin
:::

The HTTP/2 request and HTTP/3 upgrade advertisement wire contract looks like this:

```http
GET /fee-receipt HTTP/2
Host: fees.college.example
Accept: text/html

HTTP/2 200 OK
Alt-Svc: h3=":443"; ma=86400
Content-Type: text/html; charset=utf-8
```

The network hop budget and connection-wave profile in YAML:

```yaml
network_profile:
  cold_setup_ms:
    dns: 20
    tcp_handshake: 30
    tls_handshake: 40
    http_ttfb: 10
    total_cold_ms: 100
  page_assets: 18
  http11_connections_per_host: 6
  http2_multiplexed_streams: 100
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Cold first-byte latency | DNS 20 + TCP 30 + TLS 40 + HTTP 10 ms | `100 ms` total |
| Warm request latency | DNS/TCP/TLS reused via keep-alive | `10 ms` per round-trip |
| HTTP/1.1 waves (18 assets) | `ceil(18 / 6)` connections | `3` waves |
| HTTP/2 waves (18 assets) | Multiplexed on 1 connection | `1` wave |
| Packet loss impact | 1 dropped packet | HTTP/2 stalls all streams; QUIC stalls 1 |

## Dry run

Suppose a browser opens `fees.college.example` for the first time with an empty DNS and connection cache. DNS resolves the hostname in `20 ms`, TCP completes its `SYN, SYN-ACK, ACK` handshake in `30 ms`, and TLS negotiates session keys in `40 ms`. Finally, the HTTP GET round-trip takes `10 ms` — totaling `100 ms` for the first byte. Next, the HTML references 18 CSS, image, and script assets: over 6 HTTP/1.1 connections (`6 + 6 + 6`), they finish in `3` sequential waves, whereas HTTP/2 multiplexes all 18 streams in `1` wave over the single established connection.

## Common mistakes

- Calling `100 ms` a measured production app latency; it is the sum of four lesson hops.
- Adding TLS `40 ms` on top of `100 ms` to claim `140 ms` (double-counting).
- Assuming 18 requests finish in 1 wave on HTTP/1.1; 6 connections take `3` waves.
- Assuming HTTP/2's single wave is immune to packet loss; one lost TCP packet stalls every stream.
- Multiplying `100 ms` by `3` waves; one is setup latency and the other is a round count.

## Summary

- **First path.** DNS `20`, TCP `30`, TLS `40`, and HTTP `10` ms sum to `100 ms`.
- **HTTP/1.1 waves.** 18 requests across 6 connections take `ceil(18 / 6) = 3` waves.
- **HTTP/2.** Multiplexing drops 18 requests to `1` wave, though TCP head-of-line blocking remains.
- **HTTP/3 (QUIC).** Independent streams over UDP prevent one lost packet from freezing other streams.
- **UDP vs TCP.** Use TCP for reliable receipts; reserve UDP for loss-tolerant updates.

## Practice

1. If DNS takes `50 ms` while TCP stays `30 ms`, TLS `40 ms`, and HTTP `10 ms`, what is the cold path latency?

:::answer
130 ms. `50 + 30 + 40 + 10 = 130 ms`. The `40 ms` TLS handshake is already included in that sum and is never added twice.
:::

2. How many waves do 19 assets take across 6 HTTP/1.1 connections?

:::answer
4 waves. The ceiling formula `(19 + 6 - 1) / 6 = 24 / 6 = 4` waves, because 3 waves complete 18 assets and the 19th requires a fourth wave.
:::

3. Why does TCP-level head-of-line blocking persist in HTTP/2 even though HTTP-level blocking is gone?

:::answer
Because all HTTP/2 streams share one underlying TCP byte stream. If a single TCP packet drops, the OS kernel buffers all subsequent packets until the missing packet is retransmitted.
:::

## Interview Q&A

:::qa
Which four hops make up a cold HTTPS request?
---
First, DNS resolution (hostname to IP); second, the TCP 3-way handshake; third, TLS key negotiation; and fourth, the HTTP request/response round-trip. In this lesson, `20 + 30 + 40 + 10 = 100 ms`.
:::

:::qa
Why do 18 requests take 3 waves on HTTP/1.1 even with 6 connections?
---
HTTP/1.1 processes one response at a time per connection because pipelining is disabled in browsers. Six parallel connections finish 6 requests per wave, so 18 requests require `3` waves.
:::

:::qa
How does packet loss affect HTTP/2 differently from HTTP/3?
---
In HTTP/2, all streams share one TCP stream, so 1 dropped packet stalls every stream. HTTP/3 runs over QUIC (UDP) where streams are independent, so only the stream missing that packet pauses.
:::

:::qa
Why send a fee receipt over TCP rather than UDP?
---
UDP does not detect or retransmit dropped packets and makes no ordering guarantees. A live score tick can tolerate a miss, whereas a payment or fee receipt requires every byte reliably in order.
:::

:::qa
How does TLS 1.3 cut handshake latency compared to TLS 1.2?
---
TLS 1.2 requires two round-trips for key exchange, whereas TLS 1.3 sends the client's key share in the very first flight, completing the handshake in 1-RTT (or 0-RTT on session resumption).
:::

:::qa
Why does DNS caching matter for the 18 asset requests?
---
Because the browser caches the resolved IP address for the host's TTL, the `20 ms` DNS lookup happens once before the HTML request rather than 18 separate times. Similarly, HTTP keep-alive reuses the `30 ms` TCP and `40 ms` TLS setup across subsequent requests.
:::

:::qa
When is HTTP/1.1 still seen between a load balancer and backend services?
---
Many internal microservices use HTTP/1.1 or gRPC over persistent connection pools behind a reverse proxy. While browsers benefit most from HTTP/2 or HTTP/3 over high-latency internet links, internal low-latency datacenter hops often rely on pooled keep-alive connections.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
2. [HTTP/2 Specification (RFC 9113)](https://www.rfc-editor.org/rfc/rfc9113.html)
3. [HTTP/3 over QUIC (RFC 9114)](https://www.rfc-editor.org/rfc/rfc9114.html)
4. [MDN Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP)
5. [MDN Transport Layer Security (TLS)](https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security)
6. [Amazon CloudFront HTTPS and TLS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html)
