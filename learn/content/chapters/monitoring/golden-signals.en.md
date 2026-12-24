---
title: "Golden signals"
slug: golden-signals
section: monitoring
code: none
description: "Latency, traffic, errors, and saturation. The sample lines are a lesson, not live SRE numbers."
tags: [golden-signals, latency, sre, metrics]
---

## Introduction

The four golden signals—taken from the Google SRE book ([monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/))—ask four fundamental questions about any service: latency (how long requests take), traffic (how much demand the system sees), errors (how many requests fail), and saturation (how full your underlying resources are). This chapter uses static examples rather than live Swiggy latency numbers, and follows a core rule: alerts should only ring when an engineer can take action, not on every small fluctuation.

In our sample exposition, `checkout_errors_total 1` and `http_requests_total 3` are both illustrative lesson lines. There is also a `histogram` `TYPE` comment without any bucket lines, which means latency is modeled separately and no `p99` value is provided here. Keep in mind that an SLI is a measurement while an SLO is a target, and every number on this page is a learning example rather than a live production scrape.

## 1. Four questions

### 1.1 Latency and traffic

Latency is typically measured in seconds, whereas traffic is often viewed as requests per second—a rate computed from a monotonically increasing counter. Because our sample only shows raw totals rather than a rate over time, you should not read `3` as three requests per second. Treat every number here as a static lesson line rather than a live scrape from a running server.

When tracking latency, it is helpful to separate successful requests from failed ones, because fast errors (like an immediate 500 response) or a single slow timeout can skew the overall average. Histograms solve this by capturing distributions, which we cover later; for now, focus on the four core questions and treat any percentage in examples as an assumption rather than a company's live SLO.

### 1.2 Errors and saturation

Always evaluate errors as a ratio against total requests rather than looking at a raw count in isolation. In this sample, `1` error and `3` requests are purely illustrative text, so do not treat `1/3` as a live failure rate. Never place secrets or account IDs inside metric labels, and note that this page does not start Prometheus.

Saturation measures how close a resource—such as CPU, memory, or a work queue—is to its capacity limit. While a queue depth is a gauge, hitting 100% CPU does not always mean users are experiencing pain. That is why you should check errors and latency first, and always identify the metric type (counter, gauge, or histogram) before interpreting the number.

## 2. What to page on

### 2.1 Page errors

Page an on-call engineer when the error ratio or user-facing latency degrades enough to hurt customers. Saturation, by contrast, is usually better suited for a ticket unless a full queue is actively stalling user requests. As covered in the alert design chapter, nothing actually fired here, and this site does not run Grafana or Prometheus.

Having four golden signals does not mean you should create four separate paging rules. Keep paging focused on errors and latency, and display the remaining signals on your dashboards so engineers do not get fatigued by too many pages. You can always check the official docs link to verify metric type names yourself.

### 2.2 Missing signal

If you only monitor CPU usage and have no error metric, you are blind to actual user pain. Adding an error counter should be your first priority; in our sample, that counter is represented as a static lesson line rather than a running application. Remember that an alert should only trigger when someone can act on it.

Monitoring traffic without errors is equally incomplete: if 50 out of 100 requests fail, your dashboards need to show both the incoming traffic and the elevated error rate. While that specific failure scenario is not simulated here, keeping SLIs (measurements) distinct from SLOs (targets) ensures your signals stay clear and actionable.

## 3. Units

### 3.1 Names

A duration metric like `http_request_duration_seconds` should be a histogram, which is why the sample includes a `TYPE` comment for it, whereas `checkout_errors_total` is a counter. Never name a queue length in seconds, because choosing the wrong unit leads to broken queries and misleading alerts. Every value here remains a static lesson line rather than a live server scrape.

A `HELP` comment is optional in Prometheus exposition format; the sample includes one `HELP` line simply to mark it as a lesson example, not production documentation from a company. Any percentage mentioned in these lessons is an assumption for learning, not an actual SLO.

### 3.2 No p99

Calculating a `p99` percentile requires histogram buckets, which this sample intentionally omits—so there is no `200 ms` `p99` or Swiggy latency figure here. As a reminder, never put secrets or account IDs into metric labels, and note that Prometheus is not running on this page.

Avoid using average latency as your primary golden signal, because a single outlier request can pull the mean upward and hide what most users experience. Once you have real bucket data, percentiles give a much clearer picture; until then, always verify the metric type before reading the value.

## 4. Read the text

### 4.1 Lines

Reading the sample from top to bottom, you see a `TYPE` histogram comment, a `HELP` line, and two counter lines. The example output confirms these are static lesson lines with no live scrape, so do not divide `1` by `3` and report it as a production error rate.

In the dashboard chapter, you will place these signals into panels without inventing fake numbers. For now, focus on memorizing the four signal names and keeping placeholders clearly separated from real production values.

### 4.2 Order of learning

So far, the learning path has moved from metric types, scraping, and dashboards to application counters, SLIs, alerts, and now golden signals. Together, the golden signals give you a single, practical checklist rather than a set of rigid numbers.

The Swiggy card on the site is simply a homepage reference, not a claim about their internal order latency. Use these four questions to inspect your own demo service while keeping measurements (SLIs) and targets (SLOs) distinct.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This golden signal sample lines is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```text signals.txt
# TYPE http_request_duration_seconds histogram
# HELP checkout_errors_total failed checkouts, sample line
checkout_errors_total 1
http_requests_total 3
```

Example output, not run in CI:

```output
checkout_errors_total 1 lesson line
http_requests_total 3 lesson line
no p99 and no scrape
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The four signals are latency, traffic, errors, and saturation. | Use this as the list.
line: Three requests in the sample are a total, not a rate. | Use this about the number 3.
line: Do not page on every full CPU. | Use this about saturation.
line: There is no p99 on this page. | Use this when someone asks for a percentile.
line: One and three are lesson lines. | Use this about the sample text.
line: Four signals are not four pages. | Use this about alert noise.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four questions.** Latency is in seconds. Traffic can be requests per second, but that is a rate computed from a counter. The sample has only totals, not a rate. Do not read 3 as per second. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. What to page on.** Page when the error ratio or latency hurts the user. A ticket is often enough on saturation, unless the queue makes the user wait. The alert chapter said the same. Nothing fired here. The output below is an example. This site did not start a Grafana or Prometheus process.
- **3. Units.** http_request_duration_seconds should be a histogram. The sample has a TYPE comment. checkout_errors_total is a counter. Do not name a queue in seconds. The wrong unit makes the wrong alert.
- **4. Read the text.** The text has a TYPE histogram, a HELP sample line, then two counters. The example output says lesson lines and no scrape. Do not turn 1 and 3 into a ratio and call it live. The output below is an example.
- **5. Edge.** There are no histogram buckets.

## Practice Questions

1. What are the names of the four signals?

:::answer
**Answer:** Latency, traffic, errors, and saturation.

1. Latency is time.
2. Traffic is demand.
3. Saturation is a full resource.

**Edges:** Not four pages.
:::

2. Why is 3 not per second?

:::answer
**Answer:** It is a total lesson line.

1. No rate was computed.
2. 1 error is a lesson too.
3. The ratio is not live.

**Edges:** There are no histogram buckets.
:::

3. Why not page on CPU?

:::answer
**Answer:** User pain shows in errors and latency.

1. Saturation can be a ticket.
2. Queue wait is different.
3. Nothing fired here.

**Edges:** CPU alone is incomplete.
:::

4. Why not average latency?

:::answer
**Answer:** One slow request pulls it.

1. A percentile needs data.
2. There is no p99 here.
3. It is not a Swiggy number.

**Edges:** A TYPE comment is not buckets.
:::

5. Is a health check one of the signals?

:::answer
**Answer:** No. User facing errors are the signal.

1. A health check is not in the SLI either.
2. Traffic is user demand.
3. The sample is not an app.

**Edges:** The checklist is not a number.
:::

6. What is the HELP line?

:::answer
**Answer:** An optional comment that says sample.

1. A company did not write it.
2. TYPE is histogram.
3. There was no scrape.

**Edges:** The two counters are the lesson.
:::

## Assignment

On paper, write the four signals and one metric name for each: latency in seconds, traffic as requests_total, errors as errors_total, and saturation as a queue gauge. Write that you will not add a rate or a p99. Call 1 and 3 lesson lines. Keep the page only on user pain.

## Q&A

:::qa
What are the golden signals?
---
Latency, traffic, errors, and saturation. Those four questions are about user health. The idea is from the SRE book. It is not a Swiggy number.

The sample lines 1 and 3 are the lesson. No rate was computed.
:::

:::qa
How do traffic and a counter relate?
---
Traffic is demand. A counter holds a total. A per-second rate is a different function and it did not run here. 3 is a total.

Latency is seconds. Do not mix the units.
:::

:::qa
Why look at errors as a ratio?
---
A count without traffic is incomplete. 1 and 3 are lesson text. Do not claim their ratio as live.

Do not turn health checks into the error signal.
:::

:::qa
Why not page on saturation?
---
A full CPU is not always user pain. A ticket can be enough until a queue makes people wait. Keep the page on error or latency.

Four signals are not four pages.
:::

:::qa
Why is p99 absent?
---
There are no buckets. An average misleads. No 200 ms is written. There is no data.

A TYPE comment only states the type.
:::

:::qa
Why is the checklist not a number?
---
There are four names, not a measurement. It reminds you of the chapter order. Ask the questions of your own demo service.

The homepage is the company example.
:::

