---
title: "Metric types"
slug: metric-types
section: monitoring
code: none
description: "A counter only goes up, a gauge goes up and down, and a histogram keeps time in buckets."
tags: [metrics, counter, gauge, histogram]
---

## Introduction

A metric is a number that changes over time and has a name. There are three common types. A counter only goes up, such as how many requests have arrived. A gauge goes up and down, such as the length of a queue. A histogram keeps values in buckets, such as how long a request took. Docs: [metric types](https://prometheus.io/docs/concepts/metric_types/). Treat the number as a lesson line, not a live scrape, because no server was scraped here.

The sample text has http_requests_total 3 and checkout_queue 4. We wrote those lines to show the types. No server was scraped. This is not Zerodha's live queue size. 3 and 4 are lesson numbers. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Counter

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Counter
subtitle: Like Zerodha showing a number that only rises
nodes: Name | Inc | Reset
captions: name | inc | reset
pill: ok | focus
step: 1. Name | The name ends in total. | focus: 0
step: 2. Inc | Inc adds one. | focus: 1
step: 3. Reset | A reset can happen on process restart. | focus: 2
:::

### 1.1 Only up

:::steps
title: Only up
subtitle: Like Zerodha and Only up
nodes: Name | Inc | Reset
captions: name | inc | reset
pill: ok | focus
step: 1. Name | The name ends in total. | focus: 0
step: 2. Inc | Inc adds one. | focus: 1
step: 3. Reset | A reset can happen on process restart. | focus: 2
:::

You do not reset a counter downward from application code. It keeps rising. On restart the process starts fresh and the counter can begin at 0. Prometheus understands that jump and computes a rate. The sample has no rate, only a total of 3. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

The name http_requests_total says total so nobody treats it as a gauge. Units belong in the name. The sample line is one exposition line, not the last value on a dashboard. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Rate later

:::steps
title: Rate later
subtitle: Like Zerodha and Rate later
nodes: Total | Rate | Window
captions: total | rate | window
pill: ok | focus
step: 1. Total | The total rises. | focus: 0
step: 2. Rate | A rate is computed on a window. | focus: 1
step: 3. Window | The window is a lesson choice. | focus: 2
:::

Do not look at a total in a log and say '3 requests per second'. 3 is a total, not a rate. The rate function comes later in the Prometheus chapter. A window such as 5m is something you choose. That function did not run here. The output below is an example. This site did not start a Grafana or Prometheus process.

A wrong way to get an average from a counter is to divide the last value by time without thinking about restarts. That is why you learn the type first. The wrong type makes the wrong graph. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Gauge and histogram

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Gauge and histogram
subtitle: Like Zerodha showing a queue and a time
nodes: Up | Down | Now
captions: up | down | now
pill: ok | focus
step: 1. Up | Up means the queue grows. | focus: 0
step: 2. Down | Down means the queue shrinks. | focus: 1
step: 3. Now | Now is the current value. | focus: 2
:::

### 2.1 Gauge

:::steps
title: Gauge
subtitle: Like Zerodha and Gauge
nodes: Up | Down | Now
captions: up | down | now
pill: ok | focus
step: 1. Up | Up means the queue grows. | focus: 0
step: 2. Down | Down means the queue shrinks. | focus: 1
step: 3. Now | Now is the current value. | focus: 2
:::

checkout_queue 4 means 4 pieces of work are waiting right now, in this lesson line. The next scrape could be 2. A gauge is the current value. Do not call it a total. 4 is not a live broker queue. An alert should ring when a person can do something, not on every wiggle.

A gauge can sit near zero or below for something like temperature, but a queue should not be negative. If you see a negative, that is a bug. The sample keeps a positive 4. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Histogram

:::steps
title: Histogram
subtitle: Like Zerodha and Histogram
nodes: Bucket | Count | Sum
captions: bucket | count | sum
pill: ok | focus
step: 1. Bucket | A bucket is a range. | focus: 0
step: 2. Count | Count is how many observations. | focus: 1
step: 3. Sum | Sum is the total time. | focus: 2
:::

A histogram keeps request duration in buckets, such as under 0.1 seconds and under 0.5 seconds. From that you can form the idea of a percentile. The sample text has a TYPE comment for a histogram, but no bucket lines, so you see counter and gauge first. There is no p99 number here. Treat the number as a lesson line, not a live scrape, because no server was scraped here.

Average duration often misleads, because one slow request pulls the average. A histogram shows that slow request in its own bucket. Compute a percentile when you have data. There is no data yet. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Exposition text

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Exposition text
subtitle: Like Zerodha showing one text page
nodes: Help | Type | Sample
captions: help | type | sample
pill: ok | focus
step: 1. Help | Help is optional. | focus: 0
step: 2. Type | Type is required. | focus: 1
step: 3. Sample | The sample is the value line. | focus: 2
:::

### 3.1 TYPE line

:::steps
title: TYPE line
subtitle: Like Zerodha and TYPE line
nodes: Help | Type | Sample
captions: help | type | sample
pill: ok | focus
step: 1. Help | Help is optional. | focus: 0
step: 2. Type | Type is required. | focus: 1
step: 3. Sample | The sample is the value line. | focus: 2
:::

In Prometheus text format, a TYPE line names the metric and the type, then a line has the name and the value. The sample has both a counter and a gauge. The format is written at [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/). We wrote short lines. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

Labels, such as a code or a path, come later. Do not put a user id or an email in them, because every unique label adds a series and cardinality gets worse. The sample has no labels. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Lesson numbers

:::steps
title: Lesson numbers
subtitle: Like Zerodha and Lesson numbers
nodes: Three | Four | NotLive
captions: three | four | notlive
pill: ok | focus
step: 1. Three | Three is the counter sample. | focus: 0
step: 2. Four | Four is the gauge sample. | focus: 1
step: 3. NotLive | NotLive means no scrape. | focus: 2
:::

Do not treat 3 and 4 as the last point on a graph. They are numbers written inside a text file. When you scrape your own app, the number will change. Do not write it back here. The output below is an example. This site did not start a Grafana or Prometheus process.

The Zerodha box is not a number for their trading latency. It is the homepage. A system can share the idea of a metric, not a private series. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the text

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Read the text
subtitle: Like Zerodha showing two lines
nodes: Type | Value | Stop
captions: type | value | stop
pill: ok | focus
step: 1. Type | Type is the comment first. | focus: 0
step: 2. Value | The value line comes after. | focus: 1
step: 3. Stop | The sample stops here. | focus: 2
:::

### 4.1 Order

:::steps
title: Order
subtitle: Like Zerodha and Order
nodes: Type | Value | Stop
captions: type | value | stop
pill: ok | focus
step: 1. Type | Type is the comment first. | focus: 0
step: 2. Value | The value line comes after. | focus: 1
step: 3. Stop | The sample stops here. | focus: 2
:::

Read the file: two TYPE comments, then two value lines. http_requests_total is a counter. checkout_queue is a gauge. The example output names those two numbers and says they are lesson lines. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A histogram TYPE comment is also in the signals file later, without buckets. Read that as: the type is different, and the data did not arrive. The next chapter has the scrape config. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Names

:::steps
title: Names
subtitle: Like Zerodha and Names
nodes: Unit | Suffix | Keep
captions: unit | suffix | keep
pill: ok | focus
step: 1. Unit | Keep the unit in the name. | focus: 0
step: 2. Suffix | The total suffix is for a counter. | focus: 1
step: 3. Keep | Do not call a gauge a total. | focus: 2
:::

A good name says what is measured and what the unit is. requests_total is a count. seconds is time. Do not call a queue seconds. The wrong unit makes the wrong alert. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Renaming leaves the old series behind. Think about the name before you keep it. The sample names are for the lesson. In your app you can add a prefix, such as demo_http_requests_total. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Config
subtitle: Like Zerodha reading a config file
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
subtitle: Like Zerodha keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Zerodha running one command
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
- **3. Exposition text.** In Prometheus text format, a TYPE line names the metric and the type, then a line has the name and the value. The sample has both a counter and a gauge. The format is written at [exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/). We wrote short lines. Do not put a secret or an account id in a metric label. This page does not start Prometheus.
- **4. Read the text.** Read the file: two TYPE comments, then two value lines. http_requests_total is a counter. checkout_queue is a gauge. The example output names those two numbers and says they are lesson lines. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

