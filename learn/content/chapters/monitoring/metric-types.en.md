---
title: "Metric types"
slug: metric-types
section: monitoring
code: none
description: "A counter only goes up, a gauge goes up and down, and a histogram keeps time in buckets."
tags: [metrics, counter, gauge, histogram]
---

## Introduction

A metric is a named numeric value that changes over time, and Prometheus organizes metrics into three core types. A counter only increases—tracking cumulative counts like total requests received—while a gauge can move both up and down to reflect current state, such as a queue length. A histogram groups observations into buckets, such as request durations. You can read more in the [metric types](https://prometheus.io/docs/concepts/metric_types/) documentation, and remember that every number here is a static lesson line rather than a live server scrape.

In our sample exposition, `http_requests_total 3` and `checkout_queue 4` are simple lines written to illustrate these types. No server was scraped, these are not Zerodha's live queue sizes, and `3` and `4` are purely placeholder values for learning.

## 1. Counter

### 1.1 Only up

You never decrement or reset a counter downward from application code; it only moves upward. When a process restarts, it starts fresh and the counter can reset back to `0`, which Prometheus handles automatically when computing rates. Our sample shows only a static total of `3` with no rate calculation, and remember never to put secrets or account IDs inside metric labels.

Naming the metric `http_requests_total` with a `_total` suffix makes it clear that it is a cumulative counter rather than a gauge, and including units in the name is a standard convention. Treat this sample line as a single exposition example rather than a live dashboard value, and always check the metric type before reading the number.

### 1.2 Rate later

Avoid looking at a raw counter total in an exposition file and calling it "3 requests per second"—`3` is a cumulative total, not a rate. You compute rates using the `rate()` function over a chosen window such as `5m`, which we will cover in the Prometheus chapter and did not run here.

A common mistake is dividing a counter's latest value by elapsed time without accounting for process restarts. That is why identifying the metric type first matters: picking the wrong type leads directly to misleading graphs.

## 2. Gauge and histogram

### 2.1 Gauge

In this lesson line, `checkout_queue 4` means four work items are currently waiting, and by the next scrape that number could drop to `2`. A gauge represents a point-in-time snapshot rather than a cumulative total, and `4` is an illustrative number rather than a live broker queue.

While gauges like temperature can legitimately dip near or below zero, a queue length should never be negative—seeing a negative queue count signals an instrumentation bug. Keep in mind that an SLI is a measurement while an SLO is a target, so never conflate the two.

### 2.2 Histogram

A histogram records observations like request durations into configurable buckets, such as under `0.1` seconds or under `0.5` seconds, which allows you to estimate percentiles later. Our sample includes a `TYPE` comment for a histogram without any bucket lines so that you can focus on counters and gauges first, meaning there is no `p99` value here.

Average latency often hides real user pain because one slow outlier pulls the mean upward, whereas a histogram isolates that slow request in its own bucket. Once you have real bucket data from a live service, you can compute meaningful percentiles.

## 3. Exposition text

### 3.1 TYPE line

In Prometheus text exposition format (documented under [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/)), a `# TYPE` line declares the metric name and type, followed by the metric name and its current value. Our short sample demonstrates both a counter and a gauge without running Prometheus.

Labels—such as HTTP status codes or request paths—are added later, but you should never put high-cardinality values like user IDs or email addresses in labels because every unique label combination creates a new time series. This sample keeps things simple with no labels at all.

### 3.2 Lesson numbers

Do not treat `3` and `4` as the latest data points on a live chart; they are simply static numbers in a text file. When you scrape your own application, those numbers will change dynamically, and you should keep your live values out of these static examples.

The Zerodha reference on the site is simply a homepage card rather than a claim about their trading latency. Systems share the same metric concepts, not private production series.

## 4. Read the text

### 4.1 Order

Reading the sample file from top to bottom, you see two `# TYPE` comments followed by two value lines: `http_requests_total` as a counter and `checkout_queue` as a gauge. The example output echoes those two numbers and confirms they are static lesson lines rather than a live scrape.

Later, in the signals file, you will see a histogram `TYPE` comment without buckets—read that as a reminder that the metric type is different even when no live data is present. The next chapter covers how Prometheus scrape configuration works.

### 4.2 Names

A well-chosen metric name states both what is being measured and its unit: `_total` signals a count, while `seconds` signals duration. Never name a queue in seconds, because mismatched units lead to broken alerts.

Renaming a metric in production leaves the old time series behind, so think carefully about naming before you ship. While these sample names are kept short for the lesson, you can add a service prefix like `demo_http_requests_total` in your own application.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Prometheus text exposition is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```text metrics.txt
# TYPE http_requests_total counter
# TYPE checkout_queue gauge
http_requests_total 3
checkout_queue 4
```

Example output, not run in CI:

```output
http_requests_total 3 lesson line
checkout_queue 4 lesson line
no scrape
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A counter only goes up. A gauge goes up and down. | Use this to separate types.
line: Three and four are lesson lines, not a live scrape. | Use this about the sample numbers.
line: A total is not a rate. | Use this before someone divides.
line: A histogram keeps times in buckets. | Use this about duration.
line: Do not put a user id in a label. | Use this about cardinality.
line: This page did not scrape a server. | Use this about the example.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Counter.** You do not reset a counter downward from application code. It keeps rising. On restart the process starts fresh and the counter can begin at 0. Prometheus understands that jump and computes a rate. The sample has no rate, only a total of 3. Do not put a secret or an account id in a metric label. This page does not start Prometheus.
- **2. Gauge and histogram.** checkout_queue 4 means 4 pieces of work are waiting right now, in this lesson line. The next scrape could be 2. A gauge is the current value. Do not call it a total. 4 is not a live broker queue. An alert should ring when a person can do something, not on every wiggle.
- **3. Exposition text.** In Prometheus text format, a TYPE line names the metric and the type, then a line has the name and the value. The sample has both a counter and a gauge. The format is written at [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/). We wrote short lines. This page does not start Prometheus.
- **4. Read the text.** Read the file: two TYPE comments, then two value lines. http_requests_total is a counter. checkout_queue is a gauge. The example output names those two numbers and says they are lesson lines. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **5. Edge.** A restart can set a counter back to 0.

## Practice Questions

1. What is the difference between a counter and a gauge?

:::answer
**Answer:** A counter only rises. A gauge goes up and down.

1. The total suffix belongs to a counter.
2. A queue is a gauge.
3. 3 and 4 are lesson numbers.

**Edges:** A restart can set a counter back to 0.
:::

2. Why is 3 not requests per second?

:::answer
**Answer:** 3 is a total, not a rate.

1. The rate function comes later.
2. You choose the window.
3. The function did not run here.

**Edges:** The wrong type is the wrong graph.
:::

3. When is a histogram better than an average?

:::answer
**Answer:** When one slow request pulls the average.

1. Buckets are ranges.
2. There is no p99 here.
3. There is no data yet.

**Edges:** A TYPE comment is not the buckets.
:::

4. Why not put an email in a label?

:::answer
**Answer:** Every unique value creates a new series.

1. Cardinality gets worse.
2. The sample has no label.
3. Do not add a user id either.

**Edges:** Keep a path label only with care.
:::

5. Why is the exposition not a scrape?

:::answer
**Answer:** We wrote the lines in a file.

1. No server started.
2. It is not a Zerodha queue.
3. Do not bring your number here.

**Edges:** The format is in the docs.
:::

6. Why put the unit in the name?

:::answer
**Answer:** So seconds and a count do not mix.

1. Do not call a queue seconds.
2. A rename leaves the old series.
3. You can add a demo prefix.

**Edges:** The wrong unit is the wrong alert.
:::

## Assignment

On paper, write three lines: a counter orders_total 2, a gauge queue 1, and one sentence that a histogram keeps time in buckets. Write that 2 and 1 are lesson lines, not a live scrape. Do not write a rate. Do not write an email label.

## Q&A

:::qa
What are the three metric types?
---
A counter only rises, a gauge goes up and down, and a histogram keeps values in buckets. The name should say the type.

The sample 3 and 4 are lesson lines. There was no scrape.
:::

:::qa
How do you not compute a rate from a counter?
---
Do not divide the last value by time directly. A restart sets it to 0. Prometheus computes rate on a window. That function did not run here.

A 5m window is your choice. The sample has no rate line.
:::

:::qa
Why is a queue a gauge?
---
It can grow and shrink. It is the current value, not a total. A negative would be a bug. The sample 4 is a lesson, not a live broker.

Temperature can be a gauge too. Keep the unit in the name.
:::

:::qa
Why is there no p99 here?
---
The sample has no histogram buckets, only the idea of a TYPE. A percentile needs data. There is no data.

An average can be fooled by one slow request. That is the idea, not a number.
:::

:::qa
What does label cardinality break?
---
Every unique user id creates a new series. Prometheus stores them. Do not make an email or a user id into a label.

The sample has no label at all. Think about a path too.
:::

:::qa
Whose numbers are 3 and 4?
---
Lines we wrote for the lesson. Not a Zerodha queue. When you scrape, the number will change. Do not bring it here.

The exposition format is in the docs. No process started.
:::

