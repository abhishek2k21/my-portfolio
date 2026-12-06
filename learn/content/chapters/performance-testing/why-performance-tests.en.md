---
title: "Why Performance Tests Exist"
slug: why-performance-tests
section: performance-testing
code: none
description: "A correct answer for one user is not enough. Load, stress, soak, and spike are different questions. 50 users and a p95 of 800 ms are lesson assumptions, not Flipkart traffic."
tags: [performance, load, stress]
---

## Introduction

A functional test asks whether one user gets the right checkout page. A performance test asks what the system does when many scripted users arrive together. A virtual user is a script, not a person. A load test keeps the user count steady. A stress test goes past that count until something breaks. A soak runs long so a leak can show. A spike is a sudden jump. On this page, 50 users and a p95 of 800 ms are lesson assumptions. This is not live Flipkart traffic. JMeter and k6 do not start here.

p95 means 95 percent of the samples finished at this time or under it. If p95 is 800 ms, you do not say every user waited 800 ms. You say that in the lesson table, 95 percent of the samples finished within 800 ms. A fresher treats one correct click as speed. One click is not speed. Speed shows when the count grows. A site like Flipkart would face this question on an ordinary day. You claim no figure of theirs. You read a classroom number and you label it.

## 1. Four kinds

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Four kinds
subtitle: Like Flipkart showing load, stress, soak, spike
nodes: Load | Stress | Steady | Break
captions: 50 | past | hold | watch
pill: ok | focus
step: 1. Load | 50 users stay steady. | focus: 0
step: 2. Stress | The count goes past the limit. | focus: 1
step: 3. Steady | Load is not there to break the system. | focus: 2
step: 4. Break | Stress looks for where it broke. | focus: 3
:::

### 1.1 Load and stress

:::steps
title: Load and stress
subtitle: Like Flipkart and Load and stress
nodes: Load | Stress | Steady | Break
captions: 50 | past | hold | watch
pill: ok | focus
step: 1. Load | 50 users stay steady. | focus: 0
step: 2. Stress | The count goes past the limit. | focus: 1
step: 3. Steady | Load is not there to break the system. | focus: 2
step: 4. Break | Stress looks for where it broke. | focus: 3
:::

The aim of a load test is to see whether the system still does its job at a chosen count. In this lesson that count is 50. That is not a Flipkart peak. You keep 50 steady. You do not jump to 500. Stress is different. Stress walks past the limit on purpose so you can see what broke first: an error, a timeout, or a very slow reply. Do not give both the same name. In an interview, say load holds a count and stress walks past it. Always label the number as an assumption.

A fresher turns stress into the everyday test. The everyday test should be load, small and repeatable. Stress happens only sometimes, when you are looking for the limit. A sale day at a shop like Flipkart can feel like stress. You do not know how their day works, so you tell a story, not a fact. In the classroom, 50 is load and anything above that is stress. The tool does not start. You read a plan file. The output is an example, not a measured result.

### 1.2 Soak and spike

:::steps
title: Soak and spike
subtitle: Like Flipkart and Soak and spike
nodes: Soak | Spike | Leak | Jump
captions: long | sudden | slow | fast
pill: ok | focus
step: 1. Soak | A long run shows a leak. | focus: 0
step: 2. Spike | A sudden jump is a different question. | focus: 1
step: 3. Leak | At the start everything looks fine. | focus: 2
step: 4. Jump | A spike hides inside an average. | focus: 3
:::

A soak test runs long so you can catch a bug that does not show in the first minute. Memory can grow slowly. A connection pool can empty slowly. In this lesson you only read the idea. You do not run it for hours. A spike asks a different question. What happens if users jump from 5 to 200 at once. A story like a booking rush comes in a later chapter. Here it is only a name. You claim no flash sale at Flipkart. Do not hide either test inside an average response. An average makes a spike disappear.

Remember the four kinds. Load is steady. Stress is past the limit. Soak is long. A spike is sudden. A shop like Flipkart might run several of these. You do not know their schedule. You write a classroom schedule: 50 users, p95 800 ms, and tool started false. This file can live in git. It does not start a server. When you have a project, the team will choose its own count. Until then, do not remove the assumption label.

## 2. What you measure

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What you measure
subtitle: Like Flipkart showing time, errors, and count
nodes: p50 | p95 | p99 | Avg
captions: middle | tail | far | hides
pill: ok | focus
step: 1. p50 | This is the middle sample. | focus: 0
step: 2. p95 | 95 percent finished within this. | focus: 1
step: 3. p99 | This is the farther tail. | focus: 2
step: 4. Avg | An average hides the tail. | focus: 3
:::

### 2.1 Time

:::steps
title: Time
subtitle: Like Flipkart and Time
nodes: p50 | p95 | p99 | Avg
captions: middle | tail | far | hides
pill: ok | focus
step: 1. p50 | This is the middle sample. | focus: 0
step: 2. p95 | 95 percent finished within this. | focus: 1
step: 3. p99 | This is the farther tail. | focus: 2
step: 4. Avg | An average hides the tail. | focus: 3
:::

Do not read only the average. An average hides a few slow users. p95 shows those slow users without letting one outlier become the whole story. In this lesson p95 is 800 ms. p99 can sit farther out, and this page does not give that number. You do not invent a Flipkart service target. You say: in this lesson, p95 is 800 ms, and that is an assumption. If a later table shows p95 rising, look at the error rate first, then at time. They are different columns.

Time means something only when you also write how many requests there were. p95 on 10 requests is one story. p95 on 1000 requests is another. The plan in this chapter says 50 users, not a request count. Do not merge them. Do not join Flipkart's shoppers to this 50. Virtual users send requests. How many requests, and for how long, arrives in the scenario chapter. For now, remember that time without a count is a thin line.

### 2.2 Errors

:::steps
title: Errors
subtitle: Like Flipkart and Errors
nodes: Pass | Fail | Rate | Stop
captions: 200 | timeout | share | gate
pill: ok | focus
step: 1. Pass | A right status is one sample. | focus: 0
step: 2. Fail | A timeout is also a fail. | focus: 1
step: 3. Rate | Divide fails by requests. | focus: 2
step: 4. Stop | If the rate rises, do not push further. | focus: 3
:::

Hiding every error is wrong, and calling the site down for every error is also wrong. Error rate divides fails by total requests. This page has no rate number. A later chapter will use 1000 requests and 10 errors as a lesson assumption, which is 1 percent. Here you only have the idea. You do not know an error budget at Flipkart. Do not write a timeout as a pass. A slow 200 is a different column. A 500 is a different column. Putting both in one fail bucket makes the report cloudy.

When the error rate rises, do not raise the count. Stop first and see what is failing. This is not a quality gate. A quality gate is a pipeline rule that stops a release when a chosen check fails. That idea arrives in detail in a CI chapter. Here the stop belongs to performance. Giving a Flipkart checkout more load while errors are already running is wrong even in a classroom. You see tool_started false in the plan file. That means the server never started. Read the example output. Do not call it a measured graph.

## 3. What you do not claim

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What you do not claim
subtitle: Like Flipkart showing assumption only
nodes: Write | Say | Skip | Ask
captions: assumption | lesson | secret | team
pill: ok | focus
step: 1. Write | Write the label on the file. | focus: 0
step: 2. Say | Say lesson assumption. | focus: 1
step: 3. Skip | Do not invent a private number. | focus: 2
step: 4. Ask | The real count will come from the team. | focus: 3
:::

### 3.1 The label

:::steps
title: The label
subtitle: Like Flipkart and The label
nodes: Write | Say | Skip | Ask
captions: assumption | lesson | secret | team
pill: ok | focus
step: 1. Write | Write the label on the file. | focus: 0
step: 2. Say | Say lesson assumption. | focus: 1
step: 3. Skip | Do not invent a private number. | focus: 2
step: 4. Ask | The real count will come from the team. | focus: 3
:::

Write a label next to every number: lesson assumption. Without the label, 50 users becomes Flipkart traffic inside the reader's head. You do not know that traffic. You also do not know their server count. So you do not write it. If an interview asks how many users you need, say you start from a lesson count and you replace it when the team gives a real target. The target is theirs. Your job is the label. In the file, users 50 and the label lesson assumption sit together.

A tool that does not run is also a label. The JMeter window will not open on this machine. There is no k6 binary. You can still read a plan. That is enough for an SDET in this chapter. Engineers at a shop like Flipkart would run their own lab. You do not describe their lab. You say the shape of a plan is a count, a limit, and a label. Then you show the file. There is no server screenshot, and you do not need one.

### 3.2 A bad compare

:::steps
title: A bad compare
subtitle: Like Flipkart and A bad compare
nodes: Shop | Bank | Ride | Own
captions: different | different | different | lesson
pill: ok | focus
step: 1. Shop | A shop count is not a bank count. | focus: 0
step: 2. Bank | Payment time is different. | focus: 1
step: 3. Ride | A ride spike is different. | focus: 2
step: 4. Own | Keep your own lesson number. | focus: 3
:::

Do not stick 50 users onto Flipkart, PhonePe, and IRCTC at once. The three jobs differ. One lesson number belongs to one question. When you write a peak of 200 in the scenario chapter, that will also be an assumption, not a ticket line at IRCTC. Here, 50 is part of a checkout plan. Do not compare it with another company's dashboard. A compare is fair only when both numbers come from the same system, the same day, and the same test. That day is not on this page.

Assignment: write a new yaml with load_users 20, stress_users 40, the label lesson assumption, and tool_started false. Do not write a Flipkart product id. Do not invent a p95 until you have measured it, and there will be no measurement here. Keep the file in git. Do not start a server. In the example output, show both 20 and 40, and write one line that says not live traffic.

## 4. What comes next

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What comes next
subtitle: Like Flipkart showing tools, then numbers
nodes: GUI | Script | Off | Read
captions: jmeter | k6 | not started | file
pill: ok | focus
step: 1. GUI | JMeter shows a plan. | focus: 0
step: 2. Script | k6 shows a script. | focus: 1
step: 3. Off | Neither one starts. | focus: 2
step: 4. Read | You read the file. | focus: 3
:::

### 4.1 JMeter and k6

:::steps
title: JMeter and k6
subtitle: Like Flipkart and JMeter and k6
nodes: GUI | Script | Off | Read
captions: jmeter | k6 | not started | file
pill: ok | focus
step: 1. GUI | JMeter shows a plan. | focus: 0
step: 2. Script | k6 shows a script. | focus: 1
step: 3. Off | Neither one starts. | focus: 2
step: 4. Read | You read the file. | focus: 3
:::

The next chapter has a JMeter thread group: 20 users, a ramp of 10 seconds, a lesson assumption. After that, a k6 script idea: 10 virtual users, 30 seconds. Neither tool will start in this course. You will recognize the shape. A shop like Flipkart might use one of them. You ask. You do not assume. The shape is how many users, how long, and what label. Without those three, a plan is thin. Write those three before you memorize buttons in a window.

In the results chapter you will read 1000 requests, 10 errors, and a p95 of 450 ms. That is an assumption too. In the bottleneck chapter you will think about errors, the database, a pool, or a lock. There is no incident file. You do not write a Flipkart outage. You write one path: checkout. Then you see which signal broke first. That is the whole track. The start is that you can tell performance apart from a functional check.

### 4.2 Remember

:::steps
title: Remember
subtitle: Like Flipkart and Remember
nodes: Four | p95 | Label | Off
captions: kinds | tail | assumption | tools
pill: ok | focus
step: 1. Four | Load, stress, soak, spike. | focus: 0
step: 2. p95 | 95 percent finished within this time. | focus: 1
step: 3. Label | Every number is an assumption. | focus: 2
step: 4. Off | The tool does not start. | focus: 3
:::

Four lines for an interview. Load is steady, stress is past the limit, soak is long, and a spike is sudden. p95 is a tail, not an average. Every number is marked lesson assumption. JMeter and k6 do not start on this page. Flipkart is only the story. 50 users is not their traffic. You can show the plan yaml. That completes the chapter.

The next page is the shape of JMeter, still without the window. You can say thread group. You can say ramp. You can also say the process did not start. Those three sentences take a fresher behind the tool without a lie. You do not need a Flipkart account. The file is enough.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Like Flipkart reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Flipkart keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a plan file. 50 users and 800 ms are lesson assumptions. JMeter does not start.

```yaml lesson-plan.yml
plan: checkout
label: lesson assumption
users: 50
p95_ms: 800
tool_started: false
```

Example output, not run in CI:

```output
plan checkout
label lesson assumption
users 50
p95 800 ms
tool not started
not Flipkart traffic
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Flipkart running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A load test holds a steady count. A stress test walks past it. | Load holds a count. Stress walks past it.
line: p95 means 95 percent of samples finished within this time. | 95 percent finished within this time.
line: Fifty users here is a lesson assumption, not live traffic. | 50 users is a lesson assumption.
line: A soak is long. A spike is sudden. | Soak is long. A spike is sudden.
line: I do not start JMeter or k6 on this page. | JMeter and k6 stay off.
line: When errors rise, I stop adding users. | Stop adding users when errors rise.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four kinds.** The aim of a load test is to see whether the system still does its job at a chosen count. In this lesson that count is 50. That is not a Flipkart peak. You keep 50 steady. You do not jump to 500. Stress is different. Stress walks past the limit on purpose so you can see what broke first: an error, a timeout, or a very slow reply. Do not give both the same name. In an interview, say load holds a count and stress walks past it. Always label the number as an assumption.
- **2. What you measure.** Do not read only the average. An average hides a few slow users. p95 shows those slow users without letting one outlier become the whole story. In this lesson p95 is 800 ms. p99 can sit farther out, and this page does not give that number. You do not invent a Flipkart service target. You say: in this lesson, p95 is 800 ms, and that is an assumption. If a later table shows p95 rising, look at the error rate first, then at time. They are different columns.
- **3. What you do not claim.** Write a label next to every number: lesson assumption. Without the label, 50 users becomes Flipkart traffic inside the reader's head. You do not know that traffic. You also do not know their server count. So you do not write it. If an interview asks how many users you need, say you start from a lesson count and you replace it when the team gives a real target. The target is theirs. Your job is the label. In the file, users 50 and the label lesson assumption sit together.
- **4. What comes next.** The next chapter has a JMeter thread group: 20 users, a ramp of 10 seconds, a lesson assumption. After that, a k6 script idea: 10 virtual users, 30 seconds. Neither tool will start in this course. You will recognize the shape. A shop like Flipkart might use one of them. You ask. You do not assume. The shape is how many users, how long, and what label. Without those three, a plan is thin. Write those three before you memorize buttons in a window.

## Practice Questions

1. What is the difference between load and stress?

:::answer
**Answer:** Load keeps a chosen count steady. Stress walks past that count.

1. In this lesson load is 50.
2. 50 is not Flipkart traffic.
3. Stress looks at what broke.
4. Do not give both one name.

**Edges:** The everyday test should not be stress.
:::

2. What does p95 say?

:::answer
**Answer:** 95 percent of the samples finished at this time or under it. Not every user.

1. In this lesson it is 800 ms.
2. An average hides the tail.
3. This is an assumption.
4. Time without a count is thin.

**Edges:** p99 is not given here.
:::

3. Which bug does a soak catch?

:::answer
**Answer:** A bug that does not show in the first minute, such as memory that grows slowly.

1. A spike is a sudden jump.
2. You do not run it for hours.
3. An average makes a spike disappear.
4. Do not remove the label.

**Edges:** There is no flash-sale claim.
:::

4. What do you do when the error rate rises?

:::answer
**Answer:** You do not raise the count. You stop and see what is failing.

1. A timeout is not a pass.
2. A slow 200 is a different column.
3. This is not a quality gate.
4. tool_started is false.

**Edges:** Example output is not a graph.
:::

5. Why not stick 50 users onto three companies?

:::answer
**Answer:** Their work differs. One lesson number belongs to one question.

1. You do not know the traffic.
2. Compare only from the same test.
3. Write the label.
4. Do not invent a private number.

**Edges:** You do not write a Flipkart server count.
:::

6. Why does the tool not run on this page?

:::answer
**Answer:** JMeter and k6 are not installed here. You read the shape of a plan.

1. The file can live in git.
2. The output is an example.
3. You do not need a screenshot.
4. Three things: users, time, and a label.

**Edges:** You do not need an account.
:::

## Assignment

New yaml: load_users 20, stress_users 40, label lesson assumption, tool_started false. Do not write a Flipkart product id. Do not invent a p95. Do not start a server. In the example output write 20, 40, and not live traffic.

## Q&A

:::qa
Why is a performance test different from a functional test?
---
A functional test looks at the right answer for one user. A performance test looks at what the system does with many scripted users.

A virtual user is not a person. 50 users on this page is not Flipkart traffic. It is a lesson assumption.
:::

:::qa
What are load, stress, soak, and spike in one line each?
---
Load is a steady count. Stress is past the limit. Soak is a long run. A spike is a sudden jump.

Do not merge them into one average. The tool does not start. The number stays an assumption.
:::

:::qa
Why is p95 better than an average?
---
An average hides slow users. p95 says 95 percent of the samples finished within this time.

800 ms is not every user's wait. It is a lesson number. You do not invent a Flipkart target.
:::

:::qa
Why not raise the count when the error rate rises?
---
First see what is failing. More load makes that question cloudy.

A timeout is not a pass. This stop is not a quality gate. That idea arrives in CI.
:::

:::qa
Why not call a lesson number company traffic?
---
You do not know their traffic. Without a label, the reader treats it as fact.

50 users is one checkout plan. Sticking it onto three companies is not a compare.
:::

:::qa
What can you show without starting the tool?
---
The shape of a plan: users, a limit, and a label. The file says tool_started false.

JMeter and k6 do not run here. Example output is not a measured graph.
:::

