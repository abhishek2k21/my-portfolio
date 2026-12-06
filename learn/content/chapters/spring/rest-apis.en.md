---
title: "REST controllers"
slug: rest-apis
section: spring
description: "Learn REST controllers by tracing order 12 and amount 100 through verb, path, and status code."
tags: [rest, controller, status-code]
---

## Introduction

REST controllers is a rule you should be able to say out loud in a backend interview. A REST controller is a class that binds an HTTP request to a method and returns a body with a status code. A picture that helps: the counter is handed token 12, and the cashier says whether 100 was received or the form was incomplete. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Controller and path, Status codes, Request body, and Idempotency. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: the same create request twice can make two orders unless an idempotency key is present. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Controller and path

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Controller and path
subtitle: Like PhonePe showing GET choosing a method for order 12
nodes: Verb | Path | Method
captions: GET | /orders/12 | handler
pill: ok | focus
step: 1. Verb | Put order 12 and amount 100 on the node Verb. A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. | focus: 0
step: 2. Path | Move to Path and run the sample. GET /orders/12 finds order 12 and returns amount 100. | focus: 1
step: 3. Method | On the last node Method, check the boundary. Two GET methods on the same path should conflict at startup, not pick a random method on the first request. | focus: 2
:::

Learn the rule by executing it once. The controller class is the door for a request. A path variable is part of the url, such as id 12. The execution is small on purpose: order 12, amount 100. GET /orders/12 gives the method id 12 and the body is amount 100. After that execution, Controller and path is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the id is both in the path and in the query, decide which one wins instead of silently taking the first. If you describe only the green case, a reviewer will ask what Controller and path does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Request mapping

:::steps
title: Request mapping
subtitle: Like PhonePe and Request mapping
nodes: Verb | Path | Method
captions: GET | /orders/12 | handler
pill: ok | focus
step: 1. Verb | Put order 12 and amount 100 on the node Verb. A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. | focus: 0
step: 2. Path | Move to Path and run the sample. GET /orders/12 finds order 12 and returns amount 100. | focus: 1
step: 3. Method | On the last node Method, check the boundary. Two GET methods on the same path should conflict at startup, not pick a random method on the first request. | focus: 2
:::

Request mapping means this in plain words. A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. GET /orders/12 finds order 12 and returns amount 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Request mapping is the case people skip. Two GET methods on the same path should conflict at startup, not pick a random method on the first request. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows Request mapping with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RestGetOrder.java run
public class RestGetOrder {
    public static void main(String[] args) {
        // concept-model of GET /orders/12 returning amount 100
        String method = "GET";
        int id = 12;
        int amount = 100;
        System.out.println(method + " /orders/" + id + " -> " + amount);
    }
}
```

**Expected output**

```output
GET /orders/12 -> 100
```

### 1.2 Path variable

:::steps
title: Path variable
subtitle: Like PhonePe and Path variable
nodes: Url | Id | Lookup
captions: /orders/12 | 12 | one row
pill: ok | focus
step: 1. Url | Put order 12 and amount 100 on the node Url. A path variable is the changing part of the url between fixed parts, such as 12 after orders. | focus: 0
step: 2. Id | Move to Id and run the sample. The url /orders/12 yields id 12, and that row puts amount 100 in the body. | focus: 1
step: 3. Lookup | On the last node Lookup, check the boundary. If you leave the id as text, both 12 and 12abc can reach the method. A number type turns bad text into 400. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The url /orders/12 yields id 12, and that row puts amount 100 in the body. Call this part Path variable. A path variable is the changing part of the url between fixed parts, such as 12 after orders. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you leave the id as text, both 12 and 12abc can reach the method. A number type turns bad text into 400. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Path variable unfinished if you skip that line.

## 2. Status codes

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Status codes
subtitle: Like PhonePe showing create of order 12 returning 201
nodes: Read | Create | Empty
captions: 200 | 201 | 204
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. | focus: 0
step: 2. Create | Move to Create and run the sample. Creating order 12 returns 201 with id 12, and amount 100 can sit in the body. | focus: 1
step: 3. Empty | On the last node Empty, check the boundary. A 200 on create can make the client think no new id was born and only old data came back. | focus: 2
:::

Hold the helper story to one order. A status code tells the category of the result: success, a client mistake, or a server mistake. Do the arithmetic or the status check out loud. Creating order 12 returns 201, and amount 0 returns 400. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying Status codes with amount 100.

Before you close the page, say the break without looking. Using 200 for every case hides the truth from the client. Use 404 for missing and 400 for bad input. Then say the success sample again: order 12, amount 100, under the name Status codes. If either sentence is missing, the revision is not done.

### 2.1 200, 201, and 204

:::steps
title: 200, 201, and 204
subtitle: Like PhonePe and 200, 201, and 204
nodes: Read | Create | Empty
captions: 200 | 201 | 204
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. | focus: 0
step: 2. Create | Move to Create and run the sample. Creating order 12 returns 201 with id 12, and amount 100 can sit in the body. | focus: 1
step: 3. Empty | On the last node Empty, check the boundary. A 200 on create can make the client think no new id was born and only old data came back. | focus: 2
:::

Read this as a bug you want to prevent. 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. The safe walk uses order 12 and amount 100. Creating order 12 returns 201 with id 12, and amount 100 can sit in the body. That is 200, 201, and 204 with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A 200 on create can make the client think no new id was born and only old data came back. Keep amount 100 as the good input for 200, 201, and 204, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 400 and 404

:::steps
title: 400 and 404
subtitle: Like PhonePe and 400 and 404
nodes: Input | Missing | Code
captions: bad amount | no row | 400 or 404
pill: ok | focus
step: 1. Input | Put order 12 and amount 100 on the node Input. 400 means the request shape is wrong. 404 means the id shape is fine but no row was found. | focus: 0
step: 2. Missing | Move to Missing and run the sample. Amount 0 while creating an order returns 400, and an unknown id returns 404. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Code | On the last node Code, check the boundary. Do not turn both into 500. 500 means the server did not expect this case. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Amount 0 while creating an order returns 400, and an unknown id returns 404. Keep order 12 and amount 100 as the sample beside this case. On the right write the name 400 and 404. 400 means the request shape is wrong. 404 means the id shape is fine but no row was found. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Do not turn both into 500. 500 means the server did not expect this case. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain 400 and 404.

This program shows 400 and 404 with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RestCreateStatus.java run
public class RestCreateStatus {
    public static void main(String[] args) {
        // concept-model returns 201 when order 12 is created, 400 when amount is 0
        int createdAmount = 100;
        int badAmount = 0;
        String created = createdAmount > 0 ? "201 id 12" : "400";
        String bad = badAmount > 0 ? "201 id 12" : "400";
        System.out.println(created + " " + bad);
    }
}
```

**Expected output**

```output
201 id 12 400
```

## 3. Request body

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Request body
subtitle: Like PhonePe showing JSON for order 12 carrying the amount
nodes: Json | Field | Object
captions: text | amount | java field
pill: ok | focus
step: 1. Json | Put order 12 and amount 100 on the node Json. JSON is text. A mapper puts it into object fields when both the name and the type match. | focus: 0
step: 2. Field | Move to Field and run the sample. A body with amount 100 fills amount 100 on the object for order 12. | focus: 1
step: 3. Object | On the last node Object, check the boundary. Sending amount as text can fail a number field, and the response should be 400. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The body for order 12 fills the number field with amount 100. Call this part Request body. The request body is JSON that maps into an object. Field names must match. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you ignore an unknown field quietly, a client typo never becomes visible. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Request body unfinished if you skip that line.

### 3.1 JSON into an object

:::steps
title: JSON into an object
subtitle: Like PhonePe and JSON into an object
nodes: Json | Field | Object
captions: text | amount | java field
pill: ok | focus
step: 1. Json | Put order 12 and amount 100 on the node Json. JSON is text. A mapper puts it into object fields when both the name and the type match. | focus: 0
step: 2. Field | Move to Field and run the sample. A body with amount 100 fills amount 100 on the object for order 12. | focus: 1
step: 3. Object | On the last node Object, check the boundary. Sending amount as text can fail a number field, and the response should be 400. | focus: 2
:::

A reviewer asks what JSON into an object changes for a single request. JSON is text. A mapper puts it into object fields when both the name and the type match. You answer with the sample, not with a diagram full of arrows. A body with amount 100 fills amount 100 on the object for order 12. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of JSON into an object. Then apply this break: Sending amount as text can fail a number field, and the response should be 400. Both checks belong in the spoken answer. Keep the name JSON into an object tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Unknown field

:::steps
title: Unknown field
subtitle: Like PhonePe and Unknown field
nodes: Extra | Policy | Result
captions: surprise key | fail or ignore | visible choice
pill: ok | focus
step: 1. Extra | Put order 12 and amount 100 on the node Extra. An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it. | focus: 0
step: 2. Policy | Move to Policy and run the sample. If the body for order 12 sends amount 100 plus a misspelled ammount key, strict mode returns 400. | focus: 1
step: 3. Result | On the last node Result, check the boundary. In ignore mode the misspelled amount is dropped and 0 can be saved. | focus: 2
:::

Learn the rule by executing it once. An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it. The execution is small on purpose: order 12, amount 100. If the body for order 12 sends amount 100 plus a misspelled ammount key, strict mode returns 400. After that execution, Unknown field is a thing you did, not a heading you memorised.

The failure mode is part of the feature. In ignore mode the misspelled amount is dropped and 0 can be saved. If you describe only the green case, a reviewer will ask what Unknown field does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Idempotency

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Idempotency
subtitle: Like PhonePe showing order 12 staying single when repeated
nodes: POST | PUT | Effect
captions: may create | same id | once
pill: ok | focus
step: 1. POST | Put order 12 and amount 100 on the node POST. POST can create a new resource. PUT sets state at a given id, so doing it twice leaves the same result. | focus: 0
step: 2. PUT | Move to PUT and run the sample. Sending PUT /orders/12 with amount 100 twice leaves one row and amount 100. | focus: 1
step: 3. Effect | On the last node Effect, check the boundary. POST /orders with amount 100 twice, and no key, can create two rows. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Creating order 12 twice with the same key should leave one row with amount 100. On the right write the name Idempotency. Idempotent means sending the same request twice causes the effect only once. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. POST often creates a new row, so a retry can create two orders. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Idempotency. Keep the name Idempotency tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 PUT and POST

:::steps
title: PUT and POST
subtitle: Like PhonePe and PUT and POST
nodes: POST | PUT | Effect
captions: may create | same id | once
pill: ok | focus
step: 1. POST | Put order 12 and amount 100 on the node POST. POST can create a new resource. PUT sets state at a given id, so doing it twice leaves the same result. | focus: 0
step: 2. PUT | Move to PUT and run the sample. Sending PUT /orders/12 with amount 100 twice leaves one row and amount 100. | focus: 1
step: 3. Effect | On the last node Effect, check the boundary. POST /orders with amount 100 twice, and no key, can create two rows. | focus: 2
:::

Separate the word from the effect. The word is PUT and POST. The effect on the sample is next. POST can create a new resource. PUT sets state at a given id, so doing it twice leaves the same result. Sending PUT /orders/12 with amount 100 twice leaves one row and amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. POST /orders with amount 100 twice, and no key, can create two rows. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that PUT and POST must handle.

### 4.2 Same key twice

:::steps
title: Same key twice
subtitle: Like PhonePe and Same key twice
nodes: Key | First | Second
captions: client token | creates | returns same
pill: ok | focus
step: 1. Key | Put order 12 and amount 100 on the node Key. An idempotency key is a unique token from the client. The server does the work once and returns the same answer the second time. | focus: 0
step: 2. First | Move to First and run the sample. With key abc, order 12 and amount 100 are created once, and the second call returns the same id 12. | focus: 1
step: 3. Second | On the last node Second, check the boundary. If the key lives only in memory and the process restarts, the second call creates the order again. | focus: 2
:::

Hold the helper story to one order. An idempotency key is a unique token from the client. The server does the work once and returns the same answer the second time. Do the arithmetic or the status check out loud. With key abc, order 12 and amount 100 are created once, and the second call returns the same id 12. That concrete line is the whole point of studying Same key twice with amount 100.

Before you close the page, say the break without looking. If the key lives only in memory and the process restarts, the second call creates the order again. Then say the success sample again: order 12, amount 100, under the name Same key twice. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A mapping joins a verb and a path to one method Two. | A mapping joins a verb and a path to one method. Two methods should not own the same verb and path.
line: A path variable is the changing part of the url between fixed. | A path variable is the changing part of the url between fixed parts, such as 12 after orders.
line: 200 is success for a read or an update, 201 means a. | 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body.
line: 400 means the request shape is wrong 404 means the id shape. | 400 means the request shape is wrong. 404 means the id shape is fine but no row was found.
line: JSON is text A mapper puts it into object fields when both. | JSON is text. A mapper puts it into object fields when both the name and the type match.
line: An unknown field is a key the class does not have A. | An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Controller and path.** Request mapping means this in plain words. A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. GET /orders/12 finds order 12 and returns amount 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Status codes.** Read this as a bug you want to prevent. 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. The safe walk uses order 12 and amount 100. Creating order 12 returns 201 with id 12, and amount 100 can sit in the body. That is 200, 201, and 204 with the numbers still visible, not a definition floating alone.
- **3. Request body.** A reviewer asks what JSON into an object changes for a single request. JSON is text. A mapper puts it into object fields when both the name and the type match. You answer with the sample, not with a diagram full of arrows. A body with amount 100 fills amount 100 on the object for order 12. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Idempotency.** Separate the word from the effect. The word is PUT and POST. The effect on the sample is next. POST can create a new resource. PUT sets state at a given id, so doing it twice leaves the same result. Sending PUT /orders/12 with amount 100 twice leaves one row and amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Request mapping using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. Sample: GET /orders/12 finds order 12 and returns amount 100.

1. Write the inputs: order id 12 and amount 100. The node Verb holds that sample.
2. Apply the rule: A mapping joins a verb and a path to one method. Two methods should not own the same verb and path.
3. Compute the sample result: GET /orders/12 finds order 12 and returns amount 100.
4. After that, write the boundary: Two GET methods on the same path should conflict at startup, not pick a random method on the first request.

**Edges:** Boundary: Two GET methods on the same path should conflict at startup, not pick a random method on the first request. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Path variable. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A path variable is the changing part of the url between fixed parts, such as 12 after orders. Sample: The url /orders/12 yields id 12, and that row puts amount 100 in the body.

1. Write the inputs: order id 12 and amount 100. The node Url holds that sample.
2. Apply the rule: A path variable is the changing part of the url between fixed parts, such as 12 after orders.
3. Compute the sample result: The url /orders/12 yields id 12, and that row puts amount 100 in the body.
4. After that, write the boundary: If you leave the id as text, both 12 and 12abc can reach the method. A number type turns bad text into 400.

**Edges:** Boundary: If you leave the id as text, both 12 and 12abc can reach the method. A number type turns bad text into 400. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does 200, 201, and 204 change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. Sample: Creating order 12 returns 201 with id 12, and amount 100 can sit in the body.

1. Write the inputs: order id 12 and amount 100. The node Read holds that sample.
2. Apply the rule: 200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body.
3. Compute the sample result: Creating order 12 returns 201 with id 12, and amount 100 can sit in the body.
4. After that, write the boundary: A 200 on create can make the client think no new id was born and only old data came back.

**Edges:** Boundary: A 200 on create can make the client think no new id was born and only old data came back. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk 400 and 404 by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: 400 means the request shape is wrong. 404 means the id shape is fine but no row was found. Sample: Amount 0 while creating an order returns 400, and an unknown id returns 404. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Input holds that sample.
2. Apply the rule: 400 means the request shape is wrong. 404 means the id shape is fine but no row was found.
3. Compute the sample result: Amount 0 while creating an order returns 400, and an unknown id returns 404. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Do not turn both into 500. 500 means the server did not expect this case.

**Edges:** Boundary: Do not turn both into 500. 500 means the server did not expect this case. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of JSON into an object, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: JSON is text. A mapper puts it into object fields when both the name and the type match. Sample: A body with amount 100 fills amount 100 on the object for order 12.

1. Write the inputs: order id 12 and amount 100. The node Json holds that sample.
2. Apply the rule: JSON is text. A mapper puts it into object fields when both the name and the type match.
3. Compute the sample result: A body with amount 100 fills amount 100 on the object for order 12.
4. After that, write the boundary: Sending amount as text can fail a number field, and the response should be 400.

**Edges:** Boundary: Sending amount as text can fail a number field, and the response should be 400. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Unknown field to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it. Sample: If the body for order 12 sends amount 100 plus a misspelled ammount key, strict mode returns 400.

1. Write the inputs: order id 12 and amount 100. The node Extra holds that sample.
2. Apply the rule: An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it.
3. Compute the sample result: If the body for order 12 sends amount 100 plus a misspelled ammount key, strict mode returns 400.
4. After that, write the boundary: In ignore mode the misspelled amount is dropped and 0 can be saved.

**Edges:** Boundary: In ignore mode the misspelled amount is dropped and 0 can be saved. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on REST controllers. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for PhonePe.

## Q&A

:::qa
What is 200, 201, and 204, in one definition a fresher can repeat?
---
200 is success for a read or an update, 201 means a new resource was created, and 204 is success with an empty body. The sample for this answer is order 12 with amount 100. Creating order 12 returns 201 with id 12, and amount 100 can sit in the body. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A 200 on create can make the client think no new id was born and only old data came back. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run 400 and 404 on order 12 with amount 100?
---
400 means the request shape is wrong. 404 means the id shape is fine but no row was found. The sample for this answer is order 12 with amount 100. Amount 0 while creating an order returns 400, and an unknown id returns 404. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not turn both into 500. 500 means the server did not expect this case. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of JSON into an object?
---
JSON is text. A mapper puts it into object fields when both the name and the type match. The sample for this answer is order 12 with amount 100. A body with amount 100 fills amount 100 on the object for order 12. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Sending amount as text can fail a number field, and the response should be 400. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Unknown field?
---
An unknown field is a key the class does not have. A policy decides whether to fail or to ignore it. The sample for this answer is order 12 with amount 100. If the body for order 12 sends amount 100 plus a misspelled ammount key, strict mode returns 400. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. In ignore mode the misspelled amount is dropped and 0 can be saved. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Request mapping?
---
A mapping joins a verb and a path to one method. Two methods should not own the same verb and path. The sample for this answer is order 12 with amount 100. GET /orders/12 finds order 12 and returns amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Two GET methods on the same path should conflict at startup, not pick a random method on the first request. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Path variable, and why those numbers?
---
A path variable is the changing part of the url between fixed parts, such as 12 after orders. The sample for this answer is order 12 with amount 100. The url /orders/12 yields id 12, and that row puts amount 100 in the body. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you leave the id as text, both 12 and 12abc can reach the method. A number type turns bad text into 400. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

