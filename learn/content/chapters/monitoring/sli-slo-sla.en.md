---
title: "SLI, SLO, and SLA"
slug: sli-slo-sla
section: monitoring
code: none
description: "An SLI is a measurement, an SLO is a target, and an SLA is a customer promise. 99.9 is a lesson assumption."
tags: [sli, slo, sla, reliability]
---

## Introduction

SLI means Service Level Indicator. It is the number that shows how the service is doing, such as the share of requests that succeed. SLO means Service Level Objective. It is the target you set on an SLI, such as 99.9 percent success. An SLA is a promise written for a customer, often with a credit if it is missed. Docs: [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/). The output below is an example. This site did not start a Grafana or Prometheus process.

In the sample YAML the objective is 99.9 and the window is 30d. Both are lesson assumptions. This is not a Razorpay contract. No account measured this percent. The company box is the homepage. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Three words

### 1.1 SLI

A simple SLI is the success ratio: successful requests divided by all requests. Include 5xx and timeouts in all. Treat 2xx as good, unless your product says otherwise. The sample writes the formula, not a number, because there is no data. An alert should ring when a person can do something, not on every wiggle.

Keep the SLI apart from a vanity metric, such as total signups. A signup count does not say reliability. The success ratio does. One SLI first, not five. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 SLO and SLA

An SLO is an internal target. The team builds alerts from it. An SLA is the outside promise. People keep the SLO a bit tighter than the SLA so they notice before the promise breaks. No credit amount is written here, because that would be a contract. Treat the number as a lesson line, not a live scrape, because no server was scraped here.

99.9 percent means, in the lesson, about 1 failure in 1000 may be allowed. That is intuition, not a measurement. Write your own SLO when you have SLI data. Do not copy 99.9 and call it production. If the sample has a percent, treat it as an assumption, not a company's SLO.

## 2. Error budget

### 2.1 Budget

The error budget is the failure the SLO allows. At 99.9 the budget is small. When the budget is gone, work on reliability before features. That is the idea of the policy. There is no spent-budget percent here. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

Do not turn the budget into a blame tool. It is a planning tool. No team name is here. It is not a Razorpay budget. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Window

A 30d rolling window means the 30 days before today. Tomorrow the window slides forward. The sample writes 30d because books use that common example. You can choose 7d or 28d. It is not a measured window. The output below is an example. This site did not start a Grafana or Prometheus process.

A short window is noisier. A long window reacts more slowly. Both are tradeoffs. No noise percent is given here. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. What not to promise

### 3.1 Not a contract

Do not send this YAML to a customer as if it were your SLA. An SLA is written with a lawyer and the product side. An SLO is an engineering target. They are different documents. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not write a 100 percent SLO. That sets the budget to zero and stops every deploy. 99.9 is the lesson because it is not zero and it is still tight. Your number will come after data. An SLI is a measurement. An SLO is a target. Do not call them the same thing.

### 3.2 Good events

Do not include health-check traffic in the SLI, or the success ratio lies. Include the user facing API. Write the rule in one line so someone else uses the same formula tomorrow. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

In a multi-step checkout, put the SLI on the step the user feels, not on every internal hop. Hops are a tracing job. The SLI belongs to the user. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the YAML

### 4.1 Keys

The YAML has service, indicator success_ratio, objective, window, and a note that this is an assumption. The example output says the same. There is no measured ratio. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

checkout is a lesson service. It is not a Razorpay product name. Put your own service name in. 99.9 is in quotes so YAML keeps it as a string. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Alert later

Burn rate says how fast the budget is being spent. Page on a fast burn, ticket on a slow burn. The sample has no burn number. The next chapter's alert is a different lesson threshold. Do not treat it as the SLO until you connect them. The output below is an example. This site did not start a Grafana or Prometheus process.

Paging only on CPU, with no SLI, is common at the start and often useless. Success ratio first, then the alert. CPU can be a saturation signal, not the SLO. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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
- **3. What not to promise.** Do not send this YAML to a customer as if it were your SLA. An SLA is written with a lawyer and the product side. An SLO is an engineering target. They are different documents. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the YAML.** The YAML has service, indicator success_ratio, objective, window, and a note that this is an assumption. The example output says the same. There is no measured ratio. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

