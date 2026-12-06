---
title: "Rate Limiting"
slug: rate-limiting
section: system-design
description: "Rate limiting counts calls with a token bucket and a leaky bucket, because one client can consume the whole service. An empty token bucket rejects. A leaky bucket spills past capacity."
tags: [rate-limit, token-bucket, leaky-bucket]
---

## Introduction

A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. A system like Razorpay could reject a burst of API calls once the token bucket is empty. The two programs in this chapter print 5 2 and 3 4. Both are lesson assumptions.

Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Do not add them together when the units differ. refilling tokens inside a program that was written with a fixed bucket and no refill.

## 1. Why a limit exists

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek system jaise Razorpay API calls ko token bucket se rok sakta hai, isliye ek client baaki ko bhookha na chhode. Yeh Razorpay ka private limit nahi hai.
en: A system like Razorpay could stop API calls with a token bucket, so one client does not starve the rest. This is not a private Razorpay limit.
:::

:::steps
title: Why a limit exists
subtitle: Like Razorpay showing one client calling again and again
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | focus: 0
step: 2. Example | The example is a system like Razorpay, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. A system like Razorpay could reject a burst of API calls once the token bucket is empty. The wrong line is: refilling tokens inside a program that was written with a fixed bucket and no refill.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like Razorpay and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | focus: 0
step: 2. Example | The example is a system like Razorpay, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. Say this definition before the number, or the listener thinks you saw a Razorpay dashboard. A system like Razorpay could reject a burst of API calls once the token bucket is empty.

The boundary is: refilling tokens inside a program that was written with a fixed bucket and no refill. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like Razorpay and The path of one request
nodes: Call | Bucket | Decision
captions: arrival | tokens or water | allow or spill
pill: ok | focus
step: 1. Call | The call arrives and does not pass before the limit. | focus: 0
step: 2. Bucket | A token bucket spends a token. A leaky bucket checks room after the leak. | focus: 1
step: 3. Decision | No token means reject. No room means spill. | focus: 2
:::

A call arrives, the bucket spends a token or leaks a unit, and the leftover decides allow or spill. Do not break this path into more than three boxes until the first path is clear. A system like Razorpay could reject a burst of API calls once the token bucket is empty. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. refilling tokens inside a program that was written with a fixed bucket and no refill. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. Token bucket

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek system jaise Razorpay API calls ko token bucket se rok sakta hai, isliye ek client baaki ko bhookha na chhode. Yeh Razorpay ka private limit nahi hai.
en: A system like Razorpay could stop API calls with a token bucket, so one client does not starve the rest. This is not a private Razorpay limit.
:::

:::steps
title: Token bucket
subtitle: Like Razorpay showing five tokens and seven calls
nodes: Input | Step | Result
captions: given | rule | 5 2
pill: ok | focus
step: 1. Input | Input: 5 tokens and 7 requests, no refill | focus: 0
step: 2. Step | Rule: If tokens are greater than zero, spend one and count allowed. Otherwise count rejected. | focus: 1
step: 3. Result | The result is 5 2. | focus: 2
:::

The first program TokenBucket.java prints 5 2. Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like Razorpay and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 5 2
pill: ok | focus
step: 1. Input | Input: 5 tokens and 7 requests, no refill | focus: 0
step: 2. Step | Rule: If tokens are greater than zero, spend one and count allowed. Otherwise count rejected. | focus: 1
step: 3. Result | The result is 5 2. | focus: 2
:::

Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for a token bucket and a leaky bucket. Do not memorize 5 2. When the input changes, the result changes, and the method does not. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like Razorpay and The program
nodes: File | Run | Stdout
captions: TokenBucket.java | java | 5 2
pill: ok | focus
step: 1. File | The file is TokenBucket.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 5 2. | focus: 2
:::

Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Read the comment. It states what the lesson numbers mean. The name Razorpay is not a claim in that comment. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 5 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a token bucket and a leaky bucket. Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. The output is 5 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 5 2.

```java TokenBucket.java run
public class TokenBucket {
    public static void main(String[] args) {
        // each allowed call spends one token; a call with zero tokens is rejected
        int tokens = 5;
        int requests = 7;
        int allowed = 0;
        int rejected = 0;
        for (int i = 0; i < requests; i++) {
            if (tokens > 0) {
                tokens--;
                allowed++;
            } else {
                rejected++;
            }
        }
        System.out.println(allowed + " " + rejected);
    }
}
```

**Expected output**

```output
5 2
```

## 3. Leaky bucket

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek system jaise Razorpay API calls ko token bucket se rok sakta hai, isliye ek client baaki ko bhookha na chhode. Yeh Razorpay ka private limit nahi hai.
en: A system like Razorpay could stop API calls with a token bucket, so one client does not starve the rest. This is not a private Razorpay limit.
:::

:::steps
title: Leaky bucket
subtitle: Like Razorpay showing arrivals of three, capacity four
nodes: Input | Rule | Out
captions: given | step | 3 4
pill: ok | focus
step: 1. Input | Input: capacity 4, leak 1, arrivals 3 3 3 | focus: 0
step: 2. Rule | Rule: Each tick, leak one, then take min of room and arrival. Spill is arrival minus take. | focus: 1
step: 3. Out | The output is 3 4. | focus: 2
:::

The second program LeakyBucket.java prints 3 4. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like Razorpay and The second trace
nodes: Input | Rule | Out
captions: given | step | 3 4
pill: ok | focus
step: 1. Input | Input: capacity 4, leak 1, arrivals 3 3 3 | focus: 0
step: 2. Rule | Rule: Each tick, leak one, then take min of room and arrival. Spill is arrival minus take. | focus: 1
step: 3. Out | The output is 3 4. | focus: 2
:::

Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Do not add this trace to the first output 5 2 unless the units match. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If only five requests arrive, the token bucket prints 5 0, with nothing rejected. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like Razorpay and The second program
nodes: Code | Check | 3 4
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | LeakyBucket.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 3 4 | Match 3 4. | focus: 2
:::

Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Each tick, leak one, then take min of room and arrival. Spill is arrival minus take. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 5 2 and 3 4, are different sentences. Do not add them into a new metric. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a token bucket and a leaky bucket. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. The output is 3 4. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3 4.

```java LeakyBucket.java run
public class LeakyBucket {
    public static void main(String[] args) {
        // each tick leaks one unit, then new arrivals fill what room is left
        int capacity = 4;
        int water = 0;
        int leakPerTick = 1;
        int[] arrivals = {3, 3, 3};
        int spilled = 0;
        for (int arrival : arrivals) {
            water = Math.max(0, water - leakPerTick);
            int room = capacity - water;
            int take = Math.min(room, arrival);
            spilled += arrival - take;
            water += take;
        }
        System.out.println(spilled + " " + water);
    }
}
```

**Expected output**

```output
3 4
```

## 4. How to say it

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek system jaise Razorpay API calls ko token bucket se rok sakta hai, isliye ek client baaki ko bhookha na chhode. Yeh Razorpay ka private limit nahi hai.
en: A system like Razorpay could stop API calls with a token bucket, so one client does not starve the rest. This is not a private Razorpay limit.
:::

:::steps
title: How to say it
subtitle: Like Razorpay showing saying allowed and spilled as different counts
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | focus: 0
step: 2. Number | The numbers are 5 2 and 3 4. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. Then say 5 2 and 3 4 with their units. Then stop. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like Razorpay and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | focus: 0
step: 2. Number | The numbers are 5 2 and 3 4. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. That line has both the definition and the room for the number. A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a token bucket and a leaky bucket. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like Razorpay and The assumption
nodes: Lesson | Razorpay | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. Razorpay | Razorpay is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

refilling tokens inside a program that was written with a fixed bucket and no refill. Replace that wrong line with the assumption. nine requests against five tokens would print 5 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of TokenBucket.java or LeakyBucket.java on paper. The old 5 2 becomes wrong then. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 5 2. | The first checkpoint prints 5 2.
line: The second checkpoint prints 3 4. | The second checkpoint prints 3 4.
line: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest. | A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Razorpay. | Do not invent an internal number for Razorpay.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Why a limit exists.** A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. Say this definition before the number, or the listener thinks you saw a Razorpay dashboard. A system like Razorpay could reject a burst of API calls once the token bucket is empty.
- **2. Token bucket.** Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Leaky bucket.** Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Do not add this trace to the first output 5 2 unless the units match. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. That line has both the definition and the room for the number. A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 5 2. Write the rule on paper.

1. Input: 5 tokens and 7 requests, no refill
2. Rule: If tokens are greater than zero, spend one and count allowed. Otherwise count rejected.
3. The result should be 5 2.
4. Match the program. Do not make the program the first answer key.

**Edges:** If only five requests arrive, the token bucket prints 5 0, with nothing rejected.
:::

2. What does the second program LeakyBucket.java print?

:::answer
**Answer:** The output is 3 4.

1. Input: capacity 4, leak 1, arrivals 3 3 3
2. Rule: Each tick, leak one, then take min of room and arrival. Spill is arrival minus take.
3. Paper should give 3 4.
4. Match the stdout line.

**Edges:** If the input changes, nine requests against five tokens would print 5 4.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 5 2.
2. The second output is 3 4.
3. Units: 5 2 is allowed then rejected. 3 4 is spilled then water left. Do not add the pairs together.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Razorpay dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 5 2 is fixed in the source.
2. The second number 3 4 is fixed too.
3. Razorpay is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** refilling tokens inside a program that was written with a fixed bucket and no refill.

1. Wrong: refilling tokens inside a program that was written with a fixed bucket and no refill.
2. Right definition: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest.
3. The number 5 2 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** nine requests against five tokens would print 5 4.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 5 2.
2. New case: nine requests against five tokens would print 5 4.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Change TokenBucket requests from 7 to 9 and write 5 4 on paper. Keep LeakyBucket arrivals but set the third to 0 and recount the spill. Under that, write that this is not a Razorpay quota, it is a lesson assumption.

## Q&A

:::qa
What does Rate Limiting mean?
---
A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota.

A system like Razorpay could reject a burst of API calls once the token bucket is empty. The wrong line is: refilling tokens inside a program that was written with a fixed bucket and no refill.
:::

:::qa
Why does the first program print 5 2?
---
Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. If tokens are greater than zero, spend one and count allowed. Otherwise count rejected.

This is not a Razorpay dashboard. On paper, the input 5 tokens and 7 requests, no refill produces this number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 3 4?
---
Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Each tick, leak one, then take min of room and arrival. Spill is arrival minus take.

The edge is: If only five requests arrive, the token bucket prints 5 0, with nothing rejected. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 5 2 is allowed then rejected. 3 4 is spilled then water left. Do not add the pairs together. A sum across different units is not the name of anything.

5 2 and 3 4 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 5 2 and 3 4 with their units. Then stop. Do not invent a private Razorpay number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
nine requests against five tokens would print 5 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 5 2 or 3 4 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

