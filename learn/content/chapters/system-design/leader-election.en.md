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

When three replicas maintain a shared register, concurrent writes from two nodes leave the next read ambiguous — there is no single source of truth for which write won. In production, distributed systems need a single active writer to prevent conflicting histories, which is why interviewers ask how you enforce who holds the write lock. In this lesson, one leader writes while the others read, and a 10-second lease expiring once triggers exactly one election.

## Definition

**Leader election** is the process of choosing a single node to coordinate writes while the remaining nodes follow as readers.

A **lease** acts as a time-bounded lock on that write authority: when the timer expires without renewal, the leader loses the right to write and a new election runs. If two nodes ever write at the same time, the cluster enters **split brain**.

To keep the numbers concrete: with a 10-second lease, normal renewals keep the election count at `0`, a single lease expiry triggers `1` election, and two concurrent writers produce a split-brain writer count of `2`.

## How it works

### Leases and renewals

The cluster grants the leader a lease with a fixed expiry (10 seconds in this lesson). As long as the lease is valid, that node is the sole writer; other nodes inspect the lease, see that they are not the holder, and refuse writes, though they can still serve slightly stale reads from their local copy.

Before the 10 seconds run out, the active leader renews the lease to retain write authority. Renewal is not an election — counting renewals as elections would inflate your count even though leadership never changed. In our baseline, renewals keep the election count at `0` while work continues uninterrupted.

### One expiry, one election

If the leader crashes or stops renewing, the lease reaches its 10-second expiry and the cluster runs a single election. One node wins, acquires a fresh lease, and increments the election count to `1` — one expiry, one election. Never trigger an election just because a heartbeat arrives late while the current lease is still valid.

Keep in mind that a **heartbeat** is merely a liveness ping confirming a node responded, whereas a **lease** is an explicit, time-bound right to write. A single missed ping can easily happen due to a transient network hiccup; electing a new leader on every missed ping while the old lease is still active lets two nodes both believe they are the leader.

### Split brain

**Split brain** occurs when two leaders write concurrently — for example, node A holds a lease until second 10, but node B starts writing early without waiting for expiry. Both updates get accepted, subsequent reads can return either value, and the cluster loses a single coherent history (writer count = `2`). The fix is strict: nobody writes until the previous lease has fully expired, and only the winner of that single election acquires the next lease. Overlapping leases mean the protocol has already failed, even if both nodes appear healthy.

:::diagram
title: One lease and one writer
caption: The writer holds the lease and is the only node that writes. When the lease ends, the readers run one election before any new writer is chosen.
lane: writer | lease | readers
:::

Use a lease whenever you need one writer and many readers: heartbeats detect silence, while elections always wait for lease expiry so two writers never overlap. The values `10` seconds, `1` expiry, and `1` election are lesson assumptions rather than a specific product's timer — adjust the lease duration and the failover window scales with it.

To recap: one leader writes, followers read, renewals are not elections, one expiry triggers one election, and overlapping leases cause split brain where trusting both writes is dangerous.

| | lease | heartbeat | split brain |
| --- | --- | --- | --- |
| What it is | A right to write until a time | A ping that the node answered | Two nodes both writing |
| Lesson count | One expiry, then one election | A missed ping is not yet an election | Two writers, two stories |
| When you use it | You need one writer | You want to notice silence | Never on purpose |
| What you wait for | The expiry time | The lease to end before you elect | Two leases that overlap |
| Common pitfall | Forgetting to renew | Electing while the lease is valid | Accepting both writes |

Always pair a lease for write authority with heartbeats for liveness monitoring, and wait for lease expiry before running a single election — never treat overlapping leases as a successful failover.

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
