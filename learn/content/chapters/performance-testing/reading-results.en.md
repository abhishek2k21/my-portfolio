---
title: "Reading a Result Table"
slug: reading-results
section: performance-testing
code: none
description: "1000 requests, 10 errors, 1 percent, and a p95 of 450 ms. This is a lesson assumption. Not a PhonePe dashboard. You do not invent throughput."
tags: [results, error-rate, p95]
---

## Introduction

A result table appears when a run happens. No run happened on this page. You still learn the columns, because a fresher panics at a graph. The lesson file says requests 1000, errors 10, error_rate_percent 1, p95_ms 450, and not_a_live_dashboard true. Error rate means fails divided by total requests. Divide 10 by 1000 and you get 0.01, which is 1 percent. p95 means 95 percent of the samples finished at this time or under it. 450 ms is not every payment's wait. This is not a live PhonePe dashboard. It is a lesson assumption.

Throughput divides completed requests by seconds. This file has no seconds. So you do not invent requests per second. Write throughput not in file. The 200 users from the scenario chapter are not the source of this table. Different file, different question. Do not call 1000 the real payments at PhonePe. 1000 is samples, an assumption. If someone calls them users, you correct that. A sample and a user differ. One user can send many samples. That link is not here.

## 1. Columns

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Columns
subtitle: Like PhonePe showing requests, errors, time
nodes: All | Fail | Rate | Label
captions: 1000 | 10 | 1 percent | assumption
pill: ok | focus
step: 1. All | There are 1000 requests. | focus: 0
step: 2. Fail | There are 10 errors. | focus: 1
step: 3. Rate | The rate is 1 percent. | focus: 2
step: 4. Label | The dashboard is not live. | focus: 3
:::

### 1.1 The rate

:::steps
title: The rate
subtitle: Like PhonePe and The rate
nodes: All | Fail | Rate | Label
captions: 1000 | 10 | 1 percent | assumption
pill: ok | focus
step: 1. All | There are 1000 requests. | focus: 0
step: 2. Fail | There are 10 errors. | focus: 1
step: 3. Rate | The rate is 1 percent. | focus: 2
step: 4. Label | The dashboard is not live. | focus: 3
:::

An error rate without a total is useless. 10 errors on 100 requests would be 10 percent. On 1000 they are 1 percent. The file keeps both, requests and errors, so the 1 percent can be checked. You do not know a fraud rate at PhonePe and you do not write one here. 1 percent is lesson math. Whether a timeout counts as an error or as its own column, the file does not say. You do not invent that column. For a missing key you write not in file.

Do not call 1 percent fine or bad until the team has a limit. The limit is not in this file. Do not guess a PhonePe limit. Say the rate is 1 percent in the lesson file, and there is no pass line. A quality gate comes later. Here you only read. not_a_live_dashboard true exists so nobody treats this as a screenshot. The example output should contain both 1 percent and not a live dashboard.

### 1.2 The time column

:::steps
title: The time column
subtitle: Like PhonePe and The time column
nodes: p95 | Avg | p99 | Skip
captions: 450 | absent | absent | not invented
pill: ok | focus
step: 1. p95 | 450 ms is in the file. | focus: 0
step: 2. Avg | There is no average key. | focus: 1
step: 3. p99 | There is no p99 key. | focus: 2
step: 4. Skip | Do not invent a missing key. | focus: 3
:::

A p95 of 450 ms is a lesson assumption. It does not mean a PhonePe payment takes 450 ms. It means the file says 95 percent of the samples finished within 450 ms, in this imaginary table. There is no average key. Do not turn 450 into an average. There is no p99 either. An earlier chapter had 800 ms, and that was a different file. Do not build a trend from 450 and 800. A trend needs the same test, the same day, and two runs. There is not even one run here.

Read time beside the error rate, not under it as one blob. They are different questions. 1 percent errors with 450 ms can be one sentence, but only with the file's numbers. Do not call PhonePe slow. You say slow when a limit exists and you are above it. There is no limit. You read the numbers and you read the label. That is enough.

## 2. What is absent

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: What is absent
subtitle: Like PhonePe showing seconds and users
nodes: Need | Missing | Write | Stop
captions: seconds | no key | not in file | no guess
pill: ok | focus
step: 1. Need | Throughput needs seconds. | focus: 0
step: 2. Missing | There is no seconds key. | focus: 1
step: 3. Write | Write not in file. | focus: 2
step: 4. Stop | Do not guess. | focus: 3
:::

### 2.1 Throughput

:::steps
title: Throughput
subtitle: Like PhonePe and Throughput
nodes: Need | Missing | Write | Stop
captions: seconds | no key | not in file | no guess
pill: ok | focus
step: 1. Need | Throughput needs seconds. | focus: 0
step: 2. Missing | There is no seconds key. | focus: 1
step: 3. Write | Write not in file. | focus: 2
step: 4. Stop | Do not guess. | focus: 3
:::

If someone says 1000 requests in 10 seconds, that would be 100 per second. The file does not contain 10 seconds. That sentence is not yours. Do not invent a PhonePe rate and say it in an interview. Say throughput is not in the lesson file because seconds are absent. That answer is not weak. It is the SDET answer. What was not measured is not hidden. You call it not in file.

Assignment: do not add seconds to the old result json. Make a new file with requests 100, errors 0, error_rate_percent 0, p95_ms as the string not measured, seconds absent, label lesson assumption, and not_a_live_dashboard true. Do not write a PhonePe transaction id. Example output: 0 percent, p95 not measured, throughput not in file.

### 2.2 Not users

:::steps
title: Not users
subtitle: Like PhonePe and Not users
nodes: Sample | User | Link | Source
captions: 1000 | unknown | none | this file
pill: ok | focus
step: 1. Sample | There are 1000 samples. | focus: 0
step: 2. User | The user count is not in the file. | focus: 1
step: 3. Link | One user can send many samples. | focus: 2
step: 4. Source | The source is this file. | focus: 3
:::

The scenario file holds users. This file holds requests. To join them you need a run that wrote both. That run does not exist. There are not 1000 PhonePe customers in this table. There are 1000 rows, imaginary. The source should be result-lesson.json. If a report puts an IRCTC 200 and this 1000 together without two sources, cut it. Every number has its own file name.

Do not write a dashboard name. No Grafana, no vendor, no cluster. You have not seen PhonePe monitoring. not_a_live_dashboard true is saying that. Also write tool not started in the example output, because JMeter and k6 did not build this table. You wrote json. That is the difference. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 3. How you say it

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: How you say it
subtitle: Like PhonePe showing one sentence
nodes: Rate | Time | Missing | Source
captions: 1 percent | 450 ms | throughput | file
pill: ok | focus
step: 1. Rate | Errors are 1 percent. | focus: 0
step: 2. Time | p95 is 450 ms. | focus: 1
step: 3. Missing | Throughput is not in the file. | focus: 2
step: 4. Source | This is the lesson file. | focus: 3
:::

### 3.1 A safe sentence

:::steps
title: A safe sentence
subtitle: Like PhonePe and A safe sentence
nodes: Rate | Time | Missing | Source
captions: 1 percent | 450 ms | throughput | file
pill: ok | focus
step: 1. Rate | Errors are 1 percent. | focus: 0
step: 2. Time | p95 is 450 ms. | focus: 1
step: 3. Missing | Throughput is not in the file. | focus: 2
step: 4. Source | This is the lesson file. | focus: 3
:::

A safe sentence: in the lesson file, 10 of 1000 requests are errors, which is 1 percent, and p95 is 450 ms. Throughput is not in the file. This is not a PhonePe dashboard. Say that and stop. Do not add slow. Do not add customers. Do not add a trend. Do not add 800 ms. That discipline is result reading. A colored line on a graph comes later, when a run exists.

If an interviewer asks what you would do at a 20 percent rate, say first confirm that the total and the fails are in the same file, then do not raise the count, then look at the team limit. If there is no limit, say not in file. Do not call PhonePe down. 20 percent is not here. The sample is 1 percent. Keep a hypothetical apart from the file.

### 3.2 Bottleneck next

:::steps
title: Bottleneck next
subtitle: Like PhonePe and Bottleneck next
nodes: Signal | Path | Look | No
captions: error | checkout | list | incident
pill: ok | focus
step: 1. Signal | Error rate is one signal. | focus: 0
step: 2. Path | The path will be checkout. | focus: 1
step: 3. Look | DB, pool, and lock come next. | focus: 2
step: 4. No | There is no incident. | focus: 3
:::

The next chapter will define a bottleneck: the slowest part that limits the whole path. You will look at error rate, a slow database, a pool, and a lock. The story will be Razorpay. PhonePe's 1 percent will not become their incident. The numbers stay on this page. You only carry this: rate and p95 are different columns, and you do not invent a key that is missing.

The chapter closes. You can say 1000, 10, 1 percent, and 450 ms, and you can say throughput not in file. There is no PhonePe dashboard claim. The tool did not start. This is result reading without a graph. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 4. Remember

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Remember
subtitle: Like PhonePe showing four lines
nodes: Math | Tail | Gap | Flag
captions: 1 percent | 450 | no seconds | not live
pill: ok | focus
step: 1. Math | 10 of 1000 is 1 percent. | focus: 0
step: 2. Tail | p95 is 450 ms. | focus: 1
step: 3. Gap | There are no seconds. | focus: 2
step: 4. Flag | The dashboard is not live. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like PhonePe and One minute
nodes: Math | Tail | Gap | Flag
captions: 1 percent | 450 | no seconds | not live
pill: ok | focus
step: 1. Math | 10 of 1000 is 1 percent. | focus: 0
step: 2. Tail | p95 is 450 ms. | focus: 1
step: 3. Gap | There are no seconds. | focus: 2
step: 4. Flag | The dashboard is not live. | focus: 3
:::

In one minute, the same safe sentence. 10 of 1000 is 1 percent. p95 is 450 ms in the lesson file. Throughput is not in the file. This is not a PhonePe dashboard. These are samples, not users. 200 users belong to another file. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

If they ask for a trend from 800 to 450, say different files, no run, no trend. You do not call PhonePe slow. The limit is not in the file. The answer stops there. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Like PhonePe and Checklist
nodes: Total | Fails | Time | Absent
captions: yes | yes | yes | say it
pill: ok | focus
step: 1. Total | Whether the total is there. | focus: 0
step: 2. Fails | Whether the fails are there. | focus: 1
step: 3. Time | Which time column is present. | focus: 2
step: 4. Absent | Name what is absent. | focus: 3
:::

Four questions on every table. Is the total there? Are the fails there? Which time column is present? What is absent? In this file the total is there, the fails are there, p95 is there, seconds are not, users are not, the average is not, and p99 is not. The name PhonePe is not the answer to those questions. The file is. This checklist will still help on the next bottleneck page.

You keep a result apart from a scenario, apart from a tool, and apart from a company's live graph. Three separations. Then you say the number. That is the end of the chapter. The next page is a way to look for the slow part, still without an incident. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Like PhonePe reading a config file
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
subtitle: Like PhonePe keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This table is a lesson assumption. Not a PhonePe dashboard. There are no seconds, so you do not invent throughput.

```json result-lesson.json
{
  "label": "lesson assumption",
  "requests": 1000,
  "errors": 10,
  "error_rate_percent": 1,
  "p95_ms": 450,
  "not_a_live_dashboard": true
}
```

Example output, not run in CI:

```output
label lesson assumption
requests 1000
errors 10
error rate 1 percent
p95 450 ms
throughput not in file
not a live dashboard
tool not started
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like PhonePe running one command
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
line: Ten of one thousand is 1 percent in the lesson file. | 10 of 1000 is 1 percent.
line: p95 of 450 ms is not every payment. | 450 ms is not every payment.
line: Throughput is not in the file because seconds are absent. | Throughput is not in the file.
line: I do not call this a live dashboard. | Not a live dashboard.
line: Samples are not users. | Samples are not users.
line: I do not invent a missing key. | Do not invent a missing key.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Columns.** An error rate without a total is useless. 10 errors on 100 requests would be 10 percent. On 1000 they are 1 percent. The file keeps both, requests and errors, so the 1 percent can be checked. You do not know a fraud rate at PhonePe and you do not write one here. 1 percent is lesson math. Whether a timeout counts as an error or as its own column, the file does not say. You do not invent that column. For a missing key you write not in file.
- **2. What is absent.** If someone says 1000 requests in 10 seconds, that would be 100 per second. The file does not contain 10 seconds. That sentence is not yours. Do not invent a PhonePe rate and say it in an interview. Say throughput is not in the lesson file because seconds are absent. That answer is not weak. It is the SDET answer. What was not measured is not hidden. You call it not in file.
- **3. How you say it.** A safe sentence: in the lesson file, 10 of 1000 requests are errors, which is 1 percent, and p95 is 450 ms. Throughput is not in the file. This is not a PhonePe dashboard. Say that and stop. Do not add slow. Do not add customers. Do not add a trend. Do not add 800 ms. That discipline is result reading. A colored line on a graph comes later, when a run exists.
- **4. Remember.** In one minute, the same safe sentence. 10 of 1000 is 1 percent. p95 is 450 ms in the lesson file. Throughput is not in the file. This is not a PhonePe dashboard. These are samples, not users. 200 users belong to another file. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## Practice Questions

1. How did 1 percent appear?

:::answer
**Answer:** Divide 10 errors by 1000 requests. Lesson math. Not a PhonePe fraud rate.

1. A rate without a total is useless.
2. The limit is not in the file.
3. There is no pass line.
4. The dashboard is not live.

**Edges:** You do not invent a timeout column.
:::

2. What does 450 ms mean?

:::answer
**Answer:** The file says 95 percent of samples finished within 450 ms. Not every payment. PhonePe is not slow.

1. There is no average key.
2. There is no p99 key.
3. 800 ms is another file.
4. A trend needs two runs.

**Edges:** Not even one run happened.
:::

3. Why not write throughput?

:::answer
**Answer:** Seconds are not in the file. Do not invent them. Write not in file.

1. 100 per second is not your sentence.
2. You do not guess a rate.
3. This is not a weak answer.
4. You do not hide what was not measured.

**Edges:** 10 seconds is not in the file.
:::

4. Why are 1000 not users?

:::answer
**Answer:** They are samples. The user count is not in the file. One user can send many samples.

1. 200 users belong to another file.
2. They are not customers.
3. The source is the result file.
4. Cut two numbers that lack two sources.

**Edges:** There is no claim of PhonePe customers.
:::

5. What is the safe sentence?

:::answer
**Answer:** 10 of 1000 is 1 percent, p95 is 450 ms, throughput is not in the file, and this is not a PhonePe dashboard.

1. Do not add slow.
2. Do not add a trend.
3. Then stop.
4. Keep a hypothetical apart.

**Edges:** 20 percent is not in this file.
:::

6. What do you do with a missing key?

:::answer
**Answer:** You write not in file. Average, p99, seconds, and users are absent.

1. The checklist is four questions.
2. The company name is not the answer.
3. The tool did not build the table.
4. You wrote the json.

**Edges:** Do not write a dashboard name.
:::

## Assignment

New json: requests 100, errors 0, error rate 0, p95 not measured, seconds absent, label lesson assumption, not a live dashboard. Do not add seconds to the old file. Do not write a PhonePe transaction id. Write throughput not in file in the example output.

## Q&A

:::qa
How do you read an error rate?
---
Divide fails by the total. 10 of 1000 is 1 percent. This is lesson math.

Not a PhonePe fraud rate. The limit is not in the file, so do not call it fine or bad.
:::

:::qa
What does a p95 of 450 ms say?
---
95 percent of the samples in this imaginary table finished within 450 ms. Not every payment.

Average and p99 are not in the file. 800 ms is another file. There is no trend.
:::

:::qa
Why is throughput absent?
---
Throughput needs seconds. There is no seconds key. Do not invent it.

Write not in file. Do not guess a PhonePe rate.
:::

:::qa
Why not 1000 customers?
---
They are samples. The user count is not in this file. The scenario 200 has a different source.

Write a file name for every number. There is no claim of PhonePe customers.
:::

:::qa
What does the safe sentence stop?
---
It stops slow, customers, a trend, and 800 ms. Only the file's numbers remain.

20 percent is a hypothetical. Keep it apart from the file. Do not say down.
:::

:::qa
Did a tool build this table?
---
No. You wrote json. JMeter and k6 did not start.

not a live dashboard is true. Do not write a dashboard name.
:::

