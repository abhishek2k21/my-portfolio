---
title: Proxy and gateway
slug: edge-and-gateway
section: system-design
description: A path through an L4 proxy and a gateway is 3 hops, and a direct call to the fee service is 1 hop.
tags: [proxy, gateway]
template: concept
code: none
---

## Why it matters

A request often passes through several network hops before it reaches a backend service, and each hop is allowed to inspect different parts of the traffic. In a system design interview, you need to explain that separation clearly: who sees the network connection, who reads the URL path, and who validates the auth token. In a real system, an external caller hits your edge infrastructure to open a fee page, and the front-facing layer decides what can be inspected or blocked before any application code runs. In this lesson, we compare a 3-hop edge path against a 1-hop direct call. Using a baseline assumption of 2 ms per hop, that is 6 ms versus 2 ms — numbers you can easily adjust for your own network topology.

## Definition

An **L4 proxy** operates at the transport layer and only sees connection metadata: source and destination IP addresses and ports. An **L7 proxy** operates at the application layer and can read the HTTP host and URL path. An **API gateway** is an L7 entry point that goes a step further by authenticating the caller, enforcing rate limits, and then forwarding the request. Finally, a **reverse proxy** is the general term for any front-facing box that accepts external traffic and forwards it inward; whether it is L4 or L7 determines what it can inspect.

To keep the math concrete: a path from browser → L4 proxy → API gateway → fee service takes 3 hops, whereas a direct call from the browser to the fee service takes 1 hop — a difference of 2 extra hops.

## How it works

### What each hop can inspect

The 3-hop path in this lesson gives us a fixed baseline to count network overhead. First, the browser opens a TCP connection to the L4 proxy (hop 1). Next, the L4 proxy forwards that connection to the API gateway (hop 2). Finally, the gateway calls the upstream fee service (hop 3). By contrast, a direct call skips both intermediaries and hits the service in 1 hop, saving 2 hops.

If we assume each network hop adds 2 ms of latency, the 3-hop path takes 6 ms while the 1-hop direct path takes 2 ms. If your network has 5 ms hops instead, those same paths take 15 ms and 5 ms. Always state the hop count (3 vs 1) before multiplying by your per-hop latency assumption.

Because the L4 proxy only inspects source/destination IPs and ports, it cannot read `/fee` or `/card` in the URL. Asking an L4 proxy to route `/fee` traffic to one backend and `/card` traffic to another is asking for application-layer data it never parses.

The API gateway, on the other hand, terminates HTTP and sees the full path. It can route `/fee` to the fee service and `/card` to the card service, while also validating the caller's token and enforcing rate limits. While a plain L7 proxy can split traffic by path without checking auth, an API gateway centralizes both routing and security checks in one place in front of your services.

### The direct path trade-off

The 1-hop direct path takes only 2 ms in our baseline, saving 2 hops (4 ms). However, because the gateway is bypassed, the fee service must validate the auth token itself — and so must the card service, or any other service exposed directly to callers. You trade 2 extra hops of latency on the long path to keep authentication and rate limiting in a single place rather than duplicating them across every service.

Remember that "reverse proxy" simply describes the front-facing role: if it only forwards connections by IP and port, it acts as an L4 hop; if it inspects paths and validates tokens, it acts as an API gateway. (The load-balancer spread of 4, 3, and 3 from the previous chapter still applies behind these doors; this chapter focuses on what each hop is allowed to read.)

:::diagram
title: The gate, the path, and the token
caption: The L4 proxy sees only the connection. The gateway reads the path, checks the token, and only then calls the fee service.
lane: college gate | path desk | fee service
:::

| | L4 proxy | L7 path | API gateway |
| --- | --- | --- | --- |
| What it is | A hop that sees the connection | A hop that sees the path | An L7 hop that adds auth and a limit |
| Syntax | address and port | host and path, such as /fee | check the token, then forward |
| When to use | You only steer a connection | /fee and /card must split | The door must know who is calling |
| Performance or memory | 1 of the 3 hops, no path to parse | Reads the path on its hop | The check sits on a hop inside the 3 |
| Common pitfall | Expecting it to read /fee | Splitting the path and skipping the token | A direct call that never meets this door |

Pick the 3-hop path when the token and the limit must live once, in front. Pick the 1-hop path when each service checks the token. At 2 ms a hop the paths are 6 ms or 2 ms. At 5 ms a hop they are 15 ms and 5 ms. The spread 4, 3, and 3 belongs to the previous chapter.

## Example

The caller opens the fee window from outside.

Long path: browser to L4, L4 to gateway, gateway to fee service. Count the arrows. That is 3 hops. At 2 ms each, the network time in this lesson is 6 ms. The L4 hop knows the connection and does not know that the path is `/fee`. The gateway reads `/fee`, checks the token, applies the limit, and only then calls the service.

Direct path: browser to fee service. That is 1 hop and 2 ms. The service must check the token, because the gateway was not on the path. The saving is 2 hops, which is 4 ms at 2 ms each. The cost is a copied check. Drop only the L4 proxy and the path is browser to gateway to fee service, which is 2 hops and 4 ms. The token check stays, because the gateway stayed.

Try it yourself. If you drop the L4 proxy and keep the gateway, how many hops are on the path from the browser to the fee service?

:::answer
2. The browser calls the gateway, and the gateway calls the fee service. The lesson time at 2 ms a hop is 4 ms. The L4 hop was the one that could not read the path, so dropping it does not remove the token check. The full long path is still 3 hops and 6 ms when the L4 proxy stays.
:::

## Common mistakes

- Asking the L4 proxy to route `/fee` and `/card`. It sees the connection, not the path.
- Calling 6 ms a measured page load. It is 3 hops times a lesson time of 2 ms. At 5 ms a hop the same path is 15 ms.
- Putting the token check in every service and also in the gateway, then giving two different answers.
- Drawing the load-balancer spread again. That chapter already printed 4, 3, and 3.
- Adding a separate proxy box when the L4 hop or the gateway is already that box.

## Summary

- **Three hops.** Browser, L4 proxy, gateway, and fee service are 3 hops on the long path, and at 2 ms each that is 6 ms.
- **One hop.** A direct call to the fee service is 1 hop and 2 ms, and the service checks the token. The extra hops are 2, which is 4 ms.
- **L4.** That hop sees the address and the port. It does not read `/fee` or `/card`.
- **Gateway.** It reads the path, checks the token, applies a limit, and then forwards. A plain L7 split can skip the token.
- **Assumption.** At 2 ms a hop the paths are 6 ms and 2 ms. At 5 ms they are 15 ms and 5 ms. The spread 4, 3, and 3 stays in the previous chapter.

The next chapter is the rate limit itself: a cap on how many requests one caller may make in a window of time.

## Practice

1. What may the L4 hop read on the fee call, and what is it missing?

:::answer
It may read the addresses and the ports, the connection. It does not read `/fee` or `/card`. A split between the fee service and the card service needs a hop that sees the path, which in this lesson is the gateway. On the long path that L4 hop is 1 of the 3, and the whole path is 6 ms at 2 ms a hop.
:::

2. Why is the direct path 2 ms in this lesson, and what did you give up?

:::answer
One hop times 2 ms is 2 ms. You gave up the single door. The fee service must check the token itself, and so must any other service a caller can reach directly. The long path spends 2 extra hops so that check lives once. Those 2 hops are 4 ms at 2 ms each. At 5 ms a hop the direct path would be 5 ms and the long path 15 ms.
:::

## Interview Q&A

:::qa
What is the difference between L4 and L7 here?
---
L4 sees the connection, the addresses and the ports, and can forward that connection. It does not see `/fee`. L7 sees the host and the path, so it can send `/fee` and `/card` to different services. In this lesson the gateway is the L7 hop that also checks a token and applies a limit. The long path that includes an L4 proxy and that gateway is 3 hops, which is 6 ms at 2 ms a hop.
:::

:::qa
Where do 6 ms and 2 ms come from?
---
This lesson sets each hop at 2 ms, an assumption, separate from a measured ping. The long path has 3 hops, so 3 times 2 is 6 ms. The direct path has 1 hop, so it is 2 ms. The extra hops are 2, which is 4 ms. If you set the hop to 5 ms, the same paths are 15 ms and 5 ms. Say the hop count before the product. Dropping only the L4 proxy leaves 2 hops.
:::

:::qa
Why put auth on the gateway?
---
So the token is checked once, in front of the fee service and the card service. A direct call of 1 hop skips that door, and each service must check the token or a caller walks past it. The cost of the single door is the extra hops, 2 in this lesson, and 4 ms at 2 ms each. The limit can sit on that same door. The next chapter asks which machine remembers the count. This chapter does not redo the spread of 4, 3, and 3.
:::

:::qa
What is a reverse proxy in this lesson?
---
It is the box in front that forwards inward. With only the connection, it is the L4 hop. With the path and a token check, it is the gateway. The load balancer chapter already printed 4, 3, and 3. This chapter says what each hop may read, and it prices the long path at 6 ms when each hop is 2 ms.
:::
