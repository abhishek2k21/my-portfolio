---
title: "A starter dashboard"
slug: starter-dashboard
section: monitoring
code: none
description: "One panel holds only a PromQL query. There is no series value, so there is no live rate."
tags: [grafana, dashboard, promql, starter]
---

## Introduction

This starter dashboard contains a single panel with one PromQL query: `sum(rate(http_requests_total[5m]))`, which represents a request rate. The file intentionally holds no datapoints or live values like `12.4`, and the `5m` window is simply a lesson choice rather than Amazon's live traffic. Keep in mind that an SLI is a measurement while an SLO is a target.

Earlier, we built an empty dashboard structure; now we add one query, still without inventing fake output. No Grafana process is running here, so once you connect your own Prometheus instance, real numbers will appear—just avoid pasting those live values back into these static examples.

## 1. One query

### 1.1 Expr

`rate()` belongs on a counter like `http_requests_total`, not on a gauge, and `sum(...)` aggregates rates across all running instances rather than showing just one. This sample shows a single `expr` string rather than live time series, and any percentage or threshold in examples is purely an assumption.

Do not confuse `5m` with a `p95` percentile—it is a range vector window. There is no result value or Amazon request rate in this file, and you should never put secrets or account IDs inside metric labels.

### 1.2 No datapoints

The Grafana panel JSON defines a `targets` array with `refId: "A"` and an `expr` string, without any `snapshotData` or `values` keys. That is why there is no live rate claim here, and the example output notes that it is query-only.

If you take a screenshot of your own running Grafana panel, it will display your real data, which belongs to your environment rather than this static course.

## 2. Four panels later

### 2.1 One now

The first panel focuses on traffic because a request rate is the most straightforward counter query. In a full four-panel board, the second panel would track error ratio (which needs two series), the third would show a latency histogram, and the fourth would display a queue gauge—but we start with just one here.

Avoid building four panels at once from untested queries; understand one panel thoroughly before adding the next, because cluttered dashboards with too many panels are hard to read during an incident.

### 2.2 Title

The title `Request rate lesson` signals that this is a learning panel rather than a production board. Including units like "per second" in a panel title is helpful, but never hardcode a numeric value into the title since live numbers constantly change.

The Amazon card on the homepage is not a chart of their store traffic. Keep using demo names in your examples until you build a shared team dashboard.

## 3. When it breaks

### 3.1 No data

If your panel renders empty, check three things: the metric name matches what your app exports, the Prometheus target is `up`, and the underlying metric is actually a counter. Never assume an empty panel means zero traffic—and note that none of these checks ran here since no server is running.

Applying `rate()` to a gauge produces a query error or a meaningless chart. Always double-check the metric type first, and never put secrets or account IDs in labels.

### 3.2 Labels

Calling `sum(...)` without a `by` clause collapses all series into one total; you can add `by (job)` later, though you should never group by `user_id` because that explodes cardinality. Our sample keeps the query short by omitting `by`.

In the scrape chapter, we used `demo-app` as a job name, and here the expression leaves out any job filter so it stays concise. Add a label filter once you are scraping multiple jobs.

## 4. Read the panel

### 4.1 JSON

The panel JSON specifies a `title`, `type: "timeseries"`, and a single target with `refId: "A"`. It omits `datasource.uid` so no fake placeholder like `PROM` is needed, and the example output confirms there is no datapoint.

Setting `type` to `timeseries` renders a line chart rather than a table. Even without live data, this JSON cleanly demonstrates how a panel query is wired up.

### 4.2 Next step

On your own machine, the full pipeline runs from your app's `/metrics` endpoint to Prometheus scraping, into a Grafana datasource, and finally to this `expr`. An empty graph can mean a different issue at each stage, while this lesson stops at the query itself.

When real numbers do appear, compare them against an SLI rather than treating a single panel as your SLO. Remember that `5m` is a rate window, whereas a success ratio uses a separate formula.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Grafana panel query is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```json panel.json
{
  "title": "Request rate lesson",
  "type": "timeseries",
  "targets": [
    { "refId": "A", "expr": "sum(rate(http_requests_total[5m]))" }
  ]
}
```

Example output, not run in CI:

```output
query only
sum(rate(http_requests_total[5m]))
5m is a lesson window
no datapoint
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The starter panel is a query, not a number. | Use this as the definition.
line: Five minutes is a range window, not a percentile. | Use this about 5m.
line: An empty panel is not zero traffic. | Use this when the chart is blank.
line: rate belongs on a counter. | Use this about the expr.
line: This is not Amazon traffic. | Use this about the company box.
line: Do not paste your graph number back into the lesson. | Use this after you connect Prometheus.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One query.** rate sits on a counter, not on a gauge. http_requests_total was a counter. sum adds many instances. Without both, you only have one instance's rate. The sample is one expr, not many series. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Four panels later.** The first panel is traffic because a rate is the straightest counter. The second should be an error ratio, but a ratio needs two series and there is no data here. The third is a latency histogram. The fourth is a queue gauge. Only the first exists now. The docs link is there so you can check the metric type name yourself.
- **3. When it breaks.** If the panel is empty, three checks: the metric name is the same, the Prometheus target is up, and the series is a counter. Do not call empty zero traffic. None of the three checks happened here, because no process ran.
- **4. Read the panel.** The JSON has a title, type timeseries, and one target refId A. There is no datasource uid, so there is no fake uid such as PROM. The example output is query only, no datapoint.
- **5. Edge.** Do not write a number in the title.

## Practice Questions

1. Why is there no number in the panel?

:::answer
**Answer:** There is only an expr, no datapoint.

1. 5m is a window.
2. It is not Amazon traffic.
3. A screenshot will be yours.

**Edges:** There is no 12.4 here.
:::

2. Why is rate not on a gauge?

:::answer
**Answer:** Rate is for a counter.

1. http_requests_total is a counter.
2. An empty panel is not zero.
3. See the types chapter.

**Edges:** sum adds instances.
:::

3. Is 5m a p95?

:::answer
**Answer:** No. It is a range vector.

1. There is no result number.
2. The window is a choice.
3. The SLO is a different formula.

**Edges:** Do not write a number in the title.
:::

4. Why not four panels right now?

:::answer
**Answer:** Understand one query first.

1. Errors need two series.
2. There is no data.
3. Nobody reads too many panels.

**Edges:** The queue gauge would be fourth.
:::

5. What are the three checks for an empty panel?

:::answer
**Answer:** Name, target up, and counter type.

1. The checks did not happen here.
2. Do not say zero.
3. No process ran.

**Edges:** Do not sum by user id.
:::

6. Why is there no datasource uid?

:::answer
**Answer:** To avoid a fake PROM uid.

1. Your uid will be yours.
2. refId is A.
3. The output is query only.

**Edges:** timeseries is a line chart.
:::

## Assignment

On paper, write one panel: title Demo rate, expr sum(rate(demo_requests_total[5m])). Write that 5m is a window, do not write a datapoint, and do not call an empty panel zero traffic. Do not write a rate from Amazon or any company.

## Q&A

:::qa
What does the starter panel show?
---
Only one PromQL expr, no datapoint. sum(rate(...[5m])) is the idea of a request rate. 5m is a lesson window.

It is not Amazon traffic. Grafana did not start.
:::

:::qa
Why do you not treat 5m as a percentile?
---
It is a range vector, not a p95. The result number is not in the file at all. The title has no number either.

When a number appears it will be yours. The course will not repeat it.
:::

:::qa
Why does rate belong on a counter?
---
A counter rises, and rate computes its speed. rate on a gauge gives a bad graph. The sample expr uses a counter name.

sum adds many instances. Do not add by (user).
:::

:::qa
Why is an empty panel not zero?
---
The name might be wrong, the target might be down, or the type might be a gauge. Those checks did not happen here. A zero claim would be a lie.

No process started on this page.
:::

:::qa
Why not put all four signals on one panel?
---
Traffic is first because it is a straight counter. Errors need a ratio, latency needs a histogram, and saturation needs a gauge. There is no data, so only the first panel exists.

Do not build many panels at once.
:::

:::qa
Why not turn this panel into the SLO?
---
An SLO is a target on a success ratio. This panel is a rate query. The 5m window is a choice. The formulas differ.

Compare after a number exists. There is no number yet.
:::

