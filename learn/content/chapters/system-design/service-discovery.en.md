---
title: Service discovery
slug: service-discovery
section: system-design
description: A name becomes the addresses that can take a call now, and a failed health check removes that address.
tags: [discovery, health, registry]
template: concept
code: none
---

## Why it matters

You do not call a service by an IP you copied yesterday. You call it by name, because machines come and go. An address that stays on the list after health fails sends the call to a box that will not answer. An interviewer asks who holds the live list, the client or a front in the middle. Where you will see this in a real job: the name `payments` stays, and the processes behind it change. The lesson assumption is that 4 instances are registered, 1 fails health, and 3 remain. That 3 is not 3 milliseconds. It is a count of the instances that remain, not a measured fleet from a company.

## Definition

Service discovery turns a service name into the addresses that can take a call right now. The name stays stable. An address changes when an instance starts, stops, or fails a health check. Discovery is not load balancing. Balancing picks one address from the list it was given. Discovery is how that list is built.

Think of a building directory. You look up `payments` and you get the rooms that are open. When a room fails its light check, you wipe that room off the board. Do not treat this morning's address as still true tonight.

A tiny example is the lesson count. Four instances are registered. One fails. Three addresses remain. Four minus one is three. Two failures mean four minus two, which is 2. The old 3 is wrong for that new input.

## How it works

### Register, heartbeat, drop

When an instance starts, it gives the registry its address and keeps sending a heartbeat. On a clean shutdown it removes the address itself. A crash sends no clean note, health fails, and the address drops. If the port is open and the process is hung, you still remove the address on failure. In this lesson 1 of the 4 is removed and 3 remain. There is no extra grace count here, and 3 is not a unit of time.

The next lookup sees those 3. The old list, which held 4, is now wrong. A client that cached the 4 and did not refresh will call the failed address again. The drop works when the next read sees the new list. A cache without a refresh makes discovery lie.

The registry itself is reached by a seed address you already know. Looking that name up inside the same registry is a loop. The other services are found by name only after that seed. Say the seed first, then the live list.

### Client-side

On the client side the caller asks the registry for the name, receives the live addresses, and picks one. In this lesson the pick is among 3, not among 4. Round robin or random, the size of the set stays 3. There is no extra hop in the middle, and that is the gain. The cost is that every caller must keep the list fresh. One client can hold the old list while another holds the new one, so one name tells two truths. Choose this when clients can refresh.

### Server-side

On the server side the caller hits one stable front. The front reads the live list from the registry and forwards. The caller never sees the 4 addresses. The drop happens inside the front, and the next forward goes to one of the 3. The drop lives in one place, so a new client needs no separate library. The cost is that the front is itself a hop and can itself fail. A stale list on the front still forwards to a dead box.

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

## Example

This lesson starts with `pay-1`, `pay-2`, `pay-3`, and `pay-4` registered. Health fails on `pay-4`. The registry removes it. The next lookup returns `pay-1`, `pay-2`, and `pay-3`. The count is 3. Those are three instances, not three milliseconds.

On the client side the caller picks one of those three. On the server side the caller only calls `payments`, and the front forwards to one of the same three. The live set is one. The difference is who holds the list. If an old cache still has `pay-4`, the call fails even though the registry is right.

Try it yourself. If two of the four fail health, how many addresses does the next fresh lookup return?

:::answer
2. Four minus two. The three belonged to a lesson with one failure. With two failures the remainder is two. Client-side or server-side, that is the live set once the list has been refreshed. The count is not time.
:::


## Common mistakes

- Leaving the address on the list after health fails, because the port is still open.
- Calling 4 and 3 milliseconds, or a measured company fleet.
- Treating client-side and server-side as the same job. The owner of the list is different.
- Treating a long DNS TTL as a health check. A TTL drops an old address only when time expires.
- Looking the registry up by the same name it stores. The seed address has to be known separately.
- Replacing discovery with balancing. Balancing only picks from the list discovery provided.

## Summary

- **Name to address.** The registry turns a stable name into the addresses that can take a call now.
- **Drop.** A health failure removes that address. In this lesson 1 of 4 is removed, and 3 remain.
- **Client-side.** The caller fetches the list and picks one of the three.
- **Server-side.** The caller hits one front. The front forwards from the live list.
- **Fresh list.** A stale cache still calls the dead address. Without a refresh the drop is unfinished.

## Practice

1. Two of 4 instances fail health. How many addresses does the next fresh lookup return?

:::answer
2. The lesson arithmetic is registered minus failed. 4 minus 2 equals 2. The 3 you computed for one failure is wrong for this input. Client-side or server-side, the live set has size 2 only after the list has been refreshed. These are instances, not milliseconds.
:::

2. The caller still holds an old list that contains the failed address. Why does the call fail even though the registry is right?

:::answer
Because the caller never read the new list. The drop already happened in the registry, and the cache still knows the failed address. Discovery pays off on the next read. Without a refresh you call a dead address even when the board is correct.
:::

## Interview Q&A

:::qa
What is the difference between client-side and server-side discovery?
---
On the client side the caller asks the registry for the live addresses and picks one. In this lesson that choice is among 3 addresses after one failure. On the server side the caller hits a stable front, and the front reads the registry and forwards. The caller does not see the instances. Both styles must remove an address when health fails. The difference is whether the caller or the front holds the list. The front is also a hop, so it can fail on its own.
:::

:::qa
Why drop an address on a failed health check instead of waiting for the process to exit?
---
A port can stay open while the process is hung. That call spends the caller's time and does no work. The lesson rule removes the address from the list as soon as health fails. A crash does not send a clean deregister, so the same check performs the drop. In this example 4 were registered, 1 failed, and the next lookup returns 3. That 3 is a count of instances. This lesson has no separate grace count.
:::

:::qa
How do you say 4 and 3 in an interview?
---
First say that this is a lesson assumption, not a company's fleet count, and not milliseconds. Then read the inputs: 4 registered, 1 health failure. The remainder is 4 minus 1, which is 3. If the listener changes the story to two failures, do not answer 3 from memory. 4 minus 2 equals 2. The discovery question is whether the next lookup returns the live set, not the old full list.
:::

:::qa
How is the registry itself found, and why is DNS not enough?
---
You already know the registry's seed address. Looking that name up inside the same registry is a loop, because the name lives there. The other services are found by name only after the seed. DNS can join a name to addresses, but a long TTL keeps a dead address looking alive. A health drop removes the address on failure. In this lesson 3 addresses remain after the removal. A name on its own is not enough. You need a live set, and you need to refresh it.
:::
