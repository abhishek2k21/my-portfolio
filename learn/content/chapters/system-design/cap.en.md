---
title: CAP
slug: cap
section: system-design
description: "During a partition you choose consistency or availability, because the machines cannot talk. This program is a concept model, a small stand-in for a cluster."
tags: [cap, partition, consistency, availability]
---

## Introduction

CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The two programs in this chapter print 5 and 5. Both are lesson assumptions.

Five writes arrive while partition is true and the preference is consistency. All five are refused. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Do not add them together when the units differ. saying you picked two of three on a normal day, when the choice appears only during a partition.

## 1. The choice during a partition

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: Ek system jaise WhatsApp partition ke dauran message accept kare ya ruk jaaye, yeh choice ho sakti hai. Yeh WhatsApp ka private mode nahi hai.
en: A system like WhatsApp could either accept a message during a partition or refuse it. This is not a private WhatsApp mode.
:::

:::steps
title: The choice during a partition
subtitle: Like WhatsApp showing some machines unable to talk
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: During a partition you keep consistency or availability, not both. | focus: 0
step: 2. Example | The example is a system like WhatsApp, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The wrong line is: saying you picked two of three on a normal day, when the choice appears only during a partition.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like WhatsApp and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: During a partition you keep consistency or availability, not both. | focus: 0
step: 2. Example | The example is a system like WhatsApp, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. Say this definition before the number, or the listener thinks you saw a WhatsApp dashboard. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later.

The boundary is: saying you picked two of three on a normal day, when the choice appears only during a partition. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like WhatsApp and The path of one request
nodes: Write | Partition | Choice
captions: 5 | split | CP or AP
pill: ok | focus
step: 1. Write | Five writes arrive. That is the lesson count. | focus: 0
step: 2. Partition | The partition is true, so the machines cannot agree. | focus: 1
step: 3. Choice | CP refuses. AP accepts and diverges. | focus: 2
:::

A write arrives, the partition flag is true, and the preference either refuses it or accepts a diverging copy. Do not break this path into more than three boxes until the first path is clear. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. saying you picked two of three on a normal day, when the choice appears only during a partition. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. How many writes stop if you choose consistency

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: Ek system jaise WhatsApp partition ke dauran message accept kare ya ruk jaaye, yeh choice ho sakti hai. Yeh WhatsApp ka private mode nahi hai.
en: A system like WhatsApp could either accept a message during a partition or refuse it. This is not a private WhatsApp mode.
:::

:::steps
title: How many writes stop if you choose consistency
subtitle: Like WhatsApp showing five writes refused
nodes: Input | Step | Result
captions: given | rule | 5
pill: ok | focus
step: 1. Input | Input: partition true, prefer consistency, 5 writes | focus: 0
step: 2. Step | Rule: If partition and prefer consistency, every write is refused. | focus: 1
step: 3. Result | The result is 5. | focus: 2
:::

The first program CapRefuse.java prints 5. Five writes arrive while partition is true and the preference is consistency. All five are refused. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like WhatsApp and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 5
pill: ok | focus
step: 1. Input | Input: partition true, prefer consistency, 5 writes | focus: 0
step: 2. Step | Rule: If partition and prefer consistency, every write is refused. | focus: 1
step: 3. Result | The result is 5. | focus: 2
:::

Five writes arrive while partition is true and the preference is consistency. All five are refused. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for a choice during a network partition. Do not memorize 5. When the input changes, the result changes, and the method does not. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like WhatsApp and The program
nodes: File | Run | Stdout
captions: CapRefuse.java | java | 5
pill: ok | focus
step: 1. File | The file is CapRefuse.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 5. | focus: 2
:::

Five writes arrive while partition is true and the preference is consistency. All five are refused. Read the comment. It states what the lesson numbers mean. The name WhatsApp is not a claim in that comment. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 5, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a choice during a network partition. Five writes arrive while partition is true and the preference is consistency. All five are refused. The output is 5. The numbers are fixed in the source, so every run matches, and there is no input prompt. The comment says concept-model, because this loop stands in for a partitioned cluster. Walk the steps on paper, then match 5.

```java CapRefuse.java run
public class CapRefuse {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers consistency
        boolean partition = true;
        boolean preferConsistency = true;
        int writes = 5;
        int refused = 0;
        for (int i = 0; i < writes; i++) {
            if (partition && preferConsistency) refused++;
        }
        System.out.println(refused);
    }
}
```

**Expected output**

```output
5
```

## 3. How much diverges if you choose availability

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: Ek system jaise WhatsApp partition ke dauran message accept kare ya ruk jaaye, yeh choice ho sakti hai. Yeh WhatsApp ka private mode nahi hai.
en: A system like WhatsApp could either accept a message during a partition or refuse it. This is not a private WhatsApp mode.
:::

:::steps
title: How much diverges if you choose availability
subtitle: Like WhatsApp showing five writes on disagreeing copies
nodes: Input | Rule | Out
captions: given | step | 5
pill: ok | focus
step: 1. Input | Input: partition true, prefer availability, 5 writes | focus: 0
step: 2. Rule | Rule: Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true. | focus: 1
step: 3. Out | The output is 5. | focus: 2
:::

The second program CapDiverge.java prints 5. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like WhatsApp and The second trace
nodes: Input | Rule | Out
captions: given | step | 5
pill: ok | focus
step: 1. Input | Input: partition true, prefer availability, 5 writes | focus: 0
step: 2. Rule | Rule: Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true. | focus: 1
step: 3. Out | The output is 5. | focus: 2
:::

The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Do not add this trace to the first output 5 unless the units match. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If the partition flag is false, a consistency preference refuses nothing, and divergence is zero. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like WhatsApp and The second program
nodes: Code | Check | 5
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | CapDiverge.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 5 | Match 5. | focus: 2
:::

The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 5 and 5, are different sentences. Do not add them into a new metric. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a choice during a network partition. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. The output is 5. The numbers are fixed in the source, so every run matches, and there is no input prompt. The comment says concept-model, because this loop stands in for a partitioned cluster. Walk the steps on paper, then match 5.

```java CapDiverge.java run
public class CapDiverge {
    public static void main(String[] args) {
        // concept-model: one loop stands in for a partitioned cluster that prefers availability
        boolean partition = true;
        boolean preferConsistency = false;
        int writes = 5;
        int accepted = 0;
        for (int i = 0; i < writes; i++) {
            if (!(partition && preferConsistency)) accepted++;
        }
        int divergence = partition ? accepted : 0;
        System.out.println(divergence);
    }
}
```

**Expected output**

```output
5
```

## 4. How to say it

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: Ek system jaise WhatsApp partition ke dauran message accept kare ya ruk jaaye, yeh choice ho sakti hai. Yeh WhatsApp ka private mode nahi hai.
en: A system like WhatsApp could either accept a message during a partition or refuse it. This is not a private WhatsApp mode.
:::

:::steps
title: How to say it
subtitle: Like WhatsApp showing CP and AP in plain words
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | During a partition you keep consistency or availability, not both. | focus: 0
step: 2. Number | The numbers are 5 and 5. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. Then say 5 and 5 with their units. Then stop. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like WhatsApp and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | During a partition you keep consistency or availability, not both. | focus: 0
step: 2. Number | The numbers are 5 and 5. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. That line has both the definition and the room for the number. CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a choice during a network partition. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like WhatsApp and The assumption
nodes: Lesson | WhatsApp | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. WhatsApp | WhatsApp is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

saying you picked two of three on a normal day, when the choice appears only during a partition. Replace that wrong line with the assumption. three writes instead of five would print 3 for both programs while the partition stays true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of CapRefuse.java or CapDiverge.java on paper. The old 5 becomes wrong then. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 5. | The first checkpoint prints 5.
line: The second checkpoint prints 5. | The second checkpoint prints 5.
line: During a partition you keep consistency or availability, not both. | During a partition you keep consistency or availability, not both.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for WhatsApp. | Do not invent an internal number for WhatsApp.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The choice during a partition.** CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. Say this definition before the number, or the listener thinks you saw a WhatsApp dashboard. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later.
- **2. How many writes stop if you choose consistency.** Five writes arrive while partition is true and the preference is consistency. All five are refused. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. How much diverges if you choose availability.** The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Do not add this trace to the first output 5 unless the units match. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. That line has both the definition and the room for the number. CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 5. Write the rule on paper.

1. Input: partition true, prefer consistency, 5 writes
2. Rule: If partition and prefer consistency, every write is refused.
3. The result should be 5.
4. Match the program. Do not make the program the first answer key.

**Edges:** If the partition flag is false, a consistency preference refuses nothing, and divergence is zero.
:::

2. What does the second program CapDiverge.java print?

:::answer
**Answer:** The output is 5.

1. Input: partition true, prefer availability, 5 writes
2. Rule: Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true.
3. Paper should give 5.
4. Match the stdout line.

**Edges:** If the input changes, three writes instead of five would print 3 for both programs while the partition stays true.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 5.
2. The second output is 5.
3. Units: Both outputs are counts of writes, but one count is refused and the other is divergent. Do not add 5 and 5 into 10 as if they happened together.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a WhatsApp dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 5 is fixed in the source.
2. The second number 5 is fixed too.
3. WhatsApp is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** saying you picked two of three on a normal day, when the choice appears only during a partition.

1. Wrong: saying you picked two of three on a normal day, when the choice appears only during a partition.
2. Right definition: During a partition you keep consistency or availability, not both.
3. The number 5 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** three writes instead of five would print 3 for both programs while the partition stays true.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 5.
2. New case: three writes instead of five would print 3 for both programs while the partition stays true.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Set writes to 3 in both programs and keep the partition true. Write both outputs as 3 on paper, then run and match. Under that, write that this is a concept model, not WhatsApp traffic, and that a false partition should refuse zero writes.

## Q&A

:::qa
What does CAP mean?
---
CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture.

A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The wrong line is: saying you picked two of three on a normal day, when the choice appears only during a partition.
:::

:::qa
Why does the first program print 5?
---
Five writes arrive while partition is true and the preference is consistency. All five are refused. If partition and prefer consistency, every write is refused. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This is not a WhatsApp dashboard. On paper, the input partition true, prefer consistency, 5 writes produces this number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 5?
---
The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true.

The edge is: If the partition flag is false, a consistency preference refuses nothing, and divergence is zero. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: Both outputs are counts of writes, but one count is refused and the other is divergent. Do not add 5 and 5 into 10 as if they happened together. A sum across different units is not the name of anything.

5 and 5 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 5 and 5 with their units. Then stop. Do not invent a private WhatsApp number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
three writes instead of five would print 3 for both programs while the partition stays true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 5 or 5 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

