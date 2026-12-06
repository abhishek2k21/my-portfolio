---
title: Queues
slug: queues
section: system-design
description: "A queue holds work so the producer does not wait for a slow consumer. Depth grows when arrivals beat completions, so drain time divides depth by the rate."
tags: [queue, backlog, depth, drain]
---

## Introduction

A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The two programs in this chapter print 3 and 12. Both are lesson assumptions.

Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. Do not add them together when the units differ. thinking a queue makes the consumer faster. It only moves the wait.

## 1. Why a queue exists

:::company
name: Ola
url: https://www.olacabs.com
hi: Ek system jaise Ola ride jobs ko queue mein rakh sakta hai taaki match slow ho to request kho na jaaye. Yeh Ola ki private queue nahi hai.
en: A system like Ola could keep ride jobs in a queue so a slow match does not drop the request. This is not a private Ola queue.
:::

:::steps
title: Why a queue exists
subtitle: Like Ola showing a producer faster than the consumer
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A queue holds jobs so the producer can return before the consumer finishes. | focus: 0
step: 2. Example | The example is a system like Ola, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The wrong line is: thinking a queue makes the consumer faster. It only moves the wait.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like Ola and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A queue holds jobs so the producer can return before the consumer finishes. | focus: 0
step: 2. Example | The example is a system like Ola, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. Say this definition before the number, or the listener thinks you saw a Ola dashboard. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free.

The boundary is: thinking a queue makes the consumer faster. It only moves the wait. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like Ola and The path of one request
nodes: Producer | Queue | Consumer
captions: enqueue | depth | dequeue
pill: ok | focus
step: 1. Producer | The producer adds a job and does not wait for the consumer. | focus: 0
step: 2. Queue | Depth is the waiting jobs, here a max of 3. | focus: 1
step: 3. Consumer | The consumer takes one job. The rate is a separate question. | focus: 2
:::

A producer enqueues, the depth grows, and the consumer dequeues one job at a time. Do not break this path into more than three boxes until the first path is clear. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. thinking a queue makes the consumer faster. It only moves the wait. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. The deepest size

:::company
name: Ola
url: https://www.olacabs.com
hi: Ek system jaise Ola ride jobs ko queue mein rakh sakta hai taaki match slow ho to request kho na jaaye. Yeh Ola ki private queue nahi hai.
en: A system like Ola could keep ride jobs in a queue so a slow match does not drop the request. This is not a private Ola queue.
:::

:::steps
title: The deepest size
subtitle: Like Ola showing three jobs in line at once
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: events 1 1 1 -1 1 -1 | focus: 0
step: 2. Step | Rule: 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen. | focus: 1
step: 3. Result | The result is 3. | focus: 2
:::

The first program QueueDepth.java prints 3. Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like Ola and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: events 1 1 1 -1 1 -1 | focus: 0
step: 2. Step | Rule: 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen. | focus: 1
step: 3. Result | The result is 3. | focus: 2
:::

Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for a queue of jobs. Do not memorize 3. When the input changes, the result changes, and the method does not. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like Ola and The program
nodes: File | Run | Stdout
captions: QueueDepth.java | java | 3
pill: ok | focus
step: 1. File | The file is QueueDepth.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 3. | focus: 2
:::

Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. Read the comment. It states what the lesson numbers mean. The name Ola is not a claim in that comment. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a queue of jobs. Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.

```java QueueDepth.java run
public class QueueDepth {
    public static void main(String[] args) {
        // 1 enqueues a job, -1 dequeues one, and we keep the deepest size
        java.util.ArrayDeque<Integer> queue = new java.util.ArrayDeque<Integer>();
        int[] events = {1, 1, 1, -1, 1, -1};
        int max = 0;
        for (int event : events) {
            if (event == 1) queue.add(event);
            else if (!queue.isEmpty()) queue.removeFirst();
            if (queue.size() > max) max = queue.size();
        }
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

## 3. Drain time

:::company
name: Ola
url: https://www.olacabs.com
hi: Ek system jaise Ola ride jobs ko queue mein rakh sakta hai taaki match slow ho to request kho na jaaye. Yeh Ola ki private queue nahi hai.
en: A system like Ola could keep ride jobs in a queue so a slow match does not drop the request. This is not a private Ola queue.
:::

:::steps
title: Drain time
subtitle: Like Ola showing 300 jobs at 25 per second
nodes: Input | Rule | Out
captions: given | step | 12
pill: ok | focus
step: 1. Input | Input: depth 300 and 25 jobs per second | focus: 0
step: 2. Rule | Rule: seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12. | focus: 1
step: 3. Out | The output is 12. | focus: 2
:::

The second program DrainTime.java prints 12. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like Ola and The second trace
nodes: Input | Rule | Out
captions: given | step | 12
pill: ok | focus
step: 1. Input | Input: depth 300 and 25 jobs per second | focus: 0
step: 2. Rule | Rule: seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12. | focus: 1
step: 3. Out | The output is 12. | focus: 2
:::

The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. Do not add this trace to the first output 3 unless the units match. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: A depth of 301 at 25 per second rounds up to 13 seconds, not 12. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like Ola and The second program
nodes: Code | Check | 12
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | DrainTime.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 12 | Match 12. | focus: 2
:::

The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 3 and 12, are different sentences. Do not add them into a new metric. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches a queue of jobs. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. The output is 12. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 12.

```java DrainTime.java run
public class DrainTime {
    public static void main(String[] args) {
        // lesson assumption: 300 jobs wait and 25 finish each second
        int depth = 300;
        int perSecond = 25;
        int seconds = (depth + perSecond - 1) / perSecond;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
12
```

## 4. How to say it

:::company
name: Ola
url: https://www.olacabs.com
hi: Ek system jaise Ola ride jobs ko queue mein rakh sakta hai taaki match slow ho to request kho na jaaye. Yeh Ola ki private queue nahi hai.
en: A system like Ola could keep ride jobs in a queue so a slow match does not drop the request. This is not a private Ola queue.
:::

:::steps
title: How to say it
subtitle: Like Ola showing saying depth and seconds as different units
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A queue holds jobs so the producer can return before the consumer finishes. | focus: 0
step: 2. Number | The numbers are 3 and 12. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. Then say 3 and 12 with their units. Then stop. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like Ola and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A queue holds jobs so the producer can return before the consumer finishes. | focus: 0
step: 2. Number | The numbers are 3 and 12. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. That line has both the definition and the room for the number. A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a queue of jobs. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like Ola and The assumption
nodes: Lesson | Ola | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. Ola | Ola is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

thinking a queue makes the consumer faster. It only moves the wait. Replace that wrong line with the assumption. a consume rate of 50 would drain 300 jobs in 6 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of QueueDepth.java or DrainTime.java on paper. The old 3 becomes wrong then. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 3. | The first checkpoint prints 3.
line: The second checkpoint prints 12. | The second checkpoint prints 12.
line: A queue holds jobs so the producer can return before the consumer finishes. | A queue holds jobs so the producer can return before the consumer finishes.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Ola. | Do not invent an internal number for Ola.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Why a queue exists.** A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. Say this definition before the number, or the listener thinks you saw a Ola dashboard. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free.
- **2. The deepest size.** Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Drain time.** The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. Do not add this trace to the first output 3 unless the units match. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. That line has both the definition and the room for the number. A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 3. Write the rule on paper.

1. Input: events 1 1 1 -1 1 -1
2. Rule: 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen.
3. The result should be 3.
4. Match the program. Do not make the program the first answer key.

**Edges:** A depth of 301 at 25 per second rounds up to 13 seconds, not 12.
:::

2. What does the second program DrainTime.java print?

:::answer
**Answer:** The output is 12.

1. Input: depth 300 and 25 jobs per second
2. Rule: seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12.
3. Paper should give 12.
4. Match the stdout line.

**Edges:** If the input changes, a consume rate of 50 would drain 300 jobs in 6 seconds.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 3.
2. The second output is 12.
3. Units: 3 is a count of jobs. 12 is seconds. Do not add them.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Ola dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 3 is fixed in the source.
2. The second number 12 is fixed too.
3. Ola is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** thinking a queue makes the consumer faster. It only moves the wait.

1. Wrong: thinking a queue makes the consumer faster. It only moves the wait.
2. Right definition: A queue holds jobs so the producer can return before the consumer finishes.
3. The number 3 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** a consume rate of 50 would drain 300 jobs in 6 seconds.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 3.
2. New case: a consume rate of 50 would drain 300 jobs in 6 seconds.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Add one more leading 1 to the events in QueueDepth and write the new max. Set perSecond in DrainTime to 20 and write the new seconds, rounding up. Under that, write that 300 and 25 are a lesson assumption, not an Ola queue.

## Q&A

:::qa
What does Queues mean?
---
A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat.

A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The wrong line is: thinking a queue makes the consumer faster. It only moves the wait.
:::

:::qa
Why does the first program print 3?
---
Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen.

This is not a Ola dashboard. On paper, the input events 1 1 1 -1 1 -1 produces this number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 12?
---
The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12.

The edge is: A depth of 301 at 25 per second rounds up to 13 seconds, not 12. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 3 is a count of jobs. 12 is seconds. Do not add them. A sum across different units is not the name of anything. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

3 and 12 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 3 and 12 with their units. Then stop. Do not invent a private Ola number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
a consume rate of 50 would drain 300 jobs in 6 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 3 or 12 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

