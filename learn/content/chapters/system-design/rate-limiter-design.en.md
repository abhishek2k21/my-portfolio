---
title: Rate limiter design
slug: rate-limiter-design
section: system-design
description: Four machines with a local cap of 10 let a hopping caller reach 40, while one shared counter stays at 10.
tags: [rate-limit, placement]
template: concept
code: java
---

## Why it matters

A cap of 10 is a lie when the caller can hop across machines that each count alone. An interviewer wants where the counter sits. Where you'll see this in a real job: a caller who is refused on one machine sends the next request to another machine and collects a fresh allowance. The earlier chapter already printed 5 allowed and 2 rejected for a bucket that starts at 5 tokens, sees 7 calls, and does not refill. This chapter does not rebuild that bucket. It uses a simpler cap, 10, only to show placement. Four machines times 10 is 40. One shared counter stays 10.

## Definition

A rate limit is a cap on how many requests one caller may make in a window of time. A rate limiter counts those calls for one key and stops the key past the cap. The key in this lesson is the caller, not the machine. A local counter lives inside one machine, so each machine has its own 10. A shared counter is one number every machine reads, so the cap stays 10 wherever the caller asks.

A tiny example: `LocalLimit` prints 40. `SharedLimit` prints 10.

## How it works

### Where the counter sits

The case is one caller and four machines. Each machine is willing to allow 10 calls for that caller if it counts alone. The caller sends a call, gets a yes, and the next call lands on another machine. Four yes answers are 4 times 10, which is 40. `LocalLimit` prints that product. The caller never saw a single cap of 10. Each machine kept a private tally.

Put the same cap in one shared counter. Whichever machine is asked, it reads and updates that one number. The tenth call spends the last unit, and the next call is refused, on every machine. `SharedLimit` prints 10. The machines did not get stricter code. They lost their private tallies.

The gateway is a common door for this check, and the door is not the whole answer. Four gateway copies with four local tens are the same bug as four app machines. The hopping caller still collects 40. You have moved the code and left the counter local. The counter has to be the one shared number. The app machines can stay without a tally of their own, and the gateway copies all ask the same store.

The key is the caller id. A limit stored on the machine id counts machines, not callers. A limit stored on an address that changes when the caller hops counts addresses. This lesson's 10 applies only when every machine looks up the same caller key. With one machine and nowhere to hop, that local 10 would be the real cap.

### When the shared store is down

The shared counter can be unreachable. You still do not invent a new bucket. You choose a placement failure. Fail closed rejects the call, so the cap cannot be passed while the store is silent. Fail open allows the call, so service continues and the 10 is not enforced. This lesson does not print a third number for that choice. You say the choice in words. The earlier bucket, 5 allowed and 2 rejected from 7 calls, still describes how a single counter spends its units. Here the new fact is which machines share that counter.

:::diagram
title: One tally at the mess door
caption: Four counters with a local ten can hand a hopping student forty plates. One shared tally at the door stops that student at ten.
lane: hopping student | shared tally | mess counter
:::

| | local counter | shared counter |
| --- | --- | --- |
| What it is | A count kept inside one machine | One count every machine reads |
| Syntax | 4 machines times a cap of 10 | one counter of 10 |
| When to use | One machine is the whole door | The caller can hop across machines |
| Performance or memory | A hop can collect 40 | The caller stops at 10 |
| Common pitfall | Believing four doors equal one cap | Four gateway copies that each keep a local 10 |

Which place should you pick? One machine, and a local 10 is the real cap, because there is nowhere to hop. Four machines, and you need the shared counter or the cap becomes 40. Putting the check on the gateway does not change that. The gateway copies must share the counter. The key on that counter is the caller id. Say 4 times 10 before you say 40. The earlier 5 and 2 stay in the bucket chapter. They are not hiding inside this 10.

## Example

Guess the prints: 40, then 10.

```java LocalLimit.java run
public class LocalLimit {
    public static void main(String[] args) {
        // four machines each allow 10, so a hopping caller gets 40
        int machines = 4;
        int each = 10;
        System.out.println(machines * each);
    }
}
```

**Expected output**

```output
40
```

```java SharedLimit.java run
public class SharedLimit {
    public static void main(String[] args) {
        // one shared counter allows 10 no matter which machine is asked
        int shared = 10;
        System.out.println(shared);
    }
}
```

**Expected output**

```output
10
```

Four times 10 is 40. That is a hopping caller against private tallies. The shared print does not multiply. One counter, one cap, 10, on every machine. The earlier chapter's 5 and 2 stay in that chapter. They showed a bucket spending tokens across 7 calls. They are not a second cap hiding inside 10.

If the shared store is down, name fail closed or fail open. Neither `LocalLimit` nor `SharedLimit` prints that branch. The files only place the counter. Fail closed refuses. Fail open allows, and the 10 is not enforced while the store is silent.

Try it yourself. If there are 4 machines and each local cap is 5, what does a hopping caller collect?

:::answer
20. Four times 5 is 20. The file still prints 40, because its local cap is 10. A shared counter set to 5 would print 5, and this file's shared counter prints 10. The earlier bucket's 5 allowed and 2 rejected came from 7 calls, which is a different chapter.
:::

## Common mistakes

- Treating 40 as a measured rush. It is 4 machines times a local cap of 10.
- Moving the check to the gateway and leaving each copy a local 10, which still collects 40.
- Keying the counter on the machine, so a hopping caller is a new key each time.
- Rebuilding the token bucket here. The earlier chapter already printed 5 and 2 from 7 calls.
- Hiding a down store. Say fail closed or fail open, and do not invent a third print.

## Summary

- **Local 40.** Four machines times a private cap of 10 lets a hopping caller reach 40.
- **Shared 10.** One counter stays 10 no matter which machine is asked.
- **The door.** Gateway copies with private tens are the same 40 as four app machines.
- **The key.** The counter looks up the caller id, not the machine and not a changing address.
- **Down store.** Fail closed rejects and fail open allows. This lesson prints neither choice. The earlier 5 and 2, from 7 calls, stay in the bucket chapter.

The next chapter asks when one process is enough, and when a deploy has to split.

## Practice

1. What do `LocalLimit` and `SharedLimit` print, and why are the numbers different?

:::answer
`LocalLimit` prints 40, because 4 times 10 is 40 when each machine counts alone. `SharedLimit` prints 10, because there is one counter. The caller can hop in both cases. Only the place of the count changed. A local cap of 5 on the same 4 machines would be 20, and this file still uses 10.
:::

2. Four gateway machines each allow 10 from memory. What does the hopping caller get?

:::answer
40. The code sits at the gateway, and the counter is still local, so this is the same product as four app machines. A shared counter at that gateway would stay at 10. The door did not fix a private tally. The earlier chapter's 5 allowed and 2 rejected, from 7 calls, do not change this 40.
:::

## Interview Q&A

:::qa
Why is a local cap wrong for four machines?
---
Each machine allows 10 for the same caller and does not see the other tallies. A caller who hops collects 4 times 10, which is 40. `LocalLimit` prints 40. The design said the cap was 10. The cap was 10 per machine. With one machine and nowhere to hop, that local 10 would be the real cap. A local cap of 5 on these 4 machines would collect 20 instead.
:::

:::qa
Does putting the limiter on the gateway fix it?
---
Only when the gateway copies share one counter. Four gateway processes with four local tens still print the shape of 40. You moved the check and left the number private. `SharedLimit` prints 10 because every machine reads the same counter. The key in that counter is the caller id. A machine id or a fresh address makes the caller look like a new caller. The bucket chapter's 5 and 2, from 7 calls, are a different print.
:::

:::qa
What do you do when the shared store is down?
---
You pick fail closed or fail open, and you say it. Fail closed rejects the call, so a silent store cannot be used to pass the cap. Fail open allows the call, so service continues and the 10 is not enforced. This lesson does not print a third number. It also does not invent a new bucket. The earlier chapter already showed 5 allowed and 2 rejected for one counter that saw 7 calls and did not refill.
:::

:::qa
Why is 10 not the same number as the earlier 5?
---
The earlier lesson started a bucket at 5 tokens and sent 7 calls, so it printed 5 allowed and 2 rejected, with no refill. This lesson does not rerun that loop. It sets a cap of 10 to multiply by 4 machines. 40 and 10 are placement numbers. 5 and 2 are the bucket's numbers. A shared counter set to 5 would print 5, and 4 machines times a local 5 would print 20. Keep each assumption in its own chapter.
:::
