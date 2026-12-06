---
title: "Content Delivery Network"
slug: cdn
section: system-design
description: "A CDN keeps a copy of a file at the edge, and the origin is the source. A hit is served from the edge. A miss still goes to the origin, because a far user should not wait on a large file."
tags: [cdn, edge, origin, cache]
---

## Introduction

A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The two programs in this chapter print 2 and 1200. Both are lesson assumptions.

Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Do not add them together when the units differ. putting a per-user secret on the CDN and expecting it to stay private and fresh.

## 1. Edge and origin

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek system jaise Netflix poster ya chunk edge pe rakh sakta hai, isliye har play origin tak na jaaye. Yeh Netflix ka private CDN nahi hai.
en: A system like Netflix could keep a poster or a chunk at the edge so every play does not reach the origin. This is not a private Netflix CDN.
:::

:::steps
title: Edge and origin
subtitle: Like Netflix showing whether the file is at the edge or must come from the origin
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: The edge is a cache near the user. The origin is the source of the file. | focus: 0
step: 2. Example | The example is a system like Netflix, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The wrong line is: putting a per-user secret on the CDN and expecting it to stay private and fresh.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like Netflix and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: The edge is a cache near the user. The origin is the source of the file. | focus: 0
step: 2. Example | The example is a system like Netflix, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. Say this definition before the number, or the listener thinks you saw a Netflix dashboard. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play.

The boundary is: putting a per-user secret on the CDN and expecting it to stay private and fresh. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like Netflix and The path of one request
nodes: Player | Edge | Origin
captions: ask | hit | miss
pill: ok | focus
step: 1. Player | The player asks for the file, so the request starts here. | focus: 0
step: 2. Edge | If the edge has the file, it is a hit, and the origin stays quiet. | focus: 1
step: 3. Origin | A miss goes to the origin, because that is the source. | focus: 2
:::

The player asks the edge. A hit returns the bytes. A miss continues to the origin and may fill the edge. Do not break this path into more than three boxes until the first path is clear. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play.

If the middle piece fails, a later number can still print, but the person's result is wrong. putting a per-user secret on the CDN and expecting it to stay private and fresh. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. Requests that reached the origin

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek system jaise Netflix poster ya chunk edge pe rakh sakta hai, isliye har play origin tak na jaaye. Yeh Netflix ka private CDN nahi hai.
en: A system like Netflix could keep a poster or a chunk at the edge so every play does not reach the origin. This is not a private Netflix CDN.
:::

:::steps
title: Requests that reached the origin
subtitle: Like Netflix showing two of five requests reaching the origin
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: edge flags true, true, false, true, false | focus: 0
step: 2. Step | Rule: Count a request as origin traffic only when the edge flag is false. | focus: 1
step: 3. Result | The result is 2. | focus: 2
:::

The first program CdnOrigin.java prints 2. Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like Netflix and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 2
pill: ok | focus
step: 1. Input | Input: edge flags true, true, false, true, false | focus: 0
step: 2. Step | Rule: Count a request as origin traffic only when the edge flag is false. | focus: 1
step: 3. Result | The result is 2. | focus: 2
:::

Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for an edge cache in front of an origin. Do not memorize 2. When the input changes, the result changes, and the method does not. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like Netflix and The program
nodes: File | Run | Stdout
captions: CdnOrigin.java | java | 2
pill: ok | focus
step: 1. File | The file is CdnOrigin.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 2. | focus: 2
:::

Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Read the comment. It states what the lesson numbers mean. The name Netflix is not a claim in that comment. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches an edge cache in front of an origin. Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.

```java CdnOrigin.java run
public class CdnOrigin {
    public static void main(String[] args) {
        // a false edge flag means the request still goes to the origin
        boolean[] edgeHasFile = {true, true, false, true, false};
        int origin = 0;
        for (boolean hit : edgeHasFile) if (!hit) origin++;
        System.out.println(origin);
    }
}
```

**Expected output**

```output
2
```

## 3. Kilobytes the edge saved

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek system jaise Netflix poster ya chunk edge pe rakh sakta hai, isliye har play origin tak na jaaye. Yeh Netflix ka private CDN nahi hai.
en: A system like Netflix could keep a poster or a chunk at the edge so every play does not reach the origin. This is not a private Netflix CDN.
:::

:::steps
title: Kilobytes the edge saved
subtitle: Like Netflix showing six hits times two hundred KB
nodes: Input | Rule | Out
captions: given | step | 1200
pill: ok | focus
step: 1. Input | Input: 200 KB file and 6 edge hits | focus: 0
step: 2. Rule | Rule: Multiply the file size by the edge hits. Do not multiply by the misses. | focus: 1
step: 3. Out | The output is 1200. | focus: 2
:::

The second program CdnSaved.java prints 1200. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like Netflix and The second trace
nodes: Input | Rule | Out
captions: given | step | 1200
pill: ok | focus
step: 1. Input | Input: 200 KB file and 6 edge hits | focus: 0
step: 2. Rule | Rule: Multiply the file size by the edge hits. Do not multiply by the misses. | focus: 1
step: 3. Out | The output is 1200. | focus: 2
:::

The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Do not add this trace to the first output 2 unless the units match. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: If all five flags are true, the origin count is 0. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like Netflix and The second program
nodes: Code | Check | 1200
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | CdnSaved.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 1200 | Match 1200. | focus: 2
:::

The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Multiply the file size by the edge hits. Do not multiply by the misses. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 2 and 1200, are different sentences. Do not add them into a new metric. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches an edge cache in front of an origin. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. The output is 1200. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 1200.

```java CdnSaved.java run
public class CdnSaved {
    public static void main(String[] args) {
        // lesson assumption: one image is 200 KB and the edge serves 6 of 8
        int fileKb = 200;
        int edgeHits = 6;
        System.out.println(fileKb * edgeHits);
    }
}
```

**Expected output**

```output
1200
```

## 4. How to say it

:::company
name: Netflix
url: https://www.netflix.com
hi: Ek system jaise Netflix poster ya chunk edge pe rakh sakta hai, isliye har play origin tak na jaaye. Yeh Netflix ka private CDN nahi hai.
en: A system like Netflix could keep a poster or a chunk at the edge so every play does not reach the origin. This is not a private Netflix CDN.
:::

:::steps
title: How to say it
subtitle: Like Netflix showing saying an edge hit and an origin miss as different events
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | The edge is a cache near the user. The origin is the source of the file. | focus: 0
step: 2. Number | The numbers are 2 and 1200. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. Then say 2 and 1200 with their units. Then stop. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like Netflix and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | The edge is a cache near the user. The origin is the source of the file. | focus: 0
step: 2. Number | The numbers are 2 and 1200. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. That line has both the definition and the room for the number. A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about an edge cache in front of an origin. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like Netflix and The assumption
nodes: Lesson | Netflix | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. Netflix | Netflix is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

putting a per-user secret on the CDN and expecting it to stay private and fresh. Replace that wrong line with the assumption. 8 edge hits at 200 KB would save 1600 KB, not 1200. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of CdnOrigin.java or CdnSaved.java on paper. The old 2 becomes wrong then. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 2. | The first checkpoint prints 2.
line: The second checkpoint prints 1200. | The second checkpoint prints 1200.
line: The edge is a cache near the user. The origin is the source of the file. | The edge is a cache near the user. The origin is the source of the file.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Netflix. | Do not invent an internal number for Netflix.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Edge and origin.** A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. Say this definition before the number, or the listener thinks you saw a Netflix dashboard. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play.
- **2. Requests that reached the origin.** Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Kilobytes the edge saved.** The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Do not add this trace to the first output 2 unless the units match. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. That line has both the definition and the room for the number. A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 2. Write the rule on paper.

1. Input: edge flags true, true, false, true, false
2. Rule: Count a request as origin traffic only when the edge flag is false.
3. The result should be 2.
4. Match the program. Do not make the program the first answer key.

**Edges:** If all five flags are true, the origin count is 0.
:::

2. What does the second program CdnSaved.java print?

:::answer
**Answer:** The output is 1200.

1. Input: 200 KB file and 6 edge hits
2. Rule: Multiply the file size by the edge hits. Do not multiply by the misses.
3. Paper should give 1200.
4. Match the stdout line.

**Edges:** If the input changes, 8 edge hits at 200 KB would save 1600 KB, not 1200.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 2.
2. The second output is 1200.
3. Units: 2 is a count of origin requests. 1200 is kilobytes. Do not add them.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Netflix dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 2 is fixed in the source.
2. The second number 1200 is fixed too.
3. Netflix is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** putting a per-user secret on the CDN and expecting it to stay private and fresh.

1. Wrong: putting a per-user secret on the CDN and expecting it to stay private and fresh.
2. Right definition: The edge is a cache near the user. The origin is the source of the file.
3. The number 2 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** 8 edge hits at 200 KB would save 1600 KB, not 1200.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 2.
2. New case: 8 edge hits at 200 KB would save 1600 KB, not 1200.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Add one more false flag in CdnOrigin, write the new origin count on paper, then match the program. Change edgeHits in CdnSaved from 6 to 8 and check 1600. Under that, write that 200 KB is a lesson assumption, not a real Netflix poster size.

## Q&A

:::qa
What does Content Delivery Network mean?
---
A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click.

A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The wrong line is: putting a per-user secret on the CDN and expecting it to stay private and fresh.
:::

:::qa
Why does the first program print 2?
---
Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Count a request as origin traffic only when the edge flag is false.

This is not a Netflix dashboard. On paper, the input edge flags true, true, false, true, false produces this number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 1200?
---
The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Multiply the file size by the edge hits. Do not multiply by the misses.

The edge is: If all five flags are true, the origin count is 0. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 2 is a count of origin requests. 1200 is kilobytes. Do not add them. A sum across different units is not the name of anything. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

2 and 1200 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 2 and 1200 with their units. Then stop. Do not invent a private Netflix number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
8 edge hits at 200 KB would save 1600 KB, not 1200. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 2 or 1200 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

