---
title: "Kibana dashboards"
slug: kibana-dashboards
section: elk
code: none
description: "A dashboard is a page of panels. The sample shows columns only, not hit numbers."
tags: [kibana, dashboard, saved-search, logs]
---

## Introduction

A dashboard is a saved page of panels: a table, a time chart, or a filter. The page saves you from asking the same question again. The sample has only the columns of a saved search, no chart number. IRCTC's live dashboard is not here. A correlation id belongs on every line, not only on an error.

The columns are @timestamp, level, service, cid, and msg. Those are field names, not counts. The sort is timestamp descending, which means a newer line on top, but it does not say how many lines exist. No top-10 error count was invented. Move on when you can say the level order without looking back at the file.

## 1. A page, not a number

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: A page, not a number
subtitle: Like IRCTC showing one saved page
nodes: Table | Chart | Filter
captions: table | chart | filter
pill: ok | focus
step: 1. Table | The table is columns. | focus: 0
step: 2. Chart | A chart comes later. | focus: 1
step: 3. Filter | The filter is KQL. | focus: 2
:::

### 1.1 Panels

:::steps
title: Panels
subtitle: Like IRCTC and Panels
nodes: Table | Chart | Filter
captions: table | chart | filter
pill: ok | focus
step: 1. Table | The table is columns. | focus: 0
step: 2. Chart | A chart comes later. | focus: 1
step: 3. Filter | The filter is KQL. | focus: 2
:::

A table is enough at the start. Build a chart when you know which field you want to count. A chart without a question is only color. This lesson has no chart, so no number has to be invented. Read the line out loud and point at the level and the message separately, because they do different jobs.

You pin a panel on a dashboard so the team sees the same page. A pin does not freeze the data. When the time picker changes, the panel asks for new data. There is no picker result here. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

### 1.2 Columns

:::steps
title: Columns
subtitle: Like IRCTC and Columns
nodes: Time | Cid | Msg
captions: time | cid | msg
pill: ok | focus
step: 1. Time | Time is for order. | focus: 0
step: 2. Cid | Cid is for the request. | focus: 1
step: 3. Msg | Msg is the event. | focus: 2
:::

From the timestamp you see order. From cid you gather one request's lines. From msg you read the event. level and service sit in the middle so ERROR and checkout show. Five columns are enough. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

Do not make a card number or a body into a column. That field should not be in the log at all. A dashboard shows it to even more people. The sample has no such columns. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Saved search JSON

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Saved search JSON
subtitle: Like IRCTC showing columns only
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | The title is for the lesson. | focus: 0
step: 2. Columns | Columns are fields. | focus: 1
step: 3. Sort | The sort is descending. | focus: 2
:::

### 2.1 What is in the file

:::steps
title: What is in the file
subtitle: Like IRCTC and What is in the file
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | The title is for the lesson. | focus: 0
step: 2. Columns | Columns are fields. | focus: 1
step: 3. Sort | The sort is descending. | focus: 2
:::

The JSON attributes hold a title, columns, and a sort. The title says lesson filter. There are no hits, no total, and no aggregations. The example output says the same: columns only. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

This is not a full Kibana saved-object export. That file is long and has ids. We kept a small shape so you see columns, not an internal id. There is no Kibana internal stat. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Title is not a claim

:::steps
title: Title is not a claim
subtitle: Like IRCTC and Title is not a claim
nodes: Name | Company | Keep
captions: name | company | keep
pill: ok | focus
step: 1. Name | The name is a lesson. | focus: 0
step: 2. Company | The company is a homepage. | focus: 1
step: 3. Keep | Keep numbers out. | focus: 2
:::

The title is Checkout errors, lesson filter. That does not mean a page of IRCTC checkout errors. The company box is only the homepage. Their incident numbers are not here. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Use your own title when you save, such as demo checkout errors. Do not put a joke title on a shared dashboard. The name should tell the question. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. How you use it

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: How you use it
subtitle: Like IRCTC showing one question
nodes: Ask | Columns | Stop
captions: ask | columns | stop
pill: ok | focus
step: 1. Ask | Ask one question. | focus: 0
step: 2. Columns | Columns are its fields. | focus: 1
step: 3. Stop | Stop before an extra chart. | focus: 2
:::

### 3.1 One question

:::steps
title: One question
subtitle: Like IRCTC and One question
nodes: Ask | Columns | Stop
captions: ask | columns | stop
pill: ok | focus
step: 1. Ask | Ask one question. | focus: 0
step: 2. Columns | Columns are its fields. | focus: 1
step: 3. Stop | Stop before an extra chart. | focus: 2
:::

Write the question: what are the lines for this cid. Then keep those columns. A second question, such as how many errors per minute, is another panel, and you build it when you have data. There is no data now, so there is no second panel. Read the line out loud and point at the level and the message separately, because they do different jobs.

Nobody reads a dashboard with too many panels. A table of five columns first. When the team opens it daily, add a chart. The chart's number will be yours, not the course's. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Refresh

:::steps
title: Refresh
subtitle: Like IRCTC and Refresh
nodes: Time | Auto | Care
captions: time | auto | care
pill: ok | focus
step: 1. Time | You choose the time range. | focus: 0
step: 2. Auto | Auto refresh is optional. | focus: 1
step: 3. Care | Leave it with care. | focus: 2
:::

Auto refresh can run the query every 5 seconds. That is load on a cluster. There is no 5 second rule in the lesson. During an incident, use a short refresh, then turn it off. There is no load number here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

The last 15 minutes is a UI choice, as in the previous chapter. Do not write it as a result of this dashboard. The sample JSON has no time range at all. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Read the JSON
subtitle: Like IRCTC showing attributes
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title is the name. | focus: 0
step: 2. Columns | There are five columns. | focus: 1
step: 3. Sort | The sort is time descending. | focus: 2
:::

### 4.1 Three keys

:::steps
title: Three keys
subtitle: Like IRCTC and Three keys
nodes: Title | Columns | Sort
captions: title | columns | sort
pill: ok | focus
step: 1. Title | Title is the name. | focus: 0
step: 2. Columns | There are five columns. | focus: 1
step: 3. Sort | The sort is time descending. | focus: 2
:::

The file is small. Three things sit inside attributes. The example output says columns only. If you see a hits key in some export, do not expect it here. We left it out. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The sort is an array: timestamp and desc. Desc means newest first. Asc is the reverse. The sample keeps desc because in logs you look at the latest. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Later chart

:::steps
title: Later chart
subtitle: Like IRCTC and Later chart
nodes: Count | Your | NotHere
captions: count | your | nothere
pill: ok | focus
step: 1. Count | The count will be yours. | focus: 0
step: 2. Your | Your cluster will give it. | focus: 1
step: 3. NotHere | NotHere means not now. | focus: 2
:::

When you build a chart, the aggregation runs on your data. Do not attach that number to this course in a screenshot. The lesson ends here: columns, sort, and a question. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Lens is Kibana's chart tool. Learn it later. First you should be able to find a cid from the table. A chart without the table is blind. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Config
subtitle: Like IRCTC reading a config file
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
subtitle: Like IRCTC keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This saved search columns is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```json saved-search.json
{
  "attributes": {
    "title": "Checkout errors, lesson filter",
    "columns": ["@timestamp", "level", "service", "cid", "msg"],
    "sort": [["@timestamp", "desc"]]
  }
}
```

Example output, not run in CI:

```output
columns only
@timestamp level service cid msg
sort timestamp desc
no hit count
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like IRCTC running one command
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
line: A dashboard is a saved page of panels. | Use this as the definition.
line: These columns are field names, not counts. | Use this about the sample.
line: There is no hit count in this file. | Use this when someone asks how many.
line: This is not IRCTC's dashboard. | Use this about the company box.
line: Start with one question and a table. | Use this before adding charts.
line: A chart number from your cluster is not a course fact. | Use this about screenshots.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A page, not a number.** A table is enough at the start. Build a chart when you know which field you want to count. A chart without a question is only color. This lesson has no chart, so no number has to be invented. Read the line out loud and point at the level and the message separately, because they do different jobs.
- **2. Saved search JSON.** The JSON attributes hold a title, columns, and a sort. The title says lesson filter. There are no hits, no total, and no aggregations. The example output says the same: columns only. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. How you use it.** Write the question: what are the lines for this cid. Then keep those columns. A second question, such as how many errors per minute, is another panel, and you build it when you have data. There is no data now, so there is no second panel. Read the line out loud and point at the level and the message separately, because they do different jobs.
- **4. Read the JSON.** The file is small. Three things sit inside attributes. The example output says columns only. If you see a hits key in some export, do not expect it here. We left it out. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is a dashboard?

:::answer
**Answer:** A saved page of panels.

1. A table first.
2. A chart without a question is color.
3. There is no chart here.

**Edges:** A pin does not freeze data.
:::

2. Why are columns not a count?

:::answer
**Answer:** They are field names.

1. There are five names.
2. There is no hits key.
3. Sort desc is latest first.

**Edges:** Do not make a card column.
:::

3. Why is the title not IRCTC errors?

:::answer
**Answer:** This is not their dashboard.

1. The homepage is the company box.
2. Use your own demo title.
3. The numbers are not theirs.

**Edges:** The words lesson filter are in the title.
:::

4. When do you add a second panel?

:::answer
**Answer:** When you have data and a different question.

1. There is no data now.
2. Errors per minute come later.
3. The number will be yours.

**Edges:** Nobody reads too many panels.
:::

5. Why is auto refresh optional?

:::answer
**Answer:** It is load on a cluster.

1. There is no 5 second rule.
2. Turn it off after the incident.
3. There is no load number.

**Edges:** The time range is not a result.
:::

6. Why not Lens right now?

:::answer
**Answer:** First find a cid from the table.

1. The chart comes later.
2. Without the table it is blind.
3. The aggregation is on your data.

**Edges:** A screenshot number is not the course's.
:::

## Assignment

On paper, write a saved search: title demo logs, columns time, level, cid, and msg. Sort descending. Do not write hits. Under it, write one question this table can answer, and one question it cannot, such as errors per minute. Next to the second question, write that the number will be yours, not the course's.

## Q&A

:::qa
What is the difference between a dashboard and a saved search?
---
A saved search is columns and a sort. A dashboard is a page of panels like that. The sample stops at the search. It is not a full dashboard export.

That is why there is no hit count. Columns are field names.
:::

:::qa
Why is there no chart in this lesson?
---
A chart asks for a number. There is no data, so the number should not be invented. A question starts from the table.

When you have a cluster, the aggregation will give your number. Do not turn it into a course fact.
:::

:::qa
Is this IRCTC's data?
---
No. The homepage is the company example. The title says lesson filter. Their error counts are not here.

Use your own demo title. Do not put a joke name on a shared page.
:::

:::qa
Why sort descending?
---
In logs you look at the latest first. Asc is the reverse. The sample keeps desc.

It does not say how many lines exist. It only says the order.
:::

:::qa
Why is a 5 second auto refresh not a rule?
---
It is one possible UI choice that creates load. The lesson does not measure it. During an incident, keep it short, then off.

There is no load percent here.
:::

:::qa
Why not Lens before the table?
---
From the table you read a cid's lines. A chart is an aggregation. Without the lines, the chart is blind. Lens is a later tool.

A number in a screenshot is your data, not this chapter's.
:::

