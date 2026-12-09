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

The origin can still fall over after you add a cache, if everyone misses at once. You need the pattern's name and the name of that rush. Where you'll see this in a real job: a menu list lives in the cache, and when the time limit ends many tabs ask the origin together. This lesson uses 50 callers, one miss, and 50 origin calls. With a lock the origin runs once and 49 wait. Those counts are lesson inputs you can change.

## Definition

A cache pattern says when a read and a write touch the cache. Cache-aside means the app fills the cache when a read misses. Write-through means every write updates the cache and the origin together. Write-back means the write lands on the cache first and the origin later.

A tiny example is one miss and 50 callers. With no coordination the origin runs 50 times. With a lock one caller fills the cache and the other 49 wait. 50 minus 1 is 49 calls that the lock removes.

## How it works

### Aside, through, and back

In cache-aside the app looks at the cache first. On a miss it reads the origin and puts the value in the cache. The write goes to the origin. You then delete or update the cache as a separate step. Forget that step and the old value stays until the time limit ends. People call that time limit a TTL. TTL means the key expires by the clock, even if nobody wrote a new value. Cache-aside is the common pattern because a down cache still leaves the origin as the source of truth. The read is slower on a miss, and the answer is still the origin's answer.

Write-through writes the cache and the origin on every save. A later read can stay on the cache, because the write already filled it. The loss is that every write is 2 places. If the origin is slow, the write is slow. A value such as a fee fits here when reads are many and writes are few, and an old fee would be wrong. The 2 is a count of places, not a count of callers.

Write-back writes the cache first and sends the origin a batch later. The write returns quickly. A crash can drop that write when the cache is only in memory. A seat count or a fee does not belong on write-back. A poster count that can be a little old is the kind of value this pattern can hold. The speed is the gain. The possible loss of the write is the cost.

### The stampede

A stampede starts when one key misses and many callers walk to the origin together. The TTL can end for everyone at the same moment, or the key can simply be absent. In this lesson 50 callers make 50 origin calls. One call would have been enough to fill the key. One caller reads the origin, and the other 49 wait for that result. The origin count then stays at 1. 50 minus 1 is 49. Those 49 are extra origin calls, and they are a lesson number. Change the callers and the gap changes. If there are 10 callers and no lock, the origin runs 10 times, and the gap against one filler is 9.

Eviction, invalidation, and TTL are three different decisions. Eviction drops some old key when memory runs out. Invalidation deletes a key on purpose after a write. A TTL deletes by time. You want the write to invalidate, and you want a TTL so a forgotten key does not live forever. With only a TTL, the old value still shows in the moments after a write. With only eviction, a hot key may never leave, and an old value may never clear.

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
