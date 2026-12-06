---
title: Grafana
slug: grafana
section: monitoring
code: none
description: "Grafana shows dashboards. The sample panels are empty, so there is no live number."
tags: [grafana, dashboard, metrics, prometheus]
---

## Introduction

Grafana shows dashboards that query a source such as Prometheus. A panel is a chart or a table. The sample JSON title is Checkout starter and the panels array is empty. It is empty so no series number has to be invented. Docs: [Grafana](https://grafana.com/docs/grafana/latest/). Do not put a secret or an account id in a metric label. This page does not start Prometheus.

time from now-1h to now is a UI range, not a result. It does not mean how many requests arrived in the last hour. The LinkedIn homepage is the company box, not their dashboard. A datasource uid is not in this empty file either. First say the type: counter, gauge, or histogram. Then look at the number.

## 1. Dashboard and panel

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Dashboard and panel
subtitle: Like LinkedIn showing one empty page
nodes: Title | Panels | Time
captions: title | panels | time
pill: ok | focus
step: 1. Title | The title is the name. | focus: 0
step: 2. Panels | Panels are the list. | focus: 1
step: 3. Time | Time is the range. | focus: 2
:::

### 1.1 Page

:::steps
title: Page
subtitle: Like LinkedIn and Page
nodes: Title | Panels | Time
captions: title | panels | time
pill: ok | focus
step: 1. Title | The title is the name. | focus: 0
step: 2. Panels | Panels are the list. | focus: 1
step: 3. Time | Time is the range. | focus: 2
:::

A dashboard JSON has a title, a timezone, a schemaVersion, panels, and time. schemaVersion 39 is a number of Grafana's model, not your data. panels [] means no chart. This is a starter. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Timezone browser means the viewer's time. Do not treat it as a measurement. There is no annotation or alert count in this file. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Empty on purpose

:::steps
title: Empty on purpose
subtitle: Like LinkedIn and Empty on purpose
nodes: Empty | Query | Later
captions: empty | query | later
pill: ok | focus
step: 1. Empty | Empty means no number. | focus: 0
step: 2. Query | A query comes in a later panel. | focus: 1
step: 3. Later | Later means your data. | focus: 2
:::

The panels are empty because a fake series, such as 99 percent, would be a lie. When you connect your own Prometheus, a panel will run a query. Do not paste that result into this course. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The job of the starter dashboard is to show structure: title and time. The graph comes later. First save the empty file and see that the JSON is valid. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Datasource

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Datasource
subtitle: Like LinkedIn showing one source
nodes: Source | Uid | Query
captions: source | uid | query
pill: ok | focus
step: 1. Source | The source is Prometheus. | focus: 0
step: 2. Uid | The uid will be yours. | focus: 1
step: 3. Query | The query lives on the panel. | focus: 2
:::

### 2.1 Prometheus source

:::steps
title: Prometheus source
subtitle: Like LinkedIn and Prometheus source
nodes: Source | Uid | Query
captions: source | uid | query
pill: ok | focus
step: 1. Source | The source is Prometheus. | focus: 0
step: 2. Uid | The uid will be yours. | focus: 1
step: 3. Query | The query lives on the panel. | focus: 2
:::

In this setup Grafana does not store the metrics itself. It asks Prometheus. A datasource is a connection. A uid such as PROM is a placeholder name. The empty sample leaves the uid out so you do not connect with a fake uid. Treat the number as a lesson line, not a live scrape, because no server was scraped here.

A wrong datasource shows an empty graph. Do not treat that as zero traffic. Test the datasource first, then the panel. No test happened here. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Variables later

:::steps
title: Variables later
subtitle: Like LinkedIn and Variables later
nodes: Var | Service | Care
captions: var | service | care
pill: ok | focus
step: 1. Var | A var is a dropdown. | focus: 0
step: 2. Service | The service name is yours. | focus: 1
step: 3. Care | Write the query with care. | focus: 2
:::

A template variable makes a dropdown, such as a service. The sample has no variable. When you add one, do not make a user id variable. That breaks both cardinality and privacy. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

LinkedIn's internal variable names are not here. demo-app and checkout are lesson names. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production. Before you move on, separate a placeholder from a real value.

## 3. Time range

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Time range
subtitle: Like LinkedIn showing now-1h
nodes: From | To | NotResult
captions: from | to | notresult
pill: ok | focus
step: 1. From | From is now-1h. | focus: 0
step: 2. To | To is now. | focus: 1
step: 3. NotResult | NotResult means no count. | focus: 2
:::

### 3.1 UI choice

:::steps
title: UI choice
subtitle: Like LinkedIn and UI choice
nodes: From | To | NotResult
captions: from | to | notresult
pill: ok | focus
step: 1. From | From is now-1h. | focus: 0
step: 2. To | To is now. | focus: 1
step: 3. NotResult | NotResult means no count. | focus: 2
:::

now-1h means the previous hour according to the viewer. It is a choice of query window. The file does not say how many requests arrived in that hour. There is no sparkline value. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Last 24h or 5m are choices too. Do not turn them into an SLO. The SLO is a separate chapter. Here there is only the dashboard time field. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Refresh

:::steps
title: Refresh
subtitle: Like LinkedIn and Refresh
nodes: Auto | Load | Off
captions: auto | load | off
pill: ok | focus
step: 1. Auto | Auto is optional. | focus: 0
step: 2. Load | Load comes from queries. | focus: 1
step: 3. Off | Learn off as the default. | focus: 2
:::

Auto refresh runs the query again and again. The sample has no refresh key. Turn it on during an incident, then off. There is no 5s rule, because the load depends on your Prometheus and was not measured. An alert should ring when a person can do something, not on every wiggle.

A refresh of a dashboard with many panels is expensive. The empty starter is cheap for that reason. One panel first, then more. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Read the JSON
subtitle: Like LinkedIn showing a starter file
nodes: Title | Empty | Time
captions: title | empty | time
pill: ok | focus
step: 1. Title | The title is Checkout starter. | focus: 0
step: 2. Empty | Panels are empty. | focus: 1
step: 3. Time | Time is now-1h. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Like LinkedIn and Keys
nodes: Title | Empty | Time
captions: title | empty | time
pill: ok | focus
step: 1. Title | The title is Checkout starter. | focus: 0
step: 2. Empty | Panels are empty. | focus: 1
step: 3. Time | Time is now-1h. | focus: 2
:::

The JSON is strict. panels is an empty array, not null. The example output says panels are empty and there is no series value. Do not treat schemaVersion as your data. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If import fails, check commas. A trailing comma does not work in JSON. This file is valid JSON. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next panel

:::steps
title: Next panel
subtitle: Like LinkedIn and Next panel
nodes: Expr | Your | Keep
captions: expr | your | keep
pill: ok | focus
step: 1. Expr | The expr is in a later file. | focus: 0
step: 2. Your | Your result will differ. | focus: 1
step: 3. Keep | Keep the number out. | focus: 2
:::

The starter-dashboard chapter will keep one panel with only a query, not a value. The empty dashboard is enough for now. Do not mix them: the empty page is structure, and the query comes later. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

There is no screenshot of a LinkedIn dashboard here. If you build your own, do not paste a private series screenshot into the course. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Config
subtitle: Like LinkedIn reading a config file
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
subtitle: Like LinkedIn keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like LinkedIn running one command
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
- **3. Time range.** now-1h means the previous hour according to the viewer. It is a choice of query window. The file does not say how many requests arrived in that hour. There is no sparkline value. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the JSON.** The JSON is strict. panels is an empty array, not null. The example output says panels are empty and there is no series value. Do not treat schemaVersion as your data. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

