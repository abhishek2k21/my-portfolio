---
title: "API Design"
slug: api-design
section: system-design
description: "API resources are nouns, such as /orders/12. Status 2xx is success, 4xx is the client's mistake, and 5xx is the server's, because the client needs the next step."
tags: [api, http, status-codes, resources]
---

## Introduction

Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. A system like Myntra could expose an order at /orders/12 and a list of items under it. The two programs in this chapter print 3 2 1 and 2. Both are lesson assumptions.

Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Do not add them together when the units differ. putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string.

## 1. Resource and method

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek system jaise Myntra order ko /orders/12 resource ki tarah dikha sakta hai, isliye client id se kaam kare. Yeh Myntra ka private API doc nahi hai.
en: A system like Myntra could show an order as a resource at /orders/12, so the client works by id. This is not a private Myntra API document.
:::

:::steps
title: Resource and method
subtitle: Like Myntra showing an order as a noun, not a verb in the path
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A resource is a noun the client can point at. The status code says what to do next. | focus: 0
step: 2. Example | The example is a system like Myntra, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. A system like Myntra could expose an order at /orders/12 and a list of items under it. The wrong line is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string.

### 1.1 What the word means

:::steps
title: What the word means
subtitle: Like Myntra and What the word means
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: A resource is a noun the client can point at. The status code says what to do next. | focus: 0
step: 2. Example | The example is a system like Myntra, not their private design. | focus: 1
step: 3. Limit | Keep lesson numbers in the unit they were given in. | focus: 2
:::

Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. Say this definition before the number, or the listener thinks you saw a Myntra dashboard. A system like Myntra could expose an order at /orders/12 and a list of items under it.

The boundary is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 1.2 The path of one request

:::steps
title: The path of one request
subtitle: Like Myntra and The path of one request
nodes: Path | Status | Next
captions: noun | class | action
pill: ok | focus
step: 1. Path | The path is a noun, such as /orders/12, not a verb. | focus: 0
step: 2. Status | 2xx is success, 4xx is the client, 5xx is the server. | focus: 1
step: 3. Next | The body names the next step, not a stack trace. | focus: 2
:::

The client calls a noun path, the server picks a status class, and the body names the next step. Do not break this path into more than three boxes until the first path is clear. A system like Myntra could expose an order at /orders/12 and a list of items under it. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If the middle piece fails, a later number can still print, but the person's result is wrong. putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## 2. Status class

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek system jaise Myntra order ko /orders/12 resource ki tarah dikha sakta hai, isliye client id se kaam kare. Yeh Myntra ka private API doc nahi hai.
en: A system like Myntra could show an order as a resource at /orders/12, so the client works by id. This is not a private Myntra API document.
:::

:::steps
title: Status class
subtitle: Like Myntra showing 2xx, 4xx, and 5xx inside six codes
nodes: Input | Step | Result
captions: given | rule | 3 2 1
pill: ok | focus
step: 1. Input | Input: codes 200 201 400 404 500 200 | focus: 0
step: 2. Step | Rule: Count 200-299 as success, 400-499 as client, and 500 and above as server. | focus: 1
step: 3. Result | The result is 3 2 1. | focus: 2
:::

The first program StatusClass.java prints 3 2 1. Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.1 Trace on paper

:::steps
title: Trace on paper
subtitle: Like Myntra and Trace on paper
nodes: Input | Step | Result
captions: given | rule | 3 2 1
pill: ok | focus
step: 1. Input | Input: codes 200 201 400 404 500 200 | focus: 0
step: 2. Step | Rule: Count 200-299 as success, 400-499 as client, and 500 and above as server. | focus: 1
step: 3. Result | The result is 3 2 1. | focus: 2
:::

Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This trace is the checkpoint for resources and status codes. Do not memorize 3 2 1. When the input changes, the result changes, and the method does not. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 2.2 The program

:::steps
title: The program
subtitle: Like Myntra and The program
nodes: File | Run | Stdout
captions: StatusClass.java | java | 3 2 1
pill: ok | focus
step: 1. File | The file is StatusClass.java, and the public class name matches the file. | focus: 0
step: 2. Run | The program ends by itself, because nothing waits on typed input. | focus: 1
step: 3. Stdout | Stdout should be 3 2 1. | focus: 2
:::

Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Read the comment. It states what the lesson numbers mean. The name Myntra is not a claim in that comment. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

If you run the program first and memorize 3 2 1, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches resources and status codes. Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. The output is 3 2 1. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3 2 1.

```java StatusClass.java run
public class StatusClass {
    public static void main(String[] args) {
        // 2xx is success, 4xx is the client's fault, 5xx is the server's fault
        int[] codes = {200, 201, 400, 404, 500, 200};
        int ok = 0;
        int client = 0;
        int server = 0;
        for (int code : codes) {
            if (code >= 200 && code < 300) ok++;
            else if (code >= 400 && code < 500) client++;
            else if (code >= 500) server++;
        }
        System.out.println(ok + " " + client + " " + server);
    }
}
```

**Expected output**

```output
3 2 1
```

## 3. Paths that carry an id

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek system jaise Myntra order ko /orders/12 resource ki tarah dikha sakta hai, isliye client id se kaam kare. Yeh Myntra ka private API doc nahi hai.
en: A system like Myntra could show an order as a resource at /orders/12, so the client works by id. This is not a private Myntra API document.
:::

:::steps
title: Paths that carry an id
subtitle: Like Myntra showing a number in two of three paths
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: /orders/12, /orders/12/items, /health | focus: 0
step: 2. Rule | Rule: Split on slash and treat the path as having an id when the third piece is all digits. | focus: 1
step: 3. Out | The output is 2. | focus: 2
:::

The second program ResourceIds.java prints 2. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.1 The second trace

:::steps
title: The second trace
subtitle: Like Myntra and The second trace
nodes: Input | Rule | Out
captions: given | step | 2
pill: ok | focus
step: 1. Input | Input: /orders/12, /orders/12/items, /health | focus: 0
step: 2. Rule | Rule: Split on slash and treat the path as having an id when the third piece is all digits. | focus: 1
step: 3. Out | The output is 2. | focus: 2
:::

Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Do not add this trace to the first output 3 2 1 unless the units match. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

Edge: A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 3.2 The second program

:::steps
title: The second program
subtitle: Like Myntra and The second program
nodes: Code | Check | 2
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | ResourceIds.java is a different question, not a substitute for the first file. | focus: 0
step: 2. Check | Paper first, then the run. | focus: 1
step: 3. 2 | Match 2. | focus: 2
:::

Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Split on slash and treat the path as having an id when the third piece is all digits. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key.

The two outputs, 3 2 1 and 2, are different sentences. Do not add them into a new metric. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

This program teaches resources and status codes. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.

```java ResourceIds.java run
public class ResourceIds {
    public static void main(String[] args) {
        // a resource path that carries a numeric id is counted
        String[] paths = {"/orders/12", "/orders/12/items", "/health"};
        int withId = 0;
        for (String path : paths) {
            String[] parts = path.split("/");
            if (parts.length >= 3 && parts[2].matches("\\d+")) withId++;
        }
        System.out.println(withId);
    }
}
```

**Expected output**

```output
2
```

## 4. How to say it

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek system jaise Myntra order ko /orders/12 resource ki tarah dikha sakta hai, isliye client id se kaam kare. Yeh Myntra ka private API doc nahi hai.
en: A system like Myntra could show an order as a resource at /orders/12, so the client works by id. This is not a private Myntra API document.
:::

:::steps
title: How to say it
subtitle: Like Myntra showing the code and the next step
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A resource is a noun the client can point at. The status code says what to do next. | focus: 0
step: 2. Number | The numbers are 3 2 1 and 2. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Say: Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. Then say 3 2 1 and 2 with their units. Then stop. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.1 The order

:::steps
title: The order
subtitle: Like Myntra and The order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | A resource is a noun the client can point at. The status code says what to do next. | focus: 0
step: 2. Number | The numbers are 3 2 1 and 2. | focus: 1
step: 3. Stop | The next question is theirs. Do not open a new topic. | focus: 2
:::

Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. That line has both the definition and the room for the number. Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat.

Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about resources and status codes. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

### 4.2 The assumption

:::steps
title: The assumption
subtitle: Like Myntra and The assumption
nodes: Lesson | Myntra | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | This is a lesson assumption, not a private QPS. | focus: 0
step: 2. Myntra | Myntra is only the example. | focus: 1
step: 3. Method | When the input changes, compute a new number from the method. | focus: 2
:::

putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. Replace that wrong line with the assumption. adding another 500 would change 3 2 1 into 3 2 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

In the assignment you will change one input and match a new output of StatusClass.java or ResourceIds.java on paper. The old 3 2 1 becomes wrong then. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. | This is the first line, because the definition comes before the number.
line: The first checkpoint prints 3 2 1. | The first checkpoint prints 3 2 1.
line: The second checkpoint prints 2. | The second checkpoint prints 2.
line: A resource is a noun the client can point at. The status code says what to do next. | A resource is a noun the client can point at. The status code says what to do next.
line: These figures are a lesson assumption, not a private measurement. | These figures are a lesson assumption, not a private measurement.
line: I will not invent an internal number for Myntra. | Do not invent an internal number for Myntra.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Resource and method.** Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. Say this definition before the number, or the listener thinks you saw a Myntra dashboard. A system like Myntra could expose an order at /orders/12 and a list of items under it.
- **2. Status class.** Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **3. Paths that carry an id.** Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Do not add this trace to the first output 3 2 1 unless the units match. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
- **4. How to say it.** Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. That line has both the definition and the room for the number. Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat.

## Practice Questions

1. What does the first program print, and what is the rule?

:::answer
**Answer:** The output is 3 2 1. Write the rule on paper.

1. Input: codes 200 201 400 404 500 200
2. Rule: Count 200-299 as success, 400-499 as client, and 500 and above as server.
3. The result should be 3 2 1.
4. Match the program. Do not make the program the first answer key.

**Edges:** A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program.
:::

2. What does the second program ResourceIds.java print?

:::answer
**Answer:** The output is 2.

1. Input: /orders/12, /orders/12/items, /health
2. Rule: Split on slash and treat the path as having an id when the third piece is all digits.
3. Paper should give 2.
4. Match the stdout line.

**Edges:** If the input changes, adding another 500 would change 3 2 1 into 3 2 2.
:::

3. Is it correct to add the two outputs?

:::answer
**Answer:** Add them only when the units match. Otherwise no.

1. The first output is 3 2 1.
2. The second output is 2.
3. Units: 3 2 1 is three counts of status classes. 2 is a count of paths. Do not add the line 3 2 1 to the number 2.
4. A sum of different units is a useless metric.

**Edges:** If both outputs are counts in the same unit, you may add them, and you still give the sum a name.
:::

4. Do these numbers come from a Myntra dashboard?

:::answer
**Answer:** No. They are a lesson assumption.

1. The first number 3 2 1 is fixed in the source.
2. The second number 2 is fixed too.
3. Myntra is only the example.
4. Say the method, not a secret QPS.

**Edges:** If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption.
:::

5. What is the wrong line you will not say?

:::answer
**Answer:** putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string.

1. Wrong: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string.
2. Right definition: A resource is a noun the client can point at. The status code says what to do next.
3. The number 3 2 1 belongs inside that definition.
4. Keep them in separate sentences.

**Edges:** adding another 500 would change 3 2 1 into 3 2 2.
:::

6. What do you do when the input changes?

:::answer
**Answer:** Drop the old output and run the rule again.

1. The old first output was 3 2 1.
2. New case: adding another 500 would change 3 2 1 into 3 2 2.
3. The rule stays. The numbers are new.
4. New paper, then change the program numbers and match.

**Edges:** If the new input divides exactly, do not add an extra for rounding unless the rule says to round up.
:::

## Assignment

Add one more 500 in StatusClass, write the new 3 2 2, and match the program. In ResourceIds change /health to /orders/9 and check the new count 3. Under that, write that this is not a Myntra API document, these are lesson paths.

## Q&A

:::qa
What does API Design mean?
---
Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat.

A system like Myntra could expose an order at /orders/12 and a list of items under it. The wrong line is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string.
:::

:::qa
Why does the first program print 3 2 1?
---
Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Count 200-299 as success, 400-499 as client, and 500 and above as server.

This is not a Myntra dashboard. On paper, the input codes 200 201 400 404 500 200 produces this number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why does the second program print 2?
---
Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Split on slash and treat the path as having an id when the third piece is all digits.

The edge is: A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
Why not turn both numbers into one metric?
---
The units are: 3 2 1 is three counts of status classes. 2 is a count of paths. Do not add the line 3 2 1 to the number 2. A sum across different units is not the name of anything.

3 2 1 and 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What is the first line in the interview?
---
Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

After that, 3 2 1 and 2 with their units. Then stop. Do not invent a private Myntra number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

:::qa
What do you do if the input changes?
---
adding another 500 would change 3 2 1 into 3 2 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.

The old 3 2 1 or 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.
:::

