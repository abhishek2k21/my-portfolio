---
title: Cache patterns
slug: cache-patterns
section: system-design
description: Cache-aside fills on the read. Write-through writes along. One miss that fans out to 50 origin calls is a stampede.
tags: [cache, stampede, ttl]
template: concept
code: none
---

## Why it matters

The origin can still fall over after you add a cache, if everyone misses at once. An interviewer wants the pattern's name and the stampede. Where you'll see this in a real job: a menu list lives in the cache, and when the TTL ends many tabs walk to the shelf together. The lesson assumption is 50 callers, one miss, 50 origin calls. With a lock the origin runs once and 49 wait.

## Definition

A cache pattern says when a read and a write touch the cache. Cache-aside means the app fills the cache on a miss. Write-through writes the cache and the origin together. Write-back writes the cache first and the origin later.

Think of the list at the counter. Aside means the clerk sees an empty slot and fetches from the shelf. Through means every new book is written on the list and on the shelf. Back means you write the list and reconcile the shelf later.

A tiny example: 50 people on one miss ask the origin 50 times. With a lock the origin runs once.

## How it works

### Aside, through, and back

In cache-aside the app looks at the cache first. On a miss it reads the origin and puts the value in the cache. The write goes to the origin, and you must delete or update the cache separately. Forget that and the old value stays until the TTL. This is the common pattern because if the cache is down the origin still tells the truth, only slower.

Write-through writes the cache and the origin on every save. A read can stay on the cache, because the write filled it. The loss: every write is two places. If the origin is slow, the write is slow. A value like a fee fits here when reads are many and writes are few.

Write-back writes the cache first and batches the origin. It is fast, and a crash can lose the write if the cache is not on disk. Do not keep a seat or money here. A poster or a count that can be a little old is the data for this pattern.

### The stampede

The TTL ends together, or a key misses, and 50 callers go to the origin at once. The origin sees 50 calls where 1 was enough. That is a stampede. One caller reads the origin and the other 49 wait for that result. Then the origin calls stay at 1. 50 minus 1 is 49 calls that should not have happened. This is a lesson number, not a production graph.

Eviction is when memory runs out and some old key leaves. Invalidation is when you delete a key on purpose, after a write. A TTL is a weak form of invalidation: you delete by time, not by event. You want both. With only a TTL, the old value still shows right after a write.

:::diagram
title: One miss should not fan out
caption: Fifty callers miss the same key. Without a lock each one walks to the shelf. With one filler, the shelf is asked once.
lane: callers | cache | shelf
:::


| | cache-aside | write-through | write-back |
| --- | --- | --- | --- |
| What it is | The app fills on a miss | The write hits both places | The write hits the cache first |
| Syntax | get, else origin, then set | set cache and origin | set cache, origin later |
| When to use | The origin stays true if the cache is down | Many reads, few writes, freshness matters | A fast write, and a slightly old value is fine |
| Speed or memory | A miss is expensive | The write is two places | The write is fast, and a crash can drop it |
| Common pitfall | Not deleting the key after a write | A slow origin makes a slow write | Keeping money on this pattern |

Which one should you pick? Aside for a menu, with a TTL, and one origin call on a stampede. Through for a fee, so the read is not old. Back only where loss is acceptable. Do not memorize 50 and 1. Change the callers and the gap changes.

Say it again. 50 callers, 1 miss, 50 origin calls with no lock. With a lock or single-flight, 1 origin call. 49 calls were extra. Eviction is a memory choice. Invalidation is a write choice. TTL is a time choice. They are three different decisions. Naming only the TTL is half the pattern.


## Example

One menu key, the TTL has ended. 50 tabs arrive together.

Without coordination the origin runs 50 times. With one filler the origin runs once. The gap is 49 calls. Those are not milliseconds. They are a count of origin calls. If there are 10 callers, the gap is 9. 50 is the result of this assumption.

Write-through on this same menu writes every edit to the cache and the origin. The write is 2 places, and the read does not miss after that edit. An expensive write, a cheap and fresh read.

Try it yourself. How many origin calls do 20 callers make on one miss with no lock?

:::answer
20. Each caller goes to the origin. With a lock the origin runs once. The gap is 19. The number 50 is wrong for this new input.
:::


## Common mistakes

- Naming only the TTL and not deleting the key after a write.
- Calling 50 origin calls a measured outage.
- Keeping a seat or a fee on write-back.
- Calling a stampede 'the cache is slow.' The origin ran 50 times.
- Treating write-through as aside. Through fills on the write.
- Treating eviction and invalidation as the same job.

## Summary

- **Aside.** On a miss the app reads the origin and fills the cache.
- **Through.** Every write goes to the cache and the origin.
- **Back.** The cache is written first. A crash can drop that write.
- **Stampede.** 50 callers and no lock means 50 origin calls. A lock means 1.
- **Three choices.** TTL is time, invalidation is the write, eviction is memory.

## Practice

1. How many origin calls do 20 callers make on one miss with no lock?

:::answer
20. Each caller goes to the origin. With single-flight or a lock the origin runs once. 50 is the other input in this lesson. Here the input is 20.
:::


2. Why not put a fee on write-back?

:::answer
If the cache crashes, the write may never reach the origin. The fee can stay wrong. Write-through writes both places. Aside treats the origin as the source of truth. Back is only where a slightly old value is acceptable.
:::


## Interview Q&A

:::qa
What is the difference between cache-aside and write-through?
---
Aside fills on a miss. The write goes to the origin, and the cache must be deleted separately. Through writes the cache and the origin on every save, so the read does not miss after that write. A through write is slow if the origin is slow. An aside miss is expensive. A menu can use aside. A fee is a better fit for through when an old fee is wrong.
:::


:::qa
What is a stampede?
---
One key misses and many callers go to the origin together. In this lesson, 50 callers make 50 origin calls. If one filler holds a lock, the origin runs once and 49 wait. This is not a problem of cache memory. It is the rush after the miss. A TTL that ends for everyone at once is what triggers it.
:::


:::qa
Why are eviction and invalidation different?
---
Eviction drops an old key when memory runs out. Invalidation deletes a key on purpose after a write. A TTL deletes by time, not by the event. With only a TTL, the old value still shows right after a write. With only eviction, a hot key may never leave and an old value may never clear. The three jobs are different.
:::


:::qa
When is write-back acceptable?
---
When the write must be fast and a slightly old value does no harm, such as a count on a poster. A cache crash can drop that write. A seat, a fee, and a lock do not belong here. Use through or aside for those, so the origin stays the source of truth. The stampede number 50 does not prove this choice. It is a separate lesson input.
:::

