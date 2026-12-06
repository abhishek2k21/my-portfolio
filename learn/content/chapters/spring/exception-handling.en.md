---
title: "Exception handling"
slug: exception-handling
section: spring
description: "Learn API exception handling by tracing order 12 and amount 100 into a stable status and body."
tags: [exceptions, controller-advice, error-body]
---

## Introduction

Exception handling is a rule you should be able to say out loud in a backend interview. Exception handling means catching a failure from a method in one place and building a status and a small body for the client. A picture that helps: when a cab is missing, the counter does not show an engine drawing. It says the cab was not found. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Exceptions inside a request, Status mapping, Error body, and Unexpected errors. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: an unexpected bug should be 500 with detail in the log, and the response must not contain SQL. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Exceptions inside a request

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Exceptions inside a request
subtitle: Like Ola showing a miss for order 12 reaching advice
nodes: Find | Miss | Throw
captions: lookup 12 | no row | exception
pill: ok | focus
step: 1. Find | Put order 12 and amount 100 on the node Find. The business method should not build a status code. It throws a domain exception, such as order missing. | focus: 0
step: 2. Miss | Move to Miss and run the sample. If order 12 is not found, the exception carries id 12 and amount 100 is not returned. | focus: 1
step: 3. Throw | On the last node Throw, check the boundary. Returning null and continuing makes the caller read 200, and the missing order stays hidden. | focus: 2
:::

Learn the rule by executing it once. A controller can throw. Advice, a separate class, catches it and builds the response. The execution is small on purpose: order 12, amount 100. When order 12 is missing the method throws, and advice builds 404, so amount 100 is never returned. After that execution, Exceptions inside a request is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A separate try catch in every method copies the body and makes one format change hard. If you describe only the green case, a reviewer will ask what Exceptions inside a request does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 The controller throws

:::steps
title: The controller throws
subtitle: Like Ola and The controller throws
nodes: Find | Miss | Throw
captions: lookup 12 | no row | exception
pill: ok | focus
step: 1. Find | Put order 12 and amount 100 on the node Find. The business method should not build a status code. It throws a domain exception, such as order missing. | focus: 0
step: 2. Miss | Move to Miss and run the sample. If order 12 is not found, the exception carries id 12 and amount 100 is not returned. | focus: 1
step: 3. Throw | On the last node Throw, check the boundary. Returning null and continuing makes the caller read 200, and the missing order stays hidden. | focus: 2
:::

The controller throws means this in plain words. The business method should not build a status code. It throws a domain exception, such as order missing. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. If order 12 is not found, the exception carries id 12 and amount 100 is not returned. If you cannot recompute that by hand, the definition is still foggy.

The boundary for The controller throws is the case people skip. Returning null and continuing makes the caller read 200, and the missing order stays hidden. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Advice catches it

:::steps
title: Advice catches it
subtitle: Like Ola and Advice catches it
nodes: Throw | Advice | Body
captions: domain error | one handler | status
pill: ok | focus
step: 1. Throw | Put order 12 and amount 100 on the node Throw. Controller advice is the class that turns exceptions from many controllers into one format. | focus: 0
step: 2. Advice | Move to Advice and run the sample. The missing exception for order 12 reaches advice, and the response is 404 ORDER_MISSING. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Body | On the last node Body, check the boundary. If you catch Exception at the top of advice, the specific 404 handler never runs. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The missing exception for order 12 reaches advice, and the response is 404 ORDER_MISSING. Keep order 12 and amount 100 as the sample beside this case. Call this part Advice catches it. Controller advice is the class that turns exceptions from many controllers into one format. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you catch Exception at the top of advice, the specific 404 handler never runs. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Advice catches it unfinished if you skip that line.

## 2. Status mapping

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Status mapping
subtitle: Like Ola showing missing order 12 becoming 404
nodes: Id | Miss | 404
captions: 12 | no row | not found
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. 404 is for a valid id with no row. That can be different from a client typing error. | focus: 0
step: 2. Miss | Move to Miss and run the sample. Order 12 is not in the database, so the status is 404 and amount 100 is not in the body. | focus: 1
step: 3. 404 | On the last node 404, check the boundary. Do not mix 404 and 401. 401 means there is no login, not that the row is missing. | focus: 2
:::

Hold the helper story to one order. Mapping is the table that says which exception becomes which status. Not found is 404, and bad input is 400. Do the arithmetic or the status check out loud. A missing order 12 returns 404. A broken rule on amount 100 returns 400. That concrete line is the whole point of studying Status mapping with amount 100.

Before you close the page, say the break without looking. Turning both into 500 makes the client retry or shows the user the wrong message. Then say the success sample again: order 12, amount 100, under the name Status mapping. If either sentence is missing, the revision is not done.

### 2.1 Not found to 404

:::steps
title: Not found to 404
subtitle: Like Ola and Not found to 404
nodes: Id | Miss | 404
captions: 12 | no row | not found
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. 404 is for a valid id with no row. That can be different from a client typing error. | focus: 0
step: 2. Miss | Move to Miss and run the sample. Order 12 is not in the database, so the status is 404 and amount 100 is not in the body. | focus: 1
step: 3. 404 | On the last node 404, check the boundary. Do not mix 404 and 401. 401 means there is no login, not that the row is missing. | focus: 2
:::

Read this as a bug you want to prevent. 404 is for a valid id with no row. That can be different from a client typing error. The safe walk uses order 12 and amount 100. Order 12 is not in the database, so the status is 404 and amount 100 is not in the body. That is Not found to 404 with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Do not mix 404 and 401. 401 means there is no login, not that the row is missing. Keep amount 100 as the good input for Not found to 404, then show the input that must not follow the same branch. That pair is the answer.

This program shows Not found to 404 with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java MissingOrderStatus.java run
public class MissingOrderStatus {
    public static void main(String[] args) {
        // concept-model maps a missing order 12 to status 404
        int id = 12;
        boolean found = false;
        if (!found) {
            System.out.println("404 ORDER_MISSING id " + id);
        } else {
            System.out.println("200 amount 100");
        }
    }
}
```

**Expected output**

```output
404 ORDER_MISSING id 12
```

### 2.2 Bad input to 400

:::steps
title: Bad input to 400
subtitle: Like Ola and Bad input to 400
nodes: Body | Rule | 400
captions: amount bad | rejected | client fix
pill: ok | focus
step: 1. Body | Put order 12 and amount 100 on the node Body. 400 means the client can fix the body and send it again. | focus: 0
step: 2. Rule | Move to Rule and run the sample. If amount 100 is outside the allowed limit, the status is 400 and order 12 is not saved. | focus: 1
step: 3. 400 | On the last node 400, check the boundary. Retrying a 400 does not help the server, because the same body fails again. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If amount 100 is outside the allowed limit, the status is 400 and order 12 is not saved. On the right write the name Bad input to 400. 400 means the client can fix the body and send it again. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Retrying a 400 does not help the server, because the same body fails again. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Bad input to 400.

## 3. Error body

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Error body
subtitle: Like Ola showing a small error body for order 12
nodes: Code | Message | Id
captions: LIMIT | short text | 12
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. The code is for a machine, and the message is for a person. Do not change the code without telling the client. | focus: 0
step: 2. Message | Move to Message and run the sample. For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code. | focus: 1
step: 3. Id | On the last node Id, check the boundary. You can translate the message, but do not turn the code LIMIT into a sentence. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. When order 12 fails a limit at amount 100, the body shows code LIMIT and amount 100. Call this part Error body. An error body has a stable code and a short message. It does not include a stack trace, SQL, or a password. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If every exception has a different shape, the client cannot write one parser. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Error body unfinished if you skip that line.

### 3.1 Code and message

:::steps
title: Code and message
subtitle: Like Ola and Code and message
nodes: Code | Message | Id
captions: LIMIT | short text | 12
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. The code is for a machine, and the message is for a person. Do not change the code without telling the client. | focus: 0
step: 2. Message | Move to Message and run the sample. For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code. | focus: 1
step: 3. Id | On the last node Id, check the boundary. You can translate the message, but do not turn the code LIMIT into a sentence. | focus: 2
:::

A reviewer asks what Code and message changes for a single request. The code is for a machine, and the message is for a person. Do not change the code without telling the client. You answer with the sample, not with a diagram full of arrows. For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Code and message. Then apply this break: You can translate the message, but do not turn the code LIMIT into a sentence. Both checks belong in the spoken answer. Keep the name Code and message tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Do not leak SQL

:::steps
title: Do not leak SQL
subtitle: Like Ola and Do not leak SQL
nodes: Log | Client | Safe
captions: full detail | small body | no query
pill: ok | focus
step: 1. Log | Put order 12 and amount 100 on the node Log. You can keep the query in the log. Do not send the table name and the query in the client body. | focus: 0
step: 2. Client | Move to Client and run the sample. When order 12 fails at amount 100, the client sees code LIMIT, not a full SQL line. | focus: 1
step: 3. Safe | On the last node Safe, check the boundary. Copying an exception message straight into the response is often a leak, because the driver puts SQL in that message. | focus: 2
:::

Learn the rule by executing it once. You can keep the query in the log. Do not send the table name and the query in the client body. The execution is small on purpose: order 12, amount 100. When order 12 fails at amount 100, the client sees code LIMIT, not a full SQL line. After that execution, Do not leak SQL is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Copying an exception message straight into the response is often a leak, because the driver puts SQL in that message. If you describe only the green case, a reviewer will ask what Do not leak SQL does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows Do not leak SQL with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java ErrorJsonBody.java run
public class ErrorJsonBody {
    public static void main(String[] args) {
        // concept-model builds a small error body and does not include a stack trace
        String code = "LIMIT";
        int amount = 100;
        System.out.println("code " + code + " amount " + amount + " order 12");
    }
}
```

**Expected output**

```output
code LIMIT amount 100 order 12
```

## 4. Unexpected errors

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Unexpected errors
subtitle: Like Ola showing a bug on order 12 becoming 500
nodes: Bug | Catch | 500
captions: unplanned | advice | server error
pill: ok | focus
step: 1. Bug | Put order 12 and amount 100 on the node Bug. 500 means the server could not keep its promise. It is not a mistake in the client body. | focus: 0
step: 2. Catch | Move to Catch and run the sample. An unexpected exception while processing order 12 and amount 100 becomes 500. | focus: 1
step: 3. 500 | On the last node 500, check the boundary. On a 500, do not tell the client to retry the same body immediately. Read the log first. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If a null pointer fires while handling order 12 and amount 100, the client receives 500, not the stack. On the right write the name Unexpected errors. An exception you did not expect is a 500. Give the client a generic message and keep the detail in the log. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Wrapping a 500 inside a 200 blinds monitoring. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Unexpected errors. Keep the name Unexpected errors tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 What 500 means

:::steps
title: What 500 means
subtitle: Like Ola and What 500 means
nodes: Bug | Catch | 500
captions: unplanned | advice | server error
pill: ok | focus
step: 1. Bug | Put order 12 and amount 100 on the node Bug. 500 means the server could not keep its promise. It is not a mistake in the client body. | focus: 0
step: 2. Catch | Move to Catch and run the sample. An unexpected exception while processing order 12 and amount 100 becomes 500. | focus: 1
step: 3. 500 | On the last node 500, check the boundary. On a 500, do not tell the client to retry the same body immediately. Read the log first. | focus: 2
:::

Separate the word from the effect. The word is What 500 means. The effect on the sample is next. 500 means the server could not keep its promise. It is not a mistake in the client body. An unexpected exception while processing order 12 and amount 100 becomes 500. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. On a 500, do not tell the client to retry the same body immediately. Read the log first. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that What 500 means must handle.

### 4.2 Log versus response

:::steps
title: Log versus response
subtitle: Like Ola and Log versus response
nodes: Log | Body | User
captions: stack | generic | no secret
pill: ok | focus
step: 1. Log | Put order 12 and amount 100 on the node Log. The log is for an engineer. The response is for the user and the client. Do not put the same text in both. | focus: 0
step: 2. Body | Move to Body and run the sample. The stack for the failure of order 12 stays in the log, and the client gets a generic 500 plus a reference, not amount details they should not see. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. User | On the last node User, check the boundary. Writing a server path or a library version in the response gives an attacker a map. | focus: 2
:::

Hold the helper story to one order. The log is for an engineer. The response is for the user and the client. Do not put the same text in both. Do the arithmetic or the status check out loud. The stack for the failure of order 12 stays in the log, and the client gets a generic 500 plus a reference, not amount details they should not see. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying Log versus response with amount 100.

Before you close the page, say the break without looking. Writing a server path or a library version in the response gives an attacker a map. Then say the success sample again: order 12, amount 100, under the name Log versus response. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The business method should not build a status code It throws a. | The business method should not build a status code. It throws a domain exception, such as order missing.
line: Controller advice is the class that turns exceptions from many controllers into. | Controller advice is the class that turns exceptions from many controllers into one format.
line: 404 is for a valid id with no row That can be. | 404 is for a valid id with no row. That can be different from a client typing error.
line: 400 means the client can fix the body and send it again. | 400 means the client can fix the body and send it again.
line: The code is for a machine, and the message is for a. | The code is for a machine, and the message is for a person. Do not change the code without telling the client.
line: You can keep the query in the log Do not send the. | You can keep the query in the log. Do not send the table name and the query in the client body.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Exceptions inside a request.** The controller throws means this in plain words. The business method should not build a status code. It throws a domain exception, such as order missing. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. If order 12 is not found, the exception carries id 12 and amount 100 is not returned. If you cannot recompute that by hand, the definition is still foggy.
- **2. Status mapping.** Read this as a bug you want to prevent. 404 is for a valid id with no row. That can be different from a client typing error. The safe walk uses order 12 and amount 100. Order 12 is not in the database, so the status is 404 and amount 100 is not in the body. That is Not found to 404 with the numbers still visible, not a definition floating alone.
- **3. Error body.** A reviewer asks what Code and message changes for a single request. The code is for a machine, and the message is for a person. Do not change the code without telling the client. You answer with the sample, not with a diagram full of arrows. For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Unexpected errors.** Separate the word from the effect. The word is What 500 means. The effect on the sample is next. 500 means the server could not keep its promise. It is not a mistake in the client body. An unexpected exception while processing order 12 and amount 100 becomes 500. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain The controller throws using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: The business method should not build a status code. It throws a domain exception, such as order missing. Sample: If order 12 is not found, the exception carries id 12 and amount 100 is not returned.

1. Write the inputs: order id 12 and amount 100. The node Find holds that sample.
2. Apply the rule: The business method should not build a status code. It throws a domain exception, such as order missing.
3. Compute the sample result: If order 12 is not found, the exception carries id 12 and amount 100 is not returned.
4. After that, write the boundary: Returning null and continuing makes the caller read 200, and the missing order stays hidden.

**Edges:** Boundary: Returning null and continuing makes the caller read 200, and the missing order stays hidden. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Advice catches it. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Controller advice is the class that turns exceptions from many controllers into one format. Sample: The missing exception for order 12 reaches advice, and the response is 404 ORDER_MISSING. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Throw holds that sample.
2. Apply the rule: Controller advice is the class that turns exceptions from many controllers into one format.
3. Compute the sample result: The missing exception for order 12 reaches advice, and the response is 404 ORDER_MISSING. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: If you catch Exception at the top of advice, the specific 404 handler never runs.

**Edges:** Boundary: If you catch Exception at the top of advice, the specific 404 handler never runs. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Not found to 404 change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: 404 is for a valid id with no row. That can be different from a client typing error. Sample: Order 12 is not in the database, so the status is 404 and amount 100 is not in the body.

1. Write the inputs: order id 12 and amount 100. The node Id holds that sample.
2. Apply the rule: 404 is for a valid id with no row. That can be different from a client typing error.
3. Compute the sample result: Order 12 is not in the database, so the status is 404 and amount 100 is not in the body.
4. After that, write the boundary: Do not mix 404 and 401. 401 means there is no login, not that the row is missing.

**Edges:** Boundary: Do not mix 404 and 401. 401 means there is no login, not that the row is missing. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Bad input to 400 by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: 400 means the client can fix the body and send it again. Sample: If amount 100 is outside the allowed limit, the status is 400 and order 12 is not saved.

1. Write the inputs: order id 12 and amount 100. The node Body holds that sample.
2. Apply the rule: 400 means the client can fix the body and send it again.
3. Compute the sample result: If amount 100 is outside the allowed limit, the status is 400 and order 12 is not saved.
4. After that, write the boundary: Retrying a 400 does not help the server, because the same body fails again.

**Edges:** Boundary: Retrying a 400 does not help the server, because the same body fails again. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Code and message, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The code is for a machine, and the message is for a person. Do not change the code without telling the client. Sample: For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code.

1. Write the inputs: order id 12 and amount 100. The node Code holds that sample.
2. Apply the rule: The code is for a machine, and the message is for a person. Do not change the code without telling the client.
3. Compute the sample result: For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code.
4. After that, write the boundary: You can translate the message, but do not turn the code LIMIT into a sentence.

**Edges:** Boundary: You can translate the message, but do not turn the code LIMIT into a sentence. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Do not leak SQL to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: You can keep the query in the log. Do not send the table name and the query in the client body. Sample: When order 12 fails at amount 100, the client sees code LIMIT, not a full SQL line.

1. Write the inputs: order id 12 and amount 100. The node Log holds that sample.
2. Apply the rule: You can keep the query in the log. Do not send the table name and the query in the client body.
3. Compute the sample result: When order 12 fails at amount 100, the client sees code LIMIT, not a full SQL line.
4. After that, write the boundary: Copying an exception message straight into the response is often a leak, because the driver puts SQL in that message.

**Edges:** Boundary: Copying an exception message straight into the response is often a leak, because the driver puts SQL in that message. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Exception handling. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Ola.

## Q&A

:::qa
What is Not found to 404, in one definition a fresher can repeat?
---
404 is for a valid id with no row. That can be different from a client typing error. The sample for this answer is order 12 with amount 100. Order 12 is not in the database, so the status is 404 and amount 100 is not in the body. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not mix 404 and 401. 401 means there is no login, not that the row is missing. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Bad input to 400 on order 12 with amount 100?
---
400 means the client can fix the body and send it again. The sample for this answer is order 12 with amount 100. If amount 100 is outside the allowed limit, the status is 400 and order 12 is not saved. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Retrying a 400 does not help the server, because the same body fails again. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Code and message?
---
The code is for a machine, and the message is for a person. Do not change the code without telling the client. The sample for this answer is order 12 with amount 100. For order 12 and amount 100 the code stays LIMIT, so the client can show its own text for that code. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. You can translate the message, but do not turn the code LIMIT into a sentence. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Do not leak SQL?
---
You can keep the query in the log. Do not send the table name and the query in the client body. The sample for this answer is order 12 with amount 100. When order 12 fails at amount 100, the client sees code LIMIT, not a full SQL line. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Copying an exception message straight into the response is often a leak, because the driver puts SQL in that message. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining The controller throws?
---
The business method should not build a status code. It throws a domain exception, such as order missing. The sample for this answer is order 12 with amount 100. If order 12 is not found, the exception carries id 12 and amount 100 is not returned. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Returning null and continuing makes the caller read 200, and the missing order stays hidden. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Advice catches it, and why those numbers?
---
Controller advice is the class that turns exceptions from many controllers into one format. The sample for this answer is order 12 with amount 100. The missing exception for order 12 reaches advice, and the response is 404 ORDER_MISSING. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you catch Exception at the top of advice, the specific 404 handler never runs. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

