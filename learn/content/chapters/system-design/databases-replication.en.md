---
title: "Database Replication"
slug: databases-replication
section: system-design
description: "A replica is a copy of the primary database. Lag is how many versions the copy is behind, because an async copy does not agree at once. A read is safe when lag is zero."
tags: [replication, replica, lag, primary]
---

## Introduction

The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.  The two programs in this chapter print 6 and 7. Both are lesson assumptions.

The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Do not add them together when the units differ. assuming a replica always shows the write you just made.

:::diagram
title: The write lands on the primary first
caption: The write lands on the primary first. The replica applies the same change afterwards. A read on the replica can be a moment behind.
lane: write | primary | replica
:::

## 1. What a replica is

The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.  The wrong line is: assuming a replica always shows the write you just made.

### 1.1 What the word means

The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up. Say this definition before the number, or the listener thinks you saw a Paytm dashboard. 

The boundary is: assuming a replica always shows the write you just made. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

A write lands on the primary, the replica applies it later, and a read might still see the old version. Do not break this path into more than three boxes until the first path is clear.  This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. assuming a replica always shows the write you just made. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. How large the lag is

The first program ReplicaLag.java prints 6. The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for a primary and a replica. Do not memorize 6. When the input changes, the result changes, and the method does not. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Read the comment. It states what the lesson numbers mean. The name Paytm is not a claim in that comment. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 6, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a primary and a replica. The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. The output is 6. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 6.

```java ReplicaLag.java run
public class ReplicaLag {
    public static void main(String[] args) {
        // a replica is a copy; lag is how many versions it is behind
        int primaryVersion = 40;
        int replicaVersion = 34;
        System.out.println(primaryVersion - replicaVersion);
    }
}
```

**Expected output**

```output
6
```

## 3. Which read is safe

The second program ReplicaReads.java prints 7. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Do not add this trace to the first output 6 unless the units match. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If the replica version equals 40, lag is 0 and every such read is safe. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Count a read as safe only when its lag is exactly zero. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 6 and 7, are different sentences. Do not add them into a new metric. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a primary and a replica. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. The output is 7. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 7.

```java ReplicaReads.java run
public class ReplicaReads {
    public static void main(String[] args) {
        // a read is safe on a replica only when that copy's lag is zero
        int[] lag = {0, 0, 2, 0, 5, 0, 0, 1, 0, 0};
        int safe = 0;
        for (int g : lag) if (g == 0) safe++;
        System.out.println(safe);
    }
}
```

**Expected output**

```output
7
```

## 4. How to say it

Say: A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. Then say 6 and 7 with their units. Then stop. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. That line has both the definition and the room for the number. The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a primary and a replica. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

assuming a replica always shows the write you just made. Replace that wrong line with the assumption. a primary at 50 and a replica at 34 makes the lag 16, not 6. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of ReplicaLag.java or ReplicaReads.java on paper. The old 6 becomes wrong then. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 6. | The first checkpoint prints 6.
line: The second checkpoint prints 7. | The second checkpoint prints 7.
line: A replica is a copy of the primary. Lag is how far that copy is behind. | A replica is a copy of the primary. Lag is how far that copy is behind.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Paytm. | Do not invent an internal number for Paytm.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What a replica is.** The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up. Say this definition before the number, or the listener thinks you saw a Paytm dashboard. 
- **2. How large the lag is.** The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Which read is safe.** Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Do not add this trace to the first output 6 unless the units match. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. That line has both the definition and the room for the number. The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 6. Write the rule on paper.

1. Input: primary 40, replica 34
2. Rule: Subtract the replica version from the primary version.
3. The result should be 6.
4. Match the program. Do not make the program the first answer key.

**Edges:** If the replica version equals 40, lag is 0 and every such read is safe.
:::

2. What does the second program ReplicaReads.java print?

:::answer
**Answer:** The output is 7.

1. Input: lags 0 0 2 0 5 0 0 1 0 0
2. Rule: Count a read as safe only when its lag is exactly zero.
3. Paper should give 7.
4. Match the stdout line.

**Edges:** If the input changes, a primary at 50 and a replica at 34 makes the lag 16, not 6.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 6.
2. The second output is 7.
3. Units: 6 is versions of lag. 7 is a count of safe reads. Do not add them.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Paytm dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 6 is fixed in the source.
2. The second number 7 is fixed too.
3. Paytm is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** assuming a replica always shows the write you just made.

1. Wrong: assuming a replica always shows the write you just made.
2. Right definition: A replica is a copy of the primary. Lag is how far that copy is behind.
3. The number 6 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** a primary at 50 and a replica at 34 makes the lag 16, not 6.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 6.
2. New case: a primary at 50 and a replica at 34 makes the lag 16, not 6.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

In ReplicaLag set the replica version to 30, write the new lag on paper, and match the program. In ReplicaReads replace one zero with 3 and compute the new safe count. Under that, write that this is not a real Paytm lag, it is a lesson assumption, and only a read at lag zero counts as safe.

## Q&A

:::qa
What does Database Replication mean?
---
The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.

 The wrong line is: assuming a replica always shows the write you just made. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the first program print 6?
---
The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Subtract the replica version from the primary version. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This is not a Paytm dashboard. On paper, the input primary 40, replica 34 produces this number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 7?
---
Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Count a read as safe only when its lag is exactly zero.

The edge is: If the replica version equals 40, lag is 0 and every such read is safe. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 6 is versions of lag. 7 is a count of safe reads. Do not add them. A sum across different units is not the name of anything. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

6 and 7 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 6 and 7 with their units. Then stop. Do not invent a private Paytm number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
a primary at 50 and a replica at 34 makes the lag 16, not 6. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 6 or 7 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

