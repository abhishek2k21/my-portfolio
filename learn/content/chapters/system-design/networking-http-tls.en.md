---
title: "DNS, TCP/UDP, HTTP and TLS"
slug: networking-http-tls
section: system-design
description: "Four hops of 20, 30, 40, and 10 sum to 100 ms, and 18 requests take 3 waves on HTTP/1.1 while HTTP/2 takes 1."
tags: ["dns","tcp","tls"]
template: concept
code: java
---

## Why it matters

A fresher opens the fee page and blames the server. The wait often happens before the page bytes exist. The browser holds a name, not an address. It turns that name into an address, opens a TCP connection, agrees TLS keys, and only then sends the HTTP byte. In this lesson those four hops are 20, 30, 40, and 10 milliseconds, and the sum is 100. An interviewer asks how many waves 18 small files take. Where you'll see this in a real job: the fee page loads CSS, a photo, and a script as separate requests. HTTP/1.1 keeps about 6 connections and finishes one response at a time on each, so 18 requests take 3 waves. HTTP/2 runs those streams on one TCP connection, so the wave count in this lesson is 1. These numbers are lesson assumptions, not a measured time from an app.

## Definition

A browser request reaches the server only after a name becomes an address, a connection opens, keys are agreed, and an HTTP byte finally leaves. DNS turns the name into an address. TCP is a reliable ordered stream, which means the bytes arrive in order, and it pays a handshake before any page byte. UDP sends datagrams. A datagram is one packet that stands alone. UDP skips the handshake and can drop a packet. HTTP is the question and the answer carried in those bytes. TLS agrees the keys before the HTTP bytes move.

Picture handing over a fee receipt in person. You look up the room number, you knock and wait, and you agree that the paper stays private on the way. A postcard needs no knock, and the wind can take it.

A tiny example: the four lesson hops are 20, 30, 40, and 10 milliseconds. `RequestHops` adds them and prints 100.

## How it works

### Why DNS is the first hop

A router forwards a packet by address. A person remembers a name, such as fees.college.example. DNS is the lookup that turns the name into an address. The first lookup is a round trip, and this lesson prices it at 20 ms. Later files on the same host reuse that address, so 18 requests do not mean 18 times 20 ms. Do not call 20 a measured DNS time from a campus.

### Why TCP pays a handshake, and why UDP does not

TCP promises that bytes arrive in order and that a missing byte is asked for again. Both sides agree sequence numbers first. That agreement is the handshake. Three packets, SYN, SYN-ACK, and ACK, leave before the fee HTML. This lesson prices them at 30 ms. Without the agreement, TCP cannot detect the loss.

UDP makes no such promise. Each datagram travels alone, with no handshake. If a packet drops, UDP itself does not tell the sender. A live score can miss one tick and still be useful on the next tick. A fee receipt cannot. A dropped receipt is an unfinished payment, so the receipt rides TCP.

### The 40 ms of TLS sits inside the 100

TCP delivers bytes and does not hide them. On a campus wifi the fee amount is readable if there are no keys. TLS agrees those keys before the HTTP byte. This lesson prices that handshake at 40 ms, and the 40 sits inside the sum. The four hops are 20, 30, 40, and 10. `RequestHops` prints their sum, 100. Adding TLS again on top of 100 produces 140, a double count. The HTTP byte itself is the fourth hop, 10 ms. Set DNS to 50 and leave the others at 30, 40, and 10, and the new sum is 130. The file still contains 20, so it still prints 100.

### Three waves on HTTP/1.1

Practical HTTP/1.1 sends one response at a time on a connection. The spec allows pipelining. Browsers mostly skipped it because one slow response blocked the rest, and they opened about 6 connections to one host. A wave is one round in which each connection can finish one response. One wave finishes 6 requests. Eighteen requests need three rounds.

`ConnectionWaves` computes that ceiling. `(requests + http11 - 1) / http11` keeps a remainder that integer division would drop. 18 + 6 - 1 is 23, and 23 / 6 is 3. The extra term matters when a remainder is left. Nineteen requests give 19 / 6 as 3 in integer division and forget one request. (19 + 6 - 1) / 6 is 4. The file uses 18, so the waves are 3.

### One HTTP/2 wave, and head-of-line blocking

HTTP/2 multiplexes many streams on one TCP connection. A stream is one ordered sequence of bytes with its own id inside the connection. The wave count in this lesson is 1, because one connection does not wait for separate rounds. The code assigns `waves2 = 1`. It does not divide 18.

TCP is still one ordered byte stream. If a packet in the middle is lost, later bytes cannot be read until that packet returns. Every HTTP/2 stream shares that byte stream, so one loss stalls all of them. That stall is head-of-line blocking. On HTTP/1.1 a loss stalled only the connection that lost the packet. HTTP/2 removed the HTTP-level stall and kept the TCP-level stall.

### HTTP/3 on QUIC

HTTP/3 runs on QUIC. QUIC uses UDP, so there is no single TCP byte stream, and each stream keeps its own order. The stream that needs the missing bytes waits. A stream whose data was not in that packet keeps moving. One lost packet does not freeze the other streams. This lesson does not retune the 100 ms for an HTTP/3 handshake. The 100 is the time of the first path. The 3 is a count of rounds. Do not multiply one by the other.

:::diagram
title: Four hops before the fee byte
caption: The four lesson hops are DNS, the TCP handshake, TLS, and the HTTP byte, and their sum is 100 ms.
lane: browser | DNS | TLS | origin
:::

| | TCP | UDP | QUIC |
| --- | --- | --- | --- |
| What it is | A reliable ordered stream | A datagram alone, with no order promise | A transport on UDP, with reliability per stream |
| Handshake | Yes, sequence numbers come first | No, the first packet leaves directly | Its own handshake, not the TCP one |
| Loss | The packet is requested again and the stream can stall | A packet can drop, and UDP does not report it | One stream waits, and the others keep going |
| When to use | A fee page or a receipt, where every byte matters | A small update where one miss is acceptable | HTTP/3, where one loss must not freeze every stream |
| Common pitfall | One loss stalls every HTTP/2 stream | Putting a receipt on UDP | Treating the 100 ms TCP sum as the HTTP/3 bill |

Which one should I pick? TCP for a fee page and a receipt. QUIC when one lost packet must not freeze the other streams. UDP when a dropped datagram does not ruin the work.


## Example

The hops first. Then the waves. Guess: 100, then 3 1.

```java RequestHops.java run
public class RequestHops {
    public static void main(String[] args) {
        // lesson assumption: DNS, TCP handshake, TLS, then the HTTP byte, in ms
        int[] hops = {20, 30, 40, 10};
        int sum = 0;
        for (int hop : hops) sum += hop;
        System.out.println(sum);
    }
}
```

**Expected output**

```output
100
```

`hops` holds 20, 30, 40, and 10. `sum` starts at 0. The loop adds each hop into `sum`. After 20 the total is 50, after 40 it is 90, and after 10 it is 100. `println` writes 100. That is the lesson sum of DNS, the TCP handshake, TLS, and the HTTP byte.

```java ConnectionWaves.java run
public class ConnectionWaves {
    public static void main(String[] args) {
        // 18 requests, 6 HTTP/1.1 connections, and 1 HTTP/2 connection
        int requests = 18;
        int http11 = 6;
        int waves11 = (requests + http11 - 1) / http11;
        int waves2 = 1;
        System.out.println(waves11 + " " + waves2);
    }
}
```

**Expected output**

```output
3 1
```

`requests` is 18 and `http11` is 6. `(18 + 6 - 1) / 6` is 23 / 6 in integer division, which is 3. `waves2` is not a division. The code assigns 1, because HTTP/2 is one wave in this lesson. The print is `3 1`, with one space between the numbers.

Try it yourself. If DNS were 50 ms and the other hops stayed 30, 40, and 10, what would the sum be?

:::answer
130. 50 + 30 + 40 + 10. The file still stores 20 in `hops`, so `RequestHops` still prints 100. The print changes only after the input in the file changes.
:::


## Common mistakes

- Calling 100 ms a measured time from an app. It is the sum of four lesson hops.
- Adding TLS on top of 100. The 40 is already inside that sum.
- Treating 18 requests as one wave on HTTP/1.1. Six connections take 3 waves.
- Treating the single HTTP/2 wave as safe from loss. One TCP packet can stall every stream.
- Multiplying 100 by the 3 waves. One number is the first path. The other is a count of rounds.

## Summary

- **First path.** DNS 20, TCP 30, TLS 40, and the HTTP byte 10 sum to 100 ms.
- **Waves.** Eighteen requests on 6 HTTP/1.1 connections make 3 waves, by the ceiling.
- **HTTP/2.** The wave in this lesson is 1, and one lost TCP packet can stall every stream.
- **QUIC.** HTTP/3 keeps reliability per stream on UDP, so one loss does not freeze the others.
- **Two models.** 100 is time and 3 is rounds. Do not multiply one by the other.

The next chapter is Estimation (back-of-the-envelope). It turns rates into daily requests and bytes.

## Practice

1. What does `RequestHops` print, and which four numbers add up to 100?

:::answer
100. The array is 20, 30, 40, and 10. Those are DNS, the TCP handshake, TLS, and the HTTP byte. The 40 is already inside the sum. Adding it again makes 140, and that is not this lesson's account.
:::


2. Why do 18 requests on 6 connections take 3 waves on HTTP/1.1?

:::answer
One connection finishes one response at a time. One wave finishes 6 requests. Three waves finish 18. The code computes `(18 + 6 - 1) / 6`, which is 3. The HTTP/2 wave in this file is assigned as 1.
:::


## Interview Q&A

:::qa
What does the 100 ms add up?
---
It is the first path in this lesson: DNS 20, the TCP handshake 30, TLS 40, and the HTTP byte 10. `RequestHops` adds those four numbers and prints 100. TLS is not outside that 100. This is not a measured time from an app. If DNS were 50 the sum would be 130, and the file would still print 100.
:::


:::qa
Why do 18 requests take 3 waves on HTTP/1.1?
---
Practical HTTP/1.1 keeps one response at a time on a connection. A browser opens about 6 connections to one host. Each wave finishes 6 requests, so 18 requests need 3 waves. `ConnectionWaves` gets 3 from the ceiling `(18 + 6 - 1) / 6`. With 19 requests that same formula gives 4, while plain integer division would drop the leftover request.
:::


:::qa
What does a loss still break after HTTP/2 cuts the waves to 1?
---
HTTP/2 runs many streams on one TCP connection, so this lesson's wave is 1. TCP is still one ordered byte stream. If a packet is lost, later bytes cannot be read until it returns. Every stream shares that byte stream, so every stream waits. That wait is head-of-line blocking. On HTTP/1.1 a loss stopped only the connection that lost the packet.
:::


:::qa
Why does HTTP/3 avoid freezing the other streams on one lost packet?
---
HTTP/3 runs on QUIC, and QUIC uses UDP. Each stream has its own reliability. The stream that needs the missing bytes waits. A stream whose data was not in that packet keeps going. The 100 ms in this lesson is not a new bill for that transport. It is the first path of DNS, TCP, TLS, and the HTTP byte.
:::
