---
title: "Testing with JUnit, Mockito, MockMvc, and Testcontainers"
slug: testing
section: spring
description: "Learn JUnit, Mockito, MockMvc, and the Testcontainers idea by tracing order 12 and amount 100."
tags: [junit, mockito, mockmvc, testcontainers]
---

## Introduction

Testing with JUnit, Mockito, MockMvc, and Testcontainers is a rule you should be able to say out loud in a backend interview. A test is a small program that compares an expected result with the actual result. Different tools belong to different layers. A picture that helps: a parcel weight of 100 is checked first on a dummy scale, and later on the real machine. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: JUnit, Mockito, MockMvc, and The Testcontainers idea. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a stub alone does not catch a SQL bug. A query needs a real database. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. JUnit

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: JUnit
subtitle: Like Amazon showing an assertion passing for order 12
nodes: Arrange | Act | Assert
captions: setup | call | check
pill: ok | focus
step: 1. Arrange | Put order 12 and amount 100 on the node Arrange. A test method has three parts: arrange the data, act by calling, and assert by checking. | focus: 0
step: 2. Act | Move to Act and run the sample. Arrange order 12, ask for the amount in the act step, and assert that 100 came back. | focus: 1
step: 3. Assert | On the last node Assert, check the boundary. Five asserts in one test mix different bugs into one failure. Keep one behavior in one test. | focus: 2
:::

Learn the rule by executing it once. JUnit runs a test method. An assertion compares expected and actual and turns the test red on a mismatch. The execution is small on purpose: order 12, amount 100. The expected amount for order 12 is 100. When the actual amount is also 100, the test passes. After that execution, JUnit is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Without an assertion the test can stay green even when the method does nothing. If you describe only the green case, a reviewer will ask what JUnit does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 A test method

:::steps
title: A test method
subtitle: Like Amazon and A test method
nodes: Arrange | Act | Assert
captions: setup | call | check
pill: ok | focus
step: 1. Arrange | Put order 12 and amount 100 on the node Arrange. A test method has three parts: arrange the data, act by calling, and assert by checking. | focus: 0
step: 2. Act | Move to Act and run the sample. Arrange order 12, ask for the amount in the act step, and assert that 100 came back. | focus: 1
step: 3. Assert | On the last node Assert, check the boundary. Five asserts in one test mix different bugs into one failure. Keep one behavior in one test. | focus: 2
:::

A test method means this in plain words. A test method has three parts: arrange the data, act by calling, and assert by checking. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Arrange order 12, ask for the amount in the act step, and assert that 100 came back. If you cannot recompute that by hand, the definition is still foggy.

The boundary for A test method is the case people skip. Five asserts in one test mix different bugs into one failure. Keep one behavior in one test. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Assert equals

:::steps
title: Assert equals
subtitle: Like Amazon and Assert equals
nodes: Expected | Actual | Pass
captions: 100 | 100 | green
pill: ok | focus
step: 1. Expected | Put order 12 and amount 100 on the node Expected. Assert equals passes when both values are equal. Put the expected value first in the message. | focus: 0
step: 2. Actual | Move to Actual and run the sample. For order 12, expected 100 and actual 100 produce a pass. | focus: 1
step: 3. Pass | On the last node Pass, check the boundary. An assert that is always true, such as 1 equals 1, does not check amount 100. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. For order 12, expected 100 and actual 100 produce a pass. Call this part Assert equals. Assert equals passes when both values are equal. Put the expected value first in the message. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. An assert that is always true, such as 1 equals 1, does not check amount 100. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Assert equals unfinished if you skip that line.

## 2. Mockito

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Mockito
subtitle: Like Amazon showing a stub returning 100 for order 12
nodes: Fake | When | Return
captions: repo | id 12 | 100
pill: ok | focus
step: 1. Fake | Put order 12 and amount 100 on the node Fake. A stub means when this method runs with this argument, return this fixed value. | focus: 0
step: 2. When | Move to When and run the sample. The stub returns amount 100 for id 12, so the test for order 12 passes. | focus: 1
step: 3. Return | On the last node Return, check the boundary. A very loose argument matcher will also return 100 for id 99, and the test will lie. | focus: 2
:::

Hold the helper story to one order. Mockito builds a fake collaborator. A stub returns a fixed answer. Verify checks whether a method was called. Do the arithmetic or the status check out loud. The stub returns amount 100 for order 12, the test passes, and no database call happens. That concrete line is the whole point of studying Mockito with amount 100.

Before you close the page, say the break without looking. A stub that returns anything, with no verify, hides a call to the wrong method. Then say the success sample again: order 12, amount 100, under the name Mockito. If either sentence is missing, the revision is not done. Keep the name Mockito tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Stub a repository

:::steps
title: Stub a repository
subtitle: Like Amazon and Stub a repository
nodes: Fake | When | Return
captions: repo | id 12 | 100
pill: ok | focus
step: 1. Fake | Put order 12 and amount 100 on the node Fake. A stub means when this method runs with this argument, return this fixed value. | focus: 0
step: 2. When | Move to When and run the sample. The stub returns amount 100 for id 12, so the test for order 12 passes. | focus: 1
step: 3. Return | On the last node Return, check the boundary. A very loose argument matcher will also return 100 for id 99, and the test will lie. | focus: 2
:::

Read this as a bug you want to prevent. A stub means when this method runs with this argument, return this fixed value. The safe walk uses order 12 and amount 100. The stub returns amount 100 for id 12, so the test for order 12 passes. That is Stub a repository with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A very loose argument matcher will also return 100 for id 99, and the test will lie. Keep amount 100 as the good input for Stub a repository, then show the input that must not follow the same branch. That pair is the answer.

This program shows Stub a repository with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java StubReturn.java run
public class StubReturn {
    public static void main(String[] args) {
        // concept-model of a stub that returns amount 100 for order 12
        int stubbed = 100;
        int actual = stubbed;
        System.out.println(actual == 100 ? "pass order 12" : "fail order 12");
    }
}
```

**Expected output**

```output
pass order 12
```

### 2.2 Verify a call

:::steps
title: Verify a call
subtitle: Like Amazon and Verify a call
nodes: Call | Verify | Times
captions: save once | check | 1
pill: ok | focus
step: 1. Call | Put order 12 and amount 100 on the node Call. Verify checks how many times a collaborator method ran. | focus: 0
step: 2. Verify | Move to Verify and run the sample. Saving order 12 with amount 100 should happen once, not twice. | focus: 1
step: 3. Times | On the last node Times, check the boundary. Without verify, a stub only returns a value. You will not know whether save ran. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Saving order 12 with amount 100 should happen once, not twice. On the right write the name Verify a call. Verify checks how many times a collaborator method ran. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Without verify, a stub only returns a value. You will not know whether save ran. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Verify a call.

## 3. MockMvc

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: MockMvc
subtitle: Like Amazon showing HTTP 200 for order 12
nodes: Request | Controller | Result
captions: GET /orders/12 | method | mvc result
pill: ok | focus
step: 1. Request | Put order 12 and amount 100 on the node Request. Perform builds the request and takes it to the controller without opening a socket. | focus: 0
step: 2. Controller | Move to Controller and run the sample. GET /orders/12 reaches the handler for order 12 where amount 100 is ready. | focus: 1
step: 3. Result | On the last node Result, check the boundary. Calling a real port 8080 is not MockMvc. That is a different integration test. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. GET for order 12 expects status 200 and body amount 100. Call this part MockMvc. MockMvc sends an HTTP request to the controller without starting a server, and it asserts status and body. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Checking only the status and skipping the body can leave a green test when the amount is 0. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave MockMvc unfinished if you skip that line.

### 3.1 Perform a GET

:::steps
title: Perform a GET
subtitle: Like Amazon and Perform a GET
nodes: Request | Controller | Result
captions: GET /orders/12 | method | mvc result
pill: ok | focus
step: 1. Request | Put order 12 and amount 100 on the node Request. Perform builds the request and takes it to the controller without opening a socket. | focus: 0
step: 2. Controller | Move to Controller and run the sample. GET /orders/12 reaches the handler for order 12 where amount 100 is ready. | focus: 1
step: 3. Result | On the last node Result, check the boundary. Calling a real port 8080 is not MockMvc. That is a different integration test. | focus: 2
:::

A reviewer asks what Perform a GET changes for a single request. Perform builds the request and takes it to the controller without opening a socket. You answer with the sample, not with a diagram full of arrows. GET /orders/12 reaches the handler for order 12 where amount 100 is ready. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Perform a GET. Then apply this break: Calling a real port 8080 is not MockMvc. That is a different integration test. Both checks belong in the spoken answer. Keep the name Perform a GET tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Status and body

:::steps
title: Status and body
subtitle: Like Amazon and Status and body
nodes: Status | Body | Pass
captions: 200 | 100 | both
pill: ok | focus
step: 1. Status | Put order 12 and amount 100 on the node Status. Assert both the status and the body. One without the other is incomplete. | focus: 0
step: 2. Body | Move to Body and run the sample. When status 200 and body amount 100 both match, the test passes. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Pass | On the last node Pass, check the boundary. Do not write a pass for 200 and body 0. That paints a bug green. | focus: 2
:::

Learn the rule by executing it once. Assert both the status and the body. One without the other is incomplete. The execution is small on purpose: order 12, amount 100. When status 200 and body amount 100 both match, the test passes. Keep order 12 and amount 100 as the sample beside this case. After that execution, Status and body is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Do not write a pass for 200 and body 0. That paints a bug green. If you describe only the green case, a reviewer will ask what Status and body does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows Status and body with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java StatusAssert.java run
public class StatusAssert {
    public static void main(String[] args) {
        // concept-model asserts status 200 and body amount 100
        int status = 200;
        int body = 100;
        boolean pass = status == 200 && body == 100;
        System.out.println(pass ? "pass status 200 amount 100" : "fail");
    }
}
```

**Expected output**

```output
pass status 200 amount 100
```

## 4. The Testcontainers idea

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: The Testcontainers idea
subtitle: Like Amazon showing order 12 running on a real database
nodes: Image | Port | Query
captions: db image | random | real sql
pill: ok | focus
step: 1. Image | Put order 12 and amount 100 on the node Image. A real database means the same engine production uses, with only a small data set. | focus: 0
step: 2. Port | Move to Port and run the sample. Insert order 12 with amount 100 and run the same select the app runs. | focus: 1
step: 3. Query | On the last node Query, check the boundary. A query that passes on H2 can fail on the production engine, so match the engine. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The query for order 12 and amount 100 runs on that container, not on a fake in-memory grammar. On the right write the name The Testcontainers idea. Testcontainers starts a real database container during the test and removes it afterwards. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Without Docker this test will skip or fail. The CI machine needs Docker. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The Testcontainers idea. Keep the name The Testcontainers idea tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 A real database

:::steps
title: A real database
subtitle: Like Amazon and A real database
nodes: Image | Port | Query
captions: db image | random | real sql
pill: ok | focus
step: 1. Image | Put order 12 and amount 100 on the node Image. A real database means the same engine production uses, with only a small data set. | focus: 0
step: 2. Port | Move to Port and run the sample. Insert order 12 with amount 100 and run the same select the app runs. | focus: 1
step: 3. Query | On the last node Query, check the boundary. A query that passes on H2 can fail on the production engine, so match the engine. | focus: 2
:::

Separate the word from the effect. The word is A real database. The effect on the sample is next. A real database means the same engine production uses, with only a small data set. Insert order 12 with amount 100 and run the same select the app runs. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. A query that passes on H2 can fail on the production engine, so match the engine. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that A real database must handle.

### 4.2 A fake is not enough for SQL

:::steps
title: A fake is not enough for SQL
subtitle: Like Amazon and A fake is not enough for SQL
nodes: Stub | Sql | Miss
captions: returns 100 | never runs | bug hidden
pill: ok | focus
step: 1. Stub | Put order 12 and amount 100 on the node Stub. A repository stub never runs SQL. A wrong column name stays green inside a stub. | focus: 0
step: 2. Sql | Move to Sql and run the sample. The stub returns amount 100 for order 12 whether the column is amount or amt. The container query fails on amt. | focus: 1
step: 3. Miss | On the last node Miss, check the boundary. Do not start a container for every test. Use it for SQL tests, and keep the rest on stubs so the suite stays fast. | focus: 2
:::

Hold the helper story to one order. A repository stub never runs SQL. A wrong column name stays green inside a stub. Do the arithmetic or the status check out loud. The stub returns amount 100 for order 12 whether the column is amount or amt. The container query fails on amt. That concrete line is the whole point of studying A fake is not enough for SQL with amount 100.

Before you close the page, say the break without looking. Do not start a container for every test. Use it for SQL tests, and keep the rest on stubs so the suite stays fast. Then say the success sample again: order 12, amount 100, under the name A fake is not enough for SQL. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A test method has three parts: arrange the data, act by calling,. | A test method has three parts: arrange the data, act by calling, and assert by checking.
line: Assert equals passes when both values are equal Put the expected value. | Assert equals passes when both values are equal. Put the expected value first in the message.
line: A stub means when this method runs with this argument, return this. | A stub means when this method runs with this argument, return this fixed value.
line: Verify checks how many times a collaborator method ran. | Verify checks how many times a collaborator method ran.
line: Perform builds the request and takes it to the controller without opening. | Perform builds the request and takes it to the controller without opening a socket.
line: Assert both the status and the body One without the other is. | Assert both the status and the body. One without the other is incomplete.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. JUnit.** A test method means this in plain words. A test method has three parts: arrange the data, act by calling, and assert by checking. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Arrange order 12, ask for the amount in the act step, and assert that 100 came back. If you cannot recompute that by hand, the definition is still foggy.
- **2. Mockito.** Read this as a bug you want to prevent. A stub means when this method runs with this argument, return this fixed value. The safe walk uses order 12 and amount 100. The stub returns amount 100 for id 12, so the test for order 12 passes. That is Stub a repository with the numbers still visible, not a definition floating alone.
- **3. MockMvc.** A reviewer asks what Perform a GET changes for a single request. Perform builds the request and takes it to the controller without opening a socket. You answer with the sample, not with a diagram full of arrows. GET /orders/12 reaches the handler for order 12 where amount 100 is ready. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. The Testcontainers idea.** Separate the word from the effect. The word is A real database. The effect on the sample is next. A real database means the same engine production uses, with only a small data set. Insert order 12 with amount 100 and run the same select the app runs. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain A test method using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A test method has three parts: arrange the data, act by calling, and assert by checking. Sample: Arrange order 12, ask for the amount in the act step, and assert that 100 came back.

1. Write the inputs: order id 12 and amount 100. The node Arrange holds that sample.
2. Apply the rule: A test method has three parts: arrange the data, act by calling, and assert by checking.
3. Compute the sample result: Arrange order 12, ask for the amount in the act step, and assert that 100 came back.
4. After that, write the boundary: Five asserts in one test mix different bugs into one failure. Keep one behavior in one test.

**Edges:** Boundary: Five asserts in one test mix different bugs into one failure. Keep one behavior in one test. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Assert equals. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Assert equals passes when both values are equal. Put the expected value first in the message. Sample: For order 12, expected 100 and actual 100 produce a pass.

1. Write the inputs: order id 12 and amount 100. The node Expected holds that sample.
2. Apply the rule: Assert equals passes when both values are equal. Put the expected value first in the message.
3. Compute the sample result: For order 12, expected 100 and actual 100 produce a pass.
4. After that, write the boundary: An assert that is always true, such as 1 equals 1, does not check amount 100.

**Edges:** Boundary: An assert that is always true, such as 1 equals 1, does not check amount 100. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Stub a repository change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A stub means when this method runs with this argument, return this fixed value. Sample: The stub returns amount 100 for id 12, so the test for order 12 passes.

1. Write the inputs: order id 12 and amount 100. The node Fake holds that sample.
2. Apply the rule: A stub means when this method runs with this argument, return this fixed value.
3. Compute the sample result: The stub returns amount 100 for id 12, so the test for order 12 passes.
4. After that, write the boundary: A very loose argument matcher will also return 100 for id 99, and the test will lie.

**Edges:** Boundary: A very loose argument matcher will also return 100 for id 99, and the test will lie. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Verify a call by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Verify checks how many times a collaborator method ran. Sample: Saving order 12 with amount 100 should happen once, not twice.

1. Write the inputs: order id 12 and amount 100. The node Call holds that sample.
2. Apply the rule: Verify checks how many times a collaborator method ran.
3. Compute the sample result: Saving order 12 with amount 100 should happen once, not twice.
4. After that, write the boundary: Without verify, a stub only returns a value. You will not know whether save ran.

**Edges:** Boundary: Without verify, a stub only returns a value. You will not know whether save ran. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Perform a GET, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Perform builds the request and takes it to the controller without opening a socket. Sample: GET /orders/12 reaches the handler for order 12 where amount 100 is ready.

1. Write the inputs: order id 12 and amount 100. The node Request holds that sample.
2. Apply the rule: Perform builds the request and takes it to the controller without opening a socket.
3. Compute the sample result: GET /orders/12 reaches the handler for order 12 where amount 100 is ready.
4. After that, write the boundary: Calling a real port 8080 is not MockMvc. That is a different integration test.

**Edges:** Boundary: Calling a real port 8080 is not MockMvc. That is a different integration test. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Status and body to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Assert both the status and the body. One without the other is incomplete. Sample: When status 200 and body amount 100 both match, the test passes. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Status holds that sample.
2. Apply the rule: Assert both the status and the body. One without the other is incomplete.
3. Compute the sample result: When status 200 and body amount 100 both match, the test passes. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Do not write a pass for 200 and body 0. That paints a bug green.

**Edges:** Boundary: Do not write a pass for 200 and body 0. That paints a bug green. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Testing with JUnit, Mockito, MockMvc, and Testcontainers. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Amazon.

## Q&A

:::qa
What is Stub a repository, in one definition a fresher can repeat?
---
A stub means when this method runs with this argument, return this fixed value. The sample for this answer is order 12 with amount 100. The stub returns amount 100 for id 12, so the test for order 12 passes. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A very loose argument matcher will also return 100 for id 99, and the test will lie. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Verify a call on order 12 with amount 100?
---
Verify checks how many times a collaborator method ran. The sample for this answer is order 12 with amount 100. Saving order 12 with amount 100 should happen once, not twice. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Without verify, a stub only returns a value. You will not know whether save ran. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Perform a GET?
---
Perform builds the request and takes it to the controller without opening a socket. The sample for this answer is order 12 with amount 100. GET /orders/12 reaches the handler for order 12 where amount 100 is ready. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Calling a real port 8080 is not MockMvc. That is a different integration test. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Status and body?
---
Assert both the status and the body. One without the other is incomplete. The sample for this answer is order 12 with amount 100. When status 200 and body amount 100 both match, the test passes. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not write a pass for 200 and body 0. That paints a bug green. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining A test method?
---
A test method has three parts: arrange the data, act by calling, and assert by checking. The sample for this answer is order 12 with amount 100. Arrange order 12, ask for the amount in the act step, and assert that 100 came back. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Five asserts in one test mix different bugs into one failure. Keep one behavior in one test. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Assert equals, and why those numbers?
---
Assert equals passes when both values are equal. Put the expected value first in the message. The sample for this answer is order 12 with amount 100. For order 12, expected 100 and actual 100 produce a pass. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An assert that is always true, such as 1 equals 1, does not check amount 100. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

