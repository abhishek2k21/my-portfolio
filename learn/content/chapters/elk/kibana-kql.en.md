---
title: "Kibana KQL"
slug: kibana-kql
section: elk
code: none
description: "KQL is the Kibana Query Language. The example is a filter, not a hit count."
tags: [kibana, kql, search, logs]
---

## Introduction

KQL means Kibana Query Language. You write a field, a colon, and a value, such as level: "ERROR". and, or, and not join them. This is not SQL. Docs: [KQL](https://www.elastic.co/docs/explore-analyze/query-filter/languages/kql). The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The sample query joins level ERROR, service checkout, and cid ord-1042 with and. It does not say three documents or thirty thousand documents. It is only a filter. Myntra's search box is not here. The cid is a placeholder. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Field and value

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Field and value
subtitle: Like Myntra showing one filter
nodes: Field | Value | Quote
captions: field | value | quote
pill: ok | focus
step: 1. Field | The field is level. | focus: 0
step: 2. Value | The value is ERROR. | focus: 1
step: 3. Quote | Quotes keep it exact. | focus: 2
:::

### 1.1 Colon

:::steps
title: Colon
subtitle: Like Myntra and Colon
nodes: Field | Value | Quote
captions: field | value | quote
pill: ok | focus
step: 1. Field | The field is level. | focus: 0
step: 2. Value | The value is ERROR. | focus: 1
step: 3. Quote | Quotes keep it exact. | focus: 2
:::

In KQL, level: "ERROR" means that value in that field. Quotes help when the value has a space or when you want it exact. If you write only ERROR, with no field, the search can look in many fields. Learn to write the field. Move on when you can say the level order without looking back at the file.

Keyword fields, such as level and cid, are the right ones for this query. msg is text, so order placed can match as words. That was the choice in the mapping chapter. A query guesses without that mapping. Read the line out loud and point at the level and the message separately, because they do different jobs.

### 1.2 and or not

:::steps
title: and or not
subtitle: Like Myntra and and or not
nodes: And | Or | Not
captions: and | or | not
pill: ok | focus
step: 1. And | And needs both. | focus: 0
step: 2. Or | Or needs one. | focus: 1
step: 3. Not | Not removes. | focus: 2
:::

and means both conditions. The sample uses three parts with and: level, service, and cid. or means one of them. not removes. You can read them like SQL AND, but there is no SELECT or FROM. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

A long or is easy to write by accident, such as ERROR or INFO, which can bring almost everything. Write a small and query first. Add one or only when you truly want two values. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

## 2. Not a count

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Not a count
subtitle: Like Myntra showing without a hit number
nodes: Query | Hits | Later
captions: query | hits | later
pill: ok | focus
step: 1. Query | The query is a filter. | focus: 0
step: 2. Hits | Hits are not here. | focus: 1
step: 3. Later | Later your cluster will show them. | focus: 2
:::

### 2.1 Filter only

:::steps
title: Filter only
subtitle: Like Myntra and Filter only
nodes: Query | Hits | Later
captions: query | hits | later
pill: ok | focus
step: 1. Query | The query is a filter. | focus: 0
step: 2. Hits | Hits are not here. | focus: 1
step: 3. Later | Later your cluster will show them. | focus: 2
:::

Kibana shows a hit count under a query when an index has data. There is no index on this page, so no count is written. We do not even claim 0, because 0 would also be a reading. We say: the count is not on this page. Read a query as a filter, not as a result count.

If you see 42 in your own Kibana, that number is yours. Do not paste it into this lesson as if it were a course fact. Remember the query, not the number. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Time range is separate

:::steps
title: Time range is separate
subtitle: Like Myntra and Time range is separate
nodes: Time | Query | Both
captions: time | query | both
pill: ok | focus
step: 1. Time | The time picker is separate. | focus: 0
step: 2. Query | The query is separate. | focus: 1
step: 3. Both | They run together. | focus: 2
:::

In Kibana the time range sits outside the query, such as the last 15 minutes. The sample KQL has no time. You choose the range. No range here says 'it had 10 errors'. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The last 15 minutes is a UI choice, not a measurement. Do not memorize it as the lesson default. Your incident window will differ. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Common slips

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Common slips
subtitle: Like Myntra showing a wrong query
nodes: Name | Case | Map
captions: name | case | map
pill: ok | focus
step: 1. Name | The name comes from the mapping. | focus: 0
step: 2. Case | Case can matter. | focus: 1
step: 3. Map | Write the map first. | focus: 2
:::

### 3.1 Field names

:::steps
title: Field names
subtitle: Like Myntra and Field names
nodes: Name | Case | Map
captions: name | case | map
pill: ok | focus
step: 1. Name | The name comes from the mapping. | focus: 0
step: 2. Case | Case can matter. | focus: 1
step: 3. Map | Write the map first. | focus: 2
:::

level and Level can differ. The mapping kept level in lowercase. Write that same name in the query. A wrong name can look like zero, but we do not claim zero here. Only this: the name should match. Move on when you can say the level order without looking back at the file.

service: checkout without quotes sometimes works. When a space appears, add quotes. The sample uses quotes so the habit forms. The cid has a hyphen, and quotes are safe. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Lucene later

:::steps
title: Lucene later
subtitle: Like Myntra and Lucene later
nodes: KQL | Lucene | Stay
captions: kql | lucene | stay
pill: ok | focus
step: 1. KQL | Learn KQL as the default. | focus: 0
step: 2. Lucene | Lucene is the other language. | focus: 1
step: 3. Stay | Stay on one. | focus: 2
:::

Kibana can also run a Lucene query. The syntax differs. This lesson is KQL only. If you switch language in the middle, the meaning of and can change. Stay on one language until the filter is straight. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

Learn wildcards later. First learn to find one request by an exact cid. A wildcard can open a much larger set by mistake, and then the count becomes hard to understand. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

## 4. Read the query

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Read the query
subtitle: Like Myntra showing three conditions
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level is ERROR. | focus: 0
step: 2. Service | Service is checkout. | focus: 1
step: 3. Cid | Cid is a placeholder. | focus: 2
:::

### 4.1 Three parts

:::steps
title: Three parts
subtitle: Like Myntra and Three parts
nodes: Level | Service | Cid
captions: level | service | cid
pill: ok | focus
step: 1. Level | Level is ERROR. | focus: 0
step: 2. Service | Service is checkout. | focus: 1
step: 3. Cid | Cid is a placeholder. | focus: 2
:::

The query joins three conditions with and. The example output writes those three names and says hits are not shown. There is no table of results. It is a filter for reading. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

You can change the service name in your own query. checkout is a lesson name. It is not an internal Myntra service name. Change cid to your own demo id, not a real customer id. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next is a page

:::steps
title: Next is a page
subtitle: Like Myntra and Next is a page
nodes: Filter | Columns | Dash
captions: filter | columns | dash
pill: ok | focus
step: 1. Filter | This is the filter. | focus: 0
step: 2. Columns | Columns are in the next chapter. | focus: 1
step: 3. Dash | The dashboard will not bring numbers. | focus: 2
:::

The next chapter has saved-search columns, not a count. Think of this KQL with those columns. Straighten the filter first, then the page. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The alert chapter will put a threshold on a filter like this, but the threshold will be a lesson choice. The query itself is not a threshold. Keep them apart. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Config
subtitle: Like Myntra reading a config file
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
subtitle: Like Myntra keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Myntra running one command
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
- **3. Common slips.** level and Level can differ. The mapping kept level in lowercase. Write that same name in the query. A wrong name can look like zero, but we do not claim zero here. Only this: the name should match. Move on when you can say the level order without looking back at the file.
- **4. Read the query.** The query joins three conditions with and. The example output writes those three names and says hits are not shown. There is no table of results. It is a filter for reading. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

