---
title: Leader election
slug: leader-election
section: system-design
description: One machine is chosen to write, the others read, and one expired lease means one election.
tags: [lease, election, split-brain]
template: concept
code: none
---

## Why it matters

Three copies keep one register. If two copies write at the same time, the next read can return either value. You cannot say which write to keep. Where you'll see this in a real job, there should be one writer, or one record holds two stories. An interviewer asks who has the right to write. In this lesson one leader writes, the others read, and a 10 second lease that ends once means one election.

## Definition

In leader election, one machine is chosen to decide, and the others follow. That is leader election. The chosen machine is the one that writes. The others can read. They cannot write.

A lease is a timer on that right to write. When the timer ends, the right ends. Then you elect again. If two writers write at the same time, that is split brain.

Here is the tiny example. The lease is 10 seconds. On renewal the election count stays 0. One expiry means 1 election. Two writers mean a count of 2.

## How it works

### The lease and the renewal

You give the leader a lease that has an expiry. In this lesson the expiry is 10 seconds. While the lease is valid, that node is the only writer. The other nodes read the lease. They do not see their own name. They stop writing. They can still serve a read from their own copy. The read can be a little old. That is a separate choice. The rule in this lesson is who writes.

The leader renews the lease before the 10 seconds end. Renewal keeps the same writer. It is not an election. If you count an election on every renewal, the count grows while the writer never changed. In this lesson renewal leaves the election count of that window at 0. You renew because the work is still running.

### One expiry, one election

If the leader stops renewing, the lease reaches its expiry. Then you run one election. One node wins and writes a new lease. The election count for that expiry is 1. One expiry, one election. A later expiry is a new event and one election again. Do not add an election for a heartbeat that still arrives inside a live lease.

A heartbeat is a ping. It means the node answered. A lease is the right you gave until a time. They are not one tool. A missed ping can happen because the network is slow. If you elect on every missed ping, the old lease can still be valid. Then two nodes can both believe the right is theirs.

### Split brain

Split brain means two leaders both write. Suppose the lease of node A runs until second 10, and node B also writes because it did not wait. Both updates are accepted. A later read can show either update. You no longer have one story. The writer count becomes 2. The repair in this lesson is straight. Nobody writes until the old lease has expired. The winner of that one election writes the next lease. If two leases overlap in time, you have already failed, even if both nodes feel fine.

:::diagram
title: One lease and one writer
caption: The writer holds the lease and is the only node that writes. When the lease ends, the readers run one election before any new writer is chosen.
lane: writer | lease | readers
:::

You choose a lease when you want one writer and many readers. A heartbeat shows silence, and the election still waits for expiry. You do not want two writers. 10, 1, and 1 are lesson assumptions. Change the lease and the window changes. Do not call 10 seconds a timer from a product.

Remember it again. One leader writes. The others read. Renewal is not an election. One expiry means one election. If two leases overlap, that is split brain, and trusting both writes is dangerous.

| | lease | heartbeat | split brain |
| --- | --- | --- | --- |
| What it is | A right to write until a time | A ping that the node answered | Two nodes both writing |
| Lesson count | One expiry, then one election | A missed ping is not yet an election | Two writers, two stories |
| When you use it | You need one writer | You want to notice silence | Never on purpose |
| What you wait for | The expiry time | The lease to end before you elect | Two leases that overlap |
| Common pitfall | Forgetting to renew | Electing while the lease is valid | Accepting both writes |

Which one should you pick? A lease for the write. A heartbeat for silence, and still only one election when the expiry happens. Do not treat an overlap as success. Change the numbers and the count changes.

## Example

Watch the clock. At second 0, node A holds the lease. The expiry is second 10. At second 6, A renews. You do not elect. The election count for this window is 0.

Then A stops. The lease expires once, at second 10. You run one election. Node B wins and becomes the only writer. The other nodes read. The election count for that expiry is 1.

If A still writes after second 10 and B writes too, there are 2 writers. That is split brain. To see the bug, count writers. To see the expiry, count elections. The two counts are different.

A wrong design elects on three missed heartbeats, before second 10. That design can report 3 elections while the lease is still valid. The lesson count forbids that. One expiry, one election.

Try it yourself. The lease expires twice and nobody renews. How many elections are there?

:::answer
2. Each expiry is one election. Two expiries, two elections. A renewal in between would not add a third election, because the same writer still holds the lease. Renewal leaves that window at 0.
:::

## Common mistakes

- Electing when a heartbeat is missed while the lease is still valid. Three missed pings before second 10 are not three elections.
- Letting the old leader write after the lease has ended.
- Counting a renewal as a new election. The renewal at second 6 has a count of 0.
- Calling the 10 seconds in the lesson a measured timeout from a product.
- Accepting both writes from two overlapping leases. Two writers are split brain.

## Summary

- **One writer.** The node that holds the lease is the one that writes, and the other nodes only read.
- **Renewal.** The renewal at second 6 keeps the same leader and the election count stays 0.
- **One expiry.** When the lease ends once at second 10, you run one election, and the count is 1.
- **Split brain.** Two leaders that both write, a writer count of 2, leave you with two stories.
- **Heartbeat.** A ping is not a lease. Do not elect on three missed pings while 10 seconds still remain.

## Practice

1. The lease expires once and nobody renews. How many elections run, and what does renewal change?

:::answer
1 election. In this lesson one expiry means one election. If a renewal happens before expiry, such as at second 6, the count of new elections stays 0, because the same writer still holds the lease. Do not add renewal into the election count. Two expiries mean 2 elections.
:::

2. Two nodes still hold a lease and both writes are accepted. What is the failure, and how many writers are there?

:::answer
The failure is split brain, and there are 2 writers. A later read can return either write, so one story does not form. You should have waited for one lease to end, until second 10, then one election. Leases that overlap in time are the bug.
:::

## Interview Q&A

:::qa
What is the difference between a lease and a heartbeat?
---
A heartbeat is a ping. You learn that the node answered, and that is all. A lease is the right to write, and it runs until a time. In this lesson that time is 10 seconds, from second 0 to second 10. A missed ping does not start an election while the lease is valid. Three missed pings before second 10 are not three elections. You wait for expiry first, then you run one election. Calling the two the same thing is a wrong design.
:::

:::qa
What is split brain in this lesson?
---
Two leaders write at the same time. If the lease of node A still runs until second 10 and node B also accepts an update, a later read can show either value. You cannot choose one story. The writer count becomes 2. The repair is that the old lease must expire, and only the winner of that one election becomes the next writer. Do not treat the overlap as fine.
:::

:::qa
Why is renewal not an election?
---
Renewal gives the same leader more time. The writer did not change, so the election count does not change. In this lesson the renewal at second 6 leaves that window at 0 new elections. If you elect on every renew, the count grows while the right stays with the same machine. An election happens when the lease expires, once per expiry, and the count is 1 at second 10.
:::

:::qa
What do you do when two leases overlap?
---
You stop both writes. An overlap means split brain, a writer count of 2, even if both nodes look fine. No new write runs until only one lease remains. Then one election happens and the winner writes alone. The number 10 seconds does not prove this overlap. It is only the timer in this lesson. Two expiries, with no renewal, are two elections.
:::
