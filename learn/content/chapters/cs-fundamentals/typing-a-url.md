---
title: "URL type karna"
slug: typing-a-url
section: cs-fundamentals
description: "Browser mein URL type karne se page render hone tak ka poora safar: cache check, DNS lookup, TCP handshake, TLS negotiation, HTTP request, aur DOM parsing."
tags: [url, dns, tcp, tls, http]
template: concept
code: none
---

## Why it matters

"What happens when you type a URL in the browser and press Enter?" — yeh SDE interviews ka sabse classic systems question hai kyunki is ek sawal mein DNS, TCP, TLS, HTTP, load balancers, caching, aur browser rendering sab ek saath test ho jaate hain. Production mein jab page slow khulta hai, to yahi step-by-step timeline batati hai ki time DNS mein gaya, TLS mein, server TTFB mein, ya frontend rendering mein.

## Definition

URL type karke Enter dabane par browser ek ordered pipeline chalaata hai: URL parse karna, browser/HSTS/DNS cache check karna, DNS se server IP nikaalna, TCP 3-way handshake aur TLS handshake karna, encrypted HTTP `GET` request bhejna, server se response (`200 OK` HTML) receive karna, aur HTML/CSS/JS ko parse karke screen par pixels paint karna.

Socho ek restaurant order: pehle aap check karte ho ki menu card pehle se table par hai ya nahi (cache), phir reception se table number poochte ho (DNS), host se handshake karke seat lete ho (TCP + TLS), order dete ho (HTTP `GET`), aur dish aane par plate lagate ho (DOM render).

## How it works

### 1. URL Parsing, HSTS, aur DNS Lookup

Browser sabse pehle URL (`https://shop.example.com/orders`) ko scheme (`https`), host (`shop.example.com`), port (`443` default), aur path (`/orders`) mein todta hai. Agar user ne `http://` type kiya ho aur domain **HSTS (HTTP Strict Transport Security)** preload list mein ho, to browser bina unencrypted request bheje khud use `https://` mein upgrade kar deta hai.

Phir browser cache check karta hai: agar valid HTTP cache (`Cache-Control: max-age`) maujood ho to network call hi skip ho jaati hai. Cache miss par DNS lookup chalta hai (browser DNS cache -> OS `/etc/hosts` & OS cache -> recursive resolver -> root/TLD/authoritative). Agar domain invalid ho (`NXDOMAIN`), to pipeline yahin ruk jaati hai aur TCP connect nahi hota.

### 2. TCP, TLS, HTTP, aur Browser Rendering

IP milne par browser destination port (`443`) par **TCP 3-way handshake** (`SYN`, `SYN-ACK`, `ACK`) karta hai, aur phir **TLS handshake** mein server certificate verify karke symmetric session key aur ALPN (`h2` ya `http/1.1`) negotiate karta hai.

Uske baad encrypted tunnel mein `GET /orders HTTP/2` jaata hai. Request CDN / reverse proxy / L7 load balancer se hokar backend application server tak pahunchti hai, jo database/cache se data laakar `200 OK` HTML (ya `301`/`302` redirect) bhejta hai. Browser HTML parse karke **DOM** aur CSS parse karke **CSSOM** banata hai, dono ko mila kar **Render Tree** tayaar karta hai, layout compute karta hai, aur GPU par pixels paint karta hai.

:::diagram
title: End-to-end journey of typing a URL
caption: Browser cache miss ke baad request DNS, TCP, TLS, HTTP origin, aur browser render pipeline se step-by-step guzarti hai.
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

`curl -w` (write-out) format se aap terminal mein URL pipeline ke har phase ka exact time seconds mein measure kar sakte ho: DNS lookup, TCP connect, TLS handshake, server TTFB, aur total time.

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

Dhyaan rakho ki `curl -w` cumulative timestamps report karta hai start se lekar: DNS `14.2 ms` mein khatam hua, TCP connect `36.8 ms` par complete hua (matlab TCP handshake mein `36.8 - 14.2 = 22.6 ms` lage), TLS handshake `79.1 ms` par complete hua (`42.3 ms` TLS cost), aur pehla response byte (`ttfb`) `118.4 ms` par aaya (`39.3 ms` server processing + network return). Total transfer `121.9 ms` mein `200` status ke saath poora hua.

## Common mistakes

- Yeh bhool jaana ki `curl -w` ke `time_connect` aur `time_appconnect` cumulative hote hain, per-step delta nahi. Har step ka alag duration nikaalne ke liye pichle timestamp ko ghatana padta hai.
- Har URL walk mein DNS ko seedha root nameserver par bhej dena. Asal mein browser cache, OS cache, `/etc/hosts`, aur recursive resolver cache pehle check hote hain — warm load par DNS `0 ms` lagta hai.
- TLS ko DNS se pehle bol dena ya TCP se pehle HTTP bol dena. Bina IP address ke TCP `SYN` nahi ja sakta, aur bina TCP connection ke TLS handshake aur HTTP request nahi chal sakte (QUIC/HTTP/3 ko chhod kar jahan UDP + TLS ek saath chalta hai).
- HTML aate hi kaam khatam maan lena. Interviewer browser ke DOM, CSSOM, render-blocking `<script>`, aur subresource (CSS/JS/API) fetches ka zikr bhi sunna chahta hai.

## Summary

- **Ordered pipeline.** URL parse -> cache/HSTS check -> DNS -> TCP -> TLS -> HTTP -> DOM/CSSOM render.
- **Early stops.** DNS par `NXDOMAIN`, TCP par firewall drop, ya TLS par expired cert aane par aage ke steps kabhi run nahi hote.
- **Warm vs Cold.** Browser cache, DNS TTL, aur HTTP keep-alive/TLS resumption warm loads par latency ko kaafi kam kar dete hain.
- **Backend + Frontend.** Server `200 OK` HTML bhejta hai, uske baad browser DOM, CSSOM, layout, aur paint chalaata hai.
- **Measure with curl.** `curl -w` se `time_namelookup`, `time_connect`, `time_appconnect`, aur `time_starttransfer` dekh kar bottleneck turant alag hota hai.

## Practice

1. Agar `curl -w` mein `dns=0.004s`, `tcp=0.025s`, `tls=0.068s`, aur `ttfb=2.450s` dikhe, to bottleneck network handshake mein hai ya origin server processing mein?

:::answer
Bottleneck origin server processing (TTFB) mein hai. DNS sirf `4 ms`, TCP `21 ms`, aur TLS `43 ms` mein complete ho gaya, lekin server se pehla byte aane mein `2.450 - 0.068 = 2.382` seconds lage — matlab backend code, database query, ya upstream API slow hai.
:::

2. User browser mein `http://bank.example.com` type karta hai, aur domain HSTS preload list mein hai. Kya browser pehle port 80 par plaintext request bhejega?

:::answer
Nahi. HSTS preload list mein hone ki wajah se browser network par koi bhi port 80 plaintext HTTP request bheje bina khud URL ko `https://bank.example.com` par rewrite kar deta hai aur seedha port 443 par connect karta hai.
:::

## Interview Q&A

:::qa
Browser mein URL type karne se page dikhne tak ke main steps kya hain?
---
Pehle browser URL parse karta hai aur HTTP cache/HSTS check karta hai. Cache miss par DNS lookup (browser -> OS -> recursive resolver -> root/TLD/authoritative) se IP milta hai. Phir TCP 3-way handshake aur TLS handshake ke baad encrypted HTTP `GET` request jaati hai. Server `200 OK` HTML return karta hai, jise browser DOM aur CSSOM mein parse karke layout aur paint karta hai.
:::

:::qa
Agar server `301 Moved Permanently` return kare to browser kya karta hai?
---
Browser response ke `Location` header mein diya naya URL padhta hai aur us naye URL ke liye pipeline dobara chalata hai (agar naya host alag ho to naya DNS + TCP + TLS, ya same host ho to existing keep-alive connection reuse). `301` ko browser cache bhi kar sakta hai.
:::

:::qa
Warm page load cold page load se itna fast kyun hota hai?
---
Warm load par DNS record local cache mein hota hai, HTTP assets (`Cache-Control` / `ETag`) disk/memory cache se mil sakte hain, aur active TCP + TLS connections keep-alive ya TLS session resumption (0-RTT/1-RTT) se reuse ho jaate hain, jisse kai round-trips bach jaate hain.
:::

:::qa
Latency debug karte waqt aap DNS, TLS, aur server processing ko kaise alag karoge?
---
`curl -w` ke `time_namelookup`, `time_connect`, `time_appconnect`, aur `time_starttransfer` timestamps print karke. Inke beech ke deltas batate hain ki waqt DNS resolution mein laga, TCP/TLS handshake mein, ya backend TTFB mein.
:::
