---
title: "Correlation ids"
slug: correlation-ids
section: elk
code: none
description: "A correlation id is the name of one request that travels on every service line."
tags: [correlation-id, logging, json, tracing]
---

## Introduction

A correlation ID is a unique identifier assigned to a single request when it enters your system at the API gateway and passed forward in a header to every downstream service. When every service prints that same ID on every log line, you can pull together checkout, payment, and notification logs for that request in one search. Here, `ord-1042` is simply a placeholder rather than a real PhonePe payment ID, and this page does not start Elasticsearch.

Never confuse a user ID with a correlation ID: one user makes many requests over time, so logging only `user_id` mixes today's failed request with yesterday's successful one. Keep the request's `cid` in its own JSON field, and never put secrets, passwords, or customer payloads in log lines.

## 1. Where the id starts

### 1.1 Edge then services

Generate the correlation ID at the edge—such as an API gateway—and have internal services forward the incoming header rather than minting a new ID, which would break the chain. Create a new ID only when the incoming header is empty.

Whether you name the header `X-Request-Id` or `cid` matters less than ensuring every service reads and forwards the exact same header name. Our sample focuses on the resulting JSON log shape rather than header-parsing code.

### 1.2 Not a user id

A `user_id` is useful for debugging, but it belongs in its own separate JSON key rather than being merged into `cid`. Separate keys make filtering clean and direct, and a correlation ID should appear on every log line for the request—not only on errors.

Our sample omits a user field so nobody imagines a real user record, keeping only `cid`, `level`, `service`, and `msg`.

## 2. The JSON line

### 2.1 Four fields

Structured JSON logs are easy for machines to parse because `level`, `cid`, `service`, and `msg` sit in separate keys that Elasticsearch can index as distinct fields. At this stage, the sample represents the shape of a single example document rather than an index count.

Keep `msg` concise and consistent—like `"order placed"`—instead of embedding the `cid` inside the message string or changing the sentence on every request, which makes searching harder.

### 2.2 One line per event

Emit one JSON log line per event—such as placed, captured, and failed—rather than stuffing three events into a single log object. Searching by `cid` then returns three separate, ordered documents.

Real production logs also include an `@timestamp` field, which is omitted here so you can focus on `cid` first without asserting a fixed timestamp string.

## 3. Passing it on

### 3.1 Copy the header

Copy the incoming correlation ID header onto every outgoing HTTP call and every log entry. If an intermediate service generates a fresh UUID, half of your trace ends up under the old ID and half under the new one.

Pass the same `cid` into any background jobs triggered by that request so asynchronous work does not lose its request context.

### 3.2 Missing id

If a service receives a request with an empty `cid`, do not silently drop or hide the log line—write `cid=missing` so you can immediately spot where edge propagation broke. Later, the Logstash sample applies this same rule in a filter.

Treat `cid=missing` as a propagation bug signal rather than normal traffic, even though no cluster ran here to count missing lines.

## 4. Read the JSON

### 4.1 Keys

The sample JSON contains four keys: `level` (`INFO`), `cid` (`ord-1042`), `service` (`checkout`), and `msg` (`order placed`), with no phone numbers or payment amounts. Here, `checkout` is purely a lesson service name rather than a claim about PhonePe's internal architecture.

### 4.2 Search later

In the next chapter, `cid` receives a `keyword` mapping in Elasticsearch so that exact-match lookups work reliably when an index exists. Later, in the KQL chapter, you will combine `level` and `cid` in a filter query—remembering to read a query as a filter rather than an invented hit count.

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
- **4. Read the JSON.** Four keys: level INFO, cid ord-1042, service checkout, msg order placed. There is no phone number. There is no amount. The example output names those four fields. It is not a live search result.
- **5. Edge.** The sample has no header code.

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

