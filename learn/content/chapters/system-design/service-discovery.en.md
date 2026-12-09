---
title: Service discovery
slug: service-discovery
section: system-design
description: A name turns into the addresses that can take a call right now. A health failure removes that address.
tags: [discovery, health, registry]
template: concept
code: none
---

## Why it matters

You do not call a program at the address you copied yesterday. Machines come and go, so you call a name. An address that has stopped answering and still sits in the list sends the call to a box that does no work. An interviewer asks whether the live list sits with the caller or with a front in the middle. Where you'll see this in a real job: the name `payments` stays, and the processes behind it change. This lesson assumes 4 instances are registered, one fails its health check, and 3 remain. That 3 is not milliseconds. It is a count of instances left, not a measured fleet from any company.

## Definition

Service discovery is the job that turns a name into the addresses that can take a call right now. The name stays. The address changes when an instance starts, stops, or fails a health check. A health check is the test that the process is answering. Discovery is not load balancing. Balancing picks one address from the list. Discovery builds that list.

The tiny example is this lesson's number. Four instances are registered. One fails. Three addresses remain. Four minus one is three. Two failures leave four minus two, which is 2. The old 3 is wrong for that new input.

## How it works

### Register, heartbeat, drop

When an instance starts, it gives the registry its address. The registry is the list that keeps addresses under a name. The instance keeps sending a heartbeat. A heartbeat is a short message: I am still here. On a clean stop it removes its own address. A crash sends no clean message. The health check fails, and the address drops. If the port is open and the process is hung, you still remove the address on that failure. In this lesson 1 of 4 leaves and 3 remain. There is no extra grace count here, and 3 is not a unit of time.

The next lookup sees those 3. The old list, which had 4, is now wrong. A caller that cached 4 and did not refresh will call the failed address again. The drop works when the next read sees the new list. A cache with no refresh makes discovery a lie.

The registry itself is reached through a seed address you already know. Looking it up by the same name is a loop, because the name lives in that list. The other programs are found by name after that seed. Say the seed first, then the live list.

### Client-side

On the client side the caller asks the registry for the name, takes the live addresses, and picks one. In this lesson the pick is from 3, not from 4. Round robin or random, the set size stays 3. There is no extra hop in the middle. A hop is one network step. That is the gain. The cost is that every caller must keep the list fresh. One caller holds the old list and another holds the new one, so one name tells two truths. Choose this when callers can refresh.

### Server-side

On the server side the caller hits one stable front. The front reads the live list from the registry and forwards. The caller never sees the 4 addresses. The drop happens inside the front, and the next forward goes to the 3. The drop lives in one place, so a new caller does not need a separate library. The cost is that the front is itself a hop and can fail. A stale list on the front also sends traffic to a dead box. In both styles the live set is one set. The difference is whose hands hold the list.

:::diagram
title: One failed address leaves the registry
caption: Four lesson instances are registered under one name. One fails its health check, that address is removed, and the next lookup returns the three that remain.
lane: name registry | failed address | three live addresses
:::

| | client-side | server-side |
| --- | --- | --- |
| What it is | The caller reads the registry and picks an address | The caller hits one front, and the front picks |
| Syntax | Look up the name, then choose one of the three live | Call the name or the front, then forward |
| When to use | Clients can keep a list fresh and you want no extra hop | You want the drop in one place and a simple caller |
| Performance or memory | The caller holds the list. After one failure the list has 3 | The caller never sees the 4 addresses |
| Common pitfall | A stale cache still contains the failed address | Hardcoding an IP and treating the front as optional |

Which one should you pick? Client-side when callers can keep the list fresh and you do not want an extra hop. Server-side when the drop should live in one place and the caller should stay simple. In both, a health failure must remove the address. 4 minus 1 equals 3, once the next lookup reads the new list.

## Example

At the start of this lesson `pay-1`, `pay-2`, `pay-3`, and `pay-4` are registered. Health fails on `pay-4`. The registry removes it. The next lookup returns `pay-1`, `pay-2`, and `pay-3`. The count is 3. These are three instances, not three milliseconds. Four minus one is three. You can write that arithmetic on a board.

On the client side the caller picks one of those three. On the server side the caller only calls `payments`, and the front forwards to one of those same three. The live set is one set. The difference is whether the list sits with the caller or with the front. If a stale cache still holds `pay-4`, the call fails even though the registry is right. Without a refresh the drop is only half done.

Try it yourself. If two of the four fail their health checks, how many addresses does the next fresh lookup return?

:::answer
2. Four minus two. The number 3 belonged to one failure. With two failures the count that remains is two. Client-side or server-side, that is the size of the live set once the list has refreshed. The count is not time.
:::

## Common mistakes

- Leaving an address in the list after a health failure because the port is still open.
- Calling 4 and 3 milliseconds, or a measured fleet from a company.
- Treating client-side and server-side as the same job. The owner of the list is different.
- Treating a long DNS TTL as a health check. A TTL keeps an old address by time. The health drop removes it on failure.
- Looking up the registry by the name it stores itself. The seed address has to be separate.
- Replacing discovery with balancing. Balancing only picks from the list discovery built.

## Summary

- **Name to address.** Service discovery turns a stable name into the addresses that can take a call right now.
- **Drop.** A health failure removes that address. In this lesson 1 of 4 leaves, and 3 remain.
- **Client-side.** The caller takes the list and picks one of the three.
- **Server-side.** The caller hits one front. The front forwards from the live list.
- **Fresh list.** A stale cache calls a dead address. Without a refresh the drop is only half done.

## Practice

1. Two of 4 instances fail their health checks. How many addresses does the next fresh lookup return?

:::answer
2. The lesson arithmetic is registered minus failed. 4 minus 2 equals 2. The 3 you computed for one failure is wrong for this input. Client-side or server-side, the live set is size 2 only after the list has refreshed. These are instances, not milliseconds.
:::

2. The caller still holds an old list that contains the failed address. Why does the call fail even after the registry is right?

:::answer
Because the caller did not read the new list. The drop has already happened in the registry, but the cache still knows that one failed address. The gain of discovery arrives on the next read. Without a refresh you call a dead address even when the board is right.
:::

## Interview Q&A

:::qa
What is the difference between client-side and server-side discovery?
---
On the client side the caller reads the live addresses from the registry and picks one. In this lesson that choice is among 3 addresses, after one failure. On the server side the caller hits one stable front, and the front looks at the registry and forwards. The caller never sees the instances. In both, a health failure must remove the address. The difference is whether the list sits with the caller or with the front. The front is also a hop, so it can fail on its own.
:::

:::qa
Why do you remove an address on a health failure instead of waiting for the process to exit?
---
The port can stay open while the process is hung. A health check is the test that the process is answering. That call spends the caller's time and does no work. The lesson rule is that a health failure takes the address off the list at once. A crash sends no clean deregister, so the same check does the drop. In this example 4 were registered, 1 failed, and the next lookup returns 3. That 3 is instances. This lesson has no separate grace number.
:::

:::qa
How would you say 4 and 3 in an interview?
---
First say that this is a lesson assumption, not a company's fleet count, and not milliseconds. Then read the inputs: 4 registered, 1 health failure. The count that remains is 4 minus 1, which is 3. If the listener asks for two failures, do not give 3 from memory. 4 minus 2 equals 2. The discovery question is that the next lookup returns the live set, not the old full list.
:::

:::qa
How does the registry itself get found, and why is DNS not enough?
---
You already know the registry's seed address. Looking it up by the name it stores is a loop, because the name lives in that registry. The other programs are found by name after that seed. DNS can bind a name to an address, but a long TTL keeps a dead address looking alive. The health drop removes the address on failure. In this lesson 3 addresses remain after the removal. Having a name is not enough. You need the live set, and you need a refresh.
:::
