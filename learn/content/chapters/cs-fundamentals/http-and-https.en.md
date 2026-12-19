---
title: "HTTP and HTTPS"
slug: http-and-https
section: cs-fundamentals
description: "HTTP is a stateless request-response protocol, while HTTPS runs that same HTTP inside a TLS-encrypted and certificate-verified tunnel."
tags: [http, https, tls, status]
template: concept
code: none
---

## Why it matters

Every web API, mobile backend, and microservice call relies on HTTP or HTTPS. When production throws a `502 Bad Gateway`, a CORS error, or an expired TLS certificate failure, you need to pinpoint whether the failure happened at TCP connect, during the TLS handshake, or inside HTTP headers and status codes. Interviewers routinely test HTTP method idempotency, status codes, and how TLS establishes a symmetric session key.

## Definition

**HTTP (Hypertext Transfer Protocol)** is a stateless application-layer request-response protocol that exchanges structured messages (`GET`, `POST`, headers, status codes, body) between client and server. **HTTPS (HTTP Secure)** is not a separate protocol; it is standard HTTP running inside a **TLS (Transport Layer Security)** encrypted tunnel so intermediaries cannot read, tamper with, or spoof traffic.

Think of HTTP as an open postcard that anyone along the delivery route can read or alter. HTTPS places that message inside a tamper-evident sealed envelope (TLS) stamped with the verified identity of the recipient (the certificate).

## How it works

### HTTP Requests, Responses, and Status Codes

An HTTP/1.1 request contains a request line (`GET /orders/42 HTTP/1.1`), headers (`Host`, `Authorization`, `Accept`), and an optional body. The server replies with a status line (`HTTP/1.1 200 OK`), response headers (`Content-Type`, `Cache-Control`), and a body. `GET`, `PUT`, and `DELETE` are defined as **idempotent** (repeating them leaves server state identical), while `POST` is non-idempotent.

Status codes fall into five classes: `2xx` success (`200 OK`, `201 Created`, `204 No Content`), `3xx` redirection (`301`, `304 Not Modified`), `4xx` client errors (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`), and `5xx` server errors (`500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`).

### TLS Handshake and Encryption

In HTTPS, a **TLS handshake** runs immediately after the TCP 3-way handshake. The server presents an X.509 certificate signed by a trusted Certificate Authority (CA). The client verifies that the domain matches, the certificate is not expired, and the signature chains up to a trusted root CA.

Next, both sides use asymmetric cryptography (such as ECDHE key exchange and RSA/ECDSA signatures) to derive a **shared symmetric session key**. All actual HTTP headers and bodies are then encrypted with that fast symmetric cipher (such as AES-GCM or ChaCha20). In TLS 1.3, this entire handshake completes in just 1 RTT.

During the TLS handshake, the client also sends **SNI (Server Name Indication)** in the `ClientHello` so a single load balancer IP hosting multiple domains knows which certificate to present. In addition, **ALPN (Application-Layer Protocol Negotiation)** lets both sides agree on HTTP/2 (`h2`) or HTTP/1.1 inside the same TLS round trip without an extra upgrade request. Once established, HTTP keep-alive and TLS session resumption allow subsequent requests to skip repeated handshake overhead.

:::diagram
title: HTTPS connection and TLS tunnel
caption: After TCP connects, the TLS handshake verifies the server certificate and derives a session key before encrypted HTTP traffic flows.
lane: Client | TCP Handshake (SYN/ACK) | TLS 1.3 Handshake (Cert + Key) | Encrypted HTTP/2 Request & Response
:::

### HTTP vs HTTPS comparison

| Aspect | HTTP | HTTPS |
| --- | --- | --- |
| Default port | `80` | `443` |
| Wire payload | Plaintext (headers, cookies, body readable) | Encrypted ciphertext via TLS |
| Authentication | None (vulnerable to spoofing) | Server verified via X.509 CA certificate |
| Integrity | No tamper detection | Authenticated encryption (AEAD) detects tampering |
| Handshake overhead | TCP only (1 RTT) | TCP + TLS 1.3 (+1 RTT, or 0-RTT on resume) |
| Browser & SEO | Marked "Not Secure"; no HTTP/2 in browsers | Standard; enables HTTP/2 multiplexing and HSTS |

## Example

Running `curl -v` lets you inspect TCP connection setup, the TLS handshake, ALPN protocol negotiation, HTTP request headers, and the response status in one command.

```sh
curl -v https://api.example.com/health
```

```output
* Trying 203.0.113.10:443...
* Connected to api.example.com (203.0.113.10) port 443 (#0)
* ALPN: offers h2,http/1.1
* TLSv1.3 (OUT), TLS handshake, Client hello (1):
* TLSv1.3 (IN), TLS handshake, Server hello (2):
* TLSv1.3 (IN), TLS handshake, Certificate (11):
* TLSv1.3 (IN), TLS handshake, Finished (20):
* SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384
* ALPN: server accepted h2
> GET /health HTTP/2
> Host: api.example.com
> user-agent: curl/8.4.0
> accept: */*
>
< HTTP/2 200
< content-type: application/json
< cache-control: no-store
<
{"status":"ok"}
```

Follow the sequence in the output: TCP connects to port `443`, then `TLSv1.3` verifies the `Certificate` and negotiates the `TLS_AES_256_GCM_SHA384` symmetric cipher. `ALPN: server accepted h2` upgrades the connection to HTTP/2, and finally `GET /health HTTP/2` travels inside the encrypted tunnel to return `HTTP/2 200` with JSON.

## Common mistakes

- Claiming HTTPS encrypts every HTTP byte with asymmetric (RSA) encryption. Asymmetric crypto is only used during the TLS handshake for authentication and key exchange; bulk HTTP traffic uses fast symmetric encryption (like AES-GCM).
- Mixing up `401 Unauthorized` and `403 Forbidden`. `401` means the client is unauthenticated (missing or invalid credentials); `403` means the client is known but lacks permission for the resource.
- Confusing `502 Bad Gateway` with `504 Gateway Timeout`. `502` means the upstream returned an invalid or broken response; `504` means the proxy timed out waiting for the upstream to reply.
- Ignoring connection reuse: without HTTP keep-alive or HTTP/2 multiplexing, paying a fresh TCP + TLS handshake on every request adds major tail latency.

## Summary

- **Stateless HTTP.** HTTP exchanges self-contained request-response messages (`GET`, `POST`, headers, status codes) between client and server.
- **HTTPS = HTTP + TLS.** HTTPS preserves HTTP semantics while adding confidentiality, integrity, and server authentication via TLS.
- **Hybrid cryptography.** The TLS handshake uses asymmetric crypto to verify identity and derive a session key, then switches to fast symmetric encryption.
- **Status code precision.** `2xx` indicates success, `3xx` redirects, `4xx` client errors (`401` auth vs `403` permissions), and `5xx` server or gateway failures.
- **CLI inspection.** `curl -v` exposes TCP connect, TLS version/cipher, ALPN negotiation, and HTTP headers in one trace.

## Practice

1. An API client receives `403 Forbidden` instead of `401 Unauthorized`. What has the server already determined about authentication, and where is the actual problem?

:::answer
`403 Forbidden` means the server successfully authenticated the client's identity (the token or session is valid), but that user or role lacks authorization to access the requested resource. The issue lies in permissions or RBAC policy, not login credentials.
:::

2. When running `curl -v https://api.example.com/health`, the output stops after `TLS handshake, Certificate (11)` with `SSL certificate problem: certificate has expired`. Did any HTTP request reach the server?

:::answer
No. The TLS handshake failed before the HTTP layer could start because the client rejected the expired certificate. The TCP connection was closed immediately, so `GET /health` was never sent over the wire.
:::

## Interview Q&A

:::qa
Why does HTTPS use both asymmetric and symmetric encryption?
---
Asymmetric cryptography (such as ECDHE and RSA/ECDSA certificates) lets the client verify the server's identity and agree on a shared secret without pre-sharing a password, but it is computationally expensive. Once the handshake completes, both sides switch to symmetric encryption (AES-GCM or ChaCha20), which is orders of magnitude faster for bulk HTTP data.
:::

:::qa
What is the key performance difference between HTTP/1.1 and HTTP/2?
---
HTTP/1.1 handles one active request-response at a time per TCP connection, causing application-level head-of-line blocking and forcing browsers to open up to 6 parallel connections. HTTP/2 multiplexes many concurrent streams over a single TCP+TLS connection using binary frames and compresses headers with HPACK.
:::

:::qa
Which HTTP methods are idempotent and why does it matter for retries?
---
`GET`, `HEAD`, `PUT`, and `DELETE` are idempotent: executing them once or multiple times leaves the server in the same state. Load balancers and clients can safely retry idempotent requests after network timeouts, whereas retrying a `POST` without an idempotency key can create duplicate orders or charges.
:::

:::qa
When do `401`, `403`, `502`, and `504` status codes occur?
---
`401 Unauthorized` occurs when authentication credentials are missing or invalid. `403 Forbidden` occurs when the user is authenticated but lacks permission. `502 Bad Gateway` means a proxy received an invalid response from an upstream server, while `504 Gateway Timeout` means the upstream did not respond before the proxy's timeout expired.
:::
