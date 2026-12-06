---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "Two results are stored and printed in a fixed order. There is no thread and no race."
tags: [parallel, order, junit]
---

## Introduction

Parallel means several tests run at the same time so the suite is faster. A race means two threads write one thing together and the order changes every run. There is no race on this page. ParallelJoin stores two strings, checkout passed and search passed, then prints them as 1 and 2 in a fixed order, and ends with joined checkout passed then search passed. ParallelFixed prints search then checkout from an array and says order fixed. Both are concept models. There is no Thread.start. There is no live Uber ride. These are classroom results.

A fresher turns parallel on and thinks the suite is fast, and does not look at flaky tests. A shared cart, a shared coupon, and a static field all break in parallel. Two rides in an app like Uber should not share one driver object. Make tests independent first, then turn parallel on. Here you show a parallel result without a race, so the output matches. Real threads are out of this course because stdout order is not guaranteed. Store, then print. That is the join.

## 1. Store then print

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Store then print
subtitle: Like Uber showing two results
nodes: First | Second | Line | Same
captions: checkout | search | joined | always
pill: ok | focus
step: 1. First | 1 checkout passed. | focus: 0
step: 2. Second | 2 search passed. | focus: 1
step: 3. Line | joined, then, is one line. | focus: 2
step: 4. Same | Every run has this order. | focus: 3
:::

### 1.1 The join

:::steps
title: The join
subtitle: Like Uber and The join
nodes: First | Second | Line | Same
captions: checkout | search | joined | always
pill: ok | focus
step: 1. First | 1 checkout passed. | focus: 0
step: 2. Second | 2 search passed. | focus: 1
step: 3. Line | joined, then, is one line. | focus: 2
step: 4. Same | Every run has this order. | focus: 3
:::

ParallelJoin builds both strings first, then prints. No second thread writes during the print. So 1 is always checkout and 2 is always search. The joined line connects them with then, not with a pipe, so reading stays direct. Two checks like Uber, checkout and search, are a classroom. You can think of them together. The print is not together. The store is together, then one thread prints. That is the model. In real parallel the print can mix. You do not do that here.

If you write System.out from two threads, search might arrive first or checkout might. The expected file will not match. The course wants an exact output. That is why a race is out. An Uber log is also hard when the lines mix. In the classroom you learn a fixed order. The comment is concept-model. There is no Thread import. You can read the code and see. No start. No sleep. Two assignments, three printlns.

Two results are stored first, then printed in a fixed order. There is no thread and no race.

```java ParallelJoin.java run
public class ParallelJoin {
    public static void main(String[] args) {
        // concept-model
        String first = "checkout passed";
        String second = "search passed";
        System.out.println("1 " + first);
        System.out.println("2 " + second);
        System.out.println("joined checkout passed then search passed");
    }
}
```

**Expected output**

```output
1 checkout passed
2 search passed
joined checkout passed then search passed
```

### 1.2 The array

:::steps
title: The array
subtitle: Like Uber and The array
nodes: Zero | One | Word | Lock
captions: search | checkout | fixed | index
pill: ok | focus
step: 1. Zero | Index 0 is search passed. | focus: 0
step: 2. One | Index 1 is checkout passed. | focus: 1
step: 3. Word | order fixed is the last line. | focus: 2
step: 4. Lock | Do not change the index. | focus: 3
:::

ParallelFixed prints the array at 0 then 1. search is always first, checkout after. order fixed says this was not a race. You can keep two Uber service results in an array and read them from one place. No concurrent write. Only a read. That is a small form of the safe pattern. Real code needs a concurrent list when there are real threads. There are no threads here, so a normal array is enough. Do not write a concurrent class as a lie. Simple is the truth.

Swap the index and the output changes. The sample stays locked. A new class can use a different order and a new expected result. There is no real Uber timing. You know 0 and 1. The benefit of parallel is speed. You are not measuring speed here. You are measuring order. Speed comes when you run threads in a project and they are not flaky. Independence first. Then parallel. Then speed. The reverse is flaky.

Two results sit in an array. The print is always search then checkout. There is no race.

```java ParallelFixed.java run
public class ParallelFixed {
    public static void main(String[] args) {
        // concept-model
        String[] results = {"search passed", "checkout passed"};
        System.out.println(results[0]);
        System.out.println(results[1]);
        System.out.println("order fixed");
    }
}
```

**Expected output**

```output
search passed
checkout passed
order fixed
```

## 2. What you do not share

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What you do not share
subtitle: Like Uber showing cart, coupon, field
nodes: Cart | Static | Coupon | Own
captions: no | no | no | yes
pill: ok | focus
step: 1. Cart | Two tests do not share a cart. | focus: 0
step: 2. Static | A static counter is a risk. | focus: 1
step: 3. Coupon | One coupon is not for two tests. | focus: 2
step: 4. Own | Each test has its own data. | focus: 3
:::

### 2.1 Three things

:::steps
title: Three things
subtitle: Like Uber and Three things
nodes: Cart | Static | Coupon | Own
captions: no | no | no | yes
pill: ok | focus
step: 1. Cart | Two tests do not share a cart. | focus: 0
step: 2. Static | A static counter is a risk. | focus: 1
step: 3. Coupon | One coupon is not for two tests. | focus: 2
step: 4. Own | Each test has its own data. | focus: 3
:::

In parallel a shared cart means sometimes checkout removes the item first and sometimes search does. The result changes. Do not share a driver object for an Uber ride. Each test brings its own ride id. The static int sends in the Mockito chapter lives inside one test, not between two tests. If two tests change one static, parallel is flaky. Coupon SAVE10 was an earlier chapter. In parallel it fails faster. A fresh code per test. Those are the three rules.

Data-driven rows do not share either. Each row has its own expected result. Parallel can run those rows on separate threads when they do not share. The Zomato loop and the Uber join are the same rule. Make the rows independent first, then think of them as parallel. Here we do not run them in parallel. We join the result in a fixed order. The thought is separate from the run. Both are true. The run does not race. The thought says: in a real run, do not share.

### 2.2 The runner setting

:::steps
title: The runner setting
subtitle: Like Uber and The runner setting
nodes: Off | On | Class | Method
captions: safe | later | maybe | care
pill: ok | focus
step: 1. Off | Parallel stays off at first. | focus: 0
step: 2. On | Turn it on when tests are independent. | focus: 1
step: 3. Class | Class level can give a separate object. | focus: 2
step: 4. Method | Method level is faster and breaks more sharing. | focus: 3
:::

JUnit parallel mode sits at class or method level. Method level can give each test method its own thread. Faster, and more risk. Class level is one class, one thread. A suite like Uber might try class level first. You claim no config of theirs. You know a static field will break at method level. This page does not print the mode. Write in the notebook: parallel off until independent. Then on. The config file comes later. The rule is now.

TestNG also has a parallel attribute. The next chapter has groups, not threads. You can keep an Uber checkout in a smoke group. Parallel and group are different. Group is which tests. Parallel is how many threads. Turn both on together only when there is no share. Understand the group first, then the threads. On this page the thread count is zero. The group comes later. The order is fixed. That is the sample for now.

## 3. Report order

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Report order
subtitle: Like Uber showing always the same
nodes: Ci | Diff | Read | Trust
captions: same | noise | easy | model
pill: ok | focus
step: 1. Ci | CI wants the same lines. | focus: 0
step: 2. Diff | A moving order makes the diff noisy. | focus: 1
step: 3. Read | Reading stays direct. | focus: 2
step: 4. Trust | The model does not race. | focus: 3
:::

### 3.1 Why fixed

:::steps
title: Why fixed
subtitle: Like Uber and Why fixed
nodes: Ci | Diff | Read | Trust
captions: same | noise | easy | model
pill: ok | focus
step: 1. Ci | CI wants the same lines. | focus: 0
step: 2. Diff | A moving order makes the diff noisy. | focus: 1
step: 3. Read | Reading stays direct. | focus: 2
step: 4. Trust | The model does not race. | focus: 3
:::

If the order changes every run, you will think the test is flaky when only the print mixed. That happens in logs like Uber. You do not do it in the classroom. A fixed order makes the diff red only on a real fail. The joined line in ParallelJoin is fixed too. The then order is checkout then search, different from the array. The two programs show different orders so you see that you choose the order, not a race. Choose it and lock it. Write the expected result.

Printing after a sort is also fixed. Sort by name: checkout then search, alphabet. The sample join is not alphabet. It is the assignment order. ParallelFixed has search first because the array is built that way. Write the reason. Uber should know why the report is in this order. Without a reason someone will add a sort and the expected result will break. Write why this order in a comment. The model comment is concept-model. You write the why in the notebook.

### 3.2 What you do not do

:::steps
title: What you do not do
subtitle: Like Uber and What you do not do
nodes: Sleep | Thread | Random | Time
captions: no | no | no | no
pill: ok | focus
step: 1. Sleep | Sleep does not make order. | focus: 0
step: 2. Thread | No thread start. | focus: 1
step: 3. Random | No random order. | focus: 2
step: 4. Time | No time in the print. | focus: 3
:::

Making order with sleep is still a race, a slow one. It will work sometimes and not others. Sleep is not the fix for parallel in tests like Uber. Fresh data is the fix. Do not add sleep. Random nextInt will change the order every run. That is out. If you print the current time, the output will not match. That is out. Only strings. Only a fixed index. That is what is allowed. The assignment is the same.

If you truly want to show two threads, do it outside this course and assert after a sort, not against raw stdout. Here we match raw stdout. That is why there are no threads. An Uber interview can hear this. Say: I can explain parallel, and this sample joins in a fixed order so the lesson output stays stable. Both the truth and the sample are there.

## 4. What you say

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What you say
subtitle: Like Uber showing a fixed join
nodes: Idea | Risk | Sample | No
captions: fast | share | order | thread
pill: ok | focus
step: 1. Idea | Parallel makes the suite faster. | focus: 0
step: 2. Risk | Share makes it flaky. | focus: 1
step: 3. Sample | The sample is a fixed-order join. | focus: 2
step: 4. No | No thread was started. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Uber and One minute
nodes: Idea | Risk | Sample | No
captions: fast | share | order | thread
pill: ok | focus
step: 1. Idea | Parallel makes the suite faster. | focus: 0
step: 2. Risk | Share makes it flaky. | focus: 1
step: 3. Sample | The sample is a fixed-order join. | focus: 2
step: 4. No | No thread was started. | focus: 3
:::

One minute: parallel runs tests together for speed. A shared cart, static fields, and one coupon make it flaky. This lesson stores two results and prints them in a fixed order. checkout then search on one sample, search then checkout on the other. You did not start a thread. Uber is the story. Then show the joined line from ParallelJoin. That is enough. Do not teach order with Thread.sleep.

Assignment: a new class that keeps three results in an array and always prints login, search, checkout, then joined login then search then checkout. concept-model. No thread, no sleep, and no random. Do not edit ParallelJoin.java. Do not write an Uber ride id. Four lines. Write why in a comment on the order so nobody adds a quiet sort later.

### 4.2 Groups next

:::steps
title: Groups next
subtitle: Like Uber and Groups next
nodes: Smoke | Night | Order | Still
captions: login | search | priority | no thread
pill: ok | focus
step: 1. Smoke | smoke will run login. | focus: 0
step: 2. Night | nightly will run search. | focus: 1
step: 3. Order | priority 0, 1, and 2 will show. | focus: 2
step: 4. Still | Still no threads. | focus: 3
:::

The TestNG chapter will show groups and priority. smoke login pass. nightly search pass. priority 0 login, 1 search, 2 logout. That is a concept model too. It is separate from parallel. An Uber checkout can sit in smoke. You choose the group before the speed. Group is which. Parallel is how many. This page kept how many at zero and showed the order. The next page will show which. Read both and the config will make sense.

Remember: store then print. No thread. No shared cart. A fixed order with a reason. Uber is the story, not a live ride. There are two programs and two orders, and both are stable. You can explain a race without running a race. That is the point of this chapter. The output matches every run. The idea is also clear: speed comes only when nothing is shared.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I store the two results, then I print them in a fixed order. | Store, then print in a fixed order.
line: There is no thread and no race in this sample. | No thread and no race.
line: A shared cart makes parallel flaky. | A shared cart makes parallel flaky.
line: I do not use sleep to force an order. | No sleep to force order.
line: Checkout then search is one locked order. | One locked order is checkout then search.
line: I can explain a race without running one. | Explain a race without running one.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Store then print.** ParallelJoin builds both strings first, then prints. No second thread writes during the print. So 1 is always checkout and 2 is always search. The joined line connects them with then, not with a pipe, so reading stays direct. Two checks like Uber, checkout and search, are a classroom. You can think of them together. The print is not together. The store is together, then one thread prints. That is the model. In real parallel the print can mix. You do not do that here.
- **2. What you do not share.** In parallel a shared cart means sometimes checkout removes the item first and sometimes search does. The result changes. Do not share a driver object for an Uber ride. Each test brings its own ride id. The static int sends in the Mockito chapter lives inside one test, not between two tests. If two tests change one static, parallel is flaky. Coupon SAVE10 was an earlier chapter. In parallel it fails faster. A fresh code per test. Those are the three rules.
- **3. Report order.** If the order changes every run, you will think the test is flaky when only the print mixed. That happens in logs like Uber. You do not do it in the classroom. A fixed order makes the diff red only on a real fail. The joined line in ParallelJoin is fixed too. The then order is checkout then search, different from the array. The two programs show different orders so you see that you choose the order, not a race. Choose it and lock it. Write the expected result.
- **4. What you say.** One minute: parallel runs tests together for speed. A shared cart, static fields, and one coupon make it flaky. This lesson stores two results and prints them in a fixed order. checkout then search on one sample, search then checkout on the other. You did not start a thread. Uber is the story. Then show the joined line from ParallelJoin. That is enough. Do not teach order with Thread.sleep.

## Practice Questions

1. What does ParallelJoin print?

:::answer
**Answer:** 1 checkout passed, 2 search passed, and joined checkout passed then search passed.

1. Store first, then print.
2. No thread starts.
3. Every run has this order.
4. This is not a live Uber ride.

**Edges:** then is used instead of a pipe.
:::

2. Why is there no race here?

:::answer
**Answer:** Two threads would change stdout order every run. The course wants an exact output.

1. Sleep is still a race.
2. Random is out.
3. Printing the time is out.
4. A fixed index is allowed.

**Edges:** Real threads belong outside this course, with a sort.
:::

3. When does parallel become flaky?

:::answer
**Answer:** A shared cart, a static field, or one coupon. Fresh data is the fix.

1. Each test has its own ride id.
2. Independence first, then parallel.
3. Speed is last.
4. The static sends counter is not between two tests.

**Edges:** Method level is more risk.
:::

4. Why do the two programs use different orders?

:::answer
**Answer:** So you see that you choose the order. The join is checkout then search. The array is search then checkout.

1. Write the reason.
2. A sort without a reason breaks the expected result.
3. Both are stable.
4. Do not change the index in the sample.

**Edges:** Choose it and lock it.
:::

5. What is the difference between class level and method level?

:::answer
**Answer:** Class is one thread per class. Method is one thread per test. Method is faster and breaks more sharing.

1. There is no claim about a config.
2. Notebook: off until independent.
3. Group is a different question.
4. The thread count on this page is zero.

**Edges:** A static field will break at method level.
:::

6. What is the order of the joined line?

:::answer
**Answer:** checkout passed then search passed.

1. The array order is search then checkout.
2. Both are fixed.
3. then is easy to read.
4. A race would mix them.

**Edges:** The expected file uses this order.
:::

## Assignment

New class: three results, login, search, and checkout, always in that order, then joined login then search then checkout. concept-model. No thread, sleep, or random. Do not edit ParallelJoin.java. No Uber ride id. In a comment, why this order. Four lines.

## Q&A

:::qa
What is the difference between parallel and a race?
---
Parallel is many tests at once, for speed. A race is two writers changing order every run. There is no race on this page.

Store then print. No Thread.start. Uber is the story. The output is fixed.
:::

:::qa
Why not write stdout from two threads?
---
The order will not match. The course wants exact lines. Building order with sleep is still a race.

A real demo belongs outside this course, with an assert after a sort. Here the stdout is raw.
:::

:::qa
How does parallel become flaky?
---
A shared cart, a static field, one coupon. A fresh ride id and a fresh code are the fixes.

Make them independent first, then parallel, then speed. The reverse is flaky.
:::

:::qa
Why do the two samples use different orders?
---
You choose the order. A race does not. The join is checkout then search. The array is search then checkout. Both are locked.

Write the reason. Without a reason someone will add a sort.
:::

:::qa
Why is method-level parallel more dangerous?
---
Each method is its own thread. A static field breaks immediately. Class level is one class one thread, a bit less risk.

No config claim. The rule is off until independent.
:::

:::qa
Why are group and parallel different?
---
Group is which tests. Parallel is how many threads. Turn both on only when there is no share.

On this page the thread count is zero. The next chapter has groups, not threads.
:::

