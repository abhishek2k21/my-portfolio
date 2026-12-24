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

Even after you add a cache, the origin can still fall over if every caller misses at the same time. Knowing both the caching pattern's name and the name of that thundering-herd rush is essential in system design. In a real job, a menu list often lives in the cache, and the moment its time limit expires, dozens of open tabs query the origin together. In this lesson, we model 50 callers hitting a single miss and generating 50 origin calls—whereas with a lock, the origin runs once and the other 49 callers wait. These numbers are lesson inputs that you can adjust to see how the trade-off scales.

## Definition

A cache pattern defines when reads and writes interact with the cache versus the origin. With cache-aside, the application populates the cache lazily when a read misses. With write-through, every write updates both the cache and the origin synchronously. With write-back, writes land on the cache first and are flushed to the origin asynchronously later.

Consider a simple example with one cache miss and 50 concurrent callers: without coordination, the origin runs 50 times, whereas with a lock, one caller populates the cache and the other 49 wait. That saves 49 origin calls (`50 - 1 = 49`).

## How it works

### Aside, through, and back

In cache-aside, the application checks the cache first. On a miss, it reads from the origin and writes the value into the cache. Updates go directly to the origin, followed by a separate step to delete or update the cache entry; if you forget that step, the stale value stays cached until its TTL (time-to-live) expires by the clock, even if no new writes occurred. Cache-aside is the most common pattern because if the cache goes down, the origin remains the source of truth—misses are slower, yet the response is always accurate.

Write-through updates both the cache and the origin on every save, so subsequent reads hit the cache directly because the write already populated it. The trade-off is that every write hits 2 places, meaning a slow origin makes every write slow. Values like a fee or price fit write-through well when reads are frequent, writes are rare, and serving a stale value would be unacceptable. Here, 2 refers to the number of storage targets, not the number of callers.

Write-back writes to the cache first and flushes updates to the origin in a batch later, allowing writes to return immediately. However, a crash can lose un-flushed writes if the cache lives only in memory. Seat counts or fees do not belong on write-back; a view or poster count where slight staleness is tolerable is a much safer fit. You gain write speed at the risk of losing recent writes.

### The stampede

A cache stampede happens when a single key misses and many callers rush to the origin at once, often because the TTL expired for everyone simultaneously or the key was never populated. In our lesson scenario, 50 callers trigger 50 origin calls when 1 call would have sufficed to populate the key. With coordination, one caller reads from the origin while the other 49 wait for that result, keeping the origin call count at 1 and eliminating 49 redundant calls (`50 - 1 = 49`). If you change the input to 10 callers without a lock, the origin runs 10 times and a lock saves 9 calls.

Eviction, invalidation, and TTL are three separate mechanisms. Eviction drops older keys automatically when memory fills up, invalidation explicitly deletes a key after a write, and TTL expires keys after a set duration. Ideally, you invalidate on writes and set a TTL as a safety net so forgotten keys do not linger forever. Relying on TTL alone leaves stale values visible right after a write, while relying on eviction alone means a hot key might never be cleared.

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

Which pattern should you pick? Use cache-aside for a menu, with a TTL, and with one origin call on a stampede. Use write-through for a fee, so the read after the write is fresh. Use write-back only where a lost or slightly old value is acceptable. Say 50 callers and 1 miss, then the product. With no lock the origin calls are 50. With a lock or single-flight, the origin calls are 1 and 49 callers wait. Single-flight means one filler reads the origin and the rest share that result. Eviction is memory. Invalidation is the write. TTL is time.

## Example

One menu key. The TTL has ended. 50 tabs arrive together.

Without coordination each tab misses and each tab calls the origin. The origin runs 50 times. With one filler the origin runs once. The gap is 49 calls. Those 49 are a count of origin calls. They are not a count of milliseconds. If the same miss has 10 callers, the origin runs 10 times with no lock, and the gap against one filler is 9. The number 50 is the result of this lesson's caller count. Replace 50 with 10 and both the rush and the gap change.

Write-through on this same menu writes every edit to the cache and the origin. The write is 2 places. After that edit the read does not miss. Cache-aside writes the origin and then deletes the key. Forget the delete and the menu stays old until the TTL ends. A fee on write-back can vanish if the cache crashes before the origin receives the batch. The menu can use aside. The fee can use through. The poster count can use back.

Try it yourself. How many origin calls do 20 callers make on one miss with no lock?

:::answer
20. Each caller goes to the origin. With a lock the origin runs once. The gap is 19. The number 50 is wrong for this new input. 20 minus 1 is 19. The file in this lesson still uses 50 callers when it states the main case.
:::

## Common mistakes

- Naming only the TTL and leaving the key in place after a write.
- Calling 50 origin calls a measured outage. It is 50 callers on one miss with no lock.
- Keeping a seat or a fee on write-back.
- Calling a stampede a slow cache. The origin ran 50 times.
- Treating write-through as aside. Through fills on the write. Aside fills on the miss.
- Treating eviction and invalidation as the same job.

## Summary

- **Aside.** On a miss the app reads the origin and fills the cache, and a write must delete or update that key.
- **Through.** Every write goes to the cache and the origin, so the write is 2 places and the later read can stay fresh.
- **Back.** The cache is written first. A crash can drop that write, so a fee or a seat stays off this pattern.
- **Stampede.** 50 callers and no lock means 50 origin calls. A lock means 1 origin call and 49 waiters. 10 callers make a gap of 9.
- **Three choices.** TTL is time, invalidation is the write, and eviction is memory.

The next chapter asks when those values should live in joined tables, and when one key should hold the whole slip.

## Practice

1. How many origin calls do 20 callers make on one miss with no lock?

:::answer
20. Each caller goes to the origin. With single-flight or a lock the origin runs once. The gap is 19, because 20 minus 1 is 19. 50 is the other input in this lesson. Here the input is 20.
:::

2. Why not put a fee on write-back?

:::answer
If the cache crashes, the write may never reach the origin. The fee can stay wrong. Write-through writes both places, so the write is 2 places and the origin has the fee. Aside treats the origin as the source of truth. Back is only where a slightly old value is acceptable, such as a poster count.
:::

## Interview Q&A

:::qa
What is the difference between cache-aside and write-through?
---
Aside fills the cache on a miss. The write goes to the origin, and the cache must be deleted or updated as a separate step. Through writes the cache and the origin on every save, so the read does not miss after that write. A through write is slow when the origin is slow, because the write is 2 places. An aside miss is expensive, and with 50 callers it becomes 50 origin calls. A menu can use aside. A fee fits through when an old fee is wrong.
:::

:::qa
What is a stampede?
---
One key misses and many callers go to the origin together. In this lesson, 50 callers make 50 origin calls when nobody coordinates them. If one filler holds a lock, the origin runs once and 49 wait. 50 minus 1 is 49. This is the rush after the miss. A TTL that ends for everyone at once is a common trigger. With 10 callers and no lock the origin runs 10 times, and the gap against one filler is 9.
:::

:::qa
Why are eviction and invalidation different?
---
Eviction drops an old key when memory runs out. Invalidation deletes a key on purpose after a write. A TTL deletes by time, not by the write. With only a TTL, the old value still shows in the moments after a write. With only eviction, a hot key may never leave and an old value may never clear. The three jobs are different. The stampede is a fourth job: it is what 50 callers do to the origin on one miss.
:::

:::qa
When is write-back acceptable?
---
Write-back is acceptable when the write must return quickly and a slightly old value does no harm, such as a count on a poster. A cache crash can drop that write before the origin sees it. A seat, a fee, and a lock do not belong on write-back. Use through or aside for those, so the origin stays the source of truth. The stampede number 50 does not prove this choice. It is a separate lesson input about callers on one miss.
:::
