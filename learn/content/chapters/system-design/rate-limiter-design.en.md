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

A cap of 10 is a lie when the caller can hop across machines that each count alone. An interviewer wants where the counter sits, not a second recipe for spending tokens. Where you will see this in a real job: a student asks the mess for another plate and walks to the next counter when the first says no. The earlier chapter already printed 5 allowed and 2 rejected for a bucket that does not refill. This chapter does not rebuild that bucket. It uses a simpler cap, 10, only to show placement. Four machines times 10 is 40. One shared counter stays 10. These are assumptions, not a measured rush at a college mess, and not a company's traffic.

## Definition

A rate limiter counts calls for one key and stops the key past a cap. The key in this lesson is the student, not the machine. A local counter lives inside one machine, so each machine has its own 10. A shared counter is one number every machine reads, so the cap stays 10 wherever the student asks.

Think of the mess. Four counters that each allow 10 extra plates will hand a hopping student 40. One tally at the door, marked with the student id, stops the same student at 10.

A tiny example: `LocalLimit` prints 40. `SharedLimit` prints 10.

## How it works

### Where the counter sits

The case is one student and four machines. Each machine is willing to allow 10 calls for that student if it counts alone. The student sends a call, gets a yes, and the next call lands on another machine. Four yes answers are 4 times 10, which is 40. `LocalLimit` prints that product. The student never saw a single cap of 10. Each door kept a private tally.

Put the same cap in one shared counter. Whichever machine is asked, it reads and updates that one number. The tenth call spends the last unit, and the next call is refused, on every machine. `SharedLimit` prints 10. The machines did not get stricter code. They lost their private tallies.

The gateway is a popular door for this check, and the door is not the whole answer. Four gateway copies with four local tens are the same bug as four app machines. The hopping student still collects 40. You have moved the code and left the counter local. The counter has to be the one shared number. The app machines can stay without a tally of their own, and the gateway copies all ask the same store.

The key is the student id. A limit stored on the machine id counts machines, not students. A limit stored on an address that changes when the student hops counts addresses. This lesson's 10 applies only when every machine looks up the same student key.

### When the shared store is down

The shared counter can be unreachable. You still do not invent a new algorithm. You choose a placement failure. Fail closed rejects the call, so the cap cannot be passed while the store is silent. Fail open allows the call, so the mess keeps serving and the 10 is not enforced. This lesson does not print a third number for that choice. You say the choice in words. The earlier bucket, 5 allowed and 2 rejected, still describes how a single counter spends its units. Here the only new fact is which machines share that counter.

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

Which place should you pick? One machine, and a local 10 is the real cap, because there is nowhere to hop. Four machines, and you need the shared counter or the cap becomes 40. Putting the check on the gateway does not change that. The gateway copies must share the counter. The key on that counter is the student id. Say 4 times 10 before you say 40.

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

Four times 10 is 40. That is a hopping student against private tallies. The shared print does not multiply. One counter, one cap, 10, on every machine. The earlier chapter's 5 and 2 stay in that chapter. They showed a bucket spending tokens. They are not a second cap hiding inside 10.

If the shared store is down, name fail closed or fail open. Neither `LocalLimit` nor `SharedLimit` prints that branch. The files only place the counter.

Try it yourself. If there are 4 machines and each local cap is 5, what does a hopping student collect?

:::answer
20. Four times 5 is 20. The file still prints 40, because its local cap is 10. A shared counter set to 5 would print 5, and this file's shared counter prints 10.
:::

## Common mistakes

- Treating 40 as a measured rush. It is 4 machines times a local cap of 10.
- Moving the check to the gateway and leaving each copy a local 10.
- Keying the counter on the machine, so a hopping student is a new key each time.
- Rebuilding the token bucket here. The earlier chapter already printed 5 and 2.
- Hiding a down store. Say fail closed or fail open, and do not invent a third print.

## Summary

- **Local 40.** Four machines times a private cap of 10 lets a hopping student reach 40.
- **Shared 10.** One counter stays 10 no matter which machine is asked.
- **The door.** Gateway copies with private tens are the same 40 as four app machines.
- **The key.** The counter looks up the student id, not the machine and not a changing address.
- **Down store.** Fail closed rejects and fail open allows. This lesson prints neither choice.

## Practice

1. What do `LocalLimit` and `SharedLimit` print, and why are the numbers different?

:::answer
`LocalLimit` prints 40, because 4 times 10 is 40 when each machine counts alone. `SharedLimit` prints 10, because there is one counter. The student can hop in both cases. Only the place of the count changed.
:::

2. Four gateway machines each allow 10 from memory. What does the hopping student get?

:::answer
40. The code sits at the gateway, and the counter is still local, so this is the same product as four app machines. A shared counter at that gateway would stay at 10. The door did not fix a private tally.
:::

## Interview Q&A

:::qa
Why is a local cap wrong for four machines?
---
Each machine allows 10 for the same student and does not see the other tallies. A caller who hops collects 4 times 10, which is 40. `LocalLimit` prints 40. The student was told, by the design, that the cap was 10. The cap was 10 per machine. With one machine and nowhere to hop, that local 10 would be the real cap.
:::

:::qa
Does putting the limiter on the gateway fix it?
---
Only when the gateway copies share one counter. Four gateway processes with four local tens still print the shape of 40. You moved the if-statement and left the number private. `SharedLimit` prints 10 because every machine reads the same counter. The key in that counter is the student id. A machine id or a fresh address makes the student look like a new caller.
:::

:::qa
What do you do when the shared store is down?
---
You pick fail closed or fail open, and you say it. Fail closed rejects the call, so a silent store cannot be used to pass the cap. Fail open allows the call, so the mess keeps serving and the 10 is not enforced. This lesson does not print a third number. It also does not invent a new bucket. The earlier chapter already showed 5 allowed and 2 rejected for one counter.
:::

:::qa
Why is 10 not the same number as the earlier 5?
---
The earlier lesson started a bucket at 5 tokens and sent 7 calls, so it printed 5 allowed and 2 rejected, with no refill. This lesson does not rerun that loop. It sets a cap of 10 to multiply by 4 machines. 40 and 10 are placement numbers. 5 and 2 are the bucket's numbers. Keep them in their own chapters, and say which assumption you are using.
:::
