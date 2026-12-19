---
title: "WebSockets, SSE and long polling"
slug: realtime-transports
section: system-design
description: "Short polling every 2s over 10s wastes 4 requests; long polling takes 3 holds for 3 events, while SSE uses 1 stream and WebSockets allow 2-way frames."
tags: [websocket, sse, polling]
code: none
---

## Why it matters

When a client watches a live receipt status, chat room, or score feed, the server must deliver updates without a manual page refresh. Polling every few seconds floods the API with empty responses; holding a persistent connection changes how proxies, load balancers, and connection pools behave. Under a simple lesson model—a `10`-second window with `1` event—short polling every `2` seconds sends `5` requests (`4` wasted), long polling opens `3` held requests for `3` events, and Server-Sent Events (SSE) delivers all `3` events over `1` HTTP response.

## Definition

Realtime transports trade off protocol complexity against wasted requests and directionality:

- **Short polling:** Client sends a standard `GET` on a fixed timer (`every 2 s`). Simple and stateless, but `4` out of `5` requests return empty when events are sparse, and updates are delayed up to the poll interval.
- **Long polling:** Client sends a `GET` that the server holds open until an event arrives or a timeout expires (`30 s`), then the client immediately opens a new hold. `3` events require `3` sequential held requests, leaving a brief gap between holds where events must be buffered.
- **Server-Sent Events (SSE):** Client opens `1` HTTP connection (`Accept: text/event-stream`), and the server streams `data:` lines down that single response indefinitely. Strictly one-way (server -> client).
- **WebSockets:** Starts as an HTTP `101 Switching Protocols` upgrade, then becomes a full-duplex binary/text frame channel where both client and server push messages simultaneously.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Short-poll `GET /v1/receipts/42` every `2` seconds from every open tab. Across `10` seconds with `1` event, `4` of `5` requests (`80%`) return nothing useful while burning CPU, TLS handshakes, and database reads.
- **Better:** Switch to **long polling** when legacy corporate proxies block long-lived streams. Empty responses drop near zero, though each of `3` events still tears down and re-establishes an HTTP request, risking missed events between holds unless backed by a sequence cursor.
- **Optimal:** Use **SSE** (`text/event-stream` with `Last-Event-ID` resume) for server-to-client feeds (notifications, live order status, AI token streaming), and **WebSockets** (`wss://`) when the client must also stream low-latency upstream frames (chat typing indicators, multiplayer state, collaborative editing).

:::diagram
title: Long polling re-opens per event while SSE and WebSockets hold one stream
caption: Short polling wastes 4 of 5 requests in 10s. Long polling holds 1 request per event (3 holds for 3 events). SSE keeps 1 HTTP stream open for server pushes, and WebSockets upgrade to 2-way frames.
lane: client tab | edge proxy | realtime server | event bus
:::

Here is the WebSocket upgrade handshake, SSE stream wire format, and ALB proxy timeout configuration:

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
| Short poll waste | `10 s` window, `2 s` interval, `1` event | `5` requests, `4` empty (`80%` waste) |
| Long poll requests | `3` events delivered sequentially | `3` held HTTP requests (+ reconnect gaps) |
| SSE responses | `3` server-push events over HTTP/2 | `1` open response (`Last-Event-ID` resume) |
| WebSocket framing | Bidirectional chat (`100` bytes/msg) | `1` TCP socket, `2–6 bytes` frame overhead |
| Idle connection memory | `10,000` concurrent sockets, `32 KB` buffers | `~320 MB` RAM per pod |

## Dry run

Trace `3` status events (`PAID`, `PACKED`, `SHIPPED`) arriving over `10` seconds for an order tracker. Under **short polling** (`2 s` interval), the client fires `5` `GET` requests at `t = 2, 4, 6, 8, 10 s`; if only `1` event lands in a window, `4` requests return `304`/`200` with unchanged state (`5 - 1 = 4` wasted). Under **long polling**, request 1 blocks until `PAID` arrives at `t = 2 s`, completes, and the client opens request 2 for `PACKED`, then request 3 for `SHIPPED`—totaling `3` full HTTP request/response cycles. Under **SSE**, the client sends one `GET` with `Accept: text/event-stream`, and the server pushes `id: 1`, `id: 2`, and `id: 3` down that single `1` open response; if the Wi-Fi drops, `EventSource` automatically reconnects with `Last-Event-ID: 2` so `SHIPPED` is not lost. If the user also needs to send live typing keystrokes, upgrade the connection via `101 Switching Protocols` to a **WebSocket**.

## Common mistakes

- Using short polling at `1–2 s` intervals for thousands of idle tabs, creating `80%+` wasted backend load.
- Assuming long polling is "always connected" and forgetting to buffer events that arrive in the gap between one hold closing and the next hold opening.
- Choosing WebSockets for one-way server-to-client feeds (like stock tickers or LLM streaming) when simpler HTTP-native SSE handles auto-reconnect and `Last-Event-ID` out of the box.
- Forgetting proxy idle timeouts (`60 s` default on many load balancers) and heartbeat pings (`every 25 s`), causing silent connection drops.
- Trying to send upstream client messages back over an open SSE response instead of a separate `POST` or a WebSocket.

## Summary

- **Short polling waste:** Polling every `2` seconds across `10` seconds makes `5` requests; with `1` event, `4` requests are pure waste.
- **Long polling:** Holds each request until an event or timeout, requiring `3` separate holds for `3` events and a buffer for reconnect gaps.
- **SSE for 1-way push:** Streams `data:` events over `1` open HTTP response with built-in browser reconnect and `Last-Event-ID` resume.
- **WebSockets for 2-way:** Upgrades HTTP to full-duplex frames when both client and server must push low-latency messages.
- **Operational reality:** Persistent transports need `25 s` heartbeats, tuned load-balancer idle timeouts, and `~32 KB` per-socket memory budgeting.

## Practice

1. A client short-polls every `2` seconds over a `20`-second window, and only `1` response carries a new event. How many requests are sent and how many are wasted?

:::answer
`20 / 2 = 10` total requests are sent. Since `1` carries the event, `10 - 1 = 9` requests are wasted.
:::

2. Why can an event be missed in long polling even when the server never crashes?

:::answer
There is a brief gap after one held HTTP response finishes and before the client's next `GET` request reaches the server. If an event fires during that gap and the server does not buffer/replay from a cursor (`since_id`), the client misses it.
:::

3. When should you pick SSE over WebSockets?

:::answer
Pick SSE when communication is strictly server-to-client (notifications, live scores, progress bars, AI token streaming). SSE runs over standard HTTP/2, traverses proxies cleanly, and includes automatic reconnection with `Last-Event-ID`.
:::

## Interview Q&A

:::qa
How do SSE and WebSockets differ in directionality and protocol?
---
SSE is unidirectional (server to client) over standard HTTP (`Content-Type: text/event-stream`), so client-to-server actions still use normal `POST` requests. WebSockets perform an HTTP `101 Switching Protocols` handshake and establish a bidirectional, full-duplex TCP frame channel.
:::

:::qa
Why do WebSockets or SSE connections drop silently behind load balancers?
---
Reverse proxies and load balancers enforce idle timeouts (often `60` seconds). If no bytes cross the socket during that window, the proxy closes the TCP connection. Sending a lightweight heartbeat comment (`: ping` in SSE or `PING` frame in WebSocket) every `25` seconds keeps the connection alive.
:::

:::qa
How do you avoid losing events when a WebSocket or SSE client reconnects?
---
Assign every event a monotonic sequence ID (`id: evt_101`). On reconnect, SSE automatically sends `Last-Event-ID` (and WebSocket clients pass `last_seq` in the handshake), allowing the server to replay missed events from a short Redis Stream or Kafka buffer.
:::

:::qa
How do you scale WebSockets horizontally when User A is on Pod 1 and User B is on Pod 2?
---
Each pod holds local socket file descriptors, so Pod 1 cannot directly write to User B's socket on Pod 2. Place a pub/sub backplane (such as Redis Pub/Sub or Kafka) behind the WebSocket pods so Pod 1 publishes the message and Pod 2 delivers it to User B.
:::

:::qa
When is long polling still preferable to SSE or WebSockets?
---
When supporting restrictive enterprise proxies or legacy clients that buffer streaming HTTP responses or block `Upgrade: websocket` headers. Long polling uses plain request-response HTTP that every proxy understands.
:::

## Problems

Read these official references on WebSockets, Server-Sent Events, and proxy timeouts:

1. [The WebSocket Protocol (RFC 6455)](https://www.rfc-editor.org/rfc/rfc6455.html)
2. [Server-Sent Events API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
3. [WebSockets API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
4. [AWS ALB WebSocket & Idle Timeout](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html#connection-idle-timeout)
5. [Redis Pub/Sub](https://redis.io/docs/latest/develop/interact/pubsub/)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
