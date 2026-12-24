---
title: "Alert design"
slug: alert-design
section: monitoring
code: none
description: "An alert rings on a symptom, and for 10m reduces flap. 5 is a lesson threshold."
tags: [alerts, prometheus, page, symptom]
---

## Introduction

A good alert names a user-facing symptom, such as high checkout errors, rather than an internal cause like 80% disk usage. When an alert describes a symptom, an on-call engineer can immediately take action to help the user, whereas cause-based alerts often get ignored because they do not always mean anyone is impacted. In our sample rule `CheckoutErrorsHigh`, the expression is `checkout_errors > 5`, where `5` is simply a lesson threshold rather than a measured PhonePe error count. You can also check the official documentation link to verify the exact metric type name yourself.

The `for: 10m` clause means the condition must stay true for 10 consecutive minutes before Prometheus fires the alert, which helps reduce noisy flapping. Like the threshold, `10m` is just a lesson choice, and this page does not start Prometheus or fire any real alert. Alert rules live alongside your Prometheus configuration, and the guiding principle is simple: an alert should only ring when a human can take meaningful action, not on every minor wiggle.

## 1. Symptom first

### 1.1 User

High checkout errors represent a clear symptom, while a full disk is an underlying cause that does not always surface to the user immediately. For that reason, you should write your first alerts close to your Service Level Indicators (SLIs) rather than paging on noisy CPU spikes. Remember that an SLI is a measurement of behavior and an SLO is the target for that measurement, so avoid using the two terms interchangeably.

In the `summary` annotation, clearly state what happened and where the engineer should look first. Our sample summary references the lesson threshold, and while full runbook links are covered in a later course, you can see the basic pattern here. Treat every number in this example as a learning placeholder rather than a live scrape from a production server.

### 1.2 Severity

Use `severity: page` only when users are actively impacted and someone needs to intervene right away; anything that can safely wait until working hours belongs in a ticket. Our sample uses the `page` label because `CheckoutErrorsHigh` indicates active checkout failures, though you should never mark every rule as a page. If a sample mentions a percentage, treat it as an illustrative assumption rather than a specific company's SLO.

PhonePe's actual on-call rotation is not defined here, and the label is purely for demonstration. In practice, your team will route `page` and `ticket` severities to different notification channels, which are omitted in this generic example. Never place secrets or account IDs inside metric labels, and keep in mind that this page does not run Prometheus or connect to a live system.

## 2. for and threshold

### 2.1 Flap

Without a `for` duration, a single transient scrape spike will trigger a page and then immediately resolve on the next scrape, turning your alert log into a noisy storm. Adding `for: 10m` prevents that storm by requiring the condition to persist, though you can tune it to `2m` or `15m` depending on your service. There is no measured flap count in this example; as a good habit, always identify the metric type—counter, gauge, or histogram—before interpreting the number.

On the other hand, setting `for` too high means you will learn about a real outage too slowly, after users have already been waiting for 30 minutes or more. Always keep `for` shorter than your SLO evaluation window—for instance, `10m` here is completely separate from the `30d` window used in the SLO chapter. The output shown below is an illustrative example, as this site does not start a Grafana or Prometheus process.

### 2.2 Threshold 5

The `5` in `checkout_errors > 5` is a round lesson number, whereas your real production threshold should come from a baseline table for your service. Notice that the `expr` value is wrapped in quotes so the greater-than sign (`>`) is not parsed as a YAML block scalar fold, and you can verify metric types using the official docs.

Avoid changing both the threshold and the `for` duration at the same time, because you will not be able to tell which adjustment actually reduced noise. Make one change at a time with a clear reason behind it. There are no before-and-after percentages shown here, and the rule remains a learning example rather than a production configuration.

## 3. What the rule is not

### 3.1 Not an incident

The YAML snippet only defines the shape of an alert rule; an actual fire only happens when Prometheus evaluates the condition as true. Because Prometheus did not run here, we do not even write a fire count of `0`, since `0` itself would imply a live measurement. Keep the distinction clear: an SLI is what you measure, and an SLO is the target you aim for.

Your real Alertmanager notification is what kicks off an incident, so do not confuse it with this static example. The example output simply confirms that the rule shape is valid, and every number should be read as a placeholder rather than a live server scrape.

### 3.2 Group

Inside `groups`, there is one group named `checkout` containing a single rule. While Prometheus can load many rule files in production, this sample focuses on one file so you can master the first rule before adding a second. Any percentage mentioned in these examples is an assumption for learning, not a company's real SLO.

The rule name `CheckoutErrorsHigh` will appear directly in logs and alert notifications, so give it a clear symptom-based name instead of something vague like `step1`. As always, never put secrets or account IDs in metric labels, and remember that this static example does not start Prometheus.

## 4. Read the YAML

### 4.1 Lines

When reading the YAML, check five key parts: the alert name, the quoted `expr` string, the `for: 10m` wait, the `severity: page` label, and the `summary` annotation. The example output notes that the alert has not fired and treats `5` as a lesson threshold. Always check whether the underlying metric is a counter, gauge, or histogram before acting on its value.

YAML relies on consistent two-space indentation, and `expr` is quoted so the parser does not misinterpret the `>` character as a folded block. The output below is purely an example, as this site does not run Grafana or Prometheus.

### 4.2 Connect to SLO

This rule is intentionally not wired to an SLO burn rate yet so that you can focus on symptoms and `for` durations first. Once your SLIs are reliably running, you can introduce burn-rate alerts, though this sample does not include any burn numbers.

Keep in mind that the numbers across chapters serve different purposes: `99.9` in the SLO chapter is an availability assumption, while `5` here is a lesson threshold. Do not combine them into a single calculation without real data, and remember that alerts should only ring when an engineer can take action.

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

