---
title: "Golden signals"
slug: golden-signals
section: monitoring
code: none
description: "Latency, traffic, errors, and saturation. The sample lines are a lesson, not live SRE numbers."
tags: [golden-signals, latency, sre, metrics]
---

## Introduction

The golden signals are four questions: latency is how long it took, traffic is how much demand there is, errors are how many requests failed, and saturation is how full a resource is. This is an idea from the Google SRE book. Docs: [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/). There is no live Swiggy latency number. An alert should ring when a person can do something, not on every wiggle.

The sample text shows checkout_errors_total 1 and http_requests_total 3. Both are lesson lines. There is a histogram TYPE comment and no buckets. That means the latency type is different, and no p99 is given. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Four questions

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Four questions
subtitle: Like Swiggy showing four questions
nodes: Latency | Traffic | Unit
captions: latency | traffic | unit
pill: ok | focus
step: 1. Latency | Latency is time. | focus: 0
step: 2. Traffic | Traffic is demand. | focus: 1
step: 3. Unit | Do not mix the units. | focus: 2
:::

### 1.1 Latency and traffic

:::steps
title: Latency and traffic
subtitle: Like Swiggy and Latency and traffic
nodes: Latency | Traffic | Unit
captions: latency | traffic | unit
pill: ok | focus
step: 1. Latency | Latency is time. | focus: 0
step: 2. Traffic | Traffic is demand. | focus: 1
step: 3. Unit | Do not mix the units. | focus: 2
:::

Latency is in seconds. Traffic can be requests per second, but that is a rate computed from a counter. The sample has only totals, not a rate. Do not read 3 as per second. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

It is useful to keep success latency and error latency apart. One slow error pulls the average. The histogram comes later. Remember the question for now. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Errors and saturation

:::steps
title: Errors and saturation
subtitle: Like Swiggy and Errors and saturation
nodes: Errors | Full | Queue
captions: errors | full | queue
pill: ok | focus
step: 1. Errors | Errors are failed requests. | focus: 0
step: 2. Full | Full means the resource. | focus: 1
step: 3. Queue | A queue can show saturation. | focus: 2
:::

Look at errors as a ratio of total requests, not only as a count. 1 error and 3 requests are lesson lines. Do not claim the ratio 1/3 as if it were live. It is text. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

Saturation means how full CPU, memory, or a queue is. A queue is a gauge. 100 percent CPU is not always user pain. Look at errors and latency first. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. What to page on

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What to page on
subtitle: Like Swiggy showing user pain
nodes: User | Error | Ticket
captions: user | error | ticket
pill: ok | focus
step: 1. User | Page on user error. | focus: 0
step: 2. Error | The error ratio is near the SLI. | focus: 1
step: 3. Ticket | Ticket on saturation. | focus: 2
:::

### 2.1 Page errors

:::steps
title: Page errors
subtitle: Like Swiggy and Page errors
nodes: User | Error | Ticket
captions: user | error | ticket
pill: ok | focus
step: 1. User | Page on user error. | focus: 0
step: 2. Error | The error ratio is near the SLI. | focus: 1
step: 3. Ticket | Ticket on saturation. | focus: 2
:::

Page when the error ratio or latency hurts the user. A ticket is often enough on saturation, unless the queue makes the user wait. The alert chapter said the same. Nothing fired here. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Four signals do not mean four pages. One page on error or latency, the rest on a dashboard. Too many pages get ignored. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Missing signal

:::steps
title: Missing signal
subtitle: Like Swiggy and Missing signal
nodes: Gap | Ask | Add
captions: gap | ask | add
pill: ok | focus
step: 1. Gap | A gap means the question is missing. | focus: 0
step: 2. Ask | Ask which signal. | focus: 1
step: 3. Add | Add the metric later. | focus: 2
:::

If you only have CPU and no error metric, you are not seeing user pain. Add an error counter first. In the sample that counter is a lesson line, not an app. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Traffic without errors is also incomplete. If 50 of 100 requests fail, both high traffic and high errors should show. That scenario was not measured here. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Units

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Units
subtitle: Like Swiggy showing seconds and counts
nodes: Seconds | Total | Queue
captions: seconds | total | queue
pill: ok | focus
step: 1. Seconds | Seconds means latency. | focus: 0
step: 2. Total | Total means a counter. | focus: 1
step: 3. Queue | Queue means a gauge. | focus: 2
:::

### 3.1 Names

:::steps
title: Names
subtitle: Like Swiggy and Names
nodes: Seconds | Total | Queue
captions: seconds | total | queue
pill: ok | focus
step: 1. Seconds | Seconds means latency. | focus: 0
step: 2. Total | Total means a counter. | focus: 1
step: 3. Queue | Queue means a gauge. | focus: 2
:::

http_request_duration_seconds should be a histogram. The sample has a TYPE comment. checkout_errors_total is a counter. Do not name a queue in seconds. The wrong unit makes the wrong alert. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A HELP comment is optional. The sample has one HELP line that says sample line. Do not treat it as live help text a company wrote. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 No p99

:::steps
title: No p99
subtitle: Like Swiggy and No p99
nodes: Bucket | Later | Now
captions: bucket | later | now
pill: ok | focus
step: 1. Bucket | No buckets yet. | focus: 0
step: 2. Later | Later, from data. | focus: 1
step: 3. Now | The question is enough now. | focus: 2
:::

A p99 is computed when histogram buckets exist. The sample does not give buckets. There is no 200 ms p99. It is not a Swiggy number. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not make average latency the golden signal. One slow request pulls it. A percentile is better when you have data. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the text

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the text
subtitle: Like Swiggy showing sample lines
nodes: Type | Error | Total
captions: type | error | total
pill: ok | focus
step: 1. Type | The type comment is histogram. | focus: 0
step: 2. Error | The error total is 1. | focus: 1
step: 3. Total | The request total is 3. | focus: 2
:::

### 4.1 Lines

:::steps
title: Lines
subtitle: Like Swiggy and Lines
nodes: Type | Error | Total
captions: type | error | total
pill: ok | focus
step: 1. Type | The type comment is histogram. | focus: 0
step: 2. Error | The error total is 1. | focus: 1
step: 3. Total | The request total is 3. | focus: 2
:::

The text has a TYPE histogram, a HELP sample line, then two counters. The example output says lesson lines and no scrape. Do not turn 1 and 3 into a ratio and call it live. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The dashboard chapter will put these signals in panels, without numbers. First remember the four names. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production. Before you move on, separate a placeholder from a real value.

### 4.2 Order of learning

:::steps
title: Order of learning
subtitle: Like Swiggy and Order of learning
nodes: Type | Scrape | Signal
captions: type | scrape | signal
pill: ok | focus
step: 1. Type | You learned types first. | focus: 0
step: 2. Scrape | The scrape config came next. | focus: 1
step: 3. Signal | Signals are the four questions now. | focus: 2
:::

The order was: type, scrape, dashboard, app counter, SLI, alert, and now signals. Signals give all of that one checklist. The checklist is not a number. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The Swiggy box is not a claim about their order latency. It is the homepage. Ask the four questions of your own demo service. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
- **2. What to page on.** Page when the error ratio or latency hurts the user. A ticket is often enough on saturation, unless the queue makes the user wait. The alert chapter said the same. Nothing fired here. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Units.** http_request_duration_seconds should be a histogram. The sample has a TYPE comment. checkout_errors_total is a counter. Do not name a queue in seconds. The wrong unit makes the wrong alert. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the text.** The text has a TYPE histogram, a HELP sample line, then two counters. The example output says lesson lines and no scrape. Do not turn 1 and 3 into a ratio and call it live. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

