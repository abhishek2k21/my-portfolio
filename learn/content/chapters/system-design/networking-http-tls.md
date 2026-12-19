---
title: "DNS, TCP/UDP, HTTP and TLS"
slug: networking-http-tls
section: system-design
description: "Char hops 20, 30, 40, aur 10 ka yog 100 ms hai. 18 requests HTTP/1.1 pe 3 waves leti hain jabki HTTP/2 pe 1 wave mein jaati hain."
tags: ["dns","tcp","tls"]
code: none
---

## Why it matters

Fee page khulte hi fresher sochta hai ki server slow hai, jabki aksar rukawat server ke response se pehle hoti hai. Browser ke paas domain naam hota hai, IP address nahi. Woh pehle DNS lookup karta hai, phir TCP connection kholta hai, TLS keys set karta hai, aur tab HTTP byte nikalta hai. Is lesson mein yeh char hops `20, 30, 40, 10` ms milkar `100 ms` bante hain, aur `18` assets HTTP/1.1 ke 6 connections pe `3` waves leti hain jabki HTTP/2 pe `1` wave mein jaati hain.

## Definition

DNS domain naam ko IP address mein badalta hai, aur baad ki requests cached address reuse karti hain. TCP ek reliable ordered byte stream hai jo 3-way handshake (`SYN, SYN-ACK, ACK`) ke baad lost packets retransmit karta hai. UDP handshake nahi karta aur har datagram alag bhejta hai — live score ke ek tick ka miss chal sakta hai, par fee receipt TCP pe jaati hai.

TLS HTTP bytes se pehle encryption keys agree karta hai (`40 ms` is lesson ke `100 ms` yog ke andar hai, alag se mat jodo). Practical HTTP/1.1 ek connection pe ek response ek waqt pe bhejta hai, isliye browser ek host pe lagbhag `6` connections kholta hai. HTTP/2 ek hi TCP connection pe kai streams multiplex karta hai (`1` wave), par ek lost TCP packet saari streams ko rok deta hai (TCP head-of-line blocking). HTTP/3 QUIC (UDP-based) pe har stream ka order alag rakhta hai, isliye ek packet loss baaki streams ko freeze nahi karta.

| | TCP | UDP | QUIC (HTTP/3) |
| --- | --- | --- | --- |
| Kya hai | Reliable ordered stream | Akela datagram, order ka wada nahi | UDP pe per-stream reliability |
| Handshake | Haan (`SYN, SYN-ACK, ACK`) | Nahi | Combined crypto + transport handshake |
| Packet loss | Stream rok kar retransmit | Drop ho sakta hai, no auto-retry | Sirf affected stream rukti hai |
| Kab use karo | Fee page, APIs, receipts | Live telemetry, voice/video ticks | Mobile/lossy networks pe HTTP/3 |

## Example

Brute tarika hai bina keep-alive aur bina HTTP/2 ke har asset ke liye naya TCP+TLS handshake karna: har request pe `100 ms` setup lagta hai aur 18 files sequential/6-connection waves mein slow khulti hain.

Better tarika hai HTTP/1.1 keep-alive ke saath 6 parallel connections use karna: DNS/TCP/TLS reuse hota hai, par 18 assets ab bhi `ceil(18 / 6) = 3` waves leti hain.

Optimal tarika hai HTTP/2 multiplexing (18 assets = `1` wave on 1 connection) aur lossy networks ke liye `Alt-Svc` ke through HTTP/3 (QUIC) advertise karna.

:::diagram
title: Fee byte se pehle char hops
caption: Is lesson ke char hops DNS (20 ms), TCP handshake (30 ms), TLS (40 ms), aur HTTP byte (10 ms) milkar 100 ms bante hain.
lane: browser | DNS | TLS | origin
:::

HTTP/2 request aur HTTP/3 upgrade advertisement ka wire contract aisa dikhta hai:

```http
GET /fee-receipt HTTP/2
Host: fees.college.example
Accept: text/html

HTTP/2 200 OK
Alt-Svc: h3=":443"; ma=86400
Content-Type: text/html; charset=utf-8
```

Network hops aur connection wave assumptions ka YAML profile:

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
| Warm request latency | DNS/TCP/TLS reused from keep-alive | `10 ms` per round-trip |
| HTTP/1.1 waves (18 assets) | `ceil(18 / 6)` connections | `3` waves |
| HTTP/2 waves (18 assets) | Multiplexed on 1 connection | `1` wave |
| Packet loss impact | 1 dropped packet | HTTP/2 stalls all streams; QUIC stalls 1 |

## Dry run

Maan lo browser `fees.college.example` kholta hai. Pehle DNS lookup `20 ms` mein IP laata hai. Phir TCP `SYN, SYN-ACK, ACK` `30 ms` leta hai, aur TLS key agreement `40 ms` leta hai. Phir HTTP GET `10 ms` mein response laata hai — kul `100 ms`. Ab page mein 18 CSS, image, aur JS files hain: HTTP/1.1 ke 6 connections pe `6 + 6 + 6 = 18` yani `3` waves lagti hain, jabki HTTP/2 ek hi connection pe saari 18 streams `1` wave mein bhej deta hai.

## Common mistakes

- `100 ms` ko kisi real app ka measured benchmark kehna; yeh char lesson hops ka yog hai.
- TLS ke `40 ms` ko `100 ms` ke upar dubara jod kar `140 ms` bolna.
- 18 requests ko HTTP/1.1 pe 1 wave maan lena; 6 connections pe `3` waves lagti hain.
- HTTP/2 ko packet loss se free samajhna; ek lost TCP packet saari multiplexed streams ko rok deta hai.
- `100 ms` ko `3` waves se guna kar dena; pehla setup latency hai, doosra round count hai.

## Summary

- **First path.** DNS `20`, TCP `30`, TLS `40`, aur HTTP `10` ms milkar `100 ms` bante hain.
- **HTTP/1.1 waves.** 18 requests aur 6 connections pe `ceil(18 / 6) = 3` waves lagti hain.
- **HTTP/2.** Multiplexing se 18 requests `1` wave mein chalti hain, par TCP head-of-line blocking rehti hai.
- **HTTP/3 (QUIC).** UDP pe independent streams chalne se ek packet loss baaki streams ko nahi rokta.
- **UDP vs TCP.** Reliable receipts ke liye TCP chahiye; loss-tolerant ticks UDP pe ja sakte hain.

## Practice

1. Agar DNS `50 ms` ho aur TCP `30 ms`, TLS `40 ms`, HTTP `10 ms` rahein, to cold path latency kitni hogi?

:::answer
130 ms. `50 + 30 + 40 + 10 = 130 ms`. TLS ke `40 ms` is yog ke andar hi ginte hain, alag se dubara nahi jodte.
:::

2. 19 assets aur 6 HTTP/1.1 connections pe kitni waves lagengi?

:::answer
4 waves. Ceiling formula `(19 + 6 - 1) / 6 = 24 / 6 = 4` waves deta hai, kyunki 3 waves mein sirf 18 assets poori hoti hain aur 19vin asset ke liye chauthi wave chahiye.
:::

3. HTTP/2 ne HTTP-level blocking hatayi par TCP-level head-of-line blocking kyun bachi rahi?

:::answer
Kyunki HTTP/2 ki saari streams ek hi TCP connection ke ordered byte stream ke andar chalti hain. Beech ka ek TCP packet drop ho jaaye to OS agle packets tab tak deliver nahi karta jab tak retransmission na aa jaaye.
:::

## Interview Q&A

:::qa
Cold HTTPS request mein kaun se char hops time lete hain?
---
Pehla DNS lookup (domain se IP), doosra TCP 3-way handshake, teesra TLS key exchange, aur chautha HTTP request/response round-trip. Is lesson mein `20 + 30 + 40 + 10 = 100 ms` bante hain.
:::

:::qa
HTTP/1.1 mein 6 connections hone ke baad bhi 18 requests 3 waves kyun leti hain?
---
HTTP/1.1 ek connection pe ek waqt mein ek hi response process karta hai (pipelining browsers mein disabled rehti hai). 6 parallel connections ek wave mein 6 requests khatam karti hain, isliye 18 requests ko `3` waves chahiye.
:::

:::qa
HTTP/2 aur HTTP/3 mein packet loss ka asar kaise alag hota hai?
---
HTTP/2 mein saari streams ek TCP stream share karti hain, isliye 1 lost packet sab streams ko stall karta hai. HTTP/3 QUIC (UDP) use karta hai jahan har stream independent hoti hai, isliye sirf wahi stream rukti hai jiska packet khoya.
:::

:::qa
Fee receipt UDP ke bajaye TCP pe kyun bhejte hain?
---
UDP packet loss detect ya retransmit nahi karta, aur order ki guarantee bhi nahi deta. Live score ka ek tick miss ho sakta hai, par payment ya fee receipt mein har byte reliable aur ordered chahiye.
:::

:::qa
TLS 1.3 ne handshake latency kaise kam ki hai?
---
TLS 1.2 mein key exchange ke liye 2 round-trips lagte the, jabki TLS 1.3 client ke pehle flight mein hi key share bhej kar handshake ko 1-RTT (aur session resumption pe 0-RTT) mein le aata hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
2. [HTTP/2 Specification (RFC 9113)](https://www.rfc-editor.org/rfc/rfc9113.html)
3. [HTTP/3 over QUIC (RFC 9114)](https://www.rfc-editor.org/rfc/rfc9114.html)
4. [MDN Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP)
5. [MDN Transport Layer Security (TLS)](https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security)
6. [Amazon CloudFront HTTPS and TLS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html)
