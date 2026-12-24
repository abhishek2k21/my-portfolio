---
title: Grafana
slug: grafana
section: monitoring
code: none
description: "Grafana shows dashboards. The sample panels are empty, so there is no live number."
tags: [grafana, dashboard, metrics, prometheus]
---

## Introduction

Grafana renders interactive dashboards by querying time-series data sources such as Prometheus, where each individual chart or table is called a panel. In our sample JSON, the dashboard title is `Checkout starter` and the `panels` array is intentionally empty so that no fake series numbers have to be invented. You can explore the official [Grafana](https://grafana.com/docs/grafana/latest/) documentation for full schema details; as always, never place secrets or account IDs in metric labels, and note that this page does not start Prometheus.

The `time` block (`from: now-1h` to `to: now`) simply defines the UI query window rather than a measured result—it does not tell you how many requests arrived in the last hour. Similarly, the LinkedIn reference is just the company card rather than their internal dashboard, and no datasource `uid` is included in this empty starter file. Always verify a metric's type (counter, gauge, or histogram) before interpreting its numbers.

## 1. Dashboard and panel

### 1.1 Page

A Grafana dashboard JSON contains a `title`, `timezone`, `schemaVersion`, `panels`, and `time` range. Here, `schemaVersion: 39` refers to Grafana's internal JSON model version rather than your application data, and `panels: []` indicates that no charts are configured yet. The output shown below is purely an example, as this site does not start a Grafana or Prometheus process.

Setting `timezone` to `browser` tells Grafana to display timestamps in the viewer's local time rather than treating it as a metric measurement. There are no annotations or alert counts in this starter file, and every value remains a learning placeholder rather than a live production system.

### 1.2 Empty on purpose

The `panels` array is left empty on purpose because inventing a fake series—like claiming 99% availability—would be misleading. Once you connect your own Prometheus instance, each panel will execute a real query against your metrics, though you should never paste private production results into this course.

The goal of this starter dashboard is simply to establish a valid JSON structure with a title and time range before adding graphs later. Save the empty file first to confirm the JSON is valid, and keep in mind the distinction between an SLI (a measurement) and an SLO (a target).

## 2. Datasource

### 2.1 Prometheus source

In this architecture, Grafana does not store metrics itself; instead, it queries Prometheus through a configured datasource connection. A datasource `uid` such as `PROM` is typically a placeholder name, and this empty sample omits the `uid` completely so you do not accidentally point to a nonexistent connection.

If a dashboard points to the wrong datasource, panels will render blank—which you should never mistake for zero traffic. Always test your datasource connection before debugging individual panels, and treat any percentages in lesson examples as assumptions rather than a company's live SLO.

### 2.2 Variables later

Template variables let you add dropdown filters—such as selecting a service—to a dashboard, though this minimal sample has none. When you do add variables later, never create a `user_id` variable, as high-cardinality identifiers hurt both Prometheus performance and user privacy.

LinkedIn's internal variable names are not shown here; names like `demo-app` and `checkout` are simply lesson placeholders. Always separate placeholder values from real production data and verify the metric type before reading any numbers.

## 3. Time range

### 3.1 UI choice

The `now-1h` setting tells Grafana to query the previous hour relative to the viewer's current clock. It is strictly a UI window choice and does not report how many requests occurred or provide any sparkline data.

You can switch the UI window to `Last 24h` or `5m` for ad-hoc debugging, but do not confuse a dashboard time picker with an SLO evaluation window. SLOs are covered in their own chapter, whereas here we are only configuring the dashboard's `time` field.

### 3.2 Refresh

Auto-refresh repeatedly re-runs panel queries on a schedule, though this sample omits the `refresh` key. Enable auto-refresh during an active incident when you need live updates, and turn it off afterward; there is no universal `5s` rule because query load depends on your Prometheus setup.

Refreshing a dashboard packed with dozens of panels can put heavy load on your metrics backend. Keeping this starter file empty makes it cheap to test—start with one panel at a time before expanding.

## 4. Read the JSON

### 4.1 Keys

JSON syntax is strict: `panels` must be an empty array (`[]`) rather than `null`, and the example output confirms there are no panels or series values. Do not mistake `schemaVersion` for your application data, and treat all values as static lesson placeholders.

If importing this JSON into Grafana fails, check for syntax issues such as a trailing comma after the last property, which JSON does not allow. The sample file shown here is valid JSON as written.

### 4.2 Next panel

In the `starter-dashboard` chapter, you will add a single panel containing a query without inventing fake output values. For now, keep the two stages separate: this empty dashboard teaches the outer structure, and the query panel comes next.

There is no screenshot of a LinkedIn dashboard in this course, and if you build your own Grafana dashboard locally, avoid pasting screenshots of private production series into public notes. Always identify the metric type first before interpreting any chart.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Grafana dashboard JSON is the shape of real config or exposition. If you see a number, treat it as a lesson line, not a live dashboard. This site does not start Prometheus or Grafana.

```json dashboard.json
{
  "title": "Checkout starter",
  "timezone": "browser",
  "schemaVersion": 39,
  "panels": [],
  "time": { "from": "now-1h", "to": "now" }
}
```

Example output, not run in CI:

```output
title Checkout starter
panels empty
no series value
time now-1h is a UI choice
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Grafana shows dashboards. Prometheus stores the series. | Use this to separate them.
line: Empty panels mean no series value was invented. | Use this about the sample.
line: now-1h is a time window, not a request count. | Use this about the range.
line: An empty graph is not automatically zero traffic. | Use this when a panel is blank.
line: This is not a LinkedIn dashboard. | Use this about the company box.
line: Do not paste a private series screenshot into the course. | Use this about your own graph.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Dashboard and panel.** A dashboard JSON has a title, a timezone, a schemaVersion, panels, and time. schemaVersion 39 is a number of Grafana's model, not your data. panels [] means no chart. This is a starter. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Datasource.** In this setup Grafana does not store the metrics itself. It asks Prometheus. A datasource is a connection. A uid such as PROM is a placeholder name. The empty sample leaves the uid out so you do not connect with a fake uid. Treat the number as a lesson line, not a live scrape, because no server was scraped here.
- **3. Time range.** now-1h means the previous hour according to the viewer. It is a choice of query window. The file does not say how many requests arrived in that hour. There is no sparkline value. The output below is an example.
- **4. Read the JSON.** The JSON is strict. panels is an empty array, not null. The example output says panels are empty and there is no series value. Do not treat schemaVersion as your data.
- **5. Edge.** Many panels make refresh expensive.

## Practice Questions

1. Does Grafana store the metrics in this setup?

:::answer
**Answer:** No. It asks Prometheus.

1. A datasource is the connection.
2. The uid is not in the sample.
3. An empty graph is not zero.

**Edges:** Test the datasource first.
:::

2. Why panels []?

:::answer
**Answer:** So a fake series does not have to be written.

1. 99 percent would be a lie.
2. Structure first.
3. The result will be yours later.

**Edges:** schemaVersion is not data.
:::

3. Is now-1h a result?

:::answer
**Answer:** No. It is a UI range.

1. It does not say how many requests.
2. 5m is a choice too.
3. The SLO is a separate chapter.

**Edges:** There is no sparkline value.
:::

4. Why is there no refresh key?

:::answer
**Answer:** Auto refresh is load and was not measured.

1. On during an incident, then off.
2. There is no 5s rule.
3. One panel first.

**Edges:** Many panels make refresh expensive.
:::

5. Why not a user id variable?

:::answer
**Answer:** It breaks both cardinality and privacy.

1. A service variable can be fine.
2. The sample has no variable.
3. LinkedIn names are not here.

**Edges:** demo-app is a lesson name.
:::

6. What does an empty graph mean?

:::answer
**Answer:** It might be a wrong datasource, not zero traffic.

1. Test first.
2. Then the panel.
3. No test happened here.

**Edges:** Do not connect with a fake uid.
:::

## Assignment

On paper, write a small dashboard JSON: title Demo starter, an empty panels array, and time from now-1h to now. Write why the panels are empty and why now-1h is not a request count. Do not treat schemaVersion as data. Do not write a series value. This file will not start a Grafana process.

## Q&A

:::qa
What is the difference between Grafana and Prometheus?
---
In this setup Prometheus stores and Grafana asks and shows. A datasource is the connection.

The sample panels are empty. There is no series value. It is not a LinkedIn dashboard.
:::

:::qa
Why is an empty panel not zero traffic?
---
A wrong datasource also shows an empty graph. Test the connection first. Do not write a fake 99 percent.

A uid such as PROM would be a placeholder, and it is not even in this empty file.
:::

:::qa
What does now-1h not say?
---
It does not say the request count of the last hour. It is a UI window. There is no sparkline value in the file.

5m or 24h are choices too. They are not an SLO.
:::

:::qa
What is schemaVersion 39?
---
A version number of Grafana's model, not your metric. Do not treat it as data.

The JSON is valid. Do not leave a trailing comma.
:::

:::qa
Why is auto refresh not a rule?
---
It is load that depends on your server. It was not measured. Keep it short during an incident, then off.

Many panels make refresh expensive. One panel first.
:::

:::qa
Why not a user id dropdown?
---
Every user is a new series and a privacy risk. A service name variable can be fine. The sample has no variable at all.

LinkedIn's internal names are not here.
:::

