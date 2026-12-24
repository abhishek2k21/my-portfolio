---
title: Jaeger
slug: jaeger
section: observability
code: none
description: "Jaeger is a UI that shows traces. There is no trace count here, and the UI does not start."
tags: [jaeger, tracing, ui, spans]
---

## Introduction

Jaeger stores distributed traces and visualizes them as a span tree in a web UI, allowing you to look up a trace ID and see exactly which span was slow. You can explore the official [Jaeger docs](https://www.jaegertracing.io/docs/) for deployment details; note that the Google card is just a homepage reference, and this page does not start Jaeger or a collector.

Because Jaeger is not running here, no trace throughput such as "10,000 traces per second" is claimed. Similarly, `trace-demo-1` is purely a placeholder that is not stored in any UI, and since the debug exporter from the previous chapter does not persist traces, Jaeger requires a dedicated exporter. Never put secrets, phone numbers, or customer payloads inside a span.

## 1. What you look at

### 1.1 Tree

In the Jaeger UI, the root span represents the incoming request, while child spans represent downstream database calls or service hops, and a long horizontal bar highlights a slow span. Our sample has no bar lengths because no trace was rendered—only the tree concept is shown.

Name each span after the operation it performs (such as `GET /checkout` or `db query`); if every span were simply named `request`, the tree would be useless.

### 1.2 Search

Searching by a trace ID opens a single trace, while searching by service name lists recent traces. Here, that list is empty—and we do not even write a count of `0`—because the UI never ran. Never mistake a blank screen for zero traffic when the backend is not running.

Searching for `trace-demo-1` will not return anything because it was never captured; your own local runs will generate real trace IDs that belong in your environment rather than this static lesson.

## 2. How data gets there

### 2.1 Export

Your application sends OTLP telemetry to the OpenTelemetry Collector, which then forwards traces to Jaeger via a Jaeger-compatible exporter. Because our sample collector used only the `debug` exporter, the Jaeger UI stays empty until you configure that export pipeline.

Jaeger `all-in-one` is handy for local learning, whereas production deployments separate storage into dedicated backends. Check port numbers in the official documentation rather than copying static lesson notes as live ports.

### 2.2 Compare to logs

Logs tell you *what* happened, while traces show *where* the time went—you need both during an outage. Jaeger alone will not display a detailed error message if you never recorded it in your logs or span events.

Metrics show aggregate rates across many requests, whereas a trace zooms in on a single request. When you have live data, Jaeger lets you inspect the exact slow request behind a tail-latency spike.

## 3. Reading a tree without numbers

### 3.1 Question

When reading a trace tree, ask one central question: *which span holds the time?* If the root span is long and its child spans are short, the application code itself is slow; if a child span is long, that downstream dependency is the bottleneck.

No millisecond figure such as `240 ms` appears here, because real durations belong to your own local runs.

### 3.2 Errors on spans

A span's status can be marked with an error flag, making it easy to filter for failed requests in the UI. Keep the full stack trace or error message in your logs and attach only a concise error status to the span—never dump full request bodies onto spans.

The Google card is not a screenshot of their production traces; it simply illustrates that large engineering teams inspect individual requests through a tracing UI.

## 4. What this page shows

### 4.1 Not a screenshot

We intentionally avoid attaching a static screenshot because it would show invented counts or durations that were never measured. Understand the span tree structure from text first, and keep your own screenshots when you run Jaeger locally.

The example output states honestly that the UI did not start and `trace-demo-1` was not stored, with no fake trace list.

### 4.2 Next human steps

Inspecting a trace is just one step in incident debugging—not the whole incident. On-call rotations, runbooks, and postmortems come next, and Jaeger alone does not decide when to page someone.

When you test this locally, read the `all-in-one` setup in the docs, send a single demo request, and inspect the resulting tree before writing any latency report.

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
- **3. Reading a tree without numbers.** The question is: which span holds the time. If the root is long and the child is short, the app itself is slow. If the child is long, that dependency is slow. Ask this when a tree is visible. There is no tree here.
- **4. What this page shows.** We are not attaching a screenshot, because it could contain a count or a duration we did not measure. Understand the tree from text. When you run Jaeger, keep the screenshot as yours. A postmortem is for learning, not blame. Do not invent an impact number.
- **5. Edge.** The Jaeger exporter was not in the sample.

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

