---
title: Micrometer
slug: micrometer
section: monitoring
description: "Micrometer records metrics inside an app. Here a plain Java concept model stands in, with no jar."
tags: [micrometer, java, counter, metrics]
---

## Introduction

Micrometer is a library a Java app uses to record a counter, a gauge, and a timer, and systems such as Prometheus scrape them. This site has no Micrometer jar. Two programs show the same idea in plain Java. Docs: [Micrometer](https://docs.micrometer.io/micrometer/reference/). First say the type: counter, gauge, or histogram. Then look at the number.

PlainCounter increments twice and prints orders_placed_total 2. 2 is a choice in the code, not a live total of payments. PlainTimer prints checkout_ms 40. 40 is also a sample written in the code. The Paytm homepage is the company box, not their metric. The output below is an example. This site did not start a Grafana or Prometheus process.

## 1. Library versus model

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Library versus model
subtitle: Like Paytm showing one counter
nodes: Record | Name | Scrape
captions: record | name | scrape
pill: ok | focus
step: 1. Record | Record is the increment. | focus: 0
step: 2. Name | The name is the metric. | focus: 1
step: 3. Scrape | The scrape comes from outside. | focus: 2
:::

### 1.1 What the jar does

:::steps
title: What the jar does
subtitle: Like Paytm and What the jar does
nodes: Record | Name | Scrape
captions: record | name | scrape
pill: ok | focus
step: 1. Record | Record is the increment. | focus: 0
step: 2. Name | The name is the metric. | focus: 1
step: 3. Scrape | The scrape comes from outside. | focus: 2
:::

In real Micrometer you give a name with Counter.builder and call increment. A registry holds the number. Text comes out on /metrics. The builder class is not here, so there is an int variable. The comment says concept-model. The docs link is there so you can check the metric type name yourself.

Concept-model means this code is not the library. It shows the idea by compiling. The output orders_placed_total 2 is exact because we wrote two increments. No request arrived. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

:::steps
title: Name the same way
subtitle: Like Paytm and Name the same way
nodes: Total | Unit | Prefix
captions: total | unit | prefix
pill: ok | focus
step: 1. Total | Total is the counter suffix. | focus: 0
step: 2. Unit | The unit later is seconds. | focus: 1
step: 3. Prefix | You can add a demo prefix. | focus: 2
:::

The name orders_placed_total follows the counter habit. Do not call a gauge total. When the jar arrives, keep this name so a dashboard does not break. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not put an order id in a label. Every order would be a new series. Keep the id in the log, not in the metric. The sample has no label at all. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Timer stand-in

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Timer stand-in
subtitle: Like Paytm showing a 40 ms sample
nodes: Count | Ms | Sample
captions: count | ms | sample
pill: ok | focus
step: 1. Count | The count is 1. | focus: 0
step: 2. Ms | The ms is 40. | focus: 1
step: 3. Sample | The sample is in the code. | focus: 2
:::

### 2.1 Count and time

:::steps
title: Count and time
subtitle: Like Paytm and Count and time
nodes: Count | Ms | Sample
captions: count | ms | sample
pill: ok | focus
step: 1. Count | The count is 1. | focus: 0
step: 2. Ms | The ms is 40. | focus: 1
step: 3. Sample | The sample is in the code. | focus: 2
:::

A real timer keeps both a count and a total time, with histogram buckets. PlainTimer only prints two lines: count 1 and 40 ms. We chose 40. No checkout time was measured. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The difference from System.nanoTime is that nanoTime changes every run. That is why we print a fixed 40. The lesson stays stable. A live latency will differ. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

:::steps
title: Do not graph 40
subtitle: Like Paytm and Do not graph 40
nodes: Fixed | Live | Keep
captions: fixed | live | keep
pill: ok | focus
step: 1. Fixed | Fixed is the code's choice. | focus: 0
step: 2. Live | Live will come from your app. | focus: 1
step: 3. Keep | Do not call 40 a p99. | focus: 2
:::

Do not write 40 ms as a p99 or an average. It is not even an observation a user made. It is a literal. The moment you put it on a graph, it becomes a lie. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

When you have the jar, timer.record will take a real duration. Build the dashboard then. The concept is enough for now. There is no number here for Paytm's payment time. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Where it meets Prometheus

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Where it meets Prometheus
subtitle: Like Paytm showing one registry
nodes: App | Text | Scrape
captions: app | text | scrape
pill: ok | focus
step: 1. App | The app records. | focus: 0
step: 2. Text | Text appears on /metrics. | focus: 1
step: 3. Scrape | Prometheus scrapes. | focus: 2
:::

### 3.1 Registry

:::steps
title: Registry
subtitle: Like Paytm and Registry
nodes: App | Text | Scrape
captions: app | text | scrape
pill: ok | focus
step: 1. App | The app records. | focus: 0
step: 2. Text | Text appears on /metrics. | focus: 1
step: 3. Scrape | Prometheus scrapes. | focus: 2
:::

A Micrometer registry can be a Prometheus meter registry that builds the text. The port is often 9464, the lesson port from the previous chapter. No HTTP server ran here. The programs only write a line to stdout. The docs link is there so you can check the metric type name yourself.

A binder, such as JVM memory, adds extra metrics. It is not in the sample. Turn them on when a dashboard asks for them. Extra series are cardinality too. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Test the increment

:::steps
title: Test the increment
subtitle: Like Paytm and Test the increment
nodes: Zero | Two | Assert
captions: zero | two | assert
pill: ok | focus
step: 1. Zero | Start from zero. | focus: 0
step: 2. Two | Two is two calls. | focus: 1
step: 3. Assert | Assert the exact line. | focus: 2
:::

In a test, increment a counter twice and assert 2. Do not assert time unless the sample is fixed. That is what PlainCounter does. Do not add a random sleep. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If the output is not 2, count the increments, not the library. There is no library here. The bug will be in your loop. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the programs

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read the programs
subtitle: Like Paytm showing two Java files
nodes: Int | Plus | Print
captions: int | plus | print
pill: ok | focus
step: 1. Int | The int starts at zero. | focus: 0
step: 2. Plus | Plus runs twice. | focus: 1
step: 3. Print | Print shows total 2. | focus: 2
:::

### 4.1 Counter file

:::steps
title: Counter file
subtitle: Like Paytm and Counter file
nodes: Int | Plus | Print
captions: int | plus | print
pill: ok | focus
step: 1. Int | The int starts at zero. | focus: 0
step: 2. Plus | Plus runs twice. | focus: 1
step: 3. Print | Print shows total 2. | focus: 2
:::

PlainCounter's comment is concept-model. The class name matches the file. The output is one line. The expected fence is that same line. This is not a scrape. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

There are two increments so the difference between 1 and 2 shows. One increment is still a counter, but two makes the rising total obvious. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Timer file

:::steps
title: Timer file
subtitle: Like Paytm and Timer file
nodes: Count | Forty | NotP99
captions: count | forty | notp99
pill: ok | focus
step: 1. Count | The count is 1. | focus: 0
step: 2. Forty | Forty is the code. | focus: 1
step: 3. NotP99 | NotP99 means it is not a percentile. | focus: 2
:::

PlainTimer does two printlns. 40L is a Java long literal. Do not read it as a measurement. The example output is both lines, with no timestamps. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

When you write a real timer, the code inside record will be what you want to measure, not a println. A println is enough for the concept now. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Paytm running one command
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
- **3. Where it meets Prometheus.** A Micrometer registry can be a Prometheus meter registry that builds the text. The port is often 9464, the lesson port from the previous chapter. No HTTP server ran here. The programs only write a line to stdout. The docs link is there so you can check the metric type name yourself.
- **4. Read the programs.** PlainCounter's comment is concept-model. The class name matches the file. The output is one line. The expected fence is that same line. This is not a scrape. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

