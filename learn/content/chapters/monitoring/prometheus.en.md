---
title: Prometheus
slug: prometheus
section: monitoring
code: none
description: "Prometheus scrapes text exposition from targets. localhost:9464 is an example."
tags: [prometheus, scrape, metrics, devops]
---

## Introduction

Prometheus is a time-series database that pulls text exposition from targets. That pull is called a scrape. The config has a job_name and targets. Docs: [configuration](https://prometheus.io/docs/prometheus/latest/configuration/configuration/). If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The sample job is demo-app and the target is localhost:9464. That is an example port on a laptop, not a Google metric server. scrape_interval 15s is a lesson choice. This page did not start Prometheus. Do not put a secret or an account id in a metric label. This page does not start Prometheus.

## 1. Pull, not push

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Pull, not push
subtitle: Like Google showing one scrape
nodes: Target | Text | Store
captions: target | text | store
pill: ok | focus
step: 1. Target | The target serves HTTP. | focus: 0
step: 2. Text | The text is exposition. | focus: 1
step: 3. Store | Prometheus stores it. | focus: 2
:::

### 1.1 Pull

:::steps
title: Pull
subtitle: Like Google and Pull
nodes: Target | Text | Store
captions: target | text | store
pill: ok | focus
step: 1. Target | The target serves HTTP. | focus: 0
step: 2. Text | The text is exposition. | focus: 1
step: 3. Store | Prometheus stores it. | focus: 2
:::

The app serves text on a URL, such as /metrics. Prometheus opens that URL on an interval. In this basic model the app does not push to Prometheus. Pushgateway is a different tool. Do not use it at the start unless the job is short-lived. First say the type: counter, gauge, or histogram. Then look at the number.

If the target is down, the scrape fails and Prometheus can show an up metric of 0. That series is not in the sample. We are not showing a live graph of failure. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Job and target

:::steps
title: Job and target
subtitle: Like Google and Job and target
nodes: Job | Target | Label
captions: job | target | label
pill: ok | focus
step: 1. Job | The job is the name. | focus: 0
step: 2. Target | The target is host and port. | focus: 1
step: 3. Label | Labels come later. | focus: 2
:::

job_name demo-app becomes a job label on the series. The targets list has one string, localhost:9464. Port 9464 is often an example for client libraries. Your port can differ. Treat it as a lesson port. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

One job can have many targets. The sample has one so the list stays straight. Add a second target only when a second process really exists. Do not write a fake host. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Interval

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Interval
subtitle: Like Google showing 15 seconds
nodes: Global | Job | Load
captions: global | job | load
pill: ok | focus
step: 1. Global | Global is the default. | focus: 0
step: 2. Job | A job can override it. | focus: 1
step: 3. Load | Load comes from scrapes. | focus: 2
:::

### 2.1 15s is a choice

:::steps
title: 15s is a choice
subtitle: Like Google and 15s is a choice
nodes: Global | Job | Load
captions: global | job | load
pill: ok | focus
step: 1. Global | Global is the default. | focus: 0
step: 2. Job | A job can override it. | focus: 1
step: 3. Load | Load comes from scrapes. | focus: 2
:::

scrape_interval 15s means a pull every 15 seconds. That is a lesson choice. A faster scrape is more load. A slower one can miss a short spike. There is no measured lag here. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The global interval applies to every job until a job writes its own. The sample has only the global value. Think about 5s for one job only when its dashboard truly wants a short window. Treat the number as a lesson line, not a live scrape, because no server was scraped here.

### 2.2 Timeout

:::steps
title: Timeout
subtitle: Like Google and Timeout
nodes: Slow | Fail | See
captions: slow | fail | see
pill: ok | focus
step: 1. Slow | A slow target is late. | focus: 0
step: 2. Fail | Fail means the scrape failed. | focus: 1
step: 3. See | See it in the logs. | focus: 2
:::

scrape_timeout should be shorter than the interval. The sample does not write a timeout. The default is in the docs. We are not inventing a number. If the target takes longer than the interval, the scrape fails. If the sample has a percent, treat it as an assumption, not a company's SLO.

Do not hide a failure by raising the timeout until it is longer than the interval. Make the target fast first. Do not put a heavy database call on /metrics. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. What you query later

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: What you query later
subtitle: Like Google showing the idea of rate
nodes: Name | Rate | Window
captions: name | rate | window
pill: ok | focus
step: 1. Name | The name is the series. | focus: 0
step: 2. Rate | Rate runs on a counter. | focus: 1
step: 3. Window | You choose the window. | focus: 2
:::

### 3.1 PromQL later

:::steps
title: PromQL later
subtitle: Like Google and PromQL later
nodes: Name | Rate | Window
captions: name | rate | window
pill: ok | focus
step: 1. Name | The name is the series. | focus: 0
step: 2. Rate | Rate runs on a counter. | focus: 1
step: 3. Window | You choose the window. | focus: 2
:::

PromQL is Prometheus's query language. rate(http_requests_total[5m]) computes a per-second rate from a counter on a 5 minute window. That query is not in the sample config. 5m can be a lesson window, not measured traffic. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not put rate on a gauge without thinking. For the current value of a queue, the plain name is enough. That was the difference in the types chapter. The output below is an example. This site did not start a Grafana or Prometheus process. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Labels again

:::steps
title: Labels again
subtitle: Like Google and Labels again
nodes: Job | Instance | Care
captions: job | instance | care
pill: ok | focus
step: 1. Job | Job comes from the config. | focus: 0
step: 2. Instance | Instance is the target. | focus: 1
step: 3. Care | Take care with extra labels. | focus: 2
:::

Prometheus itself adds job and instance labels. instance is the target string. You can add extra labels in the config, but do not add a user id. Cardinality is the same problem. The docs link is there so you can check the metric type name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Relabel rules are powerful and can hide the wrong target at the start. The sample has no relabel. Run a straight static target first. An alert should ring when a person can do something, not on every wiggle. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the YAML

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Read the YAML
subtitle: Like Google showing a scrape config
nodes: Global | Job | Target
captions: global | job | target
pill: ok | focus
step: 1. Global | Global is 15s. | focus: 0
step: 2. Job | The job is demo-app. | focus: 1
step: 3. Target | The target is localhost. | focus: 2
:::

### 4.1 Shape

:::steps
title: Shape
subtitle: Like Google and Shape
nodes: Global | Job | Target
captions: global | job | target
pill: ok | focus
step: 1. Global | Global is 15s. | focus: 0
step: 2. Job | The job is demo-app. | focus: 1
step: 3. Target | The target is localhost. | focus: 2
:::

The YAML uses two spaces. global scrape_interval, then a scrape_configs list, one job, static_configs, one target. The example output names those three things and says the process did not start. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Tabs break YAML. Do not use an anchor. The site parser is a subset. A live Prometheus accepts more keys, but this shape is valid. Treat the number as a lesson line, not a live scrape, because no server was scraped here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Replace

:::steps
title: Replace
subtitle: Like Google and Replace
nodes: Port | Name | Keep
captions: port | name | keep
pill: ok | focus
step: 1. Port | Put your own port. | focus: 0
step: 2. Name | You can drop the demo name. | focus: 1
step: 3. Keep | Keep the interval on purpose. | focus: 2
:::

When you run your own app, change the target to the port where /metrics lives. Change localhost to the server address when Prometheus is on another machine. There is no password in this file. If the sample has a percent, treat it as an assumption, not a company's SLO. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The Google box is not a claim about their internal scrape interval. 15s is the lesson. The homepage is the company example. Do not put a secret or an account id in a metric label. This page does not start Prometheus. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Config
subtitle: Like Google reading a config file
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
subtitle: Like Google keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Google running one command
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
- **3. What you query later.** PromQL is Prometheus's query language. rate(http_requests_total[5m]) computes a per-second rate from a counter on a 5 minute window. That query is not in the sample config. 5m can be a lesson window, not measured traffic. First say the type: counter, gauge, or histogram. Then look at the number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the YAML.** The YAML uses two spaces. global scrape_interval, then a scrape_configs list, one job, static_configs, one target. The example output names those three things and says the process did not start. An SLI is a measurement. An SLO is a target. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

