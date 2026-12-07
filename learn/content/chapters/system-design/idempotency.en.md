---
title: Idempotency
slug: idempotency
section: system-design
description: "Idempotency means a repeated request does not do the work twice. An idempotency key remembers the first result, because a retry after a timeout can otherwise charge twice."
tags: [idempotency, idempotency-key, retry]
---

## Introduction

Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.  The two programs in this chapter print 140 and 240. Both are lesson assumptions.

Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Do not add them together when the units differ. logging the key and still adding the amount on every call.

:::diagram
title: Key K twice, one charge
caption: The same idempotency key is sent twice. The charge happens once. The second call returns the stored result.
lane: POST pay key K | charge once | 200
lane: same POST key K | no second charge | 200 same result
:::

## 1. What idempotency is

Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.  The wrong line is: logging the key and still adding the amount on every call.

### 1.1 What the word means

Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read. Say this definition before the number, or the listener thinks you saw a Zerodha dashboard. 

The boundary is: logging the key and still adding the amount on every call. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

The client sends a key, the server inserts it once, and a second call sees the key and skips the charge. Do not break this path into more than three boxes until the first path is clear. 

If the middle piece fails, a later number can still print, but the person's result is wrong. logging the key and still adding the amount on every call. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. How much was charged with a key

The first program IdempotentCharge.java prints 140. Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for charging once per key. Do not memorize 140. When the input changes, the result changes, and the method does not. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Read the comment. It states what the lesson numbers mean. The name Zerodha is not a claim in that comment. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 140, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches charging once per key. Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. The output is 140. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 140.

```java IdempotentCharge.java run
public class IdempotentCharge {
    public static void main(String[] args) {
        // idempotency means the same key adds money only on the first call
        java.util.HashSet<String> seen = new java.util.HashSet<String>();
        String[] keys = {"k1", "k1", "k2"};
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int i = 0; i < keys.length; i++) {
            if (seen.add(keys[i])) charged += amounts[i];
        }
        System.out.println(charged);
    }
}
```

**Expected output**

```output
140
```

## 3. A double without a key

The second program DoubleCharge.java prints 240. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Do not add this trace to the first output 140 unless the units match. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If every key is unique, the idempotent sum equals the sum of all amounts. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Without a key, add every amount, including the retry. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 140 and 240, are different sentences. Do not add them into a new metric. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches charging once per key. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. The output is 240. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 240.

```java DoubleCharge.java run
public class DoubleCharge {
    public static void main(String[] args) {
        // without an idempotency key every retry adds the amount again
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int amount : amounts) charged += amount;
        System.out.println(charged);
    }
}
```

**Expected output**

```output
240
```

## 4. How to say it

Say: Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. Then say 140 and 240 with their units. Then stop. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. That line has both the definition and the room for the number. Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about charging once per key. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

logging the key and still adding the amount on every call. Replace that wrong line with the assumption. a third copy of k1 with amount 100 would still leave the keyed total at 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of IdempotentCharge.java or DoubleCharge.java on paper. The old 140 becomes wrong then. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 140. | The first checkpoint prints 140.
line: The second checkpoint prints 240. | The second checkpoint prints 240.
line: Idempotency means doing the request again does not do the work twice. | Idempotency means doing the request again does not do the work twice.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Zerodha. | Do not invent an internal number for Zerodha.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What idempotency is.** Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read. Say this definition before the number, or the listener thinks you saw a Zerodha dashboard. 
- **2. How much was charged with a key.** Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. A double without a key.** The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Do not add this trace to the first output 140 unless the units match. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. That line has both the definition and the room for the number. Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 140. Write the rule on paper.

1. Input: keys k1 k1 k2 and amounts 100 100 40
2. Rule: Add the amount only when the key is inserted for the first time.
3. The result should be 140.
4. Match the program. Do not make the program the first answer key.

**Edges:** If every key is unique, the idempotent sum equals the sum of all amounts.
:::

2. What does the second program DoubleCharge.java print?

:::answer
**Answer:** The output is 240.

1. Input: amounts 100 100 40 with no key
2. Rule: Without a key, add every amount, including the retry.
3. Paper should give 240.
4. Match the stdout line.

**Edges:** If the input changes, a third copy of k1 with amount 100 would still leave the keyed total at 140.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 140.
2. The second output is 240.
3. Units: 140 and 240 are both money in the same lesson unit. Their difference, 100, is the double charge on k1.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Zerodha dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 140 is fixed in the source.
2. The second number 240 is fixed too.
3. Zerodha is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** logging the key and still adding the amount on every call.

1. Wrong: logging the key and still adding the amount on every call.
2. Right definition: Idempotency means doing the request again does not do the work twice.
3. The number 140 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** a third copy of k1 with amount 100 would still leave the keyed total at 140.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 140.
2. New case: a third copy of k1 with amount 100 would still leave the keyed total at 140.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

In IdempotentCharge change k2 to k1 and compute the new total on paper. Only the first 100 should remain. Leave DoubleCharge alone, it stays 240. Under that, write that this is not a Zerodha order amount, it is a lesson assumption.

## Q&A

:::qa
What does Idempotency mean?
---
Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.

 The wrong line is: logging the key and still adding the amount on every call.
:::

:::qa
Why does the first program print 140?
---
Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Add the amount only when the key is inserted for the first time.

This is not a Zerodha dashboard. On paper, the input keys k1 k1 k2 and amounts 100 100 40 produces this number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 240?
---
The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Without a key, add every amount, including the retry. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The edge is: If every key is unique, the idempotent sum equals the sum of all amounts. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 140 and 240 are both money in the same lesson unit. Their difference, 100, is the double charge on k1. A sum across different units is not the name of anything.

140 and 240 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 140 and 240 with their units. Then stop. Do not invent a private Zerodha number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
a third copy of k1 with amount 100 would still leave the keyed total at 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 140 or 240 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

