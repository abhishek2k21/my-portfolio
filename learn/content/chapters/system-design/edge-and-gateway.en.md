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

A fee call can pass three doors before it reaches the service, and each door is allowed to see something different. An interviewer wants that difference: the connection, the path, and the token. A student opens the fee window from outside the college network. This lesson counts 3 hops on the long path and 1 hop on a direct call. At a lesson time of 2 ms a hop, that is 6 ms against 2 ms. These numbers are assumptions. They are not a measured ping, and they are not a company's traffic. This chapter does not redo how a load balancer spreads calls.

## Definition

An L4 proxy sees the connection: the addresses and the ports. An L7 proxy sees the path. An API gateway is the L7 door that also checks who is calling and applies a limit, then forwards. A reverse proxy is simply the box in front that forwards inward. L4 or L7 says what that box may read.

Think of the college gate. The guard sees that you entered, which is the connection, and does not read your form. The desk inside reads which window you want, fee or card. The fee clerk checks your id and stops a repeat that already hit the limit.

A tiny example: browser, L4 proxy, gateway, fee service is 3 hops. Browser straight to the fee service is 1 hop. The extra hops are 2.

## How it works

### What each hop may see

The long path in this lesson is fixed so you can count it. The browser opens a connection to the L4 proxy. That is hop 1. The proxy forwards the connection to the gateway. That is hop 2. The gateway calls the fee service. That is hop 3. A direct call skips the proxy and the gateway, so the path is 1 hop. Three minus one is 2 extra hops.

Each hop is 2 ms in this lesson, a made-up network time so the count has a unit. Three hops are 6 ms. One hop is 2 ms. Change the per-hop time to 5 ms and the same paths are 15 ms and 5 ms. The 2 ms is not a ping from the campus, and 6 ms is not a measured page load. Say 3 and 1 before you say 6 and 2.

The L4 hop may read the source address, the destination, and the ports. It may pass the connection onward. It may not read `/fee` or `/card`, because it does not look at the path. Asking an L4 proxy to send fee calls one way and card calls another asks it for a fact it does not have.

The gateway is the hop that has the path. It can send `/fee` to the fee service and `/card` to the card service. On top of that path it checks a token and applies a limit. Where that limit's counter lives is the next chapter. Here the gateway is only the place the check can sit, once, in front of the services. A plain L7 proxy can split the path and still skip the token. The gateway is that proxy plus the check.

### The direct path

The direct path is 1 hop and 2 ms in this lesson. The fee service checks the token itself, because the gateway was skipped. You saved 2 hops and copied the check. The long path spends those extra hops so the token and the limit live in one place. A reverse proxy is that front box. When it only has the connection it is the L4 hop, and when it has the path and the token it is the gateway.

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

Which path should you pick? The 3-hop path when the token and the limit must live once, in front. The 1-hop path when each service checks the token and you want the smaller count. Say the lesson time with the count: 2 ms a hop, so 6 ms or 2 ms.

## Example

The student opens the fee window from outside.

Long path: browser to L4, L4 to gateway, gateway to fee service. Count the arrows. That is 3 hops. At 2 ms each, the network time in this lesson is 6 ms. The L4 hop knows the connection and does not know that the path is `/fee`. The gateway reads `/fee`, checks the token, applies the limit, and only then calls the service.

Direct path: browser to fee service. That is 1 hop and 2 ms. The service must check the token, because the gateway was not on the path. The saving is 2 hops. The cost is a copied check.

Try it yourself. If you drop the L4 proxy and keep the gateway, how many hops are on the path from the browser to the fee service?

:::answer
2. The browser calls the gateway, and the gateway calls the fee service. The lesson time at 2 ms a hop is 4 ms. The L4 hop was the one that could not read the path, so dropping it does not remove the token check.
:::

## Common mistakes

- Asking the L4 proxy to route `/fee` and `/card`. It sees the connection, not the path.
- Calling 6 ms a measured page load. It is 3 hops times a lesson time of 2 ms.
- Putting the token check in every service and also in the gateway, then giving two different answers.
- Drawing the load-balancer spread again. That chapter already printed 4, 3, and 3.
- Adding a separate proxy box when the L4 hop or the gateway is already that box.

## Summary

- **Three hops.** Browser, L4 proxy, gateway, and fee service are 3 hops on the long path.
- **One hop.** A direct call to the fee service is 1 hop, and the service checks the token.
- **L4.** That hop sees the address and the port, and it does not read the path.
- **Gateway.** It reads the path, checks the token, applies a limit, and then forwards.
- **Assumption.** At 2 ms a hop the paths are 6 ms and 2 ms. Change the 2 ms and both products change.

## Practice

1. What may the L4 hop read on the fee call, and what is it missing?

:::answer
It may read the addresses and the ports, the connection. It does not read `/fee` or `/card`. A split between the fee service and the card service needs a hop that sees the path, which in this lesson is the gateway.
:::

2. Why is the direct path 2 ms in this lesson, and what did you give up?

:::answer
One hop times 2 ms is 2 ms. You gave up the single door. The fee service must check the token itself, and so must any other service a caller can reach directly. The long path spends 2 extra hops so that check lives once.
:::

## Interview Q&A

:::qa
What is the difference between L4 and L7 here?
---
L4 sees the connection, the addresses and the ports, and can forward that connection. It does not see `/fee`. L7 sees the host and the path, so it can send `/fee` and `/card` to different services. In this lesson the gateway is the L7 hop that also checks a token and applies a limit. The long path that includes an L4 proxy and that gateway is 3 hops.
:::

:::qa
Where do 6 ms and 2 ms come from?
---
This lesson sets each hop at 2 ms, an assumption, not a campus ping. The long path has 3 hops, so 3 times 2 is 6 ms. The direct path has 1 hop, so it is 2 ms. The extra hops are 2. If you set the hop to 5 ms, the same paths are 15 ms and 5 ms. Say the hop count before the product.
:::

:::qa
Why put auth on the gateway?
---
So the token is checked once, in front of the fee service and the card service. A direct call of 1 hop skips that door, and each service must check the token or a caller walks past it. The cost of the single door is the extra hops, 2 in this lesson, and 4 ms at 2 ms each. The limit can sit on that same door. The next chapter asks which machine remembers the count.
:::

:::qa
What is a reverse proxy in this lesson?
---
It is the box in front that forwards inward. If it only has the connection, it is the L4 hop. If it has the path, it is the L7 hop, and with a token check it is the gateway. You do not add a fourth box just to hold the name. The load balancer chapter already chose how to spread calls. This chapter only says what each hop is allowed to read.
:::
