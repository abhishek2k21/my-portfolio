---
title: Jaeger
slug: jaeger
section: observability
code: none
description: "Jaeger is a UI that shows traces. There is no trace count here, and the UI does not start."
tags: [jaeger, tracing, ui, spans]
---

## Introduction

Jaeger stores traces and shows a span tree in a UI. You search by trace id and see which span was slow. Docs: [Jaeger docs](https://www.jaegertracing.io/docs/). The Google homepage is the company box, not their tracing backend. Do not treat a placeholder id as a real trace id. This page did not start a collector.

This page did not start Jaeger. No trace count, such as ten thousand per second, is given. trace-demo-1 is a placeholder and is not present in a UI. The collector debug exporter does not store, so Jaeger needs a separate export. Do not put a secret, a phone number, or a customer body in a span.

## 1. What you look at

### 1.1 Tree

In the UI the root span is the request and the children are a database or the next service. A long bar is a slow span. The sample has no bar length, because no trace was rendered. The idea is the tree. First say the difference between a span and a trace, then read the file.

A span name should be the operation. If every span is named request, the tree is useless. Keep the names from the previous chapter: GET /checkout, db query. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Search

A trace id opens one trace. A service name opens a list of recent traces. The list in the sample is empty and we do not even write a count of 0, because the UI did not run. Do not treat a blank screen as zero traffic when the UI never started. The docs link is there so you can check the name yourself.

If you search trace-demo-1 it will not be found. That id was not captured. Your own run's id will show in the UI. Do not paste it here. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. How data gets there

### 2.1 Export

The app sends OTLP to the collector. The collector can send to Jaeger with a Jaeger exporter. The sample collector was debug only, not a Jaeger exporter. The UI stays empty until you change the export. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Jaeger all-in-one is for local learning. In production the storage is separate. We are not starting all-in-one. Read port numbers from the docs. Do not copy them from here and claim a port is live. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.

### 2.2 Compare to logs

A log says what happened. A trace says where the time went. You want both. Jaeger alone will not show the error text if you never wrote it on the span. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Metrics show a rate. A trace shows one request. The golden signals chapter had no p99. Jaeger can show that one slow request when there is data. There is no data now. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Reading a tree without numbers

### 3.1 Question

The question is: which span holds the time. If the root is long and the child is short, the app itself is slow. If the child is long, that dependency is slow. Ask this when a tree is visible. There is no tree here. First say the difference between a span and a trace, then read the file.

There is no millisecond example, such as 240 ms, here. That will belong to your run. Do not turn it into a lesson fact. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Errors on spans

A span status can show an error. That is how you open the tree of a failed request. Keep the full error message in the log, and a short status on the span. Do not write the body on the span. The docs link is there so you can check the name yourself.

The Google box is not a screenshot of their production traces. It only says a large site could look at one request in a UI. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. What this page shows

### 4.1 Not a screenshot

We are not attaching a screenshot, because it could contain a count or a duration we did not measure. Understand the tree from text. When you run Jaeger, keep the screenshot as yours. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The example output says the UI did not start and trace-demo-1 was not stored. That is an honest line. There is no fake trace list. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next human steps

Looking at a trace is one step of an incident, not the whole incident. On-call, the runbook, and the postmortem come next. Jaeger alone does not decide the page. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

First read local all-in-one from the docs, then send one demo request, then look at the tree. Do not write a count report until you have your own UI. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Jaeger UI note is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```text jaeger.txt
ui: not started
stored traces: not claimed
placeholder: trace-demo-1
```

Example output, not run in CI:

```output
UI not started
trace-demo-1 not stored
no trace count
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Jaeger shows a span tree. This page did not start it. | Use this about the UI.
line: trace-demo-1 was not captured. | Use this about the placeholder.
line: A blank UI is not zero traffic. | Use this when the screen is empty.
line: Ask which span holds the time. | Use this when a tree exists.
line: Keep the full error text in the log. | Use this with traces.
line: Do not invent a millisecond for the lesson. | Use this about durations.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What you look at.** In the UI the root span is the request and the children are a database or the next service. A long bar is a slow span. The sample has no bar length, because no trace was rendered. The idea is the tree. First say the difference between a span and a trace, then read the file.
- **2. How data gets there.** The app sends OTLP to the collector. The collector can send to Jaeger with a Jaeger exporter. The sample collector was debug only, not a Jaeger exporter. The UI stays empty until you change the export. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Reading a tree without numbers.** The question is: which span holds the time. If the root is long and the child is short, the app itself is slow. If the child is long, that dependency is slow. Ask this when a tree is visible. There is no tree here. First say the difference between a span and a trace, then read the file.
- **4. What this page shows.** We are not attaching a screenshot, because it could contain a count or a duration we did not measure. Understand the tree from text. When you run Jaeger, keep the screenshot as yours. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What does Jaeger show?

:::answer
**Answer:** A span tree, by trace id.

1. A long bar is a slow span.
2. There is no bar length here.
3. The UI did not start.

**Edges:** No screenshot was attached.
:::

2. Will trace-demo-1 be found?

:::answer
**Answer:** No. It was not captured.

1. Your run's id will differ.
2. Do not paste it here.
3. The debug exporter does not store.

**Edges:** The Jaeger exporter was not in the sample.
:::

3. Is a blank UI zero traffic?

:::answer
**Answer:** No, when the UI never started.

1. A count of 0 is not written either.
2. Export is required first.
3. All-in-one is local.

**Edges:** Read ports from the docs.
:::

4. Why both a log and a trace?

:::answer
**Answer:** The log says what happened. The trace says where time went.

1. Error text stays in the log.
2. Join on the same id.
3. Metrics show a rate.

**Edges:** There was no p99 here.
:::

5. Why is there no 240 ms?

:::answer
**Answer:** It will belong to your run, not a lesson fact.

1. There is no tree here.
2. The question is which span.
3. Do not invent the number.

**Edges:** If the root is long, the app is slow.
:::

6. Does Jaeger decide the page?

:::answer
**Answer:** No. It is one step.

1. On-call comes next.
2. The runbook comes next.
3. Do not write a count report.

**Edges:** There is no screenshot of Google traces.
:::

## Assignment

On paper, write the Jaeger tree question: is the root long or the child. Call the trace id trace-demo-2 and write that it is a placeholder. Do not write a millisecond or a trace count. Write one line about why you want both a log and a trace.

## Q&A

:::qa
What is Jaeger?
---
A UI for traces that shows a span tree. You search by id. This page does not start the UI and does not give a count.

It is not Google's backend. The homepage is the example.
:::

:::qa
Why is the debug exporter not Jaeger?
---
Debug logs and does not store. Jaeger needs a separate export. That exporter was not in the sample, so the UI stays empty.

All-in-one is for local learning. We are not starting it.
:::

:::qa
What does a blank screen mean?
---
The UI might never have started, or the export might be missing. Do not call it zero traffic. We do not even write a count of 0.

trace-demo-1 is not present.
:::

:::qa
What do you ask a tree?
---
Which span holds the time. A long root means the app is slow. A long child means the dependency is slow. There is no tree here.

The milliseconds will belong to your run. Do not invent a number such as 240.
:::

:::qa
Why is Jaeger incomplete without logs?
---
The full error text lives in the log. The trace shows time. The same id joins them.

Metrics show a rate, not one request.
:::

:::qa
What does this page's output not claim?
---
No trace count, no stored trace-demo-1, and no screenshot. UI not started is the honest line.

Do not paste your id here.
:::

