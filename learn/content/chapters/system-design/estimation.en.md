---
title: "Back-of-the-envelope Estimation"
slug: estimation
section: system-design
description: "Estimation writes an assumption and multiplies. Users times actions become requests. Rows times bytes times copies become storage, because these are lesson numbers, not a company's traffic."
tags: [estimation, back-of-the-envelope, qps, storage]
---

## Introduction

Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The two programs in this chapter print 20000 and 20000000. Both are lesson assumptions.

The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. Do not add them together when the units differ. quoting a huge QPS with no assumption behind it.

## 1. The assumption first

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek system jaise LinkedIn daily actions se requests ka estimate laga sakta hai, isliye design number se shuru ho. Yeh LinkedIn ka private traffic nahi hai.
en: A system like LinkedIn could estimate requests from daily actions, so a design starts from a number. This is not private LinkedIn traffic.
:::

:::steps
title: The assumption first
subtitle: Like LinkedIn showing writing a number before looking at a dashboard
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: An estimate is an assumption you can recompute, not a memorized traffic chart. | focus: 0
step: 2. Example | The example is a system like LinkedIn, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The wrong line is: quoting a huge QPS with no assumption behind it.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like LinkedIn and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: An estimate is an assumption you can recompute, not a memorized traffic chart. | focus: 0
step: 2. Example | The example is a system like LinkedIn, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. Say this definition before the number, or the listener thinks you saw a LinkedIn dashboard. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard.

The boundary is: quoting a huge QPS with no assumption behind it. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like LinkedIn and The path of one request
nodes: Assume | Multiply | Label
captions: users | actions | lesson
pill: ok | focus
step: 1. Assume | Write the assumption first. The number comes after. | focus: 0
step: 2. Multiply | Users times actions are requests. Rows times bytes times copies are storage. | focus: 1
step: 3. Label | Call the result a lesson assumption, not private traffic. | focus: 2
:::

Write the users, multiply by actions, then multiply rows by bytes and by copies. Do not break this path into more than three boxes until the first path is clear. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. quoting a huge QPS with no assumption behind it. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. Requests

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek system jaise LinkedIn daily actions se requests ka estimate laga sakta hai, isliye design number se shuru ho. Yeh LinkedIn ka private traffic nahi hai.
en: A system like LinkedIn could estimate requests from daily actions, so a design starts from a number. This is not private LinkedIn traffic.
:::

:::steps
title: Requests
subtitle: Like LinkedIn showing 1000 users times 20 actions
nodes: Input | Step | Result
captions: given | rule | 20000
pill: ok | focus
step: 1. Input | Input: 1000 users and 20 actions | focus: 0
step: 2. Step | Rule: requests = users times actions. Do not divide by seconds unless the question asked for per second. | focus: 1
step: 3. Result | The result is 20000. | focus: 2
:::

The first program DailyRequests.java prints 20000. The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like LinkedIn and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 20000
pill: ok | focus
step: 1. Input | Input: 1000 users and 20 actions | focus: 0
step: 2. Step | Rule: requests = users times actions. Do not divide by seconds unless the question asked for per second. | focus: 1
step: 3. Result | The result is 20000. | focus: 2
:::

The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for a back-of-the-envelope estimate. Do not memorize 20000. When the input changes, the result changes, and the method does not. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like LinkedIn and The program
nodes: File | Run | Stdout
captions: DailyRequests.java | java | 20000
pill: ok | focus
step: 1. File | The file is DailyRequests.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 20000. | focus: 2
:::

The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. Read the comment. It states what the lesson numbers mean. The name LinkedIn is not a claim in that comment. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 20000, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a back-of-the-envelope estimate. The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. The output is 20000. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 20000.

```java DailyRequests.java run
public class DailyRequests {
    public static void main(String[] args) {
        // lesson assumption, not a company's private traffic
        int users = 1000;
        int actions = 20;
        int requests = users * actions;
        System.out.println(requests);
    }
}
```

**Expected output**

```output
20000
```

## 3. Storage

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek system jaise LinkedIn daily actions se requests ka estimate laga sakta hai, isliye design number se shuru ho. Yeh LinkedIn ka private traffic nahi hai.
en: A system like LinkedIn could estimate requests from daily actions, so a design starts from a number. This is not private LinkedIn traffic.
:::

:::steps
title: Storage
subtitle: Like LinkedIn showing rows, bytes, and two copies
nodes: Input | Rule | Out
captions: given | step | 20000000
pill: ok | focus
step: 1. Input | Input: 20000 rows, 500 bytes, 2 copies | focus: 0
step: 2. Rule | Rule: bytes = rows times bytesEach times copies. | focus: 1
step: 3. Out | The output is 20000000. | focus: 2
:::

The second program StorageBytes.java prints 20000000. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like LinkedIn and The second trace
nodes: Input | Rule | Out
captions: given | step | 20000000
pill: ok | focus
step: 1. Input | Input: 20000 rows, 500 bytes, 2 copies | focus: 0
step: 2. Rule | Rule: bytes = rows times bytesEach times copies. | focus: 1
step: 3. Out | The output is 20000000. | focus: 2
:::

20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. Do not add this trace to the first output 20000 unless the units match. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like LinkedIn and The second program
nodes: Code | Check | 20000000
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | StorageBytes.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 20000000 | Match 20000000. | focus: 2
:::

20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. bytes = rows times bytesEach times copies. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The two outputs, 20000 and 20000000, are different sentences. Do not add them into a new metric. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a back-of-the-envelope estimate. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. The output is 20000000. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 20000000.

```java StorageBytes.java run
public class StorageBytes {
    public static void main(String[] args) {
        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica
        long records = 20000L;
        int bytesEach = 500;
        int copies = 2;
        System.out.println(records * bytesEach * copies);
    }
}
```

**Expected output**

```output
20000000
```

## 4. How to say it

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: Ek system jaise LinkedIn daily actions se requests ka estimate laga sakta hai, isliye design number se shuru ho. Yeh LinkedIn ka private traffic nahi hai.
en: A system like LinkedIn could estimate requests from daily actions, so a design starts from a number. This is not private LinkedIn traffic.
:::

:::steps
title: How to say it
subtitle: Like LinkedIn showing saying the assumption out loud
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | An estimate is an assumption you can recompute, not a memorized traffic chart. | focus: 0
step: 2. Number | The numbers are 20000 and 20000000. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. Then say 20000 and 20000000 with their units. Then stop. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like LinkedIn and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | An estimate is an assumption you can recompute, not a memorized traffic chart. | focus: 0
step: 2. Number | The numbers are 20000 and 20000000. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. That line has both the definition and the room for the number. Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a back-of-the-envelope estimate. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like LinkedIn and The assumption
nodes: Lesson | LinkedIn | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. LinkedIn | LinkedIn is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

quoting a huge QPS with no assumption behind it. Replace that wrong line with the assumption. 2000 users at 20 actions would be 40000 requests, not 20000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of DailyRequests.java or StorageBytes.java on paper. The old 20000 becomes wrong then. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 20000. | The first checkpoint prints 20000.
line: The second checkpoint prints 20000000. | The second checkpoint prints 20000000.
line: An estimate is an assumption you can recompute, not a memorized traffic chart. | An estimate is an assumption you can recompute, not a memorized traffic chart.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for LinkedIn. | Do not invent an internal number for LinkedIn.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The assumption first.** Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. Say this definition before the number, or the listener thinks you saw a LinkedIn dashboard. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard.
- **2. Requests.** The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Storage.** 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. Do not add this trace to the first output 20000 unless the units match. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. That line has both the definition and the room for the number. Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 20000. Write the rule on paper.

1. Input: 1000 users and 20 actions
2. Rule: requests = users times actions. Do not divide by seconds unless the question asked for per second.
3. The result should be 20000.
4. Match the program. Do not make the program the first answer key.

**Edges:** If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000.
:::

2. What does the second program StorageBytes.java print?

:::answer
**Answer:** The output is 20000000.

1. Input: 20000 rows, 500 bytes, 2 copies
2. Rule: bytes = rows times bytesEach times copies.
3. Paper should give 20000000.
4. Match the stdout line.

**Edges:** If the input changes, 2000 users at 20 actions would be 40000 requests, not 20000.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 20000.
2. The second output is 20000000.
3. Units: 20000 is requests per day in this lesson. 20000000 is bytes. Do not add them.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a LinkedIn dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 20000 is fixed in the source.
2. The second number 20000000 is fixed too.
3. LinkedIn is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** quoting a huge QPS with no assumption behind it.

1. Wrong: quoting a huge QPS with no assumption behind it.
2. Right definition: An estimate is an assumption you can recompute, not a memorized traffic chart.
3. The number 20000 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** 2000 users at 20 actions would be 40000 requests, not 20000.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 20000.
2. New case: 2000 users at 20 actions would be 40000 requests, not 20000.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Change users in DailyRequests from 1000 to 2000 and write 40000 on paper. Change copies in StorageBytes from 2 to 3 and write the new bytes. Under that, write that this is not LinkedIn traffic, it is a lesson assumption, and the peak is not hidden inside the average.

## Q&A

:::qa
What does Back-of-the-envelope Estimation mean?
---
Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS.

A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The wrong line is: quoting a huge QPS with no assumption behind it.
:::

:::qa
Why does the first program print 20000?
---
The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. requests = users times actions. Do not divide by seconds unless the question asked for per second.

This is not a LinkedIn dashboard. On paper, the input 1000 users and 20 actions produces this number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 20000000?
---
20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. bytes = rows times bytesEach times copies. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The edge is: If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 20000 is requests per day in this lesson. 20000000 is bytes. Do not add them. A sum across different units is not the name of anything. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

20000 and 20000000 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 20000 and 20000000 with their units. Then stop. Do not invent a private LinkedIn number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
2000 users at 20 actions would be 40000 requests, not 20000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 20000 or 20000000 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

