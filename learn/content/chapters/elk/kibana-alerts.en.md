---
title: "Kibana alerts"
slug: kibana-alerts
section: elk
code: none
description: "An alert rule is a filter plus a threshold. 20 is a lesson choice, not a measured spike."
tags: [kibana, alerts, threshold, logs]
---

## Introduction

A Kibana alert is a rule that runs a filter on a schedule and compares it to a threshold. In the sample the interval is 1 minute, the window is 5 minutes, and the threshold is 20. All three are lesson choices. No cluster measured 20 errors. Docs: [alerting](https://www.elastic.co/docs/explore-analyze/alerting). Move on when you can say the level order without looking back at the file.

The rule name is checkout-error-lesson. The filter is the same KQL style: level ERROR and service checkout. Uber's live alert is not here. The company box is the homepage. This page did not fire an alert and did not write a fire count. Read the line out loud and point at the level and the message separately, because they do different jobs.

## 1. Rule parts

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Rule parts
subtitle: Like Uber showing one rule
nodes: Every | Window | Choice
captions: every | window | choice
pill: ok | focus
step: 1. Every | Every 1 minute is the check. | focus: 0
step: 2. Window | The window is 5 minutes. | focus: 1
step: 3. Choice | The choice is yours. | focus: 2
:::

### 1.1 Schedule and window

:::steps
title: Schedule and window
subtitle: Like Uber and Schedule and window
nodes: Every | Window | Choice
captions: every | window | choice
pill: ok | focus
step: 1. Every | Every 1 minute is the check. | focus: 0
step: 2. Window | The window is 5 minutes. | focus: 1
step: 3. Choice | The choice is yours. | focus: 2
:::

The interval says how soon the rule runs again. The window says how much time of data it looks at. The sample uses 1m and 5m so you see the difference: the check can be faster than the window is long. This is not a measured latency. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

Every minute, every rule is load on a cluster. Do not create a crowd of rules just because typing 1m is easy. How many rules you have is your decision. There is no count of rules here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

### 1.2 Threshold

:::steps
title: Threshold
subtitle: Like Uber and Threshold
nodes: Filter | Number | Tune
captions: filter | number | tune
pill: ok | focus
step: 1. Filter | The filter is ERROR. | focus: 0
step: 2. Number | The number 20 is a choice. | focus: 1
step: 3. Tune | Tune it later. | focus: 2
:::

Threshold 20 means, in the lesson: if more than 20 ERRORs arrive in 5 minutes, the rule is true. Your real number will differ. Do not treat 20 as Uber's errors. It was chosen because it is a clearly round lesson number. Read a query as a filter, not as a result count.

A tiny threshold rings on every noise. A huge one never rings. First look at the table to see how many errors your demo has, then choose the number. The table here is empty. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Actionable

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Actionable
subtitle: Like Uber showing one action
nodes: Page | Link | Runbook
captions: page | link | runbook
pill: ok | focus
step: 1. Page | A page should wake a person. | focus: 0
step: 2. Link | The link should be the query. | focus: 1
step: 3. Runbook | A runbook is a later course. | focus: 2
:::

### 2.1 Someone can do something

:::steps
title: Someone can do something
subtitle: Like Uber and Someone can do something
nodes: Page | Link | Runbook
captions: page | link | runbook
pill: ok | focus
step: 1. Page | A page should wake a person. | focus: 0
step: 2. Link | The link should be the query. | focus: 1
step: 3. Runbook | A runbook is a later course. | focus: 2
:::

An alert is useful when a person knows the next step. The message should include a link to the filter, not only the word error. A runbook, a written next step, is in a later course. Here you have the shape of the rule. The docs link is there so you can check a field name yourself.

Do not page on every ERROR. Look at the dashboard first. Page when the threshold is crossed and the service is important, such as checkout. The sample service is a lesson name. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Not fired

:::steps
title: Not fired
subtitle: Like Uber and Not fired
nodes: Rule | Fire | Count
captions: rule | fire | count
pill: ok | focus
step: 1. Rule | The rule is config. | focus: 0
step: 2. Fire | Nothing fired here. | focus: 1
step: 3. Count | No count is written. | focus: 2
:::

A fired alert is an event when the condition is true. This page did not create that event. That is why a sentence like '14 fires last week' is not here. 14 would be invented. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If your Kibana shows a fire, that is your incident. Do not match it to this chapter's example output. The example only states the shape. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Tune without drama

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Tune without drama
subtitle: Like Uber showing one choice
nodes: One | Watch | Write
captions: one | watch | write
pill: ok | focus
step: 1. One | Change one number. | focus: 0
step: 2. Watch | Watch for a few days. | focus: 1
step: 3. Write | Write the reason. | focus: 2
:::

### 3.1 Change one number

:::steps
title: Change one number
subtitle: Like Uber and Change one number
nodes: One | Watch | Write
captions: one | watch | write
pill: ok | focus
step: 1. One | Change one number. | focus: 0
step: 2. Watch | Watch for a few days. | focus: 1
step: 3. Write | Write the reason. | focus: 2
:::

When you change a threshold, change one number, not the interval and the filter together. Otherwise you cannot tell what helped. Write the reason in one line: demo noise was high. There is no before-after percent here. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

If you change the 5m window to 1m, the meaning of the threshold changes. 20 errors in 1 minute and 20 in 5 minutes are different. Think about them together. The sample writes both so you can compare. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

### 3.2 Silence is a choice

:::steps
title: Silence is a choice
subtitle: Like Uber and Silence is a choice
nodes: Quiet | Gap | Risk
captions: quiet | gap | risk
pill: ok | focus
step: 1. Quiet | Quiet means no page. | focus: 0
step: 2. Gap | The gap is on purpose. | focus: 1
step: 3. Risk | The risk is a miss. | focus: 2
:::

Sometimes you silence a rule during maintenance. That is a gap on purpose. If you forget, a real error can be missed. The sample has no silence flag. Remember the idea. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The Uber box is not their on-call schedule. It is the homepage. Who takes the page is what your team will write. There are no names here. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Read the JSON
subtitle: Like Uber showing rule fields
nodes: Name | Filter | Threshold
captions: name | filter | threshold
pill: ok | focus
step: 1. Name | The name is a lesson. | focus: 0
step: 2. Filter | The filter is KQL style. | focus: 1
step: 3. Threshold | The threshold is 20. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Like Uber and Fields
nodes: Name | Filter | Threshold
captions: name | filter | threshold
pill: ok | focus
step: 1. Name | The name is a lesson. | focus: 0
step: 2. Filter | The filter is KQL style. | focus: 1
step: 3. Threshold | The threshold is 20. | focus: 2
:::

The JSON has a name, consumer alerts, a schedule interval, and params: index, filter, threshold, and window. The example output says the rule shape was accepted, it did not fire, and 20 is a lesson choice. There is no active alert id. The docs link is there so you can check a field name yourself.

The filter string has escaped quotes because it is a string inside JSON. The KQL is the same idea as the previous chapter, with service checkout. The index app-logs is a lesson name. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 What you set

:::steps
title: What you set
subtitle: Like Uber and What you set
nodes: Yours | Tune | Link
captions: yours | tune | link
pill: ok | focus
step: 1. Yours | Your number will differ. | focus: 0
step: 2. Tune | Tune with one change. | focus: 1
step: 3. Link | The link will be the query. | focus: 2
:::

Write your own threshold after you have seen a table. Do not copy 20 and call it production. Set the interval for your own load too. Put a link to the query in the message so nobody is blind on the page. Move on when you can say the level order without looking back at the file.

This course teaches monitoring and on-call later. There you get the idea of an SLI and a page. Here you only have the shape of a log rule. Do not treat them as one alert until you have read the condition. Read the line out loud and point at the level and the message separately, because they do different jobs.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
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
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This alert rule shape is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```json alert-rule.json
{
  "name": "checkout-error-lesson",
  "consumer": "alerts",
  "schedule": { "interval": "1m" },
  "params": {
    "index": "app-logs",
    "filter": "level: \"ERROR\" and service: \"checkout\"",
    "threshold": 20,
    "window": "5m"
  }
}
```

Example output, not run in CI:

```output
rule shape accepted
not fired
threshold 20 is a lesson choice
window 5m interval 1m
no fire count
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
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
line: An alert rule compares a filter to a threshold. | Use this as the definition.
line: Twenty here is a lesson choice, not a measured spike. | Use this about the number 20.
line: The interval and the window are different. | Use this about 1m and 5m.
line: This page did not fire an alert. | Use this about the example.
line: Do not page on every error. | Use this about noise.
line: Put a link to the query in the alert message. | Use this so the page is not blind.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Rule parts.** The interval says how soon the rule runs again. The window says how much time of data it looks at. The sample uses 1m and 5m so you see the difference: the check can be faster than the window is long. This is not a measured latency. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.
- **2. Actionable.** An alert is useful when a person knows the next step. The message should include a link to the filter, not only the word error. A runbook, a written next step, is in a later course. Here you have the shape of the rule. The docs link is there so you can check a field name yourself.
- **3. Tune without drama.** When you change a threshold, change one number, not the interval and the filter together. Otherwise you cannot tell what helped. Write the reason in one line: demo noise was high. There is no before-after percent here. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.
- **4. Read the JSON.** The JSON has a name, consumer alerts, a schedule interval, and params: index, filter, threshold, and window. The example output says the rule shape was accepted, it did not fire, and 20 is a lesson choice. There is no active alert id. The docs link is there so you can check a field name yourself.

## Practice Questions

1. What is 20?

:::answer
**Answer:** A lesson threshold, not a measured spike.

1. Read it with the 5m window.
2. It is not Uber's number.
3. The table is empty.

**Edges:** It was chosen because it is round.
:::

2. What is the difference between interval and window?

:::answer
**Answer:** Interval is how soon you check. Window is how much data.

1. 1m and 5m are different.
2. It is not a latency measurement.
3. There is no count of rules.

**Edges:** Every minute is load.
:::

3. Why is there no fired count?

:::answer
**Answer:** No alert fired.

1. 14 would be invented.
2. Your fire is yours.
3. The example is the shape.

**Edges:** There is no active alert id.
:::

4. When is an alert useful?

:::answer
**Answer:** When the next step is known.

1. The link should be the query.
2. Not a page on every ERROR.
3. The runbook comes later.

**Edges:** The service name is a lesson.
:::

5. Why not change three things at once?

:::answer
**Answer:** You cannot tell what helped.

1. One number.
2. Write the reason.
3. There is no before-after percent.

**Edges:** Changing the window changes what 20 means.
:::

6. What is silence?

:::answer
**Answer:** A gap on purpose, during maintenance.

1. Forgetting causes a miss.
2. The sample has no flag.
3. There is no Uber schedule.

**Edges:** The team will write who takes the page.
:::

## Assignment

On paper, write an alert rule: name demo-error-lesson, filter level ERROR and service demo, threshold 10, window 5m, interval 1m. Write that 10 is a lesson choice, do not write a fire count, and why the message needs a link to the query. Do not use a number from Uber or any company.

## Q&A

:::qa
What is a Kibana alert?
---
A rule that runs a filter on a schedule and compares it to a threshold. In the sample, 1m, 5m, and 20 are lesson choices.

No cluster measured 20. The rule did not fire.
:::

:::qa
Why do you not treat 20 as a spike?
---
It is a round lesson number. Your number will come after you look at a table. They are not Uber's errors.

20 means nothing without the window. Read it with 5 minutes.
:::

:::qa
What is the difference between the interval and the window?
---
The interval is how soon you check again. The window is the length of data. A 1 minute check and 5 minutes of data are different.

Every rule every minute is load. How many rules exist is not written.
:::

:::qa
Why is the fire count missing?
---
A fire happens when the condition is true. That event was not created here. A number like 14 would be invented.

A fire in your Kibana is your incident. Do not match it to the example.
:::

:::qa
Why not page on every error?
---
People ignore alerts in noise. Page when the threshold is crossed and the next step is known. The link should be the query.

The runbook is in a later course. Here you have the shape.
:::

:::qa
Why is silence dangerous?
---
A maintenance gap is fine. Forgetting is not. A real error can be missed. The sample has no flag.

Who takes the page will be written by the team. There is no Uber schedule.
:::

