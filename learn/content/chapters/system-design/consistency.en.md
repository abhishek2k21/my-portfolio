---
title: "Consistency Models"
slug: consistency
section: system-design
description: "A strong read sees the latest write. Eventual copies catch up later, so a read in between can be old. A quorum is a majority, three out of five."
tags: [consistency, quorum, eventual, strong]
---

## Introduction

Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.  The two programs in this chapter print 3 and 2. Both are lesson assumptions.

Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Do not add them together when the units differ. calling every read strong, including a photo that can be a minute old.

:::diagram
title: The replica can still show v1
caption: The write v2 is on the primary. The replica can still return v1 until replication catches up. That gap is the consistency window.
lane: write v2 | primary | replica still v1 | replica v2
:::

## 1. Strong and eventual

Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.  The wrong line is: calling every read strong, including a photo that can be a minute old.

### 1.1 What the word means

Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel. Say this definition before the number, or the listener thinks you saw a Amazon dashboard. 

The boundary is: calling every read strong, including a photo that can be a minute old. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

A write reaches a quorum, a later read asks a quorum, and a copy behind the primary is counted stale. Do not break this path into more than three boxes until the first path is clear. 

If the middle piece fails, a later number can still print, but the person's result is wrong. calling every read strong, including a photo that can be a minute old. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. How big a quorum is

The first program QuorumSize.java prints 3. Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for how fresh a read is. Do not memorize 3. When the input changes, the result changes, and the method does not. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. Read the comment. It states what the lesson numbers mean. The name Amazon is not a claim in that comment. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches how fresh a read is. Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.

```java QuorumSize.java run
public class QuorumSize {
    public static void main(String[] args) {
        // a quorum is a majority: floor(n/2)+1 copies must agree
        int nodes = 5;
        int quorum = nodes / 2 + 1;
        System.out.println(quorum);
    }
}
```

**Expected output**

```output
3
```

## 3. How many copies are stale

The second program StaleCopies.java prints 2. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Do not add this trace to the first output 3 unless the units match. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Count a copy as stale when its version is strictly less than the primary. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 3 and 2, are different sentences. Do not add them into a new metric. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches how fresh a read is. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.

```java StaleCopies.java run
public class StaleCopies {
    public static void main(String[] args) {
        // a copy is stale when its version is behind the primary
        int primary = 10;
        int[] versions = {10, 10, 9, 8};
        int stale = 0;
        for (int version : versions) if (version < primary) stale++;
        System.out.println(stale);
    }
}
```

**Expected output**

```output
2
```

## 4. How to say it

Say: Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. Then say 3 and 2 with their units. Then stop. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. That line has both the definition and the room for the number. Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about how fresh a read is. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

calling every read strong, including a photo that can be a minute old. Replace that wrong line with the assumption. seven nodes need a quorum of 4, because 7/2+1 = 4. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of QuorumSize.java or StaleCopies.java on paper. The old 3 becomes wrong then. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 3. | The first checkpoint prints 3.
line: The second checkpoint prints 2. | The second checkpoint prints 2.
line: Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while. | Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Amazon. | Do not invent an internal number for Amazon.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Strong and eventual.** Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel. Say this definition before the number, or the listener thinks you saw a Amazon dashboard. 
- **2. How big a quorum is.** Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. How many copies are stale.** The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Do not add this trace to the first output 3 unless the units match. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. That line has both the definition and the room for the number. Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 3. Write the rule on paper.

1. Input: 5 nodes
2. Rule: quorum = nodes / 2 + 1 using integer division.
3. The result should be 3.
4. Match the program. Do not make the program the first answer key.

**Edges:** Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters.
:::

2. What does the second program StaleCopies.java print?

:::answer
**Answer:** The output is 2.

1. Input: primary 10 and copies 10, 10, 9, 8
2. Rule: Count a copy as stale when its version is strictly less than the primary.
3. Paper should give 2.
4. Match the stdout line.

**Edges:** If the input changes, seven nodes need a quorum of 4, because 7/2+1 = 4.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 3.
2. The second output is 2.
3. Units: 3 is a count of copies that must agree. 2 is a count of stale copies. They answer different questions.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Amazon dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 3 is fixed in the source.
2. The second number 2 is fixed too.
3. Amazon is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** calling every read strong, including a photo that can be a minute old.

1. Wrong: calling every read strong, including a photo that can be a minute old.
2. Right definition: Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while.
3. The number 3 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** seven nodes need a quorum of 4, because 7/2+1 = 4.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 3.
2. New case: seven nodes need a quorum of 4, because 7/2+1 = 4.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Set nodes to 7 in QuorumSize and write 4 on paper. In StaleCopies change one 10 to 7 and write the new stale count. Under that, write that this is not an Amazon replication factor, it is a lesson assumption.

## Q&A

:::qa
What does Consistency Models mean?
---
Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.

 The wrong line is: calling every read strong, including a photo that can be a minute old.
:::

:::qa
Why does the first program print 3?
---
Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. quorum = nodes / 2 + 1 using integer division.

This is not a Amazon dashboard. On paper, the input 5 nodes produces this number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 2?
---
The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Count a copy as stale when its version is strictly less than the primary. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The edge is: Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 3 is a count of copies that must agree. 2 is a count of stale copies. They answer different questions. A sum across different units is not the name of anything.

3 and 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 3 and 2 with their units. Then stop. Do not invent a private Amazon number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
seven nodes need a quorum of 4, because 7/2+1 = 4. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 3 or 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

