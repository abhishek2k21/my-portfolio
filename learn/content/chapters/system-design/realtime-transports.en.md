---
title: "WebSockets, SSE and long polling"
slug: realtime-transports
section: system-design
description: "A poll every 2 seconds in a 10 second window wastes 4 requests, and 3 events take 3 holds on long polling while SSE stays on 1 response."
tags: ["websocket","sse","polling"]
template: concept
code: java
---

## Why it matters

A fresher has paid the fee and keeps watching the receipt status. The server has to tell the client about a new event. Asking again and again is one design. Leaving the connection open is another. Short polling asks every 2 seconds. In a 10 second window that is 5 requests, and only 1 carries the event, so 4 are waste. Long polling holds the HTTP request until an event or a timeout, then the client asks again. Three events mean 3 held requests. SSE keeps one HTTP response open. A WebSocket lets both sides speak. An interviewer asks which design removes the empty response. Where you'll see this in a real job: an order status, a receipt that just became ready, or a new line in a class chat. These numbers are lesson assumptions, not measured traffic from an app.

## Definition

A realtime transport is the way a server tells the client about a new event without a refresh. Short polling sends a fresh HTTP request on a timer. Long polling holds that request. SSE, short for Server-Sent Events, keeps one response open and the server writes text down it. A WebSocket starts as HTTP and then becomes a two-way frame channel. A frame is a small message on that channel.

Picture a clerk at a window. Walking back every two minutes to ask is a short poll. Standing at the window until the clerk speaks is a long poll. The clerk calling out through an open window is SSE. A phone where both people talk is a WebSocket.

A tiny example: a poll every 2 seconds across 10 seconds makes 5 requests. One is useful. `PollWaste` prints 4.

## How it works

### Why 4 of the short polls are waste

A short poll is ordinary HTTP. The client sends a GET on each interval. The server answers at once, even when nothing is new. This lesson uses a window of 10 seconds and an interval of 2 seconds. Integer division of `10 / 2` is 5. One of those 5 responses carries the event. The other 4 are empty. `PollWaste` subtracts `useful` from `requests` and prints 4. The waste is in the shape, not in a bug. The event happens once in the window. The other asks find nothing at that moment.

A shorter interval cuts the wait and raises the waste. A longer interval cuts the waste and shows the status late. A window of 20 seconds at the same interval of 2 makes 10 requests. If one is still useful, the waste is 9. The file still holds 10 and 2, so the file still prints 4. Do not call 4 a production metric.

The two-second gap is also a cost. If the event lands between polls, the user stays blind until the next ask. In this lesson that wait can reach 2 seconds.

### Why long polling opens a new hold for each event

Long polling removes the empty answer by holding the request. The server writes no response until an event arrives, or until a timeout. A timeout means the hold ends even with no event. When the event arrives, the hold ends. An HTTP request completes when its response completes. The client must open a new hold to hear the next event. That is why 3 events mean 3 held requests. `HoldCount` sets `longPolls = events` and that side of the print is 3.

A hold that ends on a timeout is still a request. This file does not add timeouts. It only counts events, so the print stays 3.

A gap sits between the end of one hold and the start of the next. An event in that gap stays invisible unless the server buffers it. Without a buffer the event can drop. Long polling is not "always connected". It is one hold after another.

### Why SSE stays on one response

SSE keeps one HTTP response open. The server writes text events down that response, often as a line that starts with `data:`, and does not finish the response. Three events travel on that same response. `HoldCount` sets `sseResponses = 1`. The print is `3 1`: long polling 3, SSE 1.

The client cannot send an event back on that response. The HTTP request is already finished once the response has started. A keystroke, such as one character in a chat, cannot ride up that response. The keystroke needs a second HTTP request, and that is a different design. SSE fits when the server only pushes text. Receipt ready, order shipped, score changed: those move from server to client. The client only listens.

### A WebSocket when the client also sends

A WebSocket starts as an HTTP request, so a proxy that already allows HTTP can pass it. Then an upgrade happens. An upgrade moves that same connection onto another protocol. After that, both sides send frames. A chat keystroke goes up. A new message comes down. One channel does both jobs. SSE does not give you that upward path.

The cost is a special protocol. Some proxies buffer the upgrade or cut it on a timer. When the connection drops, the client has to join again on its own. The server must notice that the old socket is gone, or it keeps writing into a closed channel.

Choose long polling when you cannot hold a special protocol. An old client, or a proxy that only lets a normal HTTP request finish, will not keep SSE or an upgrade alive. Short polling is the fallback when nothing else is allowed. That fallback pays the waste. In this lesson the waste is 4.

:::diagram
title: A hold ends on the event
caption: The client keeps the request on hold until the server writes the event, and the next event needs a new hold.
lane: client | hold | server event
:::

| | short poll | long poll | SSE | WebSocket |
| --- | --- | --- | --- | --- |
| What it is | A fresh GET on each interval | A request held until an event or a timeout | One open HTTP response of text events | HTTP, then an upgrade to frames |
| Direction | The client asks | The client asks, and the server answers late | Server to client, not back | Both sides |
| Requests in this lesson | 5 in 10 seconds, waste 4 | 3 holds for 3 events | 1 response for 3 events | One channel, both ways |
| When to use | When nothing else is allowed | When you cannot hold a special protocol | When the server only pushes text | When the client also sends, such as a keystroke |
| Common pitfall | Calling the 4 empty requests useful | Dropping an event in the gap between holds | Sending a keystroke on that same response | Paying for an upgrade when you only push |

Which one should I pick? SSE when the server only speaks text. A WebSocket when the client also sends a keystroke. Long polling when a special protocol cannot be held. Short polling when nothing else is allowed, and then pay the waste of 4.


## Example

Waste first. Then the holds. Guess: 4, then 3 1.

```java PollWaste.java run
public class PollWaste {
    public static void main(String[] args) {
        // 10 seconds, a poll every 2 seconds, and one useful response
        int window = 10;
        int interval = 2;
        int requests = window / interval;
        int useful = 1;
        System.out.println(requests - useful);
    }
}
```

**Expected output**

```output
4
```

`window` is 10 and `interval` is 2. `requests` is `10 / 2`, which is 5. `useful` is 1. `5 - 1` is 4. `println` writes 4. Those 4 are the empty polls. The one response that carried the event was removed by the subtraction.

```java HoldCount.java run
public class HoldCount {
    public static void main(String[] args) {
        // three events: long polling opens one hold each, SSE stays on one response
        int events = 3;
        int longPolls = events;
        int sseResponses = 1;
        System.out.println(longPolls + " " + sseResponses);
    }
}
```

**Expected output**

```output
3 1
```

`events` is 3. `longPolls` copies that 3, because each event ends one hold. `sseResponses` is 1, because the same response stays open. The print is `3 1`, with one space. The code does not add timeouts.

Try it yourself. If the window were 20 seconds at the same interval, what would the waste be?

:::answer
9. 20 / 2 is 10 requests, one is useful, and the waste is 9. The file still uses a window of 10, so `PollWaste` still prints 4. The print changes only after the window in the file changes.
:::


## Common mistakes

- Calling all five polls useful. One is useful, and 4 are waste.
- Treating long polling as SSE. Three events open 3 holds, while SSE stays on 1 response.
- Sending the client's keystroke on the open SSE response. That path does not go upward.
- Opening a WebSocket for a server-only push, when SSE is enough for text.
- Calling 4 a measured waste from an app. A window of 20 makes the waste 9, and the file prints 4.

## Summary

- **Short poll.** An ask every 2 seconds across 10 seconds makes 5 requests, and 4 are waste.
- **Long poll.** Each event ends a hold, so 3 events mean 3 held requests.
- **SSE.** One response stays open, the server writes text, and the client cannot send back on it.
- **WebSocket.** After the HTTP upgrade, frames move both ways, such as a chat keystroke.
- **Fallback.** Use long polling when a special protocol is impossible. Use a short poll when nothing else is allowed, and pay the waste.

The next chapter is Idempotency. A retried real-time send can apply twice unless the key stays the same.

## Practice

1. Why does `PollWaste` print 4?

:::answer
The window is 10 and the interval is 2, so the requests are 5. One response is useful. 5 minus 1 is 4. Those 4 are empty polls. A window of 20 would give 9 by the same rule, and the file still prints 4.
:::


2. Why is long polling 3 and SSE 1 for the same 3 events?

:::answer
Long polling ends the hold on each event, and the client opens a new hold. SSE keeps one response open and writes the three events down it. `HoldCount` prints `3 1`. Timeouts are not in that count.
:::


## Interview Q&A

:::qa
Why call 4 of the short-poll requests waste?
---
In a 10 second window the poll goes out every 2 seconds, so there are 5 requests. The event arrives in one response. The other 4 are empty. `PollWaste` subtracts 1 from 5 and prints 4. A shorter interval cuts the wait and adds empty requests. This is not measured traffic from an app.
:::


:::qa
Why does long polling open 3 requests for 3 events?
---
The server holds the request until an event or a timeout. When the event arrives, the response ends. The client opens a new hold for the next event. That is why 3 events mean 3 held requests. SSE writes those same 3 events down one open response, so its count is 1. `HoldCount` prints both as `3 1`.
:::


:::qa
Why can a chat keystroke not ride on SSE?
---
SSE writes text from the server to the client. Once the response has started, the HTTP request is already finished. The client cannot send a frame up that same response. A keystroke needs a second request. A WebSocket sends both ways after the upgrade, so a chat character can use that channel. A receipt status alone can stay on SSE.
:::


:::qa
When is long polling the right place instead of a WebSocket?
---
When you cannot hold a special protocol. Some proxies only let a normal HTTP request finish, and they cut an upgrade or an open SSE stream. A held request per event is then the fit. A short poll is the fallback behind that, when even a hold is not allowed, and this lesson prices its waste at 4. Do not put either one under a chat keystroke.
:::
