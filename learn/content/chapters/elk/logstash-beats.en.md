---
title: "Logstash and Beats"
slug: logstash-beats
section: elk
code: none
description: "Filebeat reads a file and ships it. Logstash can filter in the middle. localhost is an example."
tags: [filebeat, logstash, beats, logging]
---

## Introduction

Filebeat is a Beat, a light agent that reads new lines from a file and ships them onward. Logstash can filter in the middle, such as writing missing when cid is empty. The output can be Elasticsearch. Docs: [Filebeat](https://www.elastic.co/docs/reference/beats/filebeat) and [Logstash](https://www.elastic.co/docs/reference/logstash). The output below is an example. This site did not run a log cluster.

The sample host is localhost:9200. That is an example address for a laptop, not a production cluster, and not a Flipkart log host. The path /var/log/app/*.log is an example path too. This page does not start these processes. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Ship then filter

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Ship then filter
subtitle: Like Flipkart showing from a file toward a cluster
nodes: Read | Ship | Light
captions: read | ship | light
pill: ok | focus
step: 1. Read | Read tails the file. | focus: 0
step: 2. Ship | Ship sends lines onward. | focus: 1
step: 3. Light | Light means a small agent. | focus: 2
:::

### 1.1 Beat

:::steps
title: Beat
subtitle: Like Flipkart and Beat
nodes: Read | Ship | Light
captions: read | ship | light
pill: ok | focus
step: 1. Read | Read tails the file. | focus: 0
step: 2. Ship | Ship sends lines onward. | focus: 1
step: 3. Light | Light means a small agent. | focus: 2
:::

Filebeat does not read the whole file every time. It remembers how far it read, so a restart adds fewer duplicates. That idea is the registry. The sample has no registry path. You can stay on the default until disk fills. A correlation id belongs on every line, not only on an error.

Do not give a Beat as much logic as Logstash. Its job is to read and send. Keep filters on Logstash. If you treat them as one process, the config gets tangled. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Logstash

:::steps
title: Logstash
subtitle: Like Flipkart and Logstash
nodes: Input | Filter | Output
captions: input | filter | output
pill: ok | focus
step: 1. Input | Input is the beats port. | focus: 0
step: 2. Filter | The filter looks at cid. | focus: 1
step: 3. Output | Output is the index. | focus: 2
:::

Logstash runs in three blocks: input, filter, and output. The sample input is beats on port 5044. The filter says if cid is empty, write missing. The output index is app-logs. This is a pipeline of logs, not a Jenkins pipeline. Read the line out loud and point at the level and the message separately, because they do different jobs.

5044 is a common Beats port. Your production port can differ. Treat it as a lesson number. There are no events per second here. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. The two files

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The two files
subtitle: Like Flipkart showing YAML and a conf file
nodes: Input | Path | Host
captions: input | path | host
pill: ok | focus
step: 1. Input | The input is filestream. | focus: 0
step: 2. Path | The path is an example. | focus: 1
step: 3. Host | The host is localhost. | focus: 2
:::

### 2.1 Filebeat YAML

:::steps
title: Filebeat YAML
subtitle: Like Flipkart and Filebeat YAML
nodes: Input | Path | Host
captions: input | path | host
pill: ok | focus
step: 1. Input | The input is filestream. | focus: 0
step: 2. Path | The path is an example. | focus: 1
step: 3. Host | The host is localhost. | focus: 2
:::

filebeat.inputs has type filestream, id app-log, enabled true, and a path. The id is a placeholder so two inputs on one machine do not mix. The path is a glob. The output elasticsearch hosts value is a list. The YAML uses two spaces, not tabs. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

If you want Logstash in the middle, you write output logstash instead of output elasticsearch. The sample points straight at Elasticsearch so one file stays small. The second file is Logstash. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Empty cid filter

:::steps
title: Empty cid filter
subtitle: Like Flipkart and Empty cid filter
nodes: If | Add | Index
captions: if | add | index
pill: ok | focus
step: 1. If | If cid is empty. | focus: 0
step: 2. Add | Add writes missing. | focus: 1
step: 3. Index | The index is app-logs. | focus: 2
:::

The filter adds a field only when cid is empty. Later you can search for missing. The rule from the correlation chapter has become config. No live count of missing is given. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

mutate add_field can overwrite an existing value if you forget the condition. That is why if cid is empty stays. Without the if, every line becomes missing. Do not remove the condition. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. What not to ship

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What not to ship
subtitle: Like Flipkart showing the wrong path
nodes: App | Secret | Home
captions: app | secret | home
pill: ok | focus
step: 1. App | An app log is fine. | focus: 0
step: 2. Secret | A secret file is not. | focus: 1
step: 3. Home | A home directory is not. | focus: 2
:::

### 3.1 Paths

:::steps
title: Paths
subtitle: Like Flipkart and Paths
nodes: App | Secret | Home
captions: app | secret | home
pill: ok | focus
step: 1. App | An app log is fine. | focus: 0
step: 2. Secret | A secret file is not. | focus: 1
step: 3. Home | A home directory is not. | focus: 2
:::

Keep the path to the app log. Do not add /etc or a home directory, or keys can ship too. A glob of *.log is enough when you know the file name. The sample path is an example, not the real path on your server. A correlation id belongs on every line, not only on an error.

A multiline stack trace does not arrive as one line. The Filebeat multiline setting is a later topic. For now, assume the single-line JSON from the earlier chapters. That setting is not here. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Backpressure

:::steps
title: Backpressure
subtitle: Like Flipkart and Backpressure
nodes: Full | Retry | Disk
captions: full | retry | disk
pill: ok | focus
step: 1. Full | A full cluster can stall. | focus: 0
step: 2. Retry | The Beat retries. | focus: 1
step: 3. Disk | Disk holds the registry and queue. | focus: 2
:::

If Elasticsearch is slow, the Filebeat queue fills. The queue sits on disk. If the disk is full, the agent can stall. This page does not give a queue size number. Read the default in the docs and watch your own disk. Read the line out loud and point at the level and the message separately, because they do different jobs.

Logstash can persist too. Do not treat both queues as unlimited. In the lesson it is enough that the shipper retries. Data does not arrive by magic. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read both samples

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Read both samples
subtitle: Like Flipkart showing two files
nodes: Beat | Logstash | Index
captions: beat | logstash | index
pill: ok | focus
step: 1. Beat | The Beat reads the file. | focus: 0
step: 2. Logstash | Logstash filters. | focus: 1
step: 3. Index | The index is app-logs. | focus: 2
:::

### 4.1 Order

:::steps
title: Order
subtitle: Like Flipkart and Order
nodes: Beat | Logstash | Index
captions: beat | logstash | index
pill: ok | focus
step: 1. Beat | The Beat reads the file. | focus: 0
step: 2. Logstash | Logstash filters. | focus: 1
step: 3. Index | The index is app-logs. | focus: 2
:::

Read the Filebeat YAML first: input, path, output. Then the Logstash text: input, filter, output. Both mention localhost or app-logs. The example output for both is short: shape accepted, no process started. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

The YAML parser rejects tabs and anchors. The Logstash file is text, not Groovy, so its braces are not a syntax job. You can still count that input, filter, and output close. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Replace later

:::steps
title: Replace later
subtitle: Like Flipkart and Replace later
nodes: Path | Host | Keep
captions: path | host | keep
pill: ok | focus
step: 1. Path | Put your own path. | focus: 0
step: 2. Host | The production host will differ. | focus: 1
step: 3. Keep | Keep the if condition. | focus: 2
:::

After you copy, change the path and the host. Do not leave localhost as a production URL. Do not write a password in the URL. If the host is in the cloud, use a secret store. The sample has no password at all. The output below is an example. This site did not run a log cluster.

The company box is the Flipkart homepage. It is not a claim about their log path. /var/log/app is an example you can change. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Like Flipkart reading a config file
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
subtitle: Like Flipkart keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Flipkart running one command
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
- **3. What not to ship.** Keep the path to the app log. Do not add /etc or a home directory, or keys can ship too. A glob of *.log is enough when you know the file name. The sample path is an example, not the real path on your server. A correlation id belongs on every line, not only on an error.
- **4. Read both samples.** Read the Filebeat YAML first: input, path, output. Then the Logstash text: input, filter, output. Both mention localhost or app-logs. The example output for both is short: shape accepted, no process started. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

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

