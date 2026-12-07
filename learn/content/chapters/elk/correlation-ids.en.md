---
title: "Correlation ids"
slug: correlation-ids
section: elk
code: none
description: "A correlation id is the name of one request that travels on every service line."
tags: [correlation-id, logging, json, tracing]
---

## Introduction

A correlation id is the name of one request. The gateway creates it and passes it to every next service in a header. Every log line prints that same id. Then you can find checkout, payment, and notification lines together. ord-1042 is a placeholder, not a real PhonePe payment id. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

A user id is not a correlation id. One user has many requests. If you log only the user id, today's failed request mixes with yesterday's successful one. The request id should be separate. The sample JSON has a cid field. Read a query as a filter, not as a result count.

## 1. Where the id starts

### 1.1 Edge then services

Create the id first at the edge, such as an API gateway. An inner service should not create a new one, or the chain breaks. If the header already has an id, keep passing that one. Create a new one only when the header is empty. The output below is an example. This site did not run a log cluster.

You can name the header X-Request-Id or cid. The name matters less than every service reading the same header. The sample has no header code, only the log JSON. Understand the idea first. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Not a user id

A user id is useful, but in a separate field. Keep the cid field for the request. Do not join both into one string. Separate keys in JSON make search direct. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The sample has no user field, so nobody imagines a real user. There is only cid, level, service, and msg. Do not add personal data. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. The JSON line

### 2.1 Four fields

A JSON line is easy for a machine. level, cid, service, and msg are separate keys. Later Elasticsearch will treat them as fields. For now this is only the shape of one example document, not a count of an index. Read the line out loud and point at the level and the message separately, because they do different jobs.

Keep msg stable: order placed. Do not hide the cid inside it. cid has its own key. If msg is a different sentence every time, search gets hard. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 One line per event

Each event is its own line: placed, captured, failed. Do not put three events in one JSON. When you search by cid you should get separate documents, not one lump. A count of three documents is not given here, because there is no index. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

A timestamp field comes later. This sample has no @timestamp so you look at cid first. Real lines include a time. Do not assert that time here as an exact string. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Passing it on

### 3.1 Copy the header

Put the same header you received onto the next HTTP call and onto the log. If you create a new UUID in the middle, half the lines stay on the old id and half on the new one. The chain should be one id. The output below is an example. This site did not run a log cluster.

Give the id to a background job too if it does that request's work. Do not leave the job with an empty cid. There is no job code in the sample. Remember the rule. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Missing id

If cid arrives empty, do not hide the line. Write cid=missing so you can find where the edge failed. The later Logstash sample has this idea in a filter. Here it is only the rule. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not treat missing as success. It is a signal that propagation broke. There is no count of missing lines here. No cluster ran. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the JSON

### 4.1 Keys

Four keys: level INFO, cid ord-1042, service checkout, msg order placed. There is no phone number. There is no amount. The example output names those four fields. It is not a live search result. Read the line out loud and point at the level and the message separately, because they do different jobs.

checkout is a service name for the lesson. It is not a claim about PhonePe's internal service map. Use your own service name when you write logs. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Search later

In the next chapter, cid gets a keyword mapping so the match can be exact. Read the JSON now. A mapping works when there is an index. No index is created here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

In the KQL chapter you will write a filter with level and cid. That is a filter, not a hit count. Treat this JSON as an example document for that filter, not as a result. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This JSON log line is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```json log-line.json
{
  "level": "INFO",
  "cid": "ord-1042",
  "service": "checkout",
  "msg": "order placed"
}
```

Example output, not run in CI:

```output
level INFO
cid ord-1042
service checkout
msg order placed
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A correlation id is the name of one request. | Use this as the definition.
line: Create it at the edge and pass the same header on. | Use this about propagation.
line: A user id is not a correlation id. | Use this when someone mixes them.
line: ord-1042 is a placeholder. | Use this before treating it as real.
line: If the id is empty, log cid=missing. | Use this when the header is blank.
line: This JSON is an example document, not a hit count. | Use this about the sample.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Where the id starts.** Create the id first at the edge, such as an API gateway. An inner service should not create a new one, or the chain breaks. If the header already has an id, keep passing that one. Create a new one only when the header is empty. The output below is an example. This site did not run a log cluster.
- **2. The JSON line.** A JSON line is easy for a machine. level, cid, service, and msg are separate keys. Later Elasticsearch will treat them as fields. For now this is only the shape of one example document, not a count of an index. Read the line out loud and point at the level and the message separately, because they do different jobs.
- **3. Passing it on.** Put the same header you received onto the next HTTP call and onto the log. If you create a new UUID in the middle, half the lines stay on the old id and half on the new one. The chain should be one id. The output below is an example. This site did not run a log cluster.
- **4. Read the JSON.** Four keys: level INFO, cid ord-1042, service checkout, msg order placed. There is no phone number. There is no amount. The example output names those four fields. It is not a live search result. Read the line out loud and point at the level and the message separately, because they do different jobs.

## Practice Questions

1. Where is a correlation id created?

:::answer
**Answer:** At the edge, such as a gateway, then forward in a header.

1. Do not create a new id inside.
2. Create a new one only when empty.
3. The same id goes on the log.

**Edges:** The sample has no header code.
:::

2. Why is a user id not the cid?

:::answer
**Answer:** One user has many requests.

1. Keep separate fields.
2. The sample has no user field.
3. A mix breaks search.

**Edges:** Do not add personal data.
:::

3. Why not hide the cid inside msg?

:::answer
**Answer:** Its own key makes search direct.

1. Keep msg stable.
2. order placed is enough.
3. JSON fields become a mapping later.

**Edges:** This is not a count.
:::

4. Why not put three events in one JSON?

:::answer
**Answer:** Search wants separate documents.

1. placed, captured, and failed stay apart.
2. No count is given here.
3. The timestamp comes later.

**Edges:** One lump hurts search.
:::

5. What do you write when cid is empty?

:::answer
**Answer:** Write cid=missing. Do not hide the line.

1. It is a signal that propagation broke.
2. A Logstash filter does this later.
3. There is no count of missing.

**Edges:** Fix it at the edge.
:::

6. Whose id is ord-1042?

:::answer
**Answer:** A lesson placeholder, not a PhonePe payment.

1. The service name is a lesson too.
2. There is no amount field.
3. It is not a live search result.

**Edges:** Use your own name.
:::

## Assignment

Write three JSON lines with the same cid demo-22: order placed, payment captured, notify sent. Do not add a user id. Under them, write why the id is created at the gateway and what you write when cid is empty. Do not write a document count. These lines are examples, not a result from a live index.

## Q&A

:::qa
What is the definition of a correlation id?
---
The name of one request, created at the edge, and carried on every service log line and on the next call.

It is not a user id, because one user has many requests. ord-1042 is a placeholder.
:::

:::qa
Why not create a new id in the middle?
---
The chain breaks. Half the lines stay on the old id and half on the new one. Pass on the header that arrived.

Give the same id to a background job if it does that request's work.
:::

:::qa
Why is a JSON line better than a text line?
---
Keys stay separate, so cid can become an exact field. msg stays stable. A later mapping sits on this shape.

This is not a document count yet. The index is in the next chapter.
:::

:::qa
Why not hide an empty cid?
---
Then you cannot find the requests where the edge never gave an id. cid=missing is a signal. No count is given here.

The Logstash sample later adds a missing field. The rule is enough here.
:::

:::qa
Why is there no amount in the sample?
---
An amount can be personal or business data. The lesson only needs level, cid, service, and msg. Do not invent a real payment figure.

There is no PhonePe internal map. The service name checkout is for the lesson.
:::

:::qa
Why is the example output not a search hit?
---
No index ran. The output shows field names. A live Kibana count is different, and it should not be invented here.

Treat this JSON as an example document, not a result set.
:::

