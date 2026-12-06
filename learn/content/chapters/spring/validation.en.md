---
title: Validation
slug: validation
section: spring
description: "Learn bean validation by tracing order 12 and amount 100, and by rejecting a bad amount before save."
tags: [validation, bean-validation, input]
---

## Introduction

Validation is a rule you should be able to say out loud in a backend interview. Validation means checking input against rules before the business method runs, such as requiring the amount to be at least 1. A picture that helps: a form moves forward at the station only when both the name and the seat are filled, and a blank form never enters the counter. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Bean validation, Amount rules, Error messages, and Nested objects and groups. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: amount 0 is invalid even when id 12 is present, because a good id does not repair a bad amount. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Bean validation

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Bean validation
subtitle: Like IRCTC showing amount for order 12 passing a rule
nodes: Null | Min | Pass
captions: reject empty | at least 1 | 100 ok
pill: ok | focus
step: 1. Null | Put order 12 and amount 100 on the node Null. NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. | focus: 0
step: 2. Min | Move to Min and run the sample. Order 12 with amount 100 passes Min 1, because 100 is greater than 1. | focus: 1
step: 3. Pass | On the last node Pass, check the boundary. Min 1 rejects amount 0, but NotNull does not, because 0 is not null. | focus: 2
:::

Learn the rule by executing it once. Bean validation writes rules on fields with annotations, and those rules run before the call when Valid is present. The execution is small on purpose: order 12, amount 100. Order 12 with amount 100 passes a Min 1 rule and enters the method. After that execution, Bean validation is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If you forget Valid, the annotations stay on the class but never run, and amount 0 can be saved. If you describe only the green case, a reviewer will ask what Bean validation does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 NotNull and Min

:::steps
title: NotNull and Min
subtitle: Like IRCTC and NotNull and Min
nodes: Null | Min | Pass
captions: reject empty | at least 1 | 100 ok
pill: ok | focus
step: 1. Null | Put order 12 and amount 100 on the node Null. NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. | focus: 0
step: 2. Min | Move to Min and run the sample. Order 12 with amount 100 passes Min 1, because 100 is greater than 1. | focus: 1
step: 3. Pass | On the last node Pass, check the boundary. Min 1 rejects amount 0, but NotNull does not, because 0 is not null. | focus: 2
:::

NotNull and Min means this in plain words. NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 passes Min 1, because 100 is greater than 1. If you cannot recompute that by hand, the definition is still foggy.

The boundary for NotNull and Min is the case people skip. Min 1 rejects amount 0, but NotNull does not, because 0 is not null. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name NotNull and Min tied to order 12 and amount 100 so the revision stays concrete.

### 1.2 When the rule runs

:::steps
title: When the rule runs
subtitle: Like IRCTC and When the rule runs
nodes: Request | Valid | Method
captions: body in | checks | then business
pill: ok | focus
step: 1. Request | Put order 12 and amount 100 on the node Request. The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately. | focus: 0
step: 2. Valid | Move to Valid and run the sample. The body for order 12 validates amount 100 first, and only then does the save method see it. | focus: 1
step: 3. Method | On the last node Method, check the boundary. A service method does not validate itself unless you call validation there too. Do not assume controller Valid covers every entry. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The body for order 12 validates amount 100 first, and only then does the save method see it. Call this part When the rule runs. The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A service method does not validate itself unless you call validation there too. Do not assume controller Valid covers every entry. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave When the rule runs unfinished if you skip that line.

## 2. Amount rules

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Amount rules
subtitle: Like IRCTC showing order 12 amount 100 passing the rule
nodes: Input | Rule | Ok
captions: 100 | between bounds | valid
pill: ok | focus
step: 1. Input | Put order 12 and amount 100 on the node Input. The happy path is an amount inside the range. 100 is a small clear example. | focus: 0
step: 2. Rule | Move to Rule and run the sample. Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000. | focus: 1
step: 3. Ok | On the last node Ok, check the boundary. Being inside the range does not mean every business rule is done. A fraud check can still be separate. | focus: 2
:::

Hold the helper story to one order. An amount rule says which number is legal. 100 is legal, 0 is not, and a negative number is not. Do the arithmetic or the status check out loud. Order 12 with amount 100 prints valid, and amount 0 produces a message that amount must be at least 1. That concrete line is the whole point of studying Amount rules with amount 100.

Before you close the page, say the break without looking. A huge amount above the limit should also be rejected, not only zero. Then say the success sample again: order 12, amount 100, under the name Amount rules. If either sentence is missing, the revision is not done. Keep the name Amount rules tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Amount 100 passes

:::steps
title: Amount 100 passes
subtitle: Like IRCTC and Amount 100 passes
nodes: Input | Rule | Ok
captions: 100 | between bounds | valid
pill: ok | focus
step: 1. Input | Put order 12 and amount 100 on the node Input. The happy path is an amount inside the range. 100 is a small clear example. | focus: 0
step: 2. Rule | Move to Rule and run the sample. Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000. | focus: 1
step: 3. Ok | On the last node Ok, check the boundary. Being inside the range does not mean every business rule is done. A fraud check can still be separate. | focus: 2
:::

Read this as a bug you want to prevent. The happy path is an amount inside the range. 100 is a small clear example. The safe walk uses order 12 and amount 100. Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000. That is Amount 100 passes with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Being inside the range does not mean every business rule is done. A fraud check can still be separate. Keep amount 100 as the good input for Amount 100 passes, then show the input that must not follow the same branch. That pair is the answer.

This program shows Amount 100 passes with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java AmountValid.java run
public class AmountValid {
    public static void main(String[] args) {
        // concept-model accepts amount 100 for order 12 because it sits inside 1 to 100000
        int amount = 100;
        int orderId = 12;
        boolean ok = amount >= 1 && amount <= 100000 && orderId > 0;
        System.out.println(ok ? "valid order 12 amount 100" : "invalid");
    }
}
```

**Expected output**

```output
valid order 12 amount 100
```

### 2.2 Amount 0 fails

:::steps
title: Amount 0 fails
subtitle: Like IRCTC and Amount 0 fails
nodes: Zero | Rule | Stop
captions: 0 | min 1 | no save
pill: ok | focus
step: 1. Zero | Put order 12 and amount 100 on the node Zero. An amount of zero means no payment. Do not turn it into a valid order. | focus: 0
step: 2. Rule | Move to Rule and run the sample. When order id is 12 and amount is 0, the message says amount must be at least 1. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. Do not return 200 with error text. A validation failure should be 400. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. When order id is 12 and amount is 0, the message says amount must be at least 1. Keep order 12 and amount 100 as the sample beside this case. On the right write the name Amount 0 fails. An amount of zero means no payment. Do not turn it into a valid order. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Do not return 200 with error text. A validation failure should be 400. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Amount 0 fails. Keep the name Amount 0 fails tied to order 12 and amount 100 so the revision stays concrete.

This program shows Amount 0 fails with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java AmountZero.java run
public class AmountZero {
    public static void main(String[] args) {
        // concept-model rejects amount 0 even though the id 12 is present
        int amount = 0;
        String error = amount < 1 ? "amount must be >= 1" : "ok";
        System.out.println("order 12 " + error);
    }
}
```

**Expected output**

```output
order 12 amount must be >= 1
```

## 3. Error messages

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Error messages
subtitle: Like IRCTC showing a field error shown for order 12
nodes: Fail | List | Field
captions: one or more | errors | amount
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. | focus: 0
step: 2. List | Move to List and run the sample. When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list. | focus: 1
step: 3. Field | On the last node Field, check the boundary. Do not dump the whole object into the log with the list, because the body can hold sensitive data. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If the body for order 12 has amount 0, the list contains a message for amount, not for the id. Keep order 12 and amount 100 as the sample beside this case. Call this part Error messages. A field error says which field failed and why. A list can contain several fields. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A single generic invalid request leaves the client unsure which field to fix. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Error messages unfinished if you skip that line.

### 3.1 Field error list

:::steps
title: Field error list
subtitle: Like IRCTC and Field error list
nodes: Fail | List | Field
captions: one or more | errors | amount
pill: ok | focus
step: 1. Fail | Put order 12 and amount 100 on the node Fail. The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. | focus: 0
step: 2. List | Move to List and run the sample. When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list. | focus: 1
step: 3. Field | On the last node Field, check the boundary. Do not dump the whole object into the log with the list, because the body can hold sensitive data. | focus: 2
:::

A reviewer asks what Field error list changes for a single request. The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. You answer with the sample, not with a diagram full of arrows. When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Field error list. Then apply this break: Do not dump the whole object into the log with the list, because the body can hold sensitive data. Both checks belong in the spoken answer.

### 3.2 One message for the client

:::steps
title: One message for the client
subtitle: Like IRCTC and One message for the client
nodes: Code | Field | Text
captions: stable | amount | readable
pill: ok | focus
step: 1. Code | Put order 12 and amount 100 on the node Code. The client needs a stable code and a human line, not a stack trace. | focus: 0
step: 2. Field | Move to Field and run the sample. For order 12 with amount 0, the message should say the amount must be at least 1, not the class name. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Text | On the last node Text, check the boundary. If the message contains SQL or a folder path, that is a leak, not validation text. | focus: 2
:::

Learn the rule by executing it once. The client needs a stable code and a human line, not a stack trace. The execution is small on purpose: order 12, amount 100. For order 12 with amount 0, the message should say the amount must be at least 1, not the class name. Keep order 12 and amount 100 as the sample beside this case. After that execution, One message for the client is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the message contains SQL or a folder path, that is a leak, not validation text. If you describe only the green case, a reviewer will ask what One message for the client does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Nested objects and groups

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Nested objects and groups
subtitle: Like IRCTC showing a nested address checked for order 12
nodes: Outer | Valid | Inner
captions: order | mark both | address
pill: ok | focus
step: 1. Outer | Put order 12 and amount 100 on the node Outer. Nested means an object such as an address inside the order. Valid on the outside does not automatically run rules inside. | focus: 0
step: 2. Valid | Move to Valid and run the sample. Order 12 can have amount 100 correct while city is blank, and the city error appears only when the inner field is also Valid. | focus: 1
step: 3. Inner | On the last node Inner, check the boundary. Without the inner Valid you will think validation passed, and a blank city will be saved. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. On create for order 12, amount 100 is required. On update, maybe only the status changes and the amount is absent. On the right write the name Nested objects and groups. A nested object is validated only when that field is also marked Valid. Groups say which rules apply to this call. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you forget groups and run every rule on every call, an update without an amount fails. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Nested objects and groups.

### 4.1 Nested object

:::steps
title: Nested object
subtitle: Like IRCTC and Nested object
nodes: Outer | Valid | Inner
captions: order | mark both | address
pill: ok | focus
step: 1. Outer | Put order 12 and amount 100 on the node Outer. Nested means an object such as an address inside the order. Valid on the outside does not automatically run rules inside. | focus: 0
step: 2. Valid | Move to Valid and run the sample. Order 12 can have amount 100 correct while city is blank, and the city error appears only when the inner field is also Valid. | focus: 1
step: 3. Inner | On the last node Inner, check the boundary. Without the inner Valid you will think validation passed, and a blank city will be saved. | focus: 2
:::

Separate the word from the effect. The word is Nested object. The effect on the sample is next. Nested means an object such as an address inside the order. Valid on the outside does not automatically run rules inside. Order 12 can have amount 100 correct while city is blank, and the city error appears only when the inner field is also Valid. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Without the inner Valid you will think validation passed, and a blank city will be saved. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Nested object must handle.

### 4.2 Validate on create only

:::steps
title: Validate on create only
subtitle: Like IRCTC and Validate on create only
nodes: Group | Create | Update
captions: named set | amount required | amount optional
pill: ok | focus
step: 1. Group | Put order 12 and amount 100 on the node Group. A group is a set of rules. The create group requires amount, and the update group does not. | focus: 0
step: 2. Create | Move to Create and run the sample. Create for order 12 requires amount 100. An update changes only status and does not send amount again. | focus: 1
step: 3. Update | On the last node Update, check the boundary. The wrong group can fail an update that includes amount 100, or it can let a create pass without an amount. | focus: 2
:::

Hold the helper story to one order. A group is a set of rules. The create group requires amount, and the update group does not. Do the arithmetic or the status check out loud. Create for order 12 requires amount 100. An update changes only status and does not send amount again. That concrete line is the whole point of studying Validate on create only with amount 100.

Before you close the page, say the break without looking. The wrong group can fail an update that includes amount 100, or it can let a create pass without an amount. Then say the success sample again: order 12, amount 100, under the name Validate on create only. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: NotNull rejects a null reference Min is the lower bound of a. | NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1.
line: The rule runs when the controller parameter is marked Valid Without Valid,. | The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately.
line: The happy path is an amount inside the range 100 is a. | The happy path is an amount inside the range. 100 is a small clear example.
line: An amount of zero means no payment Do not turn it into. | An amount of zero means no payment. Do not turn it into a valid order.
line: The validator checks all fields and builds a list of errors It. | The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake.
line: The client needs a stable code and a human line, not a. | The client needs a stable code and a human line, not a stack trace.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Bean validation.** NotNull and Min means this in plain words. NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 passes Min 1, because 100 is greater than 1. If you cannot recompute that by hand, the definition is still foggy.
- **2. Amount rules.** Read this as a bug you want to prevent. The happy path is an amount inside the range. 100 is a small clear example. The safe walk uses order 12 and amount 100. Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000. That is Amount 100 passes with the numbers still visible, not a definition floating alone.
- **3. Error messages.** A reviewer asks what Field error list changes for a single request. The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. You answer with the sample, not with a diagram full of arrows. When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Nested objects and groups.** Separate the word from the effect. The word is Nested object. The effect on the sample is next. Nested means an object such as an address inside the order. Valid on the outside does not automatically run rules inside. Order 12 can have amount 100 correct while city is blank, and the city error appears only when the inner field is also Valid. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain NotNull and Min using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. Sample: Order 12 with amount 100 passes Min 1, because 100 is greater than 1.

1. Write the inputs: order id 12 and amount 100. The node Null holds that sample.
2. Apply the rule: NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1.
3. Compute the sample result: Order 12 with amount 100 passes Min 1, because 100 is greater than 1.
4. After that, write the boundary: Min 1 rejects amount 0, but NotNull does not, because 0 is not null.

**Edges:** Boundary: Min 1 rejects amount 0, but NotNull does not, because 0 is not null. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run When the rule runs. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately. Sample: The body for order 12 validates amount 100 first, and only then does the save method see it.

1. Write the inputs: order id 12 and amount 100. The node Request holds that sample.
2. Apply the rule: The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately.
3. Compute the sample result: The body for order 12 validates amount 100 first, and only then does the save method see it.
4. After that, write the boundary: A service method does not validate itself unless you call validation there too. Do not assume controller Valid covers every entry.

**Edges:** Boundary: A service method does not validate itself unless you call validation there too. Do not assume controller Valid covers every entry. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Amount 100 passes change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The happy path is an amount inside the range. 100 is a small clear example. Sample: Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000.

1. Write the inputs: order id 12 and amount 100. The node Input holds that sample.
2. Apply the rule: The happy path is an amount inside the range. 100 is a small clear example.
3. Compute the sample result: Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000.
4. After that, write the boundary: Being inside the range does not mean every business rule is done. A fraud check can still be separate.

**Edges:** Boundary: Being inside the range does not mean every business rule is done. A fraud check can still be separate. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Amount 0 fails by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: An amount of zero means no payment. Do not turn it into a valid order. Sample: When order id is 12 and amount is 0, the message says amount must be at least 1. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Zero holds that sample.
2. Apply the rule: An amount of zero means no payment. Do not turn it into a valid order.
3. Compute the sample result: When order id is 12 and amount is 0, the message says amount must be at least 1. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Do not return 200 with error text. A validation failure should be 400.

**Edges:** Boundary: Do not return 200 with error text. A validation failure should be 400. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Field error list, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. Sample: When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list.

1. Write the inputs: order id 12 and amount 100. The node Fail holds that sample.
2. Apply the rule: The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake.
3. Compute the sample result: When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list.
4. After that, write the boundary: Do not dump the whole object into the log with the list, because the body can hold sensitive data.

**Edges:** Boundary: Do not dump the whole object into the log with the list, because the body can hold sensitive data. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach One message for the client to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The client needs a stable code and a human line, not a stack trace. Sample: For order 12 with amount 0, the message should say the amount must be at least 1, not the class name. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Code holds that sample.
2. Apply the rule: The client needs a stable code and a human line, not a stack trace.
3. Compute the sample result: For order 12 with amount 0, the message should say the amount must be at least 1, not the class name. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: If the message contains SQL or a folder path, that is a leak, not validation text.

**Edges:** Boundary: If the message contains SQL or a folder path, that is a leak, not validation text. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Validation. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for IRCTC.

## Q&A

:::qa
What is Amount 100 passes, in one definition a fresher can repeat?
---
The happy path is an amount inside the range. 100 is a small clear example. The sample for this answer is order 12 with amount 100. Order 12 and amount 100 both pass: the id is positive and the amount sits between 1 and 100000. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Being inside the range does not mean every business rule is done. A fraud check can still be separate. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Amount 0 fails on order 12 with amount 100?
---
An amount of zero means no payment. Do not turn it into a valid order. The sample for this answer is order 12 with amount 100. When order id is 12 and amount is 0, the message says amount must be at least 1. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not return 200 with error text. A validation failure should be 400. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Field error list?
---
The validator checks all fields and builds a list of errors. It does not have to stop at the first mistake. The sample for this answer is order 12 with amount 100. When order 12 has amount 100 the list stays empty. Amount 0 puts one item in the list. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not dump the whole object into the log with the list, because the body can hold sensitive data. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for One message for the client?
---
The client needs a stable code and a human line, not a stack trace. The sample for this answer is order 12 with amount 100. For order 12 with amount 0, the message should say the amount must be at least 1, not the class name. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the message contains SQL or a folder path, that is a leak, not validation text. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining NotNull and Min?
---
NotNull rejects a null reference. Min is the lower bound of a number, such as amount at least 1. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 passes Min 1, because 100 is greater than 1. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Min 1 rejects amount 0, but NotNull does not, because 0 is not null. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for When the rule runs, and why those numbers?
---
The rule runs when the controller parameter is marked Valid. Without Valid, the method starts immediately. The sample for this answer is order 12 with amount 100. The body for order 12 validates amount 100 first, and only then does the save method see it. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A service method does not validate itself unless you call validation there too. Do not assume controller Valid covers every entry. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

