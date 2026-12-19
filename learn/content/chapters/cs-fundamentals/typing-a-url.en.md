---
title: "Typing a URL"
slug: typing-a-url
section: cs-fundamentals
description: "The end-to-end journey from typing a URL to rendering pixels: cache checks, DNS lookup, TCP handshake, TLS negotiation, HTTP request, and DOM painting."
tags: [url, dns, tcp, tls, http]
template: concept
code: none
---

## Why it matters

"What happens when you type a URL in the browser and press Enter?" is the classic SDE systems interview question because it tests DNS, TCP, TLS, HTTP, load balancers, caching, and browser rendering in one continuous story. In production, that exact timeline tells you whether a slow page load is caused by DNS resolution, TLS negotiation, slow server TTFB, or frontend render-blocking scripts.

## Definition

When you type a URL and press Enter, the browser executes an ordered pipeline: parsing the URL, checking local caches and HSTS, resolving the hostname via DNS, opening a TCP connection and negotiating TLS, sending an encrypted HTTP `GET` request, receiving the server's response, and parsing HTML/CSS/JS to paint pixels on screen.

Think of ordering at a restaurant: you first check whether a menu is already on the table (cache), ask the host for a table number (DNS), greet and take your seat (TCP + TLS), place your order (HTTP `GET`), and plate the food when it arrives (DOM render).

## How it works

### 1. URL Parsing, HSTS, and DNS Lookup

First, the browser parses the URL (`https://shop.example.com/orders`) into scheme (`https`), host (`shop.example.com`), port (`443` by default), and path (`/orders`). If the user typed `http://` and the domain is on the **HSTS (HTTP Strict Transport Security)** preload list, the browser internally upgrades to `https://` without sending any plaintext request over port 80.

Next, the browser checks its HTTP cache (`Cache-Control: max-age`); a fresh hit skips the network entirely. On a miss, DNS resolution runs (browser DNS cache -> OS `/etc/hosts` & OS cache -> recursive resolver -> root/TLD/authoritative). If the domain returns `NXDOMAIN`, the pipeline stops right here before TCP ever starts.

### 2. TCP, TLS, HTTP, and Browser Rendering

Once it has an IP address, the browser runs a **TCP 3-way handshake** (`SYN`, `SYN-ACK`, `ACK`) on port `443`, followed by a **TLS handshake** to verify the X.509 certificate, derive a symmetric session key, and negotiate ALPN (`h2` or `http/1.1`).

Inside that encrypted tunnel, the browser sends `GET /orders HTTP/2`. The request passes through any CDN or L7 load balancer to the backend server, which queries databases or caches and returns `200 OK` HTML (or a `301`/`302` redirect). The browser parses HTML into the **DOM** and CSS into the **CSSOM**, combines them into a **Render Tree**, computes layout, and paints pixels to the GPU.

As the HTML parser discovers linked stylesheets, scripts, and API calls, it fires subresource requests (often reusing the already-open HTTP/2 connection). Synchronous `<script>` tags without `async` or `defer` pause HTML parsing while they download and execute, which is why frontend performance optimization focuses heavily on critical rendering paths and non-blocking scripts.

:::diagram
title: End-to-end journey of typing a URL
caption: After a browser cache miss, the request flows through DNS, TCP, TLS, the HTTP origin, and browser rendering in order.
lane: Browser Cache Check | DNS Lookup (A/AAAA) | TCP + TLS 1.3 | HTTP GET & Origin 200 | DOM + CSSOM Render
:::

### Phase breakdown and failure modes

| Phase | Protocol / Layer | Typical Cold Time | Common Failure Signal |
| --- | --- | --- | --- |
| DNS Lookup | UDP/53 (DoH/53) | 5–40 ms | `NXDOMAIN` or DNS timeout |
| TCP Handshake | TCP (L4) | 1 RTT (10–80 ms) | Connection refused (`RST`) or firewall drop |
| TLS Handshake | TLS 1.3 (L6/L7) | 1 RTT (10–80 ms) | Expired certificate or untrusted CA |
| HTTP Request -> TTFB | HTTP/2 (L7) | 20–300 ms | `404`, `429`, `502`, `504` |
| Download + Render | Browser Engine | 50–500 ms | Render-blocking JS/CSS, large images |

## Example

Using `curl -w` (write-out), you can measure the exact timing of each phase in seconds: DNS lookup, TCP connect, TLS handshake, server TTFB, and total transfer time.

```sh
curl -s -o /dev/null -w "dns=%{time_namelookup}s\ntcp=%{time_connect}s\ntls=%{time_appconnect}s\nttfb=%{time_starttransfer}s\ntotal=%{time_total}s\ncode=%{http_code}\n" https://example.com/
```

```output
dns=0.014210s
tcp=0.036840s
tls=0.079120s
ttfb=0.118450s
total=0.121900s
code=200
```

Notice that `curl -w` reports cumulative timestamps from the start of the command: DNS finished in `14.2 ms`, TCP finished at `36.8 ms` (`36.8 - 14.2 = 22.6 ms` for the TCP handshake), TLS finished at `79.1 ms` (`42.3 ms` for TLS), and the first response byte (`ttfb`) arrived at `118.4 ms` (`39.3 ms` for server processing and return trip). The full `200` response finished at `121.9 ms`.

## Common mistakes

- Reading `curl -w` fields like `time_connect` and `time_appconnect` as isolated durations rather than cumulative timestamps. Subtract the previous step to get each phase's own cost.
- Assuming every URL walk queries the root DNS servers. In practice, browser cache, OS cache, `/etc/hosts`, and the recursive resolver cache handle most lookups in `0 ms` on warm loads.
- Ordering the layers backwards (such as TLS before DNS or HTTP before TCP). A client cannot send a TCP `SYN` without an IP, and cannot run TLS or HTTP without a transport channel (except QUIC/HTTP/3, which combines UDP and TLS).
- Stopping the explanation as soon as HTML arrives. Interviewers expect you to mention DOM, CSSOM, render-blocking `<script>` tags, and follow-up subresource requests.

## Summary

- **Ordered pipeline.** URL parsing -> cache/HSTS check -> DNS -> TCP -> TLS -> HTTP -> DOM/CSSOM rendering.
- **Early stops.** An `NXDOMAIN` at DNS, a firewall drop at TCP, or an expired certificate at TLS halts the pipeline before later steps run.
- **Warm vs Cold.** Browser caching, DNS TTLs, HTTP keep-alive, and TLS session resumption eliminate multiple round-trips on repeat visits.
- **Backend + Frontend.** Once the server returns `200 OK` HTML, the browser builds the DOM and CSSOM, runs layout, and paints pixels.
- **Measure with curl.** `curl -w` with `time_namelookup`, `time_connect`, `time_appconnect`, and `time_starttransfer` isolates latency bottlenecks cleanly.

## Practice

1. In a `curl -w` run, you observe `dns=0.004s`, `tcp=0.025s`, `tls=0.068s`, and `ttfb=2.450s`. Is the bottleneck in the network handshake or origin server processing?

:::answer
The bottleneck is in origin server processing (TTFB). DNS took `4 ms`, TCP took `21 ms`, and TLS took `43 ms`, whereas waiting for the first response byte took `2.450 - 0.068 = 2.382` seconds — pointing to slow backend code, a database query, or an upstream call.
:::

2. A user types `http://bank.example.com` into a browser, and that domain is in the HSTS preload list. Will the browser send an initial plaintext request to port 80?

:::answer
No. Because the domain is in the HSTS preload list, the browser rewrites the request internally to `https://bank.example.com` and connects directly to port 443 without ever sending a plaintext request on port 80.
:::

## Interview Q&A

:::qa
What are the main steps from typing a URL to seeing the page?
---
The browser parses the URL and checks its HTTP cache and HSTS rules. On a cache miss, DNS resolves the hostname to an IP address. The browser then completes a TCP 3-way handshake and TLS handshake, sends an encrypted HTTP `GET` request, receives `200 OK` HTML, builds the DOM and CSSOM, and renders the page.
:::

:::qa
What happens if the server responds with `301 Moved Permanently`?
---
The browser reads the new URL from the `Location` header and restarts the pipeline for that target (reusing the TCP/TLS connection if the host is the same, or running DNS + TCP + TLS if the host changed). Browsers may also cache `301` redirects locally.
:::

:::qa
Why is a warm page load so much faster than a cold page load?
---
On a warm load, DNS entries sit in local cache, static assets may be served from browser disk/memory cache via `Cache-Control`, and existing TCP + TLS connections are reused through keep-alive or TLS session resumption, saving multiple network round-trips.
:::

:::qa
How do you isolate whether slowness is in DNS, TLS, or backend processing?
---
Run `curl -w` printing `time_namelookup`, `time_connect`, `time_appconnect`, and `time_starttransfer`. Subtracting adjacent timestamps reveals whether time was spent in DNS resolution, TCP/TLS handshakes, or server TTFB.
:::
