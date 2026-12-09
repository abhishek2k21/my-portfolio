---
title: Where the rate limiter lives
slug: rate-limiter-design
section: system-design
description: If four machines each keep a limit, a caller gets 40. One shared counter keeps the limit at 10. The algorithm is still the token bucket.
tags: [rate-limit, token-bucket, placement]
template: concept
code: java
---

## Why it matters

People write a rate limit and then keep a separate counter on every machine. The load balancer sends the caller around, and the limit multiplies. In this lesson 4 machines at 10 each let the caller through 40 times. One shared counter keeps 10. The algorithm is still the token bucket from the earlier chapter. Where you'll see this in a real job: the limit passes in tests and is four times larger in production.

## Definition

A local limiter is each machine's own counter. A shared limiter is one counter that every machine asks. Both are still a token bucket. The difference is the place.

Think of a mess. If every counter counts its own plates, one student eats four times. One shared slate stops after ten plates.

A tiny example: 4 times 10 = 40. Shared = 10.

## How it works

Point 1. LocalLimit prints 40. There are 4 machines and each allows 10, so a hopping caller gets 40. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 2. SharedLimit prints 10. There is one shared counter, whichever machine is asked. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 3. The algorithm is not new. The token bucket is the earlier chapter. The question here is where the counter lives. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 4. 40 and 10 are counts of allowed calls, not milliseconds. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 5. A local counter is fine when one caller stays stuck to one machine. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 6. When the load balancer spreads the caller across machines, the local counter multiplies the limit by 4. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 7. A shared counter is an extra hop. In this lesson the print is allowed calls, not a hop count. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

Point 8. 4 and 10 are lesson inputs. Do not call them a company's quota. Say this line on its own in the interview. Say the input, the unit, and the operation. Drop the old result when the listener changes one value. This is a lesson assumption, not a company's dashboard. Do not memorize the number alone, because the print changes when an input changes.

| | local counter | shared counter |
| --- | --- | --- |
| What it is | Each machine has its own 10 | One counter for everyone |
| Syntax | LocalLimit | SharedLimit |
| When to use | When the caller stays on one machine | When the caller spreads across machines |
| Speed or memory | 4 times 10 = 40 | 10, independent of the machine |
| Common pitfall | Calling 40 the real limit | Inventing a new algorithm |

:::diagram
title: A shared counter keeps one limit
caption: Four local counters would allow forty calls. One shared counter allows ten, no matter which machine the caller hits.
lane: caller | four machines | shared counter
:::

Which one should you pick? If the caller stays on one machine, a local 10 is enough. If the caller spreads, use a shared counter, or the limit becomes 40. The token bucket stays the same.

## Example

A local counter gives a hopping caller 40. A shared counter gives 10.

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


40 is the allowed calls when the counter is local. 10 is the allowed calls when the counter is shared. These are not milliseconds.

Try it yourself. If there are 2 machines and each allows 10, what does the local print become?

:::answer
20. 2 times 10. The 40 from 4 machines is wrong for this input. Shared is still 10, because there is one counter. The token bucket is not new.
:::

## Common mistakes

- Calling 40 the real limit when the counter is local.
- Inventing a new algorithm. The token bucket is already taught.
- Calling 40 or 10 a count of milliseconds.
- Calling the shared counter a company's quota.
- Keeping a local counter without checking that the caller is sticky.
- Repeating the limit on every service without deciding placement.

## Summary

- **Local.** 4 machines times 10 = 40 allowed calls.
- **Shared.** One counter, the print is 10, on any machine.
- **Algorithm.** The token bucket stays. Do not invent a new one.
- **Unit.** 40 and 10 are calls, not a time.
- **Placement.** If the caller spreads, share the counter.

## Practice

1. What is the local print with 2 machines at 10 each?

:::answer
20. 2 times 10. The 40 from 4 machines is wrong for this input. The shared counter stays at 10.
:::

2. Why did the algorithm not change?

:::answer
The token bucket is the earlier chapter. The question here is whether the counter is local or shared. Local gives 40, shared gives 10. Both are counts of calls.
:::

## Interview Q&A

:::qa
Why does a local limit become 40?
---
There are 4 machines and each allows 10. A hopping caller takes 10 from each machine, so 40. That is not milliseconds. Without pinning the caller to one machine, a local counter shows the wrong limit.
:::

:::qa
What does a shared counter change?
---
One counter serves every machine, so the print is 10. Which machine is asked does not matter. The algorithm stays the token bucket. Do not invent a new formula. 10 is calls, not a time.
:::

:::qa
When is a local counter fine for a sticky caller?
---
When that caller stays on that machine. Then the counter does not go past 10. As soon as the load balancer sends the caller to another machine, the local counters add up to 40. Check placement first.
:::

:::qa
Why is 40 not a quota?
---
It is 4 times 10, a lesson assumption. A company's quota is not proved by this print. Make the machines 2 and the local print becomes 20. Shared stays 10. Say the inputs, then the number.
:::
