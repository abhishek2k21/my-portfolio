---
title: Edge and the API gateway
slug: edge-and-gateway
section: system-design
description: L4 looks at the connection, L7 looks at the path, and the gateway adds auth and a limit. This lesson path has 4 hops.
tags: [gateway, l4, l7]
template: concept
code: none
---

## Why it matters

People treat the load balancer and the gateway as one thing. An interviewer asks where the request stops. L4 looks at the connection, L7 looks at the path, and the gateway adds auth and a limit. In this lesson there are 4 hops from the client to the service. That is not 4 milliseconds. Where you'll see this in a real job: if you repeat auth on every service, every new route is a new bug. Keep it once on the gateway.

## Definition

L4 is a balancer for the connection. L7 is a balancer for the path. An API gateway applies auth and a limit on that request, then sends it to the service.

Think of a campus gate. The card is checked at the gate. A board inside says which building is the library. The building door is separate.

A tiny example: four places to stop, four hops. Time is not inside that count.

## How it works

Point 1. L4 looks at the connection: which machine and which port. It does not know the path. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 2. L7 looks at the path, so /cards and /health can go to different machines. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 3. The gateway adds auth and a limit. It is not a second name for the load balancer. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 4. This lesson path is 4 hops: client to L4, L4 to L7, L7 to the gateway, and the gateway to the service. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 5. 4 is a count of hops, not 4 milliseconds. The time of each hop is a different chapter. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 6. If a health check fails, that machine leaves the hops. The rest of the path stays. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 7. Auth sits once on the gateway. In this lesson each service does not ask for the token again. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 8. Do not repeat the load balancer chapter's algorithm here. The new work is the extra job of the gateway. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

| | L4 | L7 | gateway |
| --- | --- | --- | --- |
| What it is | The connection | The path | Auth and a limit |
| Syntax | A port | /cards or /health | Check the token, then the limit |
| When to use | When you only pick a machine | When the path picks the machine | When every request needs auth |
| Speed or memory | 1 hop | 1 hop | 4 hops along the whole path |
| Common pitfall | Reading the path here | Hiding auth here | Calling 4 a count of milliseconds |

:::diagram
title: Four hops to the service
caption: The request crosses L4, then L7, then the gateway, then the service. That is four hops in this lesson, not four milliseconds.
lane: client | L4 connection | L7 path | gateway | library service
:::

Which one should you pick? L4 for the connection, L7 for the path, and the gateway for auth and the limit. In this lesson that is 4 hops, not 4 milliseconds.

## Example

The client arrives at L4, L7 picks the path, the gateway checks the token and the limit, then the service. That is 4 hops.

Try it yourself. Remove the gateway and go from L7 straight to the service. How many hops remain?

:::answer
3. Client to L4, L4 to L7, L7 to the service. Auth and the limit are not on that path. 4 is wrong for this new path. It was never 4 milliseconds.
:::

## Common mistakes

- Calling 4 hops 4 milliseconds.
- Calling the gateway a second name for the load balancer.
- Trying to read the path at L4.
- Repeating auth on every service.
- Writing the whole load balancer algorithm again here.
- Treating a failed health check as the whole path being down.

## Summary

- **L4.** The connection and the port. The path is not known here.
- **L7.** The path picks the machine, such as /cards and /health.
- **Gateway.** Auth and a limit, then the service.
- **Hops.** This lesson has 4, and they are not milliseconds.
- **Once.** Auth is on the gateway, not on every service.

## Practice

1. If you remove the gateway, how many hops remain?

:::answer
3. Client, L4, L7, then the service. Auth and the limit do not stay on that path. 4 was the count of the old path.
:::

2. Why does L4 not read the path?

:::answer
L4 looks at the connection, up to the port. L7 decides /cards versus /health. Auth is on the gateway. Do not merge the three into one box.
:::

## Interview Q&A

:::qa
Why are L4, L7, and the gateway separate?
---
L4 looks at the connection and the port. L7 looks at the path, so /cards and /health can go different ways. The gateway adds auth and a limit. In this lesson the whole path is 4 hops. That is not 4 milliseconds.
:::

:::qa
Why not auth on every service?
---
In this lesson auth is once on the gateway. If every service asks for the token again, every new route is a new bug. The limit is on the gateway too. The service does its own work, not the gate's work.
:::

:::qa
Why is 4 not a time?
---
It is a count of stops: the client, L4, L7, the gateway, and the four hops between them. There is no clock in this chapter. Remove the gateway and 3 hops remain. The old 4 is wrong for that path.
:::

:::qa
What happens when a health check fails?
---
That machine leaves the hops. The rest of the path stays. The whole site does not go down. The load balancer algorithm is not repeated in this chapter. The new work here is the gateway's auth and limit.
:::
