---
title: Leader election
slug: leader-election
section: system-design
description: One leader writes while the others read, and one lease expiry leads to one election.
tags: [lease, election, split-brain]
template: concept
code: none
---

## Why it matters

Three copies of one register can disagree when two of them accept a write. The next read can return either value, and you cannot tell which write you meant to keep. An interviewer asks who is allowed to write. On a real desk you want one stamp, because two stamps put two stories on one slip. The lesson assumption is this: one leader writes, the others read, and one expiry leads to one election. A lease of 10 seconds is the timer in this lesson, not a setting measured from a product.

## Definition

Leader election chooses the one node that may write. The other nodes may read, and they may not write. A lease is a timer on that right to write. When the timer ends, the right ends, and you elect again.

Picture a library desk with one stamp. The clerk who holds the stamp may mark a slip. The other clerks may only look. When the stamp's time ends, the desk picks one clerk again. If two clerks stamp the same slip, you have two marks and no single story.

A tiny example: one expiry leads to one election. Two writers at the same time are a split brain.

## How it works

### The lease and the renewal

You give the leader a lease with an expiry. In this lesson the expiry is 10 seconds. While that lease is valid, that node is the only writer. The other nodes read the lease, do not see their own name, and refuse to write. They can still serve a read from their copy. A read can lag behind the writer. That lag is a separate choice. The rule in this lesson is who may write.

The leader renews the lease before the 10 seconds end. A renewal keeps the same writer. It is not an election. If you counted an election on every renewal, the count would climb while the writer never changed. In this lesson a renewal leaves the election count at 0 for that window. You renew because the work is still going.

### One expiry, one election

If the leader stops renewing, the lease reaches its expiry. You then run one election. One node wins and writes a new lease. The election count for that expiry is 1. One expiry, one election. A later expiry is a new event and one more election. Do not add an election for a heartbeat that still falls inside a live lease.

A heartbeat is a ping. It means the node answered. A lease is the right you gave until a time. They are not the same tool. A missed ping can come from a slow network. If you elect on every missed ping, the old lease can still be valid. Then two nodes can both believe they hold the stamp.

### Split brain

Split brain means two leaders both write. Suppose node A holds a lease until second 10, and node B also writes because it did not wait. Both accept an update. A later read can show either update. You no longer have one story to give back. The repair in this lesson is strict. Nobody writes until the old lease is past, and only the winner of that one election writes the next lease. If two leases overlap in time, you have already failed, even when both nodes feel healthy.

:::diagram
title: One lease and one writer
caption: The writer holds the lease and is the only node that writes. When the lease ends, the readers run one election before any new writer is chosen.
lane: writer | lease | readers
:::

You pick a lease when you need one writer and many readers. A heartbeat shows you the silence, and the election still waits for the expiry. You do not want two writers. The numbers 10, 1, and 1 are lesson assumptions. Change the lease and the window changes. Do not call 10 seconds a timer you measured in a product.

Say it again so you keep it. One leader writes. The others read. A renewal is not an election. One expiry leads to one election. When two leases overlap you have a split brain, and both writes are unsafe to trust.

| | lease | heartbeat | split brain |
| --- | --- | --- | --- |
| What it is | A right to write until a time | A ping that the node answered | Two nodes both writing |
| Lesson count | One expiry, then one election | A missed ping is not yet an election | Two writers, two stories |
| When you use it | You need one writer | You want to notice silence | Never on purpose |
| What you wait for | The expiry time | The lease to end before you elect | Two leases that overlap |
| Common pitfall | Forgetting to renew | Electing while the lease is valid | Accepting both writes |

Which one do you choose? A lease for the write. A heartbeat for the silence, and still one election when the expiry arrives. Treat an overlap as a failure. Change the numbers and the count changes.


## Example

Watch the clock. At second 0 node A holds the lease, and the expiry is second 10. At second 6 node A renews. You do not elect. The election count for this window is 0.

Then A stops. The lease expires once, at second 10. You run one election. Node B wins and becomes the only writer. The other nodes read. The election count for that expiry is 1.

If A still writes after second 10 and B writes too, you have 2 writers. That is the split brain. Count writers when you want to see the bug. Count elections when you want to see the expiry. The two counts are different.

A wrong design elects on three missed heartbeats before second 10. That design can report 3 elections while the lease is still valid. The lesson count rejects it. One expiry, one election.

Try it yourself. The lease expires twice and nobody renews. How many elections do you run?

:::answer
2. Each expiry is one election. Two expiries are two elections. A renewal between them would not add a third, because the same writer would still hold the lease.
:::


## Common mistakes

- Electing on a missed heartbeat while the lease is still valid.
- Letting the old leader write after the lease has ended.
- Counting a renewal as a new election.
- Calling the lesson's 10 seconds a timeout measured from a product.
- Accepting both writes from two leases that overlap.

## Summary

- **One writer.** Only the node that holds the lease may write, and the other nodes may only read.
- **Renewal.** A renewal keeps the same leader and does not add an election to the count.
- **One expiry.** When the lease ends once, you run one election and then keep one writer.
- **Split brain.** Two leaders that both write leave you with two stories and no single read.
- **Heartbeat.** A ping is not a lease, so you wait for the expiry before you elect.

## Practice

1. The lease expires once and nobody renews. How many elections run, and what would a renewal have changed?

:::answer
You run 1 election. In this lesson one expiry means one election. A renewal before the expiry would have left the new-election count at 0, because the same writer kept the lease. Do not add the renewal into the election count.
:::


2. Two nodes still hold a lease and both accept a write. What is the failure, and how many writers do you have?

:::answer
The failure is a split brain, and you have 2 writers. A later read can return either write, so you do not have one story. You should have waited until one lease ended and then run one election. Leases that overlap in time are already the bug.
:::


## Interview Q&A

:::qa
What is the difference between a lease and a heartbeat?
---
A heartbeat is a ping. You learn that the node answered. A lease is the right to write, and it lasts until a time. In this lesson that time is 10 seconds. A missed ping does not start an election while the lease is valid. You wait for the expiry, then you run one election. Treating the two as the same tool is the wrong design.
:::


:::qa
What is split brain in this lesson?
---
Two leaders write at the same time. If node A still holds a live lease and node B also accepts an update, a later read can show either value. You cannot choose one story. The writer count becomes 2. The repair is to let the old lease pass, and to let only the winner of that one election become the next writer.
:::


:::qa
Why is a renewal not an election?
---
A renewal gives the same leader more time. The writer did not change, so the election count does not change. In this lesson a renewal leaves that window at 0 new elections. If you elect on every renew, the count climbs while the same clerk still holds the stamp. An election happens when the lease expires, once for that expiry.
:::


:::qa
What do you do when two leases overlap?
---
You stop both writes. An overlap means a split brain, even when both nodes look healthy. No new write runs until a single lease remains. Then one election runs, and the winner is the only writer. The number 10 seconds does not prove the overlap. It is only the timer in this lesson.
:::
