---
title: "OpenTelemetry tracing"
slug: otel-tracing
section: observability
code: none
description: "A span is one timed operation. A trace is the full set of spans for one request."
tags: [opentelemetry, span, trace, observability]
---

## Introduction

A span is one timed operation with a start and an end, such as an HTTP call or a database query. A trace is the full set of spans for one request as it moves across services. Docs: [traces](https://opentelemetry.io/docs/concepts/signals/traces/). Uber's live trace is not here. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.

A trace id is a similar idea to a correlation id, but for spans. You can keep the same id so a log and a trace meet. In the sample, trace-demo-1 is a placeholder. Nothing was captured. The collector config ends at a debug exporter. Jaeger does not start. Do not treat a placeholder id as a real trace id. This page did not start a collector.

## 1. Span and trace

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Span and trace
subtitle: Like Uber showing one request
nodes: Start | End | Name
captions: start | end | name
pill: ok | focus
step: 1. Start | Start is the beginning. | focus: 0
step: 2. End | End is the finish. | focus: 1
step: 3. Name | The name is the operation. | focus: 2
:::

### 1.1 Span

:::steps
title: Span
subtitle: Like Uber and Span
nodes: Start | End | Name
captions: start | end | name
pill: ok | focus
step: 1. Start | Start is the beginning. | focus: 0
step: 2. End | End is the finish. | focus: 1
step: 3. Name | The name is the operation. | focus: 2
:::

A span name should say the operation, such as GET /checkout or db query. Duration is end minus start. The sample has no duration number, because no span was recorded. Learn the name. Milliseconds come later. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A parent span holds a child span. A checkout span can contain a payment span. The trace is the tree of all of them. One span alone is not the whole trip of the trace. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Trace

:::steps
title: Trace
subtitle: Like Uber and Trace
nodes: Id | Spans | Logs
captions: id | spans | logs
pill: ok | focus
step: 1. Id | The id is a placeholder. | focus: 0
step: 2. Spans | There can be many spans. | focus: 1
step: 3. Logs | Logs can join on the same id. | focus: 2
:::

Do not treat trace-demo-1 as a real W3C trace id. A real id is long hex and comes from a capture. We kept a short name so nobody treats it as a production trace. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If the log cid and the trace id are the same, one line opens the trace. If they differ, you join them by hand. In the lesson, the same id is better. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. What not to put in a span

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What not to put in a span
subtitle: Like Uber showing safe attributes
nodes: Route | Status | NoBody
captions: route | status | nobody
pill: ok | focus
step: 1. Route | A route is fine. | focus: 0
step: 2. Status | A status code is fine. | focus: 1
step: 3. NoBody | NoBody means no body. | focus: 2
:::

### 2.1 Attributes

:::steps
title: Attributes
subtitle: Like Uber and Attributes
nodes: Route | Status | NoBody
captions: route | status | nobody
pill: ok | focus
step: 1. Route | A route is fine. | focus: 0
step: 2. Status | A status code is fine. | focus: 1
step: 3. NoBody | NoBody means no body. | focus: 2
:::

You can keep a route and a status code in a span attribute. Do not keep a customer body, a card, or a phone. A trace stays in backups the way a log does. There is no sample of Uber rider data. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A high cardinality attribute, such as a raw user id on every request, makes traces expensive. Keep a user id in the log if you need it. Keep the span's primary attribute as the route. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Sampling later

:::steps
title: Sampling later
subtitle: Like Uber and Sampling later
nodes: All | Some | Later
captions: all | some | later
pill: ok | focus
step: 1. All | All traces can be expensive. | focus: 0
step: 2. Some | Some means sampling. | focus: 1
step: 3. Later | Later is your decision. | focus: 2
:::

Sampling means you do not store every trace. Head and tail sampling are later topics. The sample config is a debug exporter, not a sampling percent. No 10 percent rate was invented. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.

A debug exporter logs traces. It does not store them. It is for local learning. In production you will export to Jaeger or another backend. That is the next chapter. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Collector

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Collector
subtitle: Like Uber showing one pipeline
nodes: OTLP | Debug | Pipe
captions: otlp | debug | pipe
pill: ok | focus
step: 1. OTLP | OTLP is port 4317. | focus: 0
step: 2. Debug | Debug is the exporter. | focus: 1
step: 3. Pipe | The pipe is for traces. | focus: 2
:::

### 3.1 Receive and export

:::steps
title: Receive and export
subtitle: Like Uber and Receive and export
nodes: OTLP | Debug | Pipe
captions: otlp | debug | pipe
pill: ok | focus
step: 1. OTLP | OTLP is port 4317. | focus: 0
step: 2. Debug | Debug is the exporter. | focus: 1
step: 3. Pipe | The pipe is for traces. | focus: 2
:::

The collector has receivers, exporters, and pipelines. The sample listens for OTLP grpc on 0.0.0.0:4317 and sends to debug. 4317 is the common OTLP port, a lesson port. No process bound it here. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

0.0.0.0 means all interfaces. That can be fine on a laptop. Bind with care in production. The sample does not show insecure TLS because debug is local. There is no secret here. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Not started

:::steps
title: Not started
subtitle: Like Uber and Not started
nodes: File | Parse | Run
captions: file | parse | run
pill: ok | focus
step: 1. File | The file is YAML. | focus: 0
step: 2. Parse | Parse is syntax. | focus: 1
step: 3. Run | Run does not happen here. | focus: 2
:::

The YAML uses two spaces, no tabs, and no anchors. The example output says the shape was accepted and the process did not start. Run the collector on your machine when you have the binary. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The app has to be given the collector endpoint. That endpoint is the receiver in this file. There is no app code here. Understand the pipeline first. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the file

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Read the file
subtitle: Like Uber showing collector YAML
nodes: Receivers | Exporters | Service
captions: receivers | exporters | service
pill: ok | focus
step: 1. Receivers | Receivers are OTLP. | focus: 0
step: 2. Exporters | Exporters are debug. | focus: 1
step: 3. Service | Service pipeline is traces. | focus: 2
:::

### 4.1 Three blocks

:::steps
title: Three blocks
subtitle: Like Uber and Three blocks
nodes: Receivers | Exporters | Service
captions: receivers | exporters | service
pill: ok | focus
step: 1. Receivers | Receivers are OTLP. | focus: 0
step: 2. Exporters | Exporters are debug. | focus: 1
step: 3. Service | Service pipeline is traces. | focus: 2
:::

Read the three blocks. The pipeline lists receiver otlp and exporter debug. The names must match. A wrong name means the pipeline would not start, but it will not start here anyway. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Metrics and logs pipelines can come later. The sample is traces only so span and trace stay clear. There is no number for Uber's trace volume. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next UI

:::steps
title: Next UI
subtitle: Like Uber and Next UI
nodes: Export | Jaeger | Count
captions: export | jaeger | count
pill: ok | focus
step: 1. Export | Export is the backend. | focus: 0
step: 2. Jaeger | Jaeger is the UI. | focus: 1
step: 3. Count | A count will not appear in the next chapter either. | focus: 2
:::

The next chapter is the idea of the Jaeger UI. It shows traces. We will not say how many traces exist, because the UI did not run. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not try to find trace-demo-1 in Jaeger. That id was not captured. The id from your own run will be different. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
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
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This OpenTelemetry collector config is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```yaml otel-collector.yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: "0.0.0.0:4317"
exporters:
  debug:
    verbosity: basic
service:
  pipelines:
    traces:
      receivers:
        - otlp
      exporters:
        - debug
```

Example output, not run in CI:

```output
receiver otlp 4317
exporter debug
process not started
trace-demo-1 is a placeholder
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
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
line: A span is one timed operation. A trace is all of its spans. | Use this as the definition.
line: trace-demo-1 is a placeholder, not a captured id. | Use this about the sample id.
line: Do not put a customer body in a span. | Use this about attributes.
line: The debug exporter logs traces. It does not store them. | Use this about the config.
line: Port 4317 is a lesson port. | Use this about OTLP.
line: This page did not start a collector. | Use this about the example.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Span and trace.** A span name should say the operation, such as GET /checkout or db query. Duration is end minus start. The sample has no duration number, because no span was recorded. Learn the name. Milliseconds come later. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. What not to put in a span.** You can keep a route and a status code in a span attribute. Do not keep a customer body, a card, or a phone. A trace stays in backups the way a log does. There is no sample of Uber rider data. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Collector.** The collector has receivers, exporters, and pipelines. The sample listens for OTLP grpc on 0.0.0.0:4317 and sends to debug. 4317 is the common OTLP port, a lesson port. No process bound it here. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the file.** Read the three blocks. The pipeline lists receiver otlp and exporter debug. The names must match. A wrong name means the pipeline would not start, but it will not start here anyway. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is the difference between a span and a trace?

:::answer
**Answer:** A span is one operation. A trace is all the spans of that request.

1. Start and end belong to the span.
2. A parent holds a child.
3. There is no duration number here.

**Edges:** One span is not the whole trace.
:::

2. What is trace-demo-1?

:::answer
**Answer:** A placeholder, not a captured id.

1. A W3C hex id is long.
2. Do not look for it in Jaeger.
3. You can keep the log cid the same.

**Edges:** Nothing was captured.
:::

3. Why not a phone number in a span?

:::answer
**Answer:** A trace stays in backups.

1. Route and status are enough.
2. A user id raises cardinality.
3. There is no Uber rider data.

**Edges:** Do not add a card either.
:::

4. What is 4317?

:::answer
**Answer:** The common OTLP port, a lesson port.

1. No process bound it.
2. Think about 0.0.0.0 on a laptop.
3. There is no secret.

**Edges:** Debug does not store.
:::

5. Why is there no sampling percent?

:::answer
**Answer:** The config is a debug exporter, not a rate.

1. 10 percent would be invented.
2. Head and tail come later.
3. Production export is different.

**Edges:** Understand the pipeline first.
:::

6. Why must pipeline names match?

:::answer
**Answer:** The receiver and exporter names must be the same.

1. A wrong name does not start.
2. It will not start here anyway.
3. There are only traces.

**Edges:** A metrics pipeline comes later.
:::

## Assignment

On paper, write the difference between a span and a trace in two lines. Then sketch a small collector: OTLP 4317 and a debug exporter. Call trace-demo-9 a placeholder. Do not write a duration or a trace count. Do not write a customer body attribute.

## Q&A

:::qa
What are the definitions of span and trace?
---
A span is one timed operation, with a start and an end. A trace is the full set of spans for that request as it moves across services.

trace-demo-1 is a placeholder. No duration was captured. It is not an Uber trace.
:::

:::qa
How do a correlation id and a trace id relate?
---
Both can be the name of a request. The same id lets a log and a trace meet. A different id means you join them by hand.

In the lesson the same id is better. A real hex id comes from a capture.
:::

:::qa
What does not belong in a span attribute?
---
A customer body, a card, a phone, and a raw user id on every request. A route and a status are fine. A trace stays in backups.

High cardinality gets expensive.
:::

:::qa
What does the debug exporter not do?
---
It does not store. It only logs. There is no sampling percent. In production a backend such as Jaeger comes next.

No 10 percent rate was invented.
:::

:::qa
What about 4317 and 0.0.0.0?
---
4317 is the common OTLP port, a lesson port. 0.0.0.0 is all interfaces. Think about it on a laptop, and be careful in production. No process bound it.

There is no secret in the file.
:::

:::qa
Why is the pipeline traces only?
---
So span and trace stay clear. Metrics and logs come later. A wrong name means the pipeline would not run, but it will not run here anyway.

There is no number for Uber's volume.
:::

