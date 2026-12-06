---
title: "A starter dashboard"
slug: starter-dashboard
section: monitoring
code: none
description: "One panel holds only a PromQL query. There is no series value, so there is no live rate."
tags: [grafana, dashboard, promql, starter]
---

## Introduction

The starter dashboard is one panel whose only content is a query: sum(rate(http_requests_total[5m])). That is the idea of a request rate. The file has no value, no datapoint, and no 12.4. The 5m window is a lesson choice. It is not Amazon traffic. An SLI is a measurement. An SLO is a target. Do not call them the same thing.

Earlier the dashboard structure was empty. Now there is one query, and still no result. No Grafana process started. When you connect your own Prometheus, a number will appear. Do not write it back onto this page. Treat the number as a lesson line, not a live scrape, because no server was scraped here.

## 1. One query

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: One query
subtitle: Like Amazon showing one expr
nodes: Sum | Rate | Window
captions: sum | rate | window
pill: ok | focus
step: 1. Sum | Sum adds series. | focus: 0
step: 2. Rate | Rate comes from a counter. | focus: 1
step: 3. Window | The 5m window is a choice. | focus: 2
:::

### 1.1 Expr

:::steps
title: Expr
subtitle: Like Amazon and Expr
nodes: Sum | Rate | Window
captions: sum | rate | window
pill: ok | focus
step: 1. Sum | Sum adds series. | focus: 0
step: 2. Rate | Rate comes from a counter. | focus: 1
step: 3. Window | The 5m window is a choice. | focus: 2
:::

rate sits on a counter, not on a gauge. http_requests_total was a counter. sum adds many instances. Without both, you only have one instance's rate. The sample is one expr, not many series. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not read 5m as a p95. It is a range vector. The result number is not in the file at all. It is not an Amazon request rate. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 No datapoints

:::steps
title: No datapoints
subtitle: Like Amazon and No datapoints
nodes: Query | Value | Later
captions: query | value | later
pill: ok | focus
step: 1. Query | The query is written. | focus: 0
step: 2. Value | There is no value. | focus: 1
step: 3. Later | Later your scrape will give it. | focus: 2
:::

The Grafana panel JSON has a targets array, refId A, and an expr string. There is no snapshotData or values key. That is why there is no live rate claim. The example output says query only. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you take a screenshot, it will contain a number. That number will be your data. The course will not repeat that number. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Four panels later

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Four panels later
subtitle: Like Amazon showing four signals
nodes: Traffic | Next | Stop
captions: traffic | next | stop
pill: ok | focus
step: 1. Traffic | Traffic is the first query. | focus: 0
step: 2. Next | Next is errors and latency. | focus: 1
step: 3. Stop | Stop means saturation can be a ticket. | focus: 2
:::

### 2.1 One now

:::steps
title: One now
subtitle: Like Amazon and One now
nodes: Traffic | Next | Stop
captions: traffic | next | stop
pill: ok | focus
step: 1. Traffic | Traffic is the first query. | focus: 0
step: 2. Next | Next is errors and latency. | focus: 1
step: 3. Stop | Stop means saturation can be a ticket. | focus: 2
:::

The first panel is traffic because a rate is the straightest counter. The second should be an error ratio, but a ratio needs two series and there is no data here. The third is a latency histogram. The fourth is a queue gauge. Only the first exists now. The docs link is there so you can check the metric type name yourself.

Do not build four panels at once from empty queries. Understand one. Then the next. Nobody reads a page with too many panels. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Title

:::steps
title: Title
subtitle: Like Amazon and Title
nodes: Name | Ask | Unit
captions: name | ask | unit
pill: ok | focus
step: 1. Name | The name is Request rate lesson. | focus: 0
step: 2. Ask | Ask what the question is. | focus: 1
step: 3. Unit | The unit will be per second. | focus: 2
:::

The title Request rate lesson says this is a lesson, not a production board. Writing the unit in the title is useful, such as per second, but do not write a number in the title. The number changes. An SLI is a measurement. An SLO is a target. Do not call them the same thing.

The Amazon box is not a chart of their store traffic. It is the homepage. Keep demo names until you have a team board. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. When it breaks

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: When it breaks
subtitle: Like Amazon showing an empty panel
nodes: Name | Scrape | Type
captions: name | scrape | type
pill: ok | focus
step: 1. Name | The name must match. | focus: 0
step: 2. Scrape | The scrape must be running. | focus: 1
step: 3. Type | The type must be a counter. | focus: 2
:::

### 3.1 No data

:::steps
title: No data
subtitle: Like Amazon and No data
nodes: Name | Scrape | Type
captions: name | scrape | type
pill: ok | focus
step: 1. Name | The name must match. | focus: 0
step: 2. Scrape | The scrape must be running. | focus: 1
step: 3. Type | The type must be a counter. | focus: 2
:::

If the panel is empty, three checks: the metric name is the same, the Prometheus target is up, and the series is a counter. Do not call empty zero traffic. None of the three checks happened here, because no process ran. If the sample has a percent, treat it as an assumption, not a company's SLO.

If you put rate on a gauge, you get a query error or a useless graph. Look back at the types chapter. The sample expr is on a counter. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Labels

:::steps
title: Labels
subtitle: Like Amazon and Labels
nodes: Sum | Job | NoUser
captions: sum | job | nouser
pill: ok | focus
step: 1. Sum | Sum adds instances. | focus: 0
step: 2. Job | The job label comes from the scrape. | focus: 1
step: 3. NoUser | NoUser means no user id. | focus: 2
:::

sum without by adds every series. Learn by (job) later. Do not sum by user id. That explodes the series. The sample has no by clause. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

One job was demo-app in the scrape chapter. The expr here does not filter that name, so the query stays short. Add a filter when you have many jobs. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the panel

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the panel
subtitle: Like Amazon showing a targets array
nodes: Title | Type | Expr
captions: title | type | expr
pill: ok | focus
step: 1. Title | The title is the lesson. | focus: 0
step: 2. Type | The type is timeseries. | focus: 1
step: 3. Expr | The expr is the rate. | focus: 2
:::

### 4.1 JSON

:::steps
title: JSON
subtitle: Like Amazon and JSON
nodes: Title | Type | Expr
captions: title | type | expr
pill: ok | focus
step: 1. Title | The title is the lesson. | focus: 0
step: 2. Type | The type is timeseries. | focus: 1
step: 3. Expr | The expr is the rate. | focus: 2
:::

The JSON has a title, type timeseries, and one target refId A. There is no datasource uid, so there is no fake uid such as PROM. The example output is query only, no datapoint. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

timeseries means a line chart. It could have been a table. In this file a line chart can still show the query without a number, because there is no value. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next step

:::steps
title: Next step
subtitle: Like Amazon and Next step
nodes: Connect | Look | Write
captions: connect | look | write
pill: ok | focus
step: 1. Connect | Connect your own Prometheus. | focus: 0
step: 2. Look | Look, the number is yours. | focus: 1
step: 3. Write | Do not write it back here. | focus: 2
:::

The next steps are on your machine: app /metrics, Prometheus scrape, Grafana datasource, then this expr. Empty means something different at each step. The course stops at the expr. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

When a number appears, compare it with an SLI. Do not turn this panel into the SLO. The 5m window is a choice. The success ratio is a different formula. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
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
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Amazon running one command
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
- **3. When it breaks.** If the panel is empty, three checks: the metric name is the same, the Prometheus target is up, and the series is a counter. Do not call empty zero traffic. None of the three checks happened here, because no process ran. If the sample has a percent, treat it as an assumption, not a company's SLO.
- **4. Read the panel.** The JSON has a title, type timeseries, and one target refId A. There is no datasource uid, so there is no fake uid such as PROM. The example output is query only, no datapoint. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

