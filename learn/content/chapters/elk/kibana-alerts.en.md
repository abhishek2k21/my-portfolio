---
title: "Kibana alerts"
slug: kibana-alerts
section: elk
code: none
description: "An alert rule is a filter plus a threshold. 20 is a lesson choice, not a measured spike."
tags: [kibana, alerts, threshold, logs]
---

## Introduction

A Kibana alert rule evaluates a saved KQL filter on a schedule and compares the matching count against a threshold. In our sample, the check interval is 1 minute (`1m`), the lookback window is 5 minutes (`5m`), and the threshold is `20`—all three are lesson choices rather than a measured spike, as explained in [alerting](https://www.elastic.co/docs/explore-analyze/alerting).

The sample rule is named `checkout-error-lesson` and filters for `level: "ERROR" and service: "checkout"`. No live Uber alert is shown here, and this page never fires an alert or invents a fire count.

## 1. Rule parts

### 1.1 Schedule and window

The `interval` defines how frequently the rule runs, while the `window` defines how much recent log data it inspects. Using `1m` and `5m` together shows that you can check every minute across a rolling 5-minute window without claiming any live latency.

Every scheduled rule adds query load to your cluster every minute, so avoid creating dozens of `1m` rules just because they are easy to copy. Never put secrets, passwords, or customer payloads into log lines.

### 1.2 Threshold

A threshold of `20` means the rule triggers if more than 20 `ERROR` logs arrive within 5 minutes. We chose `20` as a clean round lesson number rather than an Uber error rate; your real threshold should come from inspecting your own log baseline.

Setting a threshold too low causes constant noise, while setting it too high misses real outages. Always check your log table first before choosing a number.

## 2. Actionable

### 2.1 Someone can do something

An alert is only useful when the responder knows what to do next, so include a direct link to the Kibana filter in the alert message rather than just printing `"error"`. Runbooks are covered in the observability course; here we focus on the rule shape.

Do not page an engineer on every single `ERROR` log. Check the dashboard first, and reserve pages for when the threshold is breached on a critical service like `checkout`.

### 2.2 Not fired

A fired alert is an event created when the condition evaluates to true, which never happens on this static page—that is why there is no invented claim like "14 fires last week."

If your own Kibana instance fires an alert, treat that as your real incident rather than matching it against this static example output.

## 3. Tune without drama

### 3.1 Change one number

When tuning an alert rule, adjust only one parameter at a time—never change the threshold, interval, and filter together—and write a one-line reason such as "demo noise was high" so you know what actually helped.

Keep in mind that changing the window from `5m` to `1m` completely changes what a threshold of `20` means: 20 errors in 1 minute is five times more severe than 20 errors in 5 minutes.

### 3.2 Silence is a choice

Teams sometimes silence an alert rule during planned maintenance. That creates an intentional blind spot, so always set an expiration rather than forgetting to un-silence it afterward.

The Uber card is simply a homepage reference rather than their on-call schedule; your own team decides who receives pages.

## 4. Read the JSON

### 4.1 Fields

The JSON defines `name`, `consumer: "alerts"`, `schedule.interval`, and `params` (`index`, `filter`, `threshold`, and `window`). The example output confirms the rule shape is valid and that it did not fire.

Notice the escaped quotes inside the `filter` string because KQL quotes sit inside a JSON string value. Both `app-logs` and `checkout` are lesson placeholders.

### 4.2 What you set

Choose your own threshold and interval after observing your real log volume rather than copying `20` into production, and always include a query link in the alert notification so responders are not flying blind.

Later courses connect log alerts with SLIs and on-call rotations; for now, focus on reading the rule condition clearly.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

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
- **3. Tune without drama.** When you change a threshold, change one number, not the interval and the filter together. Otherwise you cannot tell what helped. Write the reason in one line: demo noise was high. There is no before-after percent here.
- **4. Read the JSON.** The JSON has a name, consumer alerts, a schedule interval, and params: index, filter, threshold, and window. The example output says the rule shape was accepted, it did not fire, and 20 is a lesson choice. There is no active alert id.
- **5. Edge.** It was chosen because it is round.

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

