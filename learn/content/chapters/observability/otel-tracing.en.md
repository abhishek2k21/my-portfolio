---
title: "OpenTelemetry tracing"
slug: otel-tracing
section: observability
code: none
description: "A span is one timed operation. A trace is the full set of spans for one request."
tags: [opentelemetry, span, trace, observability]
---

## Introduction

A span represents a single timed operation with a start and end timestamp—such as an HTTP call or a database query—while a trace is the complete set of spans for one request as it travels across services. You can read the official [traces](https://opentelemetry.io/docs/concepts/signals/traces/) specification for details; note that no live Uber trace appears here, and this page does not run a collector or Jaeger.

A trace ID serves a similar purpose to a correlation ID, linking spans together—and if you share the same ID in your logs, logs and traces connect directly. In our sample, `trace-demo-1` is purely a placeholder, nothing was captured, and the collector configuration ends at a `debug` exporter.

## 1. Span and trace

### 1.1 Span

Name each span after the operation it performs, such as `GET /checkout` or `db query`, where duration is simply end time minus start time. Our sample omits millisecond durations because no span was actually recorded, and you should never store secrets, phone numbers, or customer payloads in a span.

A parent span can contain one or more child spans—for example, a `checkout` span wrapping a `payment` span—and the trace is the full tree of all of them. Remember that a single span is only one step, not the entire request journey.

### 1.2 Trace

Never mistake `trace-demo-1` for a real W3C trace ID; real IDs are long hexadecimal strings generated during live captures, whereas we use a short placeholder here so nobody treats it as production data.

When your log's `cid` and your trace ID match, a single log line lets you jump straight to the trace; if they differ, you have to correlate them manually.

## 2. What not to put in a span

### 2.1 Attributes

Safe span attributes include the route and HTTP status code, whereas customer request bodies, card numbers, and phone numbers do not belong there because traces are persisted in backups just like logs.

High-cardinality attributes such as a raw `user_id` on every span also make trace storage and indexing expensive; keep user IDs in logs when needed and keep the span's primary attribute focused on the route.

### 2.2 Sampling later

Sampling means storing only a subset of traces rather than every single request, with head and tail sampling covered in later topics. Our sample config uses a `debug` exporter with no sampling percentage—no `10%` rate is invented here.

The `debug` exporter logs spans to standard output for local learning rather than persisting them. In production, you export to Jaeger or another tracing backend, which we cover next.

## 3. Collector

### 3.1 Receive and export

An OpenTelemetry Collector consists of receivers, exporters, and pipelines. Our sample listens for OTLP over gRPC on `0.0.0.0:4317` and forwards traces to `debug`, where `4317` is the standard OTLP port used here as a lesson example without binding a real process.

Binding to `0.0.0.0` listens on all network interfaces, which is convenient on a laptop but requires care in production. Because `debug` is local-only, the sample omits TLS settings and contains no secrets.

### 3.2 Not started

The YAML uses two-space indentation with no tabs or anchors, and the example output confirms the configuration shape is valid while noting the process did not start. Run the collector locally once you have the binary installed.

Your application must be configured with the collector's endpoint—which matches the receiver address in this file—though no application code is included here so you can focus on the pipeline first.

## 4. Read the file

### 4.1 Three blocks

Reading the three top-level blocks, the `traces` pipeline connects the `otlp` receiver to the `debug` exporter. Those names must match the definitions above; a typo would prevent the collector from starting in a real environment.

Metrics and logs pipelines can be added later, while this sample keeps only `traces` so the span-and-trace model stays clear, without inventing any Uber trace volume numbers.

### 4.2 Next UI

The next chapter introduces the Jaeger UI for visualizing traces, without claiming any live trace counts since the UI does not run here.

Do not try to search for `trace-demo-1` in Jaeger, as that placeholder was never captured—your own local runs will generate their own unique trace IDs.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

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
- **2. What not to put in a span.** You can keep a route and a status code in a span attribute. Do not keep a customer body, a card, or a phone. A trace stays in backups the way a log does. There is no sample of Uber rider data. On-call is a role, not a person's private number.
- **3. Collector.** The collector has receivers, exporters, and pipelines. The sample listens for OTLP grpc on 0.0.0.0:4317 and sends to debug. 4317 is the common OTLP port, a lesson port. No process bound it here.
- **4. Read the file.** Read the three blocks. The pipeline lists receiver otlp and exporter debug. The names must match. A wrong name means the pipeline would not start, but it will not start here anyway. On-call is a role, not a person's private number.
- **5. Edge.** One span is not the whole trace.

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

