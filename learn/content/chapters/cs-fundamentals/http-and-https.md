---
title: "HTTP aur HTTPS"
slug: http-and-https
section: cs-fundamentals
description: "HTTP ek stateless request-response protocol hai, aur HTTPS usi HTTP ko TLS encryption aur server certificate verification ke andar chalata hai."
tags: [http, https, tls, status]
template: concept
code: none
---

## Why it matters

Har web API, mobile app backend, aur microservice call HTTP ya HTTPS par chalta hai. Jab production mein `502 Bad Gateway`, CORS failure, ya expired TLS certificate error aata hai, to aapko exactly pata hona chahiye ki problem TCP connect par ruki, TLS handshake par tooti, ya HTTP status/header mein hai. Interviewer HTTP methods (idempotency), status codes, aur TLS handshake ke through symmetric session key kaise banti hai yeh zaroor poochte hain.

## Definition

**HTTP (Hypertext Transfer Protocol)** ek stateless application-layer request-response protocol hai jo client aur server ke beech structured text ya binary messages (`GET`, `POST`, headers, status codes, body) exchange karta hai. **HTTPS (HTTP Secure)** koi alag protocol nahi hai, balki wahi HTTP hai jo **TLS (Transport Layer Security)** encrypted tunnel ke andar chalta hai taaki wire par koi data padh, badal, ya server ko spoof na kar sake.

Socho HTTP ek khula postcard hai jise daakiya aur raaste mein koi bhi padh sakta hai. HTTPS usi letter ko ek tamper-proof sealed envelope (TLS) mein daalta hai, jisme receiver ki verified stamp (certificate) bhi hoti hai.

## How it works

### HTTP Request, Response, aur Status Codes

Ek HTTP/1.1 request mein request line (`GET /orders/42 HTTP/1.1`), headers (`Host`, `Authorization`, `Accept`), aur optional body hoti hai. Server status line (`HTTP/1.1 200 OK`), response headers (`Content-Type`, `Cache-Control`), aur body bhejta hai. `GET`, `PUT`, aur `DELETE` **idempotent** maane jaate hain (baar-baar chalane par server state same rehti hai), jabki `POST` non-idempotent hota hai.

Status codes paanch classes mein aate hain: `2xx` success (`200 OK`, `201 Created`, `204 No Content`), `3xx` redirect (`301`, `304 Not Modified`), `4xx` client error (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`), aur `5xx` server error (`500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`).

### TLS Handshake aur Encryption

HTTPS mein TCP 3-way handshake ke baad pehle **TLS handshake** hota hai. Server apna X.509 certificate bhejta hai jise ek trusted Certificate Authority (CA) ne sign kiya hota hai. Client verify karta hai ki certificate domain name se match karta hai, expire nahi hua, aur trusted CA chain se juda hai.

Uske baad asymmetric cryptography (jaise ECDHE key exchange aur RSA/ECDSA signature) se dono sides ek **shared symmetric session key** derive karte hain. Asli HTTP request aur response isi fast symmetric key (jaise AES-GCM ya ChaCha20) se encrypt hote hain. TLS 1.3 mein yeh poora handshake sirf 1-RTT (ek round trip) mein complete ho jaata hai.

:::diagram
title: HTTPS connection and TLS tunnel
caption: TCP connect ke baad TLS handshake server certificate verify karta hai aur session key banata hai, phir HTTP encrypted chalta hai.
lane: Client | TCP Handshake (SYN/ACK) | TLS 1.3 Handshake (Cert + Key) | Encrypted HTTP/2 Request & Response
:::

### HTTP vs HTTPS comparison

| Aspect | HTTP | HTTPS |
| --- | --- | --- |
| Default port | `80` | `443` |
| Wire payload | Plaintext (headers, cookies, body readable) | Encrypted ciphertext via TLS |
| Authentication | None (anyone on path can spoof) | Server verified via X.509 CA certificate |
| Integrity | No tamper detection | Authenticated encryption (AEAD) detects tampering |
| Handshake overhead | TCP only (1 RTT) | TCP + TLS 1.3 (+1 RTT, or 0-RTT on resume) |
| Browser & SEO | Marked "Not Secure"; blocks HTTP/2 in browsers | Standard; enables HTTP/2 multiplexing and HSTS |

## Example

`curl -v` chalakar aap ek hi command mein TCP connect, TLS handshake, ALPN protocol negotiation, HTTP request headers, aur response status sab inspect kar sakte ho.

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

Is trace ko dekho: pehle TCP port `443` par connect hua, phir `TLSv1.3` handshake mein `Certificate` verify hua aur `TLS_AES_256_GCM_SHA384` symmetric cipher choose hua. `ALPN: server accepted h2` batata hai ki connection HTTP/2 par upgrade hua, aur uske baad encrypted tunnel ke andar `GET /health HTTP/2` bhej kar `HTTP/2 200` JSON response mila.

## Common mistakes

- Yeh bolna ki HTTPS har HTTP byte ko asymmetric (RSA) encryption se encrypt karta hai. Asymmetric crypto sirf TLS handshake mein authentication aur key exchange ke liye use hota hai; bulk HTTP data fast symmetric encryption (AES-GCM) se encrypt hota hai.
- `401 Unauthorized` aur `403 Forbidden` ko mix kar dena. `401` ka matlab client authenticated nahi hai (missing ya invalid token); `403` ka matlab client ki identity pata hai par uske paas is resource ki permission nahi hai.
- `502 Bad Gateway` aur `504 Gateway Timeout` ko ek hi samajhna. `502` mein upstream ne invalid response diya ya connection reset kiya; `504` mein proxy ne wait kiya par upstream time limit ke andar jawaab nahi bhej paaya.
- HTTP/1.1 ke keep-alive aur HTTP/2 multiplexing ko bhool jaana: bina keep-alive ke har request par naya TCP+TLS handshake latency badha deta hai.

## Summary

- **Stateless HTTP.** HTTP request-response messages (`GET`, `POST`, headers, status codes) exchange karta hai aur har request self-contained hoti hai.
- **HTTPS = HTTP + TLS.** HTTPS wahi HTTP semantics rakhta hai lekin TLS ke zariye confidentiality, integrity, aur server authentication deta hai.
- **Hybrid cryptography.** TLS handshake mein asymmetric keys session key negotiate karti hain, phir saara HTTP traffic symmetric cipher se encrypt hota hai.
- **Status code clarity.** `2xx` success, `3xx` redirect, `4xx` client fault (`401` auth vs `403` permission), aur `5xx` server/gateway fault dikhate hain.
- **CLI inspection.** `curl -v` ek hi output mein TCP connect, TLS version/cipher, ALPN negotiation, aur HTTP request/response headers dikha deta hai.

## Practice

1. Agar ek API client ko `401 Unauthorized` ke bajaye `403 Forbidden` mil raha hai, to server ne authentication ke baare mein kya decide kiya aur ab problem kahan hai?

:::answer
`403 Forbidden` ka matlab hai server ne client ki identity authenticate kar li hai (token ya session valid hai), lekin us user ya role ke paas requested resource access karne ki authorization/permission nahi hai. Problem authentication mein nahi, RBAC ya permission policy mein hai.
:::

2. `curl -v https://api.example.com/health` chalane par output `TLS handshake, Certificate (11)` ke baad `SSL certificate problem: certificate has expired` par ruk jaata hai. Kya koi HTTP request server tak pahunchi?

:::answer
Nahi. TLS handshake HTTP layer se pehle fail ho gaya kyunki client ne expired certificate reject kar diya. Isliye TCP connection close ho gaya aur `GET /health` HTTP request kabhi wire par bheji hi nahi gayi.
:::

## Interview Q&A

:::qa
HTTPS mein asymmetric aur symmetric encryption dono kyun use hote hain?
---
Asymmetric cryptography (jaise ECDHE aur RSA/ECDSA certificates) bina pehle se shared secret ke server identity verify karne aur safely ek shared secret derive karne ke liye zaroori hai, lekin yeh CPU-heavy hoti hai. Isliye handshake ke baad dono sides derived symmetric key (AES-GCM ya ChaCha20) par switch kar jaate hain jo gigabits/sec speed par bulk HTTP data encrypt karti hai.
:::

:::qa
HTTP/1.1 aur HTTP/2 mein sabse bada performance difference kya hai?
---
HTTP/1.1 ek TCP connection par ek waqt mein ek request-response pipeline karta hai, jisse application-level head-of-line blocking hoti hai aur browsers ko 6 parallel TCP connections kholne padte hain. HTTP/2 ek hi TCP+TLS connection ke andar binary frames aur streams ke zariye multiple requests aur responses ko parallel multiplex karta hai aur HPACK se headers compress karta hai.
:::

:::qa
Idempotent HTTP methods kaun se hain aur retries ke liye yeh kyun important hain?
---
`GET`, `HEAD`, `PUT`, aur `DELETE` idempotent hain — ek hi request ko ek baar ya paanch baar chalane par server resource par final effect same rehta hai. Network timeout par client ya load balancer idempotent requests ko safely retry kar sakta hai, jabki `POST` non-idempotent hone ke kaaran duplicate orders ya payments bana sakta hai bina idempotency key ke.
:::

:::qa
`401`, `403`, `502`, aur `504` status codes kab aate hain?
---
`401 Unauthorized` tab aata hai jab valid authentication credentials missing hon. `403 Forbidden` tab aata hai jab user authenticated ho par permission na ho. `502 Bad Gateway` tab aata hai jab reverse proxy ko upstream server se invalid ya broken response mile, aur `504 Gateway Timeout` tab jab upstream proxy ke timeout ke andar respond hi na kare.
:::
