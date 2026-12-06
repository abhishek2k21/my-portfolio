---
title: "OpenAPI docs"
slug: api-docs
section: spring
description: "Learn OpenAPI docs by tracing order 12 and amount 100 through a path, a method, and a required field."
tags: [openapi, contract, docs]
---

## Introduction

OpenAPI docs is a rule you should be able to say out loud in a backend interview. OpenAPI is a text contract that says which path, which method, and which fields exist. A picture that helps: a menu card says dish number 12 costs 100, instead of guessing what the cook has in mind. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: A contract file, Example and required fields, Why docs drift, and How a client uses it. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: amount is required. If amount is missing, the example is not valid, even when id 12 is correct. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. A contract file

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: A contract file
subtitle: Like Razorpay showing the path for order 12 living in the contract
nodes: Path | Method | Example
captions: /orders/{id} | get | 12 and 100
pill: ok | focus
step: 1. Path | Put order 12 and amount 100 on the node Path. The path shows the resource and the method shows the action. Together they are one operation. | focus: 0
step: 2. Method | Move to Method and run the sample. The example for get /orders/{id} is id 12 and amount 100. | focus: 1
step: 3. Example | On the last node Example, check the boundary. If POST and GET share a path, write them as separate operations. Do not melt them into one. | focus: 2
:::

Learn the rule by executing it once. A contract file is the document both the client and the server accept. It is not a wiki paragraph. The execution is small on purpose: order 12, amount 100. GET /orders/{id} shows example id 12 and amount 100. After that execution, A contract file is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Without a contract the client learns every field by trying, and breaks in production. If you describe only the green case, a reviewer will ask what A contract file does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Paths and methods

:::steps
title: Paths and methods
subtitle: Like Razorpay and Paths and methods
nodes: Path | Method | Example
captions: /orders/{id} | get | 12 and 100
pill: ok | focus
step: 1. Path | Put order 12 and amount 100 on the node Path. The path shows the resource and the method shows the action. Together they are one operation. | focus: 0
step: 2. Method | Move to Method and run the sample. The example for get /orders/{id} is id 12 and amount 100. | focus: 1
step: 3. Example | On the last node Example, check the boundary. If POST and GET share a path, write them as separate operations. Do not melt them into one. | focus: 2
:::

Paths and methods means this in plain words. The path shows the resource and the method shows the action. Together they are one operation. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The example for get /orders/{id} is id 12 and amount 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Paths and methods is the case people skip. If POST and GET share a path, write them as separate operations. Do not melt them into one. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows Paths and methods with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java OpenApiExample.java run
public class OpenApiExample {
    public static void main(String[] args) {
        // concept-model prints one documented GET path with example id 12 and amount 100
        String method = "get";
        String path = "/orders/{id}";
        System.out.println(method + " " + path + " example id 12 amount 100");
    }
}
```

**Expected output**

```output
get /orders/{id} example id 12 amount 100
```

### 1.2 Schema

:::steps
title: Schema
subtitle: Like Razorpay and Schema
nodes: Field | Type | Example
captions: amount | integer | 100
pill: ok | focus
step: 1. Field | Put order 12 and amount 100 on the node Field. A schema says the type of a field. Amount is an integer, not a string. | focus: 0
step: 2. Type | Move to Type and run the sample. In the example for order 12, amount 100 is a number, not quoted text. | focus: 1
step: 3. Example | On the last node Example, check the boundary. A wrong type can still let a generated client compile and then fail at runtime. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. In the example for order 12, amount 100 is a number, not quoted text. Call this part Schema. A schema says the type of a field. Amount is an integer, not a string. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A wrong type can still let a generated client compile and then fail at runtime. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Schema unfinished if you skip that line.

## 2. Example and required fields

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Example and required fields
subtitle: Like Razorpay showing amount required for order 12
nodes: Id | Amount | Sample
captions: 12 | 100 | one row
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. An example should use small numbers so a reader can follow it without a calculator. | focus: 0
step: 2. Amount | Move to Amount and run the sample. Example id 12 and amount 100 are one order story, not two unrelated samples. | focus: 1
step: 3. Sample | On the last node Sample, check the boundary. Do not put a real customer phone or email in the example. Fake 12 and 100 are enough. | focus: 2
:::

Hold the helper story to one order. An example is a sample. Required means the request is invalid when the field is absent. Do the arithmetic or the status check out loud. If amount is missing beside id 12, order 12 is invalid. It is valid when amount is 100. That concrete line is the whole point of studying Example and required fields with amount 100.

Before you close the page, say the break without looking. Do not show an optional field in the example as if it were required, or the client will always send it. Then say the success sample again: order 12, amount 100, under the name Example and required fields. If either sentence is missing, the revision is not done.

### 2.1 Example id and amount

:::steps
title: Example id and amount
subtitle: Like Razorpay and Example id and amount
nodes: Id | Amount | Sample
captions: 12 | 100 | one row
pill: ok | focus
step: 1. Id | Put order 12 and amount 100 on the node Id. An example should use small numbers so a reader can follow it without a calculator. | focus: 0
step: 2. Amount | Move to Amount and run the sample. Example id 12 and amount 100 are one order story, not two unrelated samples. | focus: 1
step: 3. Sample | On the last node Sample, check the boundary. Do not put a real customer phone or email in the example. Fake 12 and 100 are enough. | focus: 2
:::

Read this as a bug you want to prevent. An example should use small numbers so a reader can follow it without a calculator. The safe walk uses order 12 and amount 100. Example id 12 and amount 100 are one order story, not two unrelated samples. That is Example id and amount with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Do not put a real customer phone or email in the example. Fake 12 and 100 are enough. Keep amount 100 as the good input for Example id and amount, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 A required field

:::steps
title: A required field
subtitle: Like Razorpay and A required field
nodes: Present | Missing | Result
captions: 100 ok | no amount | invalid
pill: ok | focus
step: 1. Present | Put order 12 and amount 100 on the node Present. The server should not guess when a required field is absent. Reject the request. | focus: 0
step: 2. Missing | Move to Missing and run the sample. If amount is missing for order 12, the error is missing amount, not a default of 100. | focus: 1
step: 3. Result | On the last node Result, check the boundary. If you mark required only in the doc and do not check it in code, the contract is a lie. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If amount is missing for order 12, the error is missing amount, not a default of 100. On the right write the name A required field. The server should not guess when a required field is absent. Reject the request. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you mark required only in the doc and do not check it in code, the contract is a lie. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A required field.

This program shows A required field with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java OpenApiMissing.java run
public class OpenApiMissing {
    public static void main(String[] args) {
        // concept-model marks amount required, so a missing amount fails for order 12
        boolean amountPresent = false;
        System.out.println(amountPresent ? "valid amount 100" : "missing amount for order 12");
    }
}
```

**Expected output**

```output
missing amount for order 12
```

## 3. Why docs drift

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Why docs drift
subtitle: Like Razorpay showing code for order 12 changed and the doc did not
nodes: Code | Doc | Client
captions: new shape | old shape | breaks
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. | focus: 0
step: 2. Doc | Move to Doc and run the sample. If amount 100 for order 12 is required in the doc and optional in code, drift has already happened. | focus: 1
step: 3. Client | On the last node Client, check the boundary. You can catch drift in review when the doc diff is in the same pull request. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If the code turns amount 100 into a string while the doc still says integer, the client for order 12 breaks. Call this part Why docs drift. Drift means the code and the document diverged. The client builds the wrong call from the document. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Updating the doc only after release gets forgotten. Make the doc part of the same change. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Why docs drift unfinished if you skip that line.

### 3.1 Code changed, doc did not

:::steps
title: Code changed, doc did not
subtitle: Like Razorpay and Code changed, doc did not
nodes: Code | Doc | Client
captions: new shape | old shape | breaks
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. | focus: 0
step: 2. Doc | Move to Doc and run the sample. If amount 100 for order 12 is required in the doc and optional in code, drift has already happened. | focus: 1
step: 3. Client | On the last node Client, check the boundary. You can catch drift in review when the doc diff is in the same pull request. | focus: 2
:::

A reviewer asks what Code changed, doc did not changes for a single request. A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. You answer with the sample, not with a diagram full of arrows. If amount 100 for order 12 is required in the doc and optional in code, drift has already happened. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Code changed, doc did not. Then apply this break: You can catch drift in review when the doc diff is in the same pull request. Both checks belong in the spoken answer.

### 3.2 Generate from code

:::steps
title: Generate from code
subtitle: Like Razorpay and Generate from code
nodes: Code | Tool | File
captions: source | springdoc style | openapi
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. Generating means the document is built from annotations in code, not copied by hand. | focus: 0
step: 2. Tool | Move to Tool and run the sample. If the example of order 12 and amount 100 lives in an annotation, the file updates from that. | focus: 1
step: 3. File | On the last node File, check the boundary. Hand editing a generated file means the next generate will erase that edit. | focus: 2
:::

Learn the rule by executing it once. Generating means the document is built from annotations in code, not copied by hand. The execution is small on purpose: order 12, amount 100. If the example of order 12 and amount 100 lives in an annotation, the file updates from that. After that execution, Generate from code is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Hand editing a generated file means the next generate will erase that edit. If you describe only the green case, a reviewer will ask what Generate from code does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. How a client uses it

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: How a client uses it
subtitle: Like Razorpay showing a client reading the contract for order 12
nodes: Doc | Types | UI
captions: openapi | amount number | form
pill: ok | focus
step: 1. Doc | Put order 12 and amount 100 on the node Doc. The front end builds a form from the contract. Amount should be a number input, not free text. | focus: 0
step: 2. Types | Move to Types and run the sample. In the form for order 12, amount 100 is a number, so the user cannot send letters. | focus: 1
step: 3. UI | On the last node UI, check the boundary. An old cached contract breaks against a new server. Show a version or a date. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The client sends order 12 and treats amount 100 as an integer. On the right write the name How a client uses it. The client reads the URL, the type, and the required field from the contract. A wrong type fails at runtime. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. An extra field that is not in the doc can make a strict server return 400. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain How a client uses it.

### 4.1 A front end reads the contract

:::steps
title: A front end reads the contract
subtitle: Like Razorpay and A front end reads the contract
nodes: Doc | Types | UI
captions: openapi | amount number | form
pill: ok | focus
step: 1. Doc | Put order 12 and amount 100 on the node Doc. The front end builds a form from the contract. Amount should be a number input, not free text. | focus: 0
step: 2. Types | Move to Types and run the sample. In the form for order 12, amount 100 is a number, so the user cannot send letters. | focus: 1
step: 3. UI | On the last node UI, check the boundary. An old cached contract breaks against a new server. Show a version or a date. | focus: 2
:::

Separate the word from the effect. The word is A front end reads the contract. The effect on the sample is next. The front end builds a form from the contract. Amount should be a number input, not free text. In the form for order 12, amount 100 is a number, so the user cannot send letters. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. An old cached contract breaks against a new server. Show a version or a date. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that A front end reads the contract must handle.

### 4.2 A wrong type

:::steps
title: A wrong type
subtitle: Like Razorpay and A wrong type
nodes: Doc | Send | Fail
captions: integer | text 100 | 400
pill: ok | focus
step: 1. Doc | Put order 12 and amount 100 on the node Doc. A wrong type happens when the client sends a string and the server expects an integer. | focus: 0
step: 2. Send | Move to Send and run the sample. If you send amount 100 as text for order 12, the server can return 400. | focus: 1
step: 3. Fail | On the last node Fail, check the boundary. If the client generator uses an old spec, it will forget a newly required field. | focus: 2
:::

Hold the helper story to one order. A wrong type happens when the client sends a string and the server expects an integer. Do the arithmetic or the status check out loud. If you send amount 100 as text for order 12, the server can return 400. That concrete line is the whole point of studying A wrong type with amount 100.

Before you close the page, say the break without looking. If the client generator uses an old spec, it will forget a newly required field. Then say the success sample again: order 12, amount 100, under the name A wrong type. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The path shows the resource and the method shows the action Together. | The path shows the resource and the method shows the action. Together they are one operation.
line: A schema says the type of a field Amount is an integer,. | A schema says the type of a field. Amount is an integer, not a string.
line: An example should use small numbers so a reader can follow it. | An example should use small numbers so a reader can follow it without a calculator.
line: The server should not guess when a required field is absent Reject. | The server should not guess when a required field is absent. Reject the request.
line: A field removed from code but left in the doc will still. | A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400.
line: Generating means the document is built from annotations in code, not copied. | Generating means the document is built from annotations in code, not copied by hand.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A contract file.** Paths and methods means this in plain words. The path shows the resource and the method shows the action. Together they are one operation. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The example for get /orders/{id} is id 12 and amount 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Example and required fields.** Read this as a bug you want to prevent. An example should use small numbers so a reader can follow it without a calculator. The safe walk uses order 12 and amount 100. Example id 12 and amount 100 are one order story, not two unrelated samples. That is Example id and amount with the numbers still visible, not a definition floating alone.
- **3. Why docs drift.** A reviewer asks what Code changed, doc did not changes for a single request. A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. You answer with the sample, not with a diagram full of arrows. If amount 100 for order 12 is required in the doc and optional in code, drift has already happened. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. How a client uses it.** Separate the word from the effect. The word is A front end reads the contract. The effect on the sample is next. The front end builds a form from the contract. Amount should be a number input, not free text. In the form for order 12, amount 100 is a number, so the user cannot send letters. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Paths and methods using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: The path shows the resource and the method shows the action. Together they are one operation. Sample: The example for get /orders/{id} is id 12 and amount 100.

1. Write the inputs: order id 12 and amount 100. The node Path holds that sample.
2. Apply the rule: The path shows the resource and the method shows the action. Together they are one operation.
3. Compute the sample result: The example for get /orders/{id} is id 12 and amount 100.
4. After that, write the boundary: If POST and GET share a path, write them as separate operations. Do not melt them into one.

**Edges:** Boundary: If POST and GET share a path, write them as separate operations. Do not melt them into one. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Schema. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A schema says the type of a field. Amount is an integer, not a string. Sample: In the example for order 12, amount 100 is a number, not quoted text.

1. Write the inputs: order id 12 and amount 100. The node Field holds that sample.
2. Apply the rule: A schema says the type of a field. Amount is an integer, not a string.
3. Compute the sample result: In the example for order 12, amount 100 is a number, not quoted text.
4. After that, write the boundary: A wrong type can still let a generated client compile and then fail at runtime.

**Edges:** Boundary: A wrong type can still let a generated client compile and then fail at runtime. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Example id and amount change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: An example should use small numbers so a reader can follow it without a calculator. Sample: Example id 12 and amount 100 are one order story, not two unrelated samples.

1. Write the inputs: order id 12 and amount 100. The node Id holds that sample.
2. Apply the rule: An example should use small numbers so a reader can follow it without a calculator.
3. Compute the sample result: Example id 12 and amount 100 are one order story, not two unrelated samples.
4. After that, write the boundary: Do not put a real customer phone or email in the example. Fake 12 and 100 are enough.

**Edges:** Boundary: Do not put a real customer phone or email in the example. Fake 12 and 100 are enough. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A required field by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The server should not guess when a required field is absent. Reject the request. Sample: If amount is missing for order 12, the error is missing amount, not a default of 100.

1. Write the inputs: order id 12 and amount 100. The node Present holds that sample.
2. Apply the rule: The server should not guess when a required field is absent. Reject the request.
3. Compute the sample result: If amount is missing for order 12, the error is missing amount, not a default of 100.
4. After that, write the boundary: If you mark required only in the doc and do not check it in code, the contract is a lie.

**Edges:** Boundary: If you mark required only in the doc and do not check it in code, the contract is a lie. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Code changed, doc did not, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. Sample: If amount 100 for order 12 is required in the doc and optional in code, drift has already happened.

1. Write the inputs: order id 12 and amount 100. The node Code holds that sample.
2. Apply the rule: A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400.
3. Compute the sample result: If amount 100 for order 12 is required in the doc and optional in code, drift has already happened.
4. After that, write the boundary: You can catch drift in review when the doc diff is in the same pull request.

**Edges:** Boundary: You can catch drift in review when the doc diff is in the same pull request. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Generate from code to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Generating means the document is built from annotations in code, not copied by hand. Sample: If the example of order 12 and amount 100 lives in an annotation, the file updates from that.

1. Write the inputs: order id 12 and amount 100. The node Code holds that sample.
2. Apply the rule: Generating means the document is built from annotations in code, not copied by hand.
3. Compute the sample result: If the example of order 12 and amount 100 lives in an annotation, the file updates from that.
4. After that, write the boundary: Hand editing a generated file means the next generate will erase that edit.

**Edges:** Boundary: Hand editing a generated file means the next generate will erase that edit. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on OpenAPI docs. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Razorpay.

## Q&A

:::qa
What is Example id and amount, in one definition a fresher can repeat?
---
An example should use small numbers so a reader can follow it without a calculator. The sample for this answer is order 12 with amount 100. Example id 12 and amount 100 are one order story, not two unrelated samples. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not put a real customer phone or email in the example. Fake 12 and 100 are enough. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A required field on order 12 with amount 100?
---
The server should not guess when a required field is absent. Reject the request. The sample for this answer is order 12 with amount 100. If amount is missing for order 12, the error is missing amount, not a default of 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you mark required only in the doc and do not check it in code, the contract is a lie. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Code changed, doc did not?
---
A field removed from code but left in the doc will still be sent by the client, and the server will ignore it or return 400. The sample for this answer is order 12 with amount 100. If amount 100 for order 12 is required in the doc and optional in code, drift has already happened. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. You can catch drift in review when the doc diff is in the same pull request. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Generate from code?
---
Generating means the document is built from annotations in code, not copied by hand. The sample for this answer is order 12 with amount 100. If the example of order 12 and amount 100 lives in an annotation, the file updates from that. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Hand editing a generated file means the next generate will erase that edit. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Paths and methods?
---
The path shows the resource and the method shows the action. Together they are one operation. The sample for this answer is order 12 with amount 100. The example for get /orders/{id} is id 12 and amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If POST and GET share a path, write them as separate operations. Do not melt them into one. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Schema, and why those numbers?
---
A schema says the type of a field. Amount is an integer, not a string. The sample for this answer is order 12 with amount 100. In the example for order 12, amount 100 is a number, not quoted text. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A wrong type can still let a generated client compile and then fail at runtime. Do not invent a private number or an internal design for Razorpay, because you do not have that data. You may say that a system like Razorpay could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

