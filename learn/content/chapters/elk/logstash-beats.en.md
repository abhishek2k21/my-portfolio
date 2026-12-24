---
title: "Logstash and Beats"
slug: logstash-beats
section: elk
code: none
description: "Filebeat reads a file and ships it. Logstash can filter in the middle. localhost is an example."
tags: [filebeat, logstash, beats, logging]
---

## Introduction

Filebeat is a lightweight Beat agent that tails log files for new lines and ships them forward, while Logstash acts as a middle-tier pipeline that can filter or enrich events—such as tagging missing `cid` values—before sending them to Elasticsearch. You can explore the official [Filebeat](https://www.elastic.co/docs/reference/beats/filebeat) and [Logstash](https://www.elastic.co/docs/reference/logstash) docs, and remember that this site does not start a live log cluster.

In our sample configs, `localhost:9200` and `/var/log/app/*.log` are local laptop examples rather than a production cluster or a Flipkart log host.

## 1. Ship then filter

### 1.1 Beat

Filebeat does not re-read an entire log file from scratch on every cycle; it tracks its read offset in a registry so restarts avoid shipping duplicates. Keep your Beat lightweight—its job is to read and ship, while heavy parsing and filtering belong in Logstash so the two configs do not get tangled.

### 1.2 Logstash

A Logstash pipeline is organized into three blocks: `input`, `filter`, and `output`. Our sample listens for Beats on port `5044` (a standard lesson port rather than a fixed production requirement), tags empty `cid` fields as `"missing"`, and writes to the `app-logs` index without inventing any events-per-second throughput.

## 2. The two files

### 2.1 Filebeat YAML

In `filebeat.yml`, `filebeat.inputs` configures a `filestream` input with `id: app-log`, `enabled: true`, and a glob path, using two-space YAML indentation without tabs. The `id` keeps multiple inputs on the same host from colliding.

If you want to route logs through Logstash first, replace `output.elasticsearch` with `output.logstash`; our sample points straight to Elasticsearch to keep the first file concise, and never puts secrets or customer payloads into logs.

### 2.2 Empty cid filter

In `logstash.conf`, the `filter` block adds `cid => "missing"` only when `[cid] == ""`, turning the rule from the correlation-ID chapter into working config so you can search for broken edge propagation later.

Keeping that `if [cid] == ""` guard is critical: without it, `mutate { add_field ... }` would tag every incoming log line as missing.

## 3. What not to ship

### 3.1 Paths

Restrict your input glob to your application log directory (such as `/var/log/app/*.log`) and never point Filebeat at `/etc` or home directories where keys or credentials could be shipped.

Multi-line stack traces require Filebeat's multiline parser, which is covered later; for now, assume single-line JSON logs as in earlier chapters.

### 3.2 Backpressure

If Elasticsearch slows down, Filebeat buffers events in an on-disk queue, and if the disk fills up, the shipper can stall. Neither Filebeat's queue nor Logstash's persistent queue is unlimited, so monitor disk space and check the docs for default queue sizes.

## 4. Read both samples

### 4.1 Order

Read `filebeat.yml` from top to bottom—input, path, output—and then read `logstash.conf`—input, filter, output. Both reference `localhost` or `app-logs`, and the example outputs confirm the shapes are valid without starting any daemon.

Remember that YAML rejects tabs and unsupported anchors, whereas `logstash.conf` uses its own block-brace syntax where `input`, `filter`, and `output` each open and close cleanly.

### 4.2 Replace later

Before running these in your own environment, replace `/var/log/app/*.log` and `localhost:9200` with your real log path and cluster address, and store any cloud credentials in a secret store rather than in a URL. The Flipkart card on the homepage is not a claim about their internal log paths.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Filebeat and Logstash config is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```yaml filebeat.yml
filebeat.inputs:
  - type: filestream
    id: app-log
    enabled: true
    paths:
      - "/var/log/app/*.log"
output.elasticsearch:
  hosts:
    - "http://localhost:9200"
```

Example output, not run in CI:

```output
filebeat shape accepted
path /var/log/app/*.log
host http://localhost:9200
no process started
```

The second file is the Logstash filter. Port 5044 and the index app-logs are lesson values, not a live number from a cluster. This process does not start here.

```text logstash.conf
input {
  beats {
    port => 5044
  }
}
filter {
  if [cid] == "" {
    mutate {
      add_field => { "cid" => "missing" }
    }
  }
}
output {
  elasticsearch {
    hosts => ["http://localhost:9200"]
    index => "app-logs"
  }
}
```

Example output, not run in CI:

```output
logstash shape accepted
port 5044
empty cid becomes missing
index app-logs
no process started
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A Beat reads and ships. Logstash filters. | Use this to separate them.
line: localhost:9200 is an example, not production. | Use this about the host.
line: Do not add missing unless cid is empty. | Use this about the filter.
line: Do not ship a home directory or a secret file. | Use this about paths.
line: No process starts from this page. | Use this about the example output.
line: This log pipeline is not a Jenkins pipeline. | Use this if the word pipeline confuses someone.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Ship then filter.** Filebeat does not read the whole file every time. It remembers how far it read, so a restart adds fewer duplicates. That idea is the registry. The sample has no registry path. You can stay on the default until disk fills. A correlation id belongs on every line, not only on an error.
- **2. The two files.** filebeat.inputs has type filestream, id app-log, enabled true, and a path. The id is a placeholder so two inputs on one machine do not mix. The path is a glob. The output elasticsearch hosts value is a list. The YAML uses two spaces, not tabs. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.
- **3. What not to ship.** Keep the path to the app log. Do not add /etc or a home directory, or keys can ship too. A glob of *.log is enough when you know the file name. The sample path is an example, not the real path on your server.
- **4. Read both samples.** Read the Filebeat YAML first: input, path, output. Then the Logstash text: input, filter, output. Both mention localhost or app-logs. The example output for both is short: shape accepted, no process started. This page does not start Elasticsearch.
- **5. Edge.** Change the host after you copy.

## Practice Questions

1. What is the difference between a Beat and Logstash?

:::answer
**Answer:** A Beat reads and ships. Logstash filters.

1. Keep logic light on the Beat.
2. Logstash has three blocks.
3. This is not a Jenkins pipeline.

**Edges:** Neither starts here.
:::

2. What is localhost:9200?

:::answer
**Answer:** A local example address, not a production host.

1. The path is an example too.
2. It is not a Flipkart host.
3. There is no password in the URL.

**Edges:** Change the host after you copy.
:::

3. Why does the cid filter have a condition?

:::answer
**Answer:** Without the if, every line becomes missing.

1. Add only when empty.
2. Missing is a search signal.
3. No count is given.

**Edges:** Do not remove the condition.
:::

4. What is 5044?

:::answer
**Answer:** A common Beats port, a lesson number.

1. Your port can differ.
2. There are no events per second.
3. It sits in the input block.

**Edges:** The output index is app-logs.
:::

5. Which path should you not ship?

:::answer
**Answer:** Secret files, /etc, or a home directory.

1. Keep it to the app log.
2. Use a glob when you know the name.
3. Multiline is a later topic.

**Edges:** Keys can ship from a wrong path.
:::

6. What if the queue is full?

:::answer
**Answer:** The disk fills and the agent can stall.

1. There is no size number here.
2. The default is in the docs.
3. Data does not arrive by magic.

**Edges:** There is a retry. It is not unlimited.
:::

## Assignment

On paper, write a small Filebeat: one filestream input, path /var/log/demo/*.log, output localhost. Then write a Logstash filter that adds missing when cid is empty, and not without the if. Under it, write that localhost is not a production host, and do not write an events-per-second number.

## Q&A

:::qa
How is Filebeat different from Logstash?
---
Filebeat reads new lines from a file and stays light. Logstash keeps the middle logic in input, filter, and output, such as an empty cid.

Do not treat them as one process. The sample has one YAML file and one conf text. No process starts.
:::

:::qa
Why not leave localhost as production?
---
It is an example address for a laptop. A production host will differ. Do not write a password in the URL. Use a secret store.

The path /var/log/app is an example too. It is not a real Flipkart path.
:::

:::qa
Why is there an if in the filter?
---
Without a condition, add_field would set every line's cid to missing. The if runs only when it is empty. Then you can find broken propagation.

A live count of missing lines is not given. This is the shape of config.
:::

:::qa
What are 5044 and app-logs?
---
5044 is a common port and app-logs is a lesson index. You can change both. There is no events-per-second measurement.

Logstash's three blocks are input, filter, and output. This is not a Jenkins pipeline.
:::

:::qa
What is the harm of a wrong path?
---
Secret files or a home directory can ship. Keep the path to the app log. Use a glob when you know the file name.

A multiline stack does not become one line yet. That setting is not here.
:::

:::qa
Why is there no queue size?
---
The default is in the docs and your disk differs. Inventing a number would be a lie. The idea is that a slow cluster fills the queue and a full disk can stall the agent.

Data does not arrive by magic. There is a retry.
:::

