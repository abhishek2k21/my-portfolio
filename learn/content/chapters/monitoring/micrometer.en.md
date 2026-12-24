---
title: Micrometer
slug: micrometer
section: monitoring
description: "Micrometer records metrics inside an app. Here a plain Java concept model stands in, with no jar."
tags: [micrometer, java, counter, metrics]
---

## Introduction

Micrometer is a Java instrumentation library that lets an application record counters, gauges, and timers so that systems like Prometheus can scrape them. Because this site does not include the Micrometer JAR, two plain Java programs model the core idea instead. You can check the official [Micrometer](https://docs.micrometer.io/micrometer/reference/) documentation for the full API, and always verify the metric type before interpreting any number.

In our examples, `PlainCounter` increments twice and prints `orders_placed_total 2`, where `2` is a hardcoded choice rather than a live payment count. Similarly, `PlainTimer` prints `checkout_ms 40`, where `40` is a static sample value; the Paytm card is just a homepage reference, and no Grafana or Prometheus process is running here.

## 1. Library versus model

### 1.1 What the jar does

In real Micrometer, you register a metric using `Counter.builder(...)` and call `increment()`, while a meter registry tracks the value and exposes it as text on `/metrics`. Because the builder class is not present here, we use a plain `int` variable and mark the code with a `concept-model` comment.

Calling it a concept model simply means the code compiles to demonstrate the idea without bundling the library. The output `orders_placed_total 2` is deterministic because we wrote two increments—no live HTTP requests arrived, and every number remains a learning placeholder.

This is a concept model of a Micrometer counter. There is no real library jar. After two increments the total is 2, which the code chose.

```java PlainCounter.java run
public class PlainCounter {
    public static void main(String[] args) {
        // concept-model of a Micrometer counter, plain Java, no micrometer jar
        int ordersPlaced = 0;
        ordersPlaced = ordersPlaced + 1;
        ordersPlaced = ordersPlaced + 1;
        System.out.println("orders_placed_total " + ordersPlaced);
    }
}
```

**Expected output**

```output
orders_placed_total 2
```

### 1.2 Name the same way

The name `orders_placed_total` follows standard counter naming conventions, so never give a gauge a `_total` suffix. When you later switch to the real Micrometer JAR, keeping this exact name ensures your existing dashboards will not break, and remember that an SLI is a measurement while an SLO is a target.

Never put an `order_id` inside a metric label, because every unique order would spin up a brand-new time series; keep high-cardinality IDs in your logs instead. Our sample intentionally uses no labels at all.

## 2. Timer stand-in

### 2.1 Count and time

A real Micrometer timer tracks both an observation count and a total duration, along with histogram buckets. `PlainTimer` simply prints two lines—a count of `1` and `40 ms`—using a chosen constant rather than measuring a real checkout.

We print a fixed `40` instead of calling `System.nanoTime()` because `nanoTime()` changes on every run, whereas a fixed literal keeps the lesson output deterministic. As always, never put secrets or account IDs into metric labels.

The 40 milliseconds are a sample written in the code, not a measurement of a live checkout.

```java PlainTimer.java run
public class PlainTimer {
    public static void main(String[] args) {
        // plain stand-in for a timer that records one checkout
        long millis = 40L;
        System.out.println("checkout_seconds_count 1");
        System.out.println("checkout_ms " + millis);
    }
}
```

**Expected output**

```output
checkout_seconds_count 1
checkout_ms 40
```

### 2.2 Do not graph 40

Never plot `40 ms` as a `p99` or an average, because it is not even a real user observation—it is just a literal in the code. Putting a hardcoded placeholder on a production graph turns it into misleading data.

Once you have the real Micrometer JAR, `timer.record(...)` will capture actual durations and you can build dashboards around them. For now, understanding the concept is enough, and there is no Paytm payment latency number here.

## 3. Where it meets Prometheus

### 3.1 Registry

A Micrometer `PrometheusMeterRegistry` formats your recorded metrics into Prometheus exposition text, often served on a port like `9464` as shown in the previous chapter. No HTTP server runs here; these programs simply write to standard output.

Binders—such as JVM memory metrics—automatically add extra system metrics, though none are included in this sample. Enable binders only when your dashboards actually need them, because every extra series adds to your cardinality budget.

### 3.2 Test the increment

In a unit test, increment a counter twice and assert that its value equals `2`, just like `PlainCounter` demonstrates. Avoid asserting wall-clock durations in tests unless you use a fixed clock, and never add random `sleep()` calls.

If the output is not `2`, check your own increment loop rather than blaming a library—there is no library here, so any bug is in the loop itself.

## 4. Read the programs

### 4.1 Counter file

`PlainCounter` includes a `concept-model` comment, its class name matches the filename, and its expected output fence matches the single line it prints. Since there are two increments, you can clearly see the total rising from `1` to `2` rather than just seeing a single `1`.

### 4.2 Timer file

`PlainTimer` executes two `println` calls where `40L` is a Java `long` literal rather than a live measurement, and the expected output displays both lines without timestamps. When you write a real timer in production, `record(...)` wraps the actual business logic you want to time rather than printing a fixed number.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This concept note, programs are the runnable part is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```text concept.txt
orders_placed_total is a counter name
checkout_ms 40 is a code literal
```

Example output, not run in CI:

```output
no micrometer jar
no scrape
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Micrometer records metrics. This program only models a counter. | Use this about the concept model.
line: orders_placed_total 2 is two increments, not a live total. | Use this about the output.
line: Forty milliseconds here is a code literal. | Use this about the timer.
line: Do not put an order id on a metric label. | Use this about cardinality.
line: No Micrometer jar ran on this page. | Use this if someone looks for the import.
line: Assert the counter. Do not assert a random time. | Use this about tests.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Library versus model.** In real Micrometer you give a name with Counter.builder and call increment. A registry holds the number. Text comes out on /metrics. The builder class is not here, so there is an int variable. The comment says concept-model. The docs link is there so you can check the metric type name yourself.
- **2. Timer stand-in.** A real timer keeps both a count and a total time, with histogram buckets. PlainTimer only prints two lines: count 1 and 40 ms. We chose 40. No checkout time was measured. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Where it meets Prometheus.** A Micrometer registry can be a Prometheus meter registry that builds the text. The port is often 9464, the lesson port from the previous chapter. No HTTP server ran here. The programs only write a line to stdout.
- **4. Read the programs.** PlainCounter's comment is concept-model. The class name matches the file. The output is one line. The expected fence is that same line. This is not a scrape.
- **5. Edge.** The builder class is not here.

## Practice Questions

1. What is the concept model?

:::answer
**Answer:** Plain Java that shows the library idea, not the jar.

1. The comment says concept-model.
2. The output 2 is exact.
3. No request arrived.

**Edges:** The builder class is not here.
:::

2. Why is 2 not a live total?

:::answer
**Answer:** Two increments are written in the code.

1. It is not a payment count.
2. It is not a Paytm number.
3. Assert 2.

**Edges:** Do not add a random sleep.
:::

3. What is 40 ms?

:::answer
**Answer:** A literal in the code, not an observation.

1. Do not call it a p99.
2. nanoTime changes every run.
3. A live latency will differ.

**Edges:** Do not put it on a graph.
:::

4. Why not an order id label?

:::answer
**Answer:** Every order creates a new series.

1. Keep the id in the log.
2. Not in the metric.
3. The sample has no label.

**Edges:** Keep the total suffix on the name.
:::

5. Why did 9464 not run here?

:::answer
**Answer:** No HTTP server started. There is only stdout.

1. The port was the previous chapter's lesson.
2. A binder is extra series.
3. The programs print a line.

**Edges:** There was no scrape.
:::

6. What will timer.record do later?

:::answer
**Answer:** It will take a real duration when the jar exists.

1. Inside it, the code you want to measure.
2. Right now it is a println.
3. Build the dashboard then.

**Edges:** There is no Paytm payment time.
:::

## Assignment

In plain Java, write a counter that increases three times and prints items_total 3. Put concept-model in a comment. On a separate line, write that 3 is not a live metric. Do not write 40 ms as a p99. Do not add an order id label.

## Q&A

:::qa
What does Micrometer do?
---
It lets a Java app record a counter, a gauge, and a timer so Prometheus can scrape them. There is no jar here, so a plain Java concept model stands in.

The outputs 2 and 40 are choices in the code. Not a live payment.
:::

:::qa
Why is the concept-model comment there?
---
So a reader knows this is not a Micrometer class. The idea is shown with an int. Two increments total 2.

This program received no HTTP request.
:::

:::qa
Why do you not treat 40 as latency?
---
It is a long literal, not a user's time. nanoTime changes every run, so it stays fixed. A p99 is computed when there is data.

If you put it on a graph, it becomes a lie.
:::

:::qa
Why not an order id in a label?
---
Every id would be a new series. Keep the id in a log or a trace. Keep the metric name stable, with the total suffix.

The sample has no label at all.
:::

:::qa
Why is the registry not shown here?
---
It is a library class. We used an int. A real registry builds /metrics text. Port 9464 is a lesson port. No server ran.

A binder adds extra metrics. Turn them on when a dashboard asks.
:::

:::qa
What would you assert in a test?
---
2 after two increments. Not the time, unless the value is fixed. A random sleep makes a metric test flaky.

If you do not get 2, count the loop. Do not blame the library. There is no library.
:::

