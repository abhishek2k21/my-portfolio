---
title: "WebSockets, SSE and long polling"
slug: realtime-transports
section: system-design
description: "10s mein har 2s pe short polling 4 requests barbaad karti hai; long polling 3 events pe 3 holds leti hai, jabki SSE 1 stream aur WebSocket 2-way frames deta hai."
tags: [websocket, sse, polling]
code: none
---

## Why it matters

Jab client live receipt status, chat room, ya score feed dekh raha ho, to server ko bina page refresh kiye updates bhejne hote hain. Har kuch second mein polling karne se API par khali responses ki baadh aa jaati hai; persistent connection khula rakhne se proxies, load balancers, aur connection pools ka behavior badal jaata hai. Is lesson ke model mein—`10`-second ki window aur `1` event—har `2` second par short polling `5` requests bhejti hai (`4` bekaar), long polling `3` events ke liye `3` held requests kholti hai, aur Server-Sent Events (SSE) sabhi `3` events `1` HTTP response par bhejti hai.

## Definition

Realtime transports protocol ki complexity aur bekaar requests ya directionality ke beech trade-off karte hain:

- **Short polling:** Client ek fixed timer (`every 2 s`) par normal `GET` bhejta hai. Simple aur stateless hai, par events kam hon to `5` mein se `4` requests khali lautati hain aur updates poll interval tak delay hote hain.
- **Long polling:** Client `GET` bhejta hai jise server tab tak hold karta hai jab tak event na aaye ya timeout (`30 s`) na ho, phir client turant naya hold kholta hai. `3` events ke liye `3` lagataar held requests lagti hain, aur holds ke beech gap mein events buffer karne padte hain.
- **Server-Sent Events (SSE):** Client `1` HTTP connection (`Accept: text/event-stream`) kholta hai, aur server usi ek response par `data:` lines stream karta rehta hai. Yeh sirf ek-tarfa (server -> client) hai.
- **WebSockets:** HTTP `101 Switching Protocols` upgrade se shuru hota hai, phir ek full-duplex binary/text frame channel ban jaata hai jahan client aur server dono ek saath messages bhej sakte hain.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Har khule tab se har `2` second mein `GET /v1/receipts/42` short-poll karna. `10` seconds mein `1` event ke saath `5` mein se `4` requests (`80%`) bina kisi kaam ke CPU, TLS handshakes, aur database reads jalati hain.
- **Better:** Jab purane corporate proxies long-lived streams block karein, to **long polling** pe aao. Khali responses lagbhag khatam hote hain, par `3` events ke liye phir bhi `3` baar HTTP request band aur shuru hoti hai, aur sequence cursor na ho to beech gap mein events miss ho sakte hain.
- **Optimal:** Server-to-client feeds (notifications, live order status, AI token streaming) ke liye **SSE** (`text/event-stream` aur `Last-Event-ID` resume) use karo, aur jab client ko bhi tez upstream frames bhejne hon (chat typing indicators, multiplayer state) to **WebSockets** (`wss://`) use karo.

:::diagram
title: Long polling har event par naya hold leti hai jabki SSE aur WebSockets ek stream rakhte hain
caption: Short polling 10s mein 5 mein se 4 requests barbaad karti hai. Long polling har event par 1 hold leti hai (3 events ke liye 3 holds). SSE server push ke liye 1 stream aur WebSockets 2-way frames dete hain.
lane: client tab | edge proxy | realtime server | event bus
:::

Yahan WebSocket upgrade handshake, SSE stream wire format, aur ALB proxy timeout config hai:

```http
GET /v1/chat/stream HTTP/1.1
Host: rt.example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
```

```http
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-cache

id: evt_101
event: receipt_ready
data: {"receipt_id":"rcpt_42","status":"PAID"}

```

```yaml
realtime_gateway:
  transport: sse_and_websocket
  idle_timeout_sec: 3600
  heartbeat_interval_sec: 25
  sse_reconnect_header: Last-Event-ID
  max_connections_per_pod: 10000
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Short poll waste | `10 s` window, `2 s` interval, `1` event | `5` requests, `4` khali (`80%` waste) |
| Long poll requests | `3` events lagataar deliver hue | `3` held HTTP requests (+ reconnect gaps) |
| SSE responses | HTTP/2 par `3` server-push events | `1` khula response (`Last-Event-ID` resume) |
| WebSocket framing | Bidirectional chat (`100` bytes/msg) | `1` TCP socket, `2–6 bytes` frame overhead |
| Idle connection memory | `10,000` concurrent sockets, `32 KB` buffers | `~320 MB` RAM per pod |

## Dry run

Order tracker ke liye `10` seconds mein aane wale `3` status events (`PAID`, `PACKED`, `SHIPPED`) trace karo. **Short polling** (`2 s` interval) mein client `t = 2, 4, 6, 8, 10 s` par `5` `GET` requests bhejta hai; agar window mein sirf `1` event aaye to `4` requests bina badlav ke lautati hain (`5 - 1 = 4` bekaar). **Long polling** mein request 1 `t = 2 s` par `PAID` aane tak rukti hai, khatam hoti hai, phir client `PACKED` ke liye request 2 aur `SHIPPED` ke liye request 3 kholta hai—kul `3` poore HTTP cycles. **SSE** mein client `Accept: text/event-stream` ke saath ek `GET` bhejta hai, aur server usi `1` khule response par `id: 1`, `id: 2`, aur `id: 3` push karta hai; agar Wi-Fi gir jaaye, to `EventSource` apne aap `Last-Event-ID: 2` ke saath reconnect karta hai taaki `SHIPPED` miss na ho. Agar user ko live typing keystrokes bhi bhejne hon, to connection ko `101 Switching Protocols` se **WebSocket** par upgrade karo.

## Common mistakes

- Hazaaron idle tabs se `1–2 s` interval par short polling chalana, jisse backend par `80%+` bekaar load padta hai.
- Long polling ko "always connected" samajhna aur ek hold band hone aur agla shuru hone ke beech ke gap mein aane wale events buffer na karna.
- Ek-tarfa server-to-client feeds (jaise stock tickers ya LLM streaming) ke liye WebSockets chunna jabki simple HTTP-native SSE apne aap reconnect aur `Last-Event-ID` deta hai.
- Proxy idle timeouts (kai load balancers par `60 s` default) aur heartbeat pings (`every 25 s`) bhool jaana, jisse connections chupchaap toot jaate hain.
- Khule hue SSE response par client se server ko message bhejne ki koshish karna, jabki uske liye alag `POST` ya WebSocket chahiye.

## Summary

- **Short polling ki barbaadi:** `10` seconds mein har `2` second par poll karne se `5` requests jaati hain; `1` event par `4` requests bilkul bekaar hain.
- **Long polling:** Har request ko event ya timeout tak hold karta hai, isliye `3` events ke liye `3` alag holds aur reconnect gap buffer chahiye.
- **1-way push ke liye SSE:** `1` khule HTTP response par `data:` events stream karta hai aur browser mein auto-reconnect + `Last-Event-ID` resume deta hai.
- **2-way ke liye WebSockets:** HTTP ko full-duplex frames mein upgrade karta hai jab client aur server dono ko tez messages bhejne hon.
- **Operational sachai:** Persistent transports ke liye `25 s` heartbeats, tuned load-balancer idle timeouts, aur `~32 KB` per-socket memory budget zaroori hai.

## Practice

1. Agar ek client `20`-second ki window mein har `2` second par short-poll karta hai aur sirf `1` response mein naya event aata hai, to kul kitni requests jaayengi aur kitni bekaar hongi?

:::answer
Kul `20 / 2 = 10` requests jaayengi. Kyunki sirf `1` mein event hai, isliye `10 - 1 = 9` requests bekaar hongi.
:::

2. Server crash na hone par bhi long polling mein ek event miss kaise ho sakta hai?

:::answer
Jab ek held HTTP response khatam hota hai aur client ki agli `GET` request server tak pahunchti hai, unke beech ek chhota gap hota hai. Agar us gap mein event aa jaaye aur server use cursor (`since_id`) se buffer/replay na kare, to client use miss kar deta hai.
:::

3. Aapko WebSockets ke bajaye SSE kab chunna chahiye?

:::answer
Jab communication sirf server-to-client ho (notifications, live scores, progress bars, AI token streaming) tab SSE chuno. SSE standard HTTP/2 par chalta hai, proxies se aaram se guzarta hai, aur `Last-Event-ID` ke saath auto-reconnect deta hai.
:::

## Interview Q&A

:::qa
SSE aur WebSockets mein directionality aur protocol ka kya farq hai?
---
SSE standard HTTP (`Content-Type: text/event-stream`) par ek-tarfa (server se client) hai, isliye client-to-server actions normal `POST` requests use karte hain. WebSockets HTTP `101 Switching Protocols` handshake karke ek do-tarfa, full-duplex TCP frame channel banate hain.
:::

:::qa
Load balancers ke peeche WebSockets ya SSE connections chupchaap kyun toot jaate hain?
---
Reverse proxies aur load balancers idle timeouts (aksar `60` seconds) rakhte hain. Agar us window mein socket par koi byte na chale, to proxy TCP connection band kar deti hai. Har `25` seconds mein ek halka heartbeat (`: ping` SSE mein ya `PING` frame WebSocket mein) bhejne se connection zinda rehta hai.
:::

:::qa
WebSocket ya SSE client reconnect hone par events khone se kaise bachate hain?
---
Har event ko ek badhta hua sequence ID (`id: evt_101`) do. Reconnect par SSE apne aap `Last-Event-ID` bhejta hai (aur WebSocket clients handshake mein `last_seq` bhejte hain), jisse server Redis Stream ya Kafka buffer se chhoote hue events replay kar sakta hai.
:::

:::qa
Jab User A Pod 1 par ho aur User B Pod 2 par, to WebSockets horizontally kaise scale hote hain?
---
Har pod apne local socket file descriptors rakhta hai, isliye Pod 1 seedha Pod 2 par User B ke socket pe nahi likh sakta. WebSocket pods ke peeche ek pub/sub backplane (jaise Redis Pub/Sub ya Kafka) lagao taaki Pod 1 message publish kare aur Pod 2 use User B tak pahunchaye.
:::

:::qa
Long polling abhi bhi SSE ya WebSockets se behtar kab hoti hai?
---
Jab purane enterprise proxies ya legacy clients ko support karna ho jo streaming HTTP responses ko buffer kar lete hain ya `Upgrade: websocket` headers block karte hain. Long polling simple request-response HTTP use karti hai jise har proxy samajhta hai.
:::

## Problems

WebSockets, Server-Sent Events, aur proxy timeouts par yeh official docs padho:

1. [The WebSocket Protocol (RFC 6455)](https://www.rfc-editor.org/rfc/rfc6455.html)
2. [Server-Sent Events API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
3. [WebSockets API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
4. [AWS ALB WebSocket & Idle Timeout](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#connection-idle-timeout)
5. [Redis Pub/Sub](https://redis.io/docs/latest/develop/interact/pubsub/)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
