---
title: Prometheus
slug: prometheus
section: monitoring
code: none
description: "Prometheus scrapes text exposition from targets. localhost:9464 is an example."
tags: [prometheus, scrape, metrics, devops]
---

## Introduction

Prometheus is a time-series database that pulls text exposition from configured targets on a schedule, a process known as scraping. A minimal configuration defines a `job_name` and a list of `targets`, as detailed in the official [configuration](https://prometheus.io/docs/prometheus/latest/configuration/configuration/) docs. Every value here is a learning example rather than a live production system.

In our sample config, the job is `demo-app` and the target is `localhost:9464`—an example local port rather than a Google metrics server. Similarly, `scrape_interval: 15s` is simply a lesson choice, and this page does not start Prometheus or place any secrets in metric labels.

## 1. Pull, not push

### 1.1 Pull

Your application exposes metrics in text format at an HTTP endpoint such as `/metrics`, and Prometheus fetches that URL on a regular interval. In this standard pull model, the app does not push metrics to Prometheus; Pushgateway is a separate tool meant only for short-lived batch jobs.

If a target goes down, the scrape fails and Prometheus records an `up` metric of `0`. That series is not shown in our static sample, as this site does not start a Grafana or Prometheus process.

### 1.2 Job and target

Setting `job_name: demo-app` attaches a `job` label to every time series scraped from that job, while `targets` lists `"localhost:9464"`. Port `9464` is a common example port for client libraries, though your own application may listen on a different port.

A single job can scrape multiple targets, but our sample keeps one entry so the list stays easy to read. Only add a second target when a real second process exists, and never configure fake hosts.

## 2. Interval

### 2.1 15s is a choice

Setting `scrape_interval: 15s` tells Prometheus to pull metrics every 15 seconds. Faster scrapes increase CPU and network load, while slower scrapes can miss brief traffic spikes, though no live lag is measured here.

The `global` interval applies to every job unless a specific job overrides it. In this sample, only the global setting is defined; consider dropping to `5s` for a single job only when its dashboards genuinely require finer resolution.

### 2.2 Timeout

`scrape_timeout` must always be shorter than `scrape_interval`. Our sample omits the timeout so it falls back to the documented default; if a target takes longer than the interval to respond, the scrape fails.

Never mask a slow `/metrics` endpoint by raising the timeout above the scrape interval. Instead, make the target respond faster and avoid running heavy database queries inside `/metrics`.

## 3. What you query later

### 3.1 PromQL later

PromQL is Prometheus's query language—for example, `rate(http_requests_total[5m])` computes a per-second rate from a counter over a 5-minute window. That query is not part of this config file, and `5m` is simply an illustrative window rather than measured traffic.

Never apply `rate()` to a gauge without thinking through what it means; to inspect the current length of a queue, querying the plain gauge metric name is enough.

### 3.2 Labels again

Prometheus automatically attaches `job` and `instance` labels to scraped series, where `instance` holds the target address string. You can add custom labels in your configuration, but never add high-cardinality fields like `user_id`.

Relabeling rules are powerful, yet they can easily hide misconfigured targets when you are just starting out. This sample omits relabeling so you can verify a clean static target first.

## 4. Read the YAML

### 4.1 Shape

The YAML config uses consistent two-space indentation: `global.scrape_interval` at the top, followed by `scrape_configs` with one job, `static_configs`, and a single target. The example output confirms these fields and notes that no Prometheus process was started.

Tabs break YAML parsing, and you should avoid YAML anchors since many simplified parsers do not support them. A production Prometheus server accepts many additional keys, but this minimal shape is completely valid.

### 4.2 Replace

When you run your own application, update the target port to match where `/metrics` is actually served, and replace `localhost` with the server's real address if Prometheus runs on another host.

The Google card on the homepage is simply a company reference, not a claim about Google's internal scrape interval. Keep `15s` as a learning starting point and never store secrets in metric labels.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Prometheus scrape config is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```yaml prometheus.yml
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: demo-app
    static_configs:
      - targets:
          - "localhost:9464"
```

Example output, not run in CI:

```output
job demo-app
target localhost:9464
interval 15s lesson choice
process not started
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A scrape is Prometheus pulling text from a target. | Use this as the definition.
line: Fifteen seconds here is a lesson interval. | Use this about 15s.
line: localhost:9464 is an example port. | Use this about the target.
line: Do not put rate on a gauge without thinking. | Use this about queries.
line: This page did not start Prometheus. | Use this about the example.
line: Keep the YAML in two spaces, with no tabs. | Use this when copying.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Pull, not push.** The app serves text on a URL, such as /metrics. Prometheus opens that URL on an interval. In this basic model the app does not push to Prometheus. Pushgateway is a different tool. Do not use it at the start unless the job is short-lived. First say the type: counter, gauge, or histogram. Then look at the number.
- **2. Interval.** scrape_interval 15s means a pull every 15 seconds. That is a lesson choice. A faster scrape is more load. A slower one can miss a short spike. There is no measured lag here. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. What you query later.** PromQL is Prometheus's query language. rate(http_requests_total[5m]) computes a per-second rate from a counter on a 5 minute window. That query is not in the sample config. 5m can be a lesson window, not measured traffic. First say the type: counter, gauge, or histogram. Then look at the number.
- **4. Read the YAML.** The YAML uses two spaces. global scrape_interval, then a scrape_configs list, one job, static_configs, one target. The example output names those three things and says the process did not start. An SLI is a measurement. An SLO is a target. Do not call them the same thing.
- **5. Edge.** A down-target graph is not shown.

## Practice Questions

1. What is a scrape?

:::answer
**Answer:** Prometheus pulling text exposition.

1. The app does not push in the basic model.
2. Pushgateway is later.
3. No process ran here.

**Edges:** A down-target graph is not shown.
:::

2. What is 9464?

:::answer
**Answer:** A lesson port, not a Google server.

1. Your port can differ.
2. The job is demo-app.
3. One target is enough for now.

**Edges:** Do not write a fake host.
:::

3. Is 15s a measurement?

:::answer
**Answer:** No. It is a lesson interval.

1. A faster scrape is more load.
2. There is no lag number.
3. Global applies to every job.

**Edges:** Keep the timeout shorter than the interval.
:::

4. Why not put rate on a gauge?

:::answer
**Answer:** A gauge is the current value.

1. Rate runs on a counter.
2. 5m is a window choice.
3. The query is not in the config.

**Edges:** That was the difference in the types chapter.
:::

5. Who adds the instance label?

:::answer
**Answer:** Prometheus, from the target string.

1. Do not add a user id.
2. No relabel at the start.
3. Cardinality is the same problem.

**Edges:** The sample has no extra labels.
:::

6. Why no tabs in the YAML?

:::answer
**Answer:** The parser rejects tabs.

1. Two spaces.
2. No anchor.
3. A live Prometheus may accept more keys.

**Edges:** The shape is valid.
:::

## Assignment

On paper, write a scrape config: interval 30s, job demo-web, target localhost:8080. Write that 30s is a lesson choice and that 8080 can be your port. Do not write a PromQL rate. Do not write a password. Think in two spaces. This file will not start a process. It is only the shape.

## Q&A

:::qa
What does a Prometheus scrape do?
---
It pulls a target's text exposition on an interval and stores it. In the basic model the app does not push.

The sample localhost:9464 and 15s are the lesson. No process started.
:::

:::qa
Why do you not treat 15s as lag?
---
It is an interval choice, not a measured delay. A faster scrape adds load. A slower one can miss a spike.

The timeout is separate and not written in the sample. The default is in the docs.
:::

:::qa
What is the difference between a job and a target?
---
A job is a name that becomes a label. A target is the host and port where the text lives. One job can have many targets. The sample has one.

Add a second target only when the process really exists.
:::

:::qa
Why is rate() not in this config?
---
The config is for the scrape. A query runs later. rate takes a window on a counter. For a gauge the plain name is enough.

Five minutes is a lesson window, not measured traffic.
:::

:::qa
Why no relabel at the start?
---
It can hide a target. First run a straight static target. Do not put a user id in extra labels.

Prometheus adds job and instance itself.
:::

:::qa
Is this Google's interval?
---
No. The homepage is the company example. 15s is a lesson choice. Their internal config is not here.

There is no password in the file. The port can be yours.
:::

