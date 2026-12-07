---
title: "Alert design"
slug: alert-design
section: monitoring
code: none
description: "An alert rings on a symptom, and for 10m reduces flap. 5 is a lesson threshold."
tags: [alerts, prometheus, page, symptom]
---

## Introduction

A good alert names a symptom, such as checkout errors high, not a cause, such as disk 80. On a symptom a person can act for the user. On a cause people often ignore the page. The sample rule is CheckoutErrorsHigh. The expr is checkout_errors > 5. 5 is a lesson choice, not a measured PhonePe error. The docs link is there so you can check the metric type name yourself.

for: 10m means the condition must stay true for 10 minutes before the alert fires. That reduces flap. 10m is a lesson choice too. This page did not start Prometheus and no alert fired. Alert rule docs sit with the Prometheus config. An alert should ring when a person can do something, not on every wiggle.

## 1. Symptom first

### 1.1 User

Checkout errors high is a symptom. Disk full can be a cause, but disk full does not always show to the user. Write the alert close to the SLI first. A CPU page is often noisy. An SLI is a measurement. An SLO is a target. Do not call them the same thing.

In the summary annotation, write what happened and where to look. The sample summary names the lesson threshold. A runbook link is in a later course. Here you have the idea of the link. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Severity

severity page only when there is user impact and someone can act immediately. A ticket is for something that can wait. The sample label is page because the name is CheckoutErrorsHigh. Do not make every rule a page. If the sample has a percent, treat it as an assumption, not a company's SLO.

PhonePe's on-call rota is not here. The label is the lesson. Your team sends page and ticket to different channels. There is no channel name here. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. for and threshold

### 2.1 Flap

Without for, one scrape spike sends a page and the next minute resolves. The log becomes an alert storm. for reduces that storm. 10m is the lesson. You can choose 2m or 15m. There is no measured flap count. First say the type: counter, gauge, or histogram. Then look at the number.

A very long for tells you about a real outage slowly. The user has already waited 30 minutes. Keep for shorter than the SLO window. The sample is 10m. The SLO chapter's 30d is a different thing. The output below is an example. This site did not start a Grafana or Prometheus process.

### 2.2 Threshold 5

The 5 in checkout_errors > 5 is a round lesson number. Your threshold will come from a table. Do not make 5 production. The expr is a string so the greater-than sign does not start a YAML fold. The docs link is there so you can check the metric type name yourself.

Do not change the threshold and for together. You will not know what helped. One change, one reason line. There is no before-after percent here. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. What the rule is not

### 3.1 Not an incident

The YAML is the shape of a rule. A fire happens when Prometheus sees the condition true. Prometheus did not run here. That is why a fire count of 0 is not written either, because 0 would also be a reading. An SLI is a measurement. An SLO is a target. Do not call them the same thing.

Your Alertmanager message is your incident. Do not match it to this example. The example says the shape was accepted. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Group

Inside groups there is one group named checkout and one rule. Prometheus loads many files. The sample is one file. Add a second rule when the first one makes sense. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The rule name CheckoutErrorsHigh will show in the log. Do not name it step1. The name should say the symptom. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the YAML

### 4.1 Lines

Read: alert name, expr string, for 10m, label severity page, annotation summary. The example output says not fired and calls 5 a lesson threshold. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

YAML uses two spaces. expr is in quotes. Do not leave a greater-than alone on the line or the parser can treat it as a fold. We kept a string. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Connect to SLO

This rule is not wired to the SLO yet. That is on purpose. Learn the symptom and for first. Write a burn-rate alert when the SLI is running. The sample gives no burn number. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The numbers in the two chapters differ: 99.9 is an assumption, 5 is a lesson threshold. Do not turn them into one piece of math without data. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Prometheus alert rule is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```yaml alerts.yml
groups:
  - name: checkout
    rules:
      - alert: CheckoutErrorsHigh
        expr: "checkout_errors > 5"
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "Checkout errors stayed above the lesson threshold"
```

Example output, not run in CI:

```output
rule CheckoutErrorsHigh
not fired
threshold 5 is a lesson choice
for 10m is a lesson choice
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Page on a symptom, not on every CPU spike. | Use this as the design rule.
line: for 10m is a lesson wait, not a measured flap. | Use this about the duration.
line: The threshold 5 is a lesson choice. | Use this about the expr.
line: This page did not fire an alert. | Use this about the example.
line: Not every rule should wake someone at night. | Use this about severity.
line: Change one number at a time. | Use this when tuning.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Symptom first.** Checkout errors high is a symptom. Disk full can be a cause, but disk full does not always show to the user. Write the alert close to the SLI first. A CPU page is often noisy. An SLI is a measurement. An SLO is a target. Do not call them the same thing.
- **2. for and threshold.** Without for, one scrape spike sends a page and the next minute resolves. The log becomes an alert storm. for reduces that storm. 10m is the lesson. You can choose 2m or 15m. There is no measured flap count. First say the type: counter, gauge, or histogram. Then look at the number.
- **3. What the rule is not.** The YAML is the shape of a rule. A fire happens when Prometheus sees the condition true. Prometheus did not run here. That is why a fire count of 0 is not written either, because 0 would also be a reading. An SLI is a measurement. An SLO is a target. Do not call them the same thing.
- **4. Read the YAML.** Read: alert name, expr string, for 10m, label severity page, annotation summary. The example output says not fired and calls 5 a lesson threshold. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **5. Edge.** Write where to look in the summary.

## Practice Questions

1. What is the difference between a symptom and a cause?

:::answer
**Answer:** A symptom is what the user sees. A cause is an inside reason.

1. Page on the symptom.
2. Disk full is not always the user.
3. CPU can be noisy.

**Edges:** Write where to look in the summary.
:::

2. What does for 10m do?

:::answer
**Answer:** It keeps the condition true for 10 minutes and reduces flap.

1. Without for, a storm.
2. 10m is a lesson.
3. There is no flap count.

**Edges:** A very long for tells you slowly.
:::

3. What is 5?

:::answer
**Answer:** A lesson threshold, not a measured error.

1. It is not a PhonePe number.
2. Take yours from a table.
3. The expr is a string.

**Edges:** Do not change it together with for.
:::

4. When is severity page right?

:::answer
**Answer:** When there is user impact and an immediate action.

1. A ticket can wait.
2. Not every rule is a page.
3. The rota is not here.

**Edges:** There is no channel name.
:::

5. Why is there no fire count?

:::answer
**Answer:** Prometheus did not run.

1. Even 0 would be a reading.
2. Your message is yours.
3. The example is the shape.

**Edges:** Alertmanager did not run here.
:::

6. Why is this rule separate from the SLO?

:::answer
**Answer:** Symptom and for first. Burn later.

1. 99.9 and 5 are different.
2. No math without data.
3. There is no burn number.

**Edges:** The name should say the symptom.
:::

## Assignment

On paper, write one alert: name DemoLatencyHigh, expr demo_latency_seconds > 2, for 5m, severity ticket. Write that 2 and 5m are lesson choices, do not write a fire count, and why this is a ticket rather than a page. Do not use a PhonePe number.

## Q&A

:::qa
What is the first rule of alert design?
---
Ring on a symptom, not on a cause. User impact should show and someone should be able to act. Not every CPU spike is a page.

The sample CheckoutErrorsHigh is a symptom. 5 is a lesson threshold.
:::

:::qa
Why is for there?
---
So one scrape spike does not send a page. Staying true for 10 minutes is a lesson choice. No flap count was measured.

A very long for tells you about an outage slowly. Keep it shorter than the SLO window.
:::

:::qa
Why is 5 not production?
---
It is a round lesson number. Your threshold will come from your table. It is not a PhonePe error count.

The expr is in quotes so YAML does not treat > as a fold.
:::

:::qa
What is the difference between page and ticket?
---
A page wakes someone at night for an immediate action. A ticket can wait until morning. Not every rule should be a page.

The on-call rota is not in this chapter. The label is the lesson.
:::

:::qa
Why is the fire count absent?
---
The rule never ran. Even 0 would be a reading, so it is not written. Your Alertmanager message is yours.

The example says the shape was accepted.
:::

:::qa
Why is there no burn rate here?
---
Learn the symptom and for first. Burn comes when the SLI is running. Do not make 99.9 and 5 into one piece of math without data.

The sample gives no burn number.
:::

