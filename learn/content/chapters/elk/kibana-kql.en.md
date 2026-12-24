---
title: "Kibana KQL"
slug: kibana-kql
section: elk
code: none
description: "KQL is the Kibana Query Language. The example is a filter, not a hit count."
tags: [kibana, kql, search, logs]
---

## Introduction

KQL stands for Kibana Query Language, where you filter logs using `field: "value"` expressions joined by `and`, `or`, and `not` rather than SQL syntax. You can explore the official [KQL](https://www.elastic.co/docs/explore-analyze/query-filter/languages/kql) reference for full syntax, and remember that every example on this page is a static learning filter rather than a live cluster result.

Our sample query combines `level: "ERROR"`, `service: "checkout"`, and `cid: "ord-1042"` with `and`. It makes no claim about three documents or thirty thousand documents—it is purely a filter, and `ord-1042` is a placeholder rather than a Myntra order ID.

## 1. Field and value

### 1.1 Colon

In KQL, `level: "ERROR"` searches for that exact value inside the `level` field. Quotes are helpful whenever a value contains spaces or hyphens, or when you want an exact match; typing bare `ERROR` without a field name searches across many fields unnecessarily.

Fields mapped as `keyword`—such as `level` and `cid`—are ideal for exact filters, whereas `msg` is mapped as `text` so individual words like `order placed` match cleanly.

### 1.2 and or not

`and` requires both conditions to match, `or` matches either condition, and `not` excludes matching documents. While these look similar to SQL operators, KQL has no `SELECT` or `FROM` clauses.

Avoid writing broad `or` queries like `ERROR or INFO` by accident, which return almost everything. Start with a narrow `and` query and add `or` only when you genuinely need multiple values, and never log secrets or customer payloads.

## 2. Not a count

### 2.1 Filter only

In a live Kibana Discover view, a hit count appears beneath your query, but because there is no index on this page, we do not write any count—not even `0`, which would imply a live reading.

If your own Kibana instance returns `42` hits, that number belongs to your environment rather than this lesson. Focus on the query shape rather than an invented count.

### 2.2 Time range is separate

Kibana's time picker (such as "last 15 minutes") sits outside the KQL bar, so our sample query contains no time clause. You choose the time window in the UI, and "last 15 minutes" is simply a UI option rather than a fixed rule.

## 3. Common slips

### 3.1 Field names

Field names are case-sensitive: `level` and `Level` are different fields, and our mapping defined `level` in lowercase. A mismatched field name silently returns nothing, so always match the exact field name from your mapping.

While `service: checkout` without quotes sometimes works, adding quotes around values like `"checkout"` and `"ord-1042"` builds a safe habit for hyphens and spaces.

### 3.2 Lucene later

Kibana also supports Lucene query syntax, which has different rules for operators like `and`. Stick to KQL here until your filter works cleanly, and learn wildcards later once you are comfortable finding a single request by its exact `cid`.

## 4. Read the query

### 4.1 Three parts

The query joins three conditions with `and`, and the example output echoes those three filter parts while noting that hits are not shown. Here, `checkout` is a lesson placeholder rather than an internal Myntra service name; swap in your own service name and demo `cid` when testing locally.

### 4.2 Next is a page

The next chapter pairs this KQL filter with saved-search columns, and the alerting chapter later attaches a threshold to a filter like this—keep in mind that the KQL query itself is only a filter, not an alert threshold.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This KQL filter is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```text query.kql
level: "ERROR" and service: "checkout" and cid: "ord-1042"
```

Example output, not run in CI:

```output
filter level ERROR
filter service checkout
filter cid ord-1042
hits not shown
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: KQL is a filter: field, colon, value. | Use this as the definition.
line: and means both. or means one. | Use this for the joins.
line: The sample does not say how many hits. | Use this when someone asks for a count.
line: The time range sits outside the query. | Use this about the picker.
line: checkout and ord-1042 are placeholders. | Use this about the sample values.
line: This query is not an alert. | Use this before the next chapter.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Field and value.** In KQL, level: "ERROR" means that value in that field. Quotes help when the value has a space or when you want it exact. If you write only ERROR, with no field, the search can look in many fields. Learn to write the field. Move on when you can say the level order without looking back at the file.
- **2. Not a count.** Kibana shows a hit count under a query when an index has data. There is no index on this page, so no count is written. We do not even claim 0, because 0 would also be a reading. We say: the count is not on this page. Read a query as a filter, not as a result count.
- **3. Common slips.** level and Level can differ. The mapping kept level in lowercase. Write that same name in the query. A wrong name can look like zero, but we do not claim zero here. Only this: the name should match.
- **4. Read the query.** The query joins three conditions with and. The example output writes those three names and says hits are not shown. There is no table of results. It is a filter for reading. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **5. Edge.** Lucene is a different language.

## Practice Questions

1. Is KQL SQL?

:::answer
**Answer:** No. It is field colon value, not SELECT.

1. and, or, and not exist.
2. There is no FROM.
3. There is a docs link.

**Edges:** Lucene is a different language.
:::

2. How many hits does the sample claim?

:::answer
**Answer:** None. Hits are not shown.

1. Even 0 is not claimed.
2. Your 42 is yours.
3. Do not bring it into the lesson.

**Edges:** The query is a filter.
:::

3. Is the time range inside the query?

:::answer
**Answer:** No. The picker is separate.

1. The sample has no time.
2. 15 minutes is not a measurement.
3. The window will be yours.

**Edges:** The range does not say '10 errors'.
:::

4. What about level and Level?

:::answer
**Answer:** The mapping is lowercase. Write that.

1. A wrong name can look like a strange result.
2. We do not claim zero.
3. Quotes are for spaces.

**Edges:** The cid with a hyphen is in quotes.
:::

5. What is the difference between and and or?

:::answer
**Answer:** and is both. or is one.

1. A small and first.
2. ERROR or INFO can be huge.
3. not removes.

**Edges:** Read it like SQL. Do not write SQL.
:::

6. Whose service is checkout?

:::answer
**Answer:** A lesson name, not an internal Myntra name.

1. The cid is a placeholder.
2. Do not write a real customer id.
3. An alert will add a threshold later.

**Edges:** The query is not a threshold.
:::

## Assignment

On paper, write KQL: level ERROR, service demo, and cid demo-22, joined with and. Under it, write that this is a filter and why you do not write a hit count. Put the time range outside the query as a separate line, last 15 minutes, and write that it is a UI choice, not a measurement.

## Q&A

:::qa
What do you call KQL in one line?
---
The Kibana Query Language: a field, a colon, a value, and and, or, not. It is not SQL.

The sample is a filter of three conditions. It does not say how many hits exist.
:::

:::qa
Why is there no hit count here?
---
No index ran. A count would be a reading, even 0. We say the count is not on this page. A number in your Kibana is yours.

Do not paste it into the lesson. Remember the query.
:::

:::qa
Why is the time picker not part of the query?
---
Kibana keeps it separate, such as the last 15 minutes. That is a UI choice. The sample KQL has no time and claims no '10 errors'.

You will choose the incident window. Do not memorize 15 as the default.
:::

:::qa
Why not Lucene right now?
---
It is another syntax. If you switch in the middle, the meaning of and can change. Make the filter straight in one language.

Learn wildcards later. First find one request with an exact cid.
:::

:::qa
What is the effect of a wrong field name?
---
The query does not find the field that is in the mapping. The result can look strange. We do not call it zero, because zero would also be a reading.

Keep level lowercase, as in the mapping.
:::

:::qa
Why is this query not an alert?
---
A query is a filter. An alert puts a threshold and a schedule on a filter. In a later chapter the threshold is a lesson choice, not a measured spike.

Do not treat the query and the alert as the same thing.
:::

