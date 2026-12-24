---
title: "SLI, SLO, and SLA"
slug: sli-slo-sla
section: monitoring
code: none
description: "An SLI is a measurement, an SLO is a target, and an SLA is a customer promise. 99.9 is a lesson assumption."
tags: [sli, slo, sla, reliability]
---

## Introduction

An SLI (Service Level Indicator) is the measurement that tells you how a service is performing, such as the percentage of requests that succeed. An SLO (Service Level Objective) is the internal target you set for that indicator—for example, 99.9% success—while an SLA (Service Level Agreement) is a formal customer-facing promise that often carries financial credits if breached. You can read the foundational guide in [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/), and remember that this site does not run Grafana or Prometheus.

In our sample YAML, both the `99.9` objective and the `30d` window are illustrative assumptions rather than a real Razorpay contract or measured account data. Every figure on this page is a learning example rather than a production number.

## 1. Three words

### 1.1 SLI

A straightforward SLI is the success ratio: successful requests divided by total requests, where `5xx` responses and timeouts count in the denominator and `2xx` responses count as good unless your product defines success differently. The sample writes out the indicator name rather than a percentage because no live data was collected here.

Keep your SLI separate from vanity metrics like total signups, which reflect growth rather than reliability. Start with one clear SLI rather than five competing ones, and always keep the distinction clear: an SLI is a measurement, while an SLO is a target.

### 1.2 SLO and SLA

An SLO is an internal engineering target that your team uses to drive alerts and reliability work, whereas an SLA is an external commitment to customers. Teams typically set the SLO slightly tighter than the SLA so they catch regressions well before a customer promise is broken. No credit terms appear here because that belongs in a legal contract.

In this lesson, `99.9%` gives the intuition that roughly 1 failure in 1,000 requests is tolerated. Once you have real SLI data from your own service, compute your own target rather than copying `99.9` into production.

## 2. Error budget

### 2.1 Budget

The error budget is the amount of unreliability your SLO allows over its window. At `99.9%`, that budget is tight, and when it is exhausted, engineering teams shift focus from shipping new features to improving reliability—though no spent-budget percentage is tracked on this static page.

Never turn an error budget into a blame tool; it is a planning mechanism for balancing velocity and stability. No specific team or Razorpay budget is referenced here, and you should never store secrets or account IDs in metric labels.

### 2.2 Window

A `30d` rolling window measures the past 30 days relative to today and slides forward each day. We use `30d` because it is a standard textbook example, though you can choose `7d` or `28d` depending on your service.

Shorter windows react faster but are noisier, while longer windows smooth out spikes at the cost of slower reaction time. Every window involves a tradeoff, and no noise percentage is assumed here.

## 3. What not to promise

### 3.1 Not a contract

Never send an engineering SLO YAML file to a customer as if it were an SLA. An SLA is drafted with legal and product teams, whereas an SLO is an internal engineering target—two completely different documents.

Avoid setting a `100%` SLO, because zero error budget leaves no room for maintenance or deployments and halts every release. We use `99.9` here because it is strict without being impossible, and your real target should always come from observed data.

### 3.2 Good events

Exclude internal health-check traffic from your SLI, or your success ratio will look artificially healthy even when users are failing. Measure the user-facing API directly and write the formula down in one clear line so everyone on the team calculates it the same way tomorrow.

In a multi-step checkout flow, attach the SLI to the outcome the user actually feels rather than every internal service hop. Tracking individual hops is the job of distributed tracing, whereas the SLI belongs to the user experience.

## 4. Read the YAML

### 4.1 Keys

The YAML defines `service`, `indicator: success_ratio`, `objective`, `window`, and a `note` clarifying that these values are assumptions. The example output mirrors those fields and confirms there is no measured ratio here.

Here, `checkout` is just a lesson service name rather than a Razorpay product—replace it with your own service name. Notice that `"99.9"` is wrapped in quotes so YAML preserves it as a string.

### 4.2 Alert later

Burn rate measures how fast you are consuming your error budget: page on a fast burn and file a ticket on a slow burn. This sample includes no burn-rate calculation, and the lesson threshold in the alert-design chapter is kept separate until you wire them together.

Paging solely on CPU usage without an SLI is a common beginner mistake that creates noisy, unactionable alerts. Define your success ratio first, build alerts around it, and treat CPU as a supporting saturation signal rather than your SLO.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This SLO note is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```yaml slo.yml
service: checkout
indicator: success_ratio
objective: "99.9"
window: 30d
note: lesson assumption, not a customer contract
```

Example output, not run in CI:

```output
indicator success_ratio
objective 99.9 lesson assumption
window 30d lesson choice
not a measured ratio
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An SLI is a measurement. An SLO is a target. | Use this as the pair.
line: An SLA is a promise to a customer. | Use this as the third word.
line: 99.9 here is a lesson assumption. | Use this before someone treats it as a contract.
line: Do not send this note to a customer as an SLA. | Use this about the YAML.
line: Leave health checks out of the success ratio. | Use this about the formula.
line: No percent was measured on this page. | Use this about the example.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three words.** A simple SLI is the success ratio: successful requests divided by all requests. Include 5xx and timeouts in all. Treat 2xx as good, unless your product says otherwise. The sample writes the formula, not a number, because there is no data. An alert should ring when a person can do something, not on every wiggle.
- **2. Error budget.** The error budget is the failure the SLO allows. At 99.9 the budget is small. When the budget is gone, work on reliability before features. That is the idea of the policy. There is no spent-budget percent here. Do not put a secret or an account id in a metric label. This page does not start Prometheus.
- **3. What not to promise.** Do not send this YAML to a customer as if it were your SLA. An SLA is written with a lawyer and the product side. An SLO is an engineering target. They are different documents. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the YAML.** The YAML has service, indicator success_ratio, objective, window, and a note that this is an assumption. The example output says the same. There is no measured ratio. This page does not start Prometheus.
- **5. Edge.** Write the formula. The number comes later.

## Practice Questions

1. What is an SLI?

:::answer
**Answer:** The number that measures how the service is doing.

1. Success ratio is one example.
2. A signup count is not the SLI.
3. There is no data here.

**Edges:** Write the formula. The number comes later.
:::

2. What is the difference between an SLO and an SLA?

:::answer
**Answer:** An SLO is an internal target. An SLA is a customer promise.

1. The SLO stays tighter.
2. No credit amount is written.
3. 99.9 is an assumption.

**Edges:** Do not send the YAML to a customer.
:::

3. Why not 100 percent?

:::answer
**Answer:** The budget becomes zero.

1. Every deploy stops.
2. 99.9 is a tight lesson.
3. Your number comes after data.

**Edges:** Do not copy it and call it production.
:::

4. Why not put health checks in the SLI?

:::answer
**Answer:** They make the ratio lie.

1. Include the user facing API.
2. Write the rule in one line.
3. A hop is a tracing job.

**Edges:** Keep the step the user feels.
:::

5. What is 30d?

:::answer
**Answer:** A lesson rolling window, not a measurement.

1. 7d is a choice too.
2. No noise percent is given.
3. The window slides forward.

**Edges:** It is a common example in books.
:::

6. Is the error budget blame?

:::answer
**Answer:** No. It is a planning tool.

1. There is no spent percent here.
2. There is no team name.
3. It is not a Razorpay budget.

**Edges:** When the budget is gone, reliability comes first.
:::

## Assignment

On paper, write an SLO note: service demo-pay, indicator success_ratio, objective 99.0, window 28d. Write that 99.0 is a lesson assumption, not an SLA, and why health checks do not enter the ratio. Do not write a measured percent. Do not write a credit amount.

## Q&A

:::qa
How do you separate SLI, SLO, and SLA?
---
An SLI is a measurement, such as a success ratio. An SLO is its internal target. An SLA is a customer promise, often with a credit. They are not one word.

99.9 here is an assumption. It is not a Razorpay contract. No data was measured.
:::

:::qa
What goes into the success ratio?
---
User facing requests. Good is 2xx. All includes 5xx and timeouts. Health checks stay out. Write the formula so tomorrow is the same.

The sample gives no number because there are no events.
:::

:::qa
Why not copy 99.9?
---
It is a lesson assumption, not your data. 100 percent sets the budget to zero. Write your target when the SLI is running.

The intuition is about 1 in 1000. That is not a measurement.
:::

:::qa
What is an error budget?
---
The failure the SLO allows. When it is gone, reliability comes first. It is not a blame tool. It is a planning tool.

There is no spent percent here. There is no team name.
:::

:::qa
Why is a 30 day window an example?
---
It is common in books. It rolls and slides forward. You can choose 7 days or 28 days. No noise percent is given.

A short window is noisy. A long one is slow. That is the tradeoff.
:::

:::qa
Why is a CPU page not the SLO?
---
CPU can be a saturation signal. The user success ratio is closer to the SLO. SLI first, then the alert. Burn rate is a later idea and the sample has no number.

The YAML objective is an assumption, not an alert rule.
:::

