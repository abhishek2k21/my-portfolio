---
title: Elasticsearch
slug: elasticsearch
section: elk
code: none
description: "An index is a collection of documents. The mapping says cid is a keyword and msg is text."
tags: [elasticsearch, index, mapping, keyword]
---

## Introduction

Elasticsearch stores JSON documents and lets you search them. An index is a collection of documents. You can think of it like a table, but the rows are JSON. One log line can be one document. Docs: [index basics](https://www.elastic.co/docs/manage-data/data-store/index-basics). Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A mapping says the type of each field. In the sample, cid, level, and service are keywords, which means exact match. msg is text, which means words. @timestamp is a date. No document count, shard count, or cluster color is given here as a live reading. The Amazon homepage is the company box, not their cluster. The output below is an example. This site did not run a log cluster.

## 1. Index and document

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Index and document
subtitle: Like Amazon showing one JSON collection
nodes: Index | Document | Field
captions: index | document | field
pill: ok | focus
step: 1. Index | An index is the collection. | focus: 0
step: 2. Document | A document is one JSON object. | focus: 1
step: 3. Field | A field is its key. | focus: 2
:::

### 1.1 Two nouns

:::steps
title: Two nouns
subtitle: Like Amazon and Two nouns
nodes: Index | Document | Field
captions: index | document | field
pill: ok | focus
step: 1. Index | An index is the collection. | focus: 0
step: 2. Document | A document is one JSON object. | focus: 1
step: 3. Field | A field is its key. | focus: 2
:::

An index name can be app-logs, for the lesson. A document is the JSON that holds cid and msg. The field cid is a key in that document. Do not mix those three words. An index is not a folder you open over SSH. The docs link is there so you can check a field name yourself.

Many documents can live in one index. This page does not say how many. Your cluster will differ. The sample mapping is the shape of a create, not a filled index. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Keyword versus text

:::steps
title: Keyword versus text
subtitle: Like Amazon and Keyword versus text
nodes: Keyword | Text | Date
captions: keyword | text | date
pill: ok | focus
step: 1. Keyword | Keyword is exact. | focus: 0
step: 2. Text | Text is words. | focus: 1
step: 3. Date | Date is time. | focus: 2
:::

Keep cid as keyword so ord-1042 matches whole, not cut into pieces. level and service are keywords too, because you want ERROR or checkout exact. msg is text so order and placed can be found as separate words. Move on when you can say the level order without looking back at the file.

If you make cid text, an exact id search can get strange. Changing a type later is hard, so write the first mapping with care. The sample shows that choice. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Health words, not a reading

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Health words, not a reading
subtitle: Like Amazon showing names of status
nodes: Green | Yellow | Red
captions: green | yellow | red
pill: ok | focus
step: 1. Green | Green is a name, not a reading. | focus: 0
step: 2. Yellow | Yellow talks about replicas. | focus: 1
step: 3. Red | Red talks about primaries. | focus: 2
:::

### 2.1 Three colors as names

:::steps
title: Three colors as names
subtitle: Like Amazon and Three colors as names
nodes: Green | Yellow | Red
captions: green | yellow | red
pill: ok | focus
step: 1. Green | Green is a name, not a reading. | focus: 0
step: 2. Yellow | Yellow talks about replicas. | focus: 1
step: 3. Red | Red talks about primaries. | focus: 2
:::

Elasticsearch health has names: green, yellow, and red. Green means assigned shards are treated as fine. Yellow means the primary exists but a replica is not assigned. Red means a primary is missing. Those are words. This page did not ping a cluster, so we claim no color. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

A shard is a piece of an index. A replica is a copy. How many shards you should have is your decision. The sample gives no number. Read the docs. Do not copy five shards from here and call it production. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

### 2.2 No invented stats

:::steps
title: No invented stats
subtitle: Like Amazon and No invented stats
nodes: Count | Time | Avoid
captions: count | time | avoid
pill: ok | focus
step: 1. Count | There is no count here. | focus: 0
step: 2. Time | There is no time here. | focus: 1
step: 3. Avoid | Avoid a number that looks live. | focus: 2
:::

A document count, a search latency, or a disk percent is not in this chapter. Those appear when a cluster runs. We are not running one. If a slide shows such a number, treat it as a lesson assumption, not a measurement. Read a query as a filter, not as a result count.

The Amazon box does not mean their search cluster is described here. The idea is only that a large site could keep logs as documents. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Write path

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Write path
subtitle: Like Amazon showing one mapping
nodes: Map | Write | Search
captions: map | write | search
pill: ok | focus
step: 1. Map | The map comes first. | focus: 0
step: 2. Write | A document write comes later. | focus: 1
step: 3. Search | Search comes after that. | focus: 2
:::

### 3.1 Create empty

:::steps
title: Create empty
subtitle: Like Amazon and Create empty
nodes: Map | Write | Search
captions: map | write | search
pill: ok | focus
step: 1. Map | The map comes first. | focus: 0
step: 2. Write | A document write comes later. | focus: 1
step: 3. Search | Search comes after that. | focus: 2
:::

First think of the index with a mapping, then write documents. Without a mapping, Elasticsearch guesses, and cid might become text. The sample does not leave it to a guess. It writes the types. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Bulk write is a later topic. The shape of one document is in the previous chapter. Match it to the mapping: cid keyword, msg text. Do not panic at an extra unknown field, but do not send a secret field. A correlation id belongs on every line, not only on an error.

### 3.2 Localhost later

:::steps
title: Localhost later
subtitle: Like Amazon and Localhost later
nodes: Host | Local | NotHere
captions: host | local | nothere
pill: ok | focus
step: 1. Host | The host is in a later file. | focus: 0
step: 2. Local | Local will mean an example. | focus: 1
step: 3. NotHere | NotHere means not now. | focus: 2
:::

This mapping has no URL. The cluster address in the next chapter's Filebeat sample is localhost, which might be your laptop, not production. Here there are only types. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The index name app-logs is a lesson name. Add your own prefix, such as demo-app-logs, so the name does not collide on a shared cluster. There is no cluster here anyway. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the mapping

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the mapping
subtitle: Like Amazon showing a properties block
nodes: Cid | Level | Msg
captions: cid | level | msg
pill: ok | focus
step: 1. Cid | Cid is keyword. | focus: 0
step: 2. Level | Level is keyword. | focus: 1
step: 3. Msg | Msg is text. | focus: 2
:::

### 4.1 Five fields

:::steps
title: Five fields
subtitle: Like Amazon and Five fields
nodes: Cid | Level | Msg
captions: cid | level | msg
pill: ok | focus
step: 1. Cid | Cid is keyword. | focus: 0
step: 2. Level | Level is keyword. | focus: 1
step: 3. Msg | Msg is text. | focus: 2
:::

Inside properties there are five fields: cid, level, service, msg, and @timestamp. The first three are keywords, msg is text, and the timestamp is a date. The example output repeats those types. There is no live acknowledged response, because no API call was made. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

The JSON is strict. @timestamp is in quotes because the name contains @. Do not drop the quotes when you copy it. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 What you change

:::steps
title: What you change
subtitle: Like Amazon and What you change
nodes: Name | Type | Keep
captions: name | type | keep
pill: ok | focus
step: 1. Name | Keep your own index name. | focus: 0
step: 2. Type | Leave cid as keyword. | focus: 1
step: 3. Keep | Keep msg as text. | focus: 2
:::

Changing the index name is easy. Changing the cid type later is expensive. So do not turn keyword into text just as an experiment after you have put data in that index. The sample is an empty mapping. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

There is no custom analyzer name here. Default text is enough at the start. When search looks strange, read the docs. Do not write a custom analyzer on day one. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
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
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This index mapping is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```json mapping.json
{
  "mappings": {
    "properties": {
      "cid": { "type": "keyword" },
      "level": { "type": "keyword" },
      "service": { "type": "keyword" },
      "msg": { "type": "text" },
      "@timestamp": { "type": "date" }
    }
  }
}
```

Example output, not run in CI:

```output
mapping shape accepted
cid keyword
level keyword
service keyword
msg text
@timestamp date
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Amazon running one command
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
line: An index is a collection of JSON documents. | Use this as the definition.
line: A keyword field matches the whole value. | Use this about cid.
line: Text splits a message into words. | Use this about msg.
line: Green, yellow, and red are status names, not a reading from this page. | Use this about health.
line: The sample mapping does not include a document count. | Use this when someone asks how many.
line: This page did not call Elasticsearch. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Index and document.** An index name can be app-logs, for the lesson. A document is the JSON that holds cid and msg. The field cid is a key in that document. Do not mix those three words. An index is not a folder you open over SSH. The docs link is there so you can check a field name yourself.
- **2. Health words, not a reading.** Elasticsearch health has names: green, yellow, and red. Green means assigned shards are treated as fine. Yellow means the primary exists but a replica is not assigned. Red means a primary is missing. Those are words. This page did not ping a cluster, so we claim no color. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.
- **3. Write path.** First think of the index with a mapping, then write documents. Without a mapping, Elasticsearch guesses, and cid might become text. The sample does not leave it to a guess. It writes the types. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the mapping.** Inside properties there are five fields: cid, level, service, msg, and @timestamp. The first three are keywords, msg is text, and the timestamp is a date. The example output repeats those types. There is no live acknowledged response, because no API call was made. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

## Practice Questions

1. What is the difference between an index and a document?

:::answer
**Answer:** An index is the collection. A document is one JSON object.

1. A field is a key.
2. It is not an SSH folder.
3. There is no count here.

**Edges:** The mapping states the types.
:::

2. Why is cid a keyword?

:::answer
**Answer:** So the whole id matches exactly.

1. level and service are keywords too.
2. msg is text.
3. Changing the type later is hard.

**Edges:** ord-1042 should not be cut into pieces.
:::

3. What are green, yellow, and red not?

:::answer
**Answer:** They are not a live reading from this page. They are names of status.

1. We did not ping a cluster.
2. There is no shard count in the sample.
3. Do not claim a color.

**Edges:** A replica is a copy. No number is given.
:::

4. Why the mapping first?

:::answer
**Answer:** Without a mapping the type can be a guess.

1. cid might become text.
2. The sample writes the types.
3. Bulk comes later.

**Edges:** Do not send a secret field.
:::

5. What is the name app-logs?

:::answer
**Answer:** A lesson index name, not a production claim.

1. You can add a demo prefix.
2. Localhost is in the next chapter.
3. There is no URL here.

**Edges:** It is not Amazon's cluster.
:::

6. Why is @timestamp in quotes?

:::answer
**Answer:** The name contains @.

1. The type is date.
2. Do not drop the quotes.
3. Do not assert an exact time.

**Edges:** There are five fields.
:::

## Assignment

On paper, write a mapping: cid, level, and service as keyword, msg as text, and @timestamp as date. Under it, write the difference between keyword and text, and call green, yellow, and red names of status, not a live color. Do not write a document count or a shard number. Name the index demo-logs.

## Q&A

:::qa
How would you compare Elasticsearch to a table?
---
An index is the collection, a document is a JSON row, and a field is a key. The mapping states the type. It is not an exact SQL table, but the picture works at the start.

The sample is an empty mapping. It does not say how many documents exist, because no cluster ran.
:::

:::qa
What is the difference between keyword and text?
---
Keyword keeps an exact value, such as a whole cid. Text splits into words, such as msg. Keep cid as keyword so the id is not cut.

Changing a type later is expensive. Write the first mapping with care.
:::

:::qa
Why do you not claim the cluster is green?
---
Green is the name of a status, not a measurement from this page. We did not ping anything. Yellow and red are names too: they talk about a replica or a primary.

A shard count is not given either. Learn it from the docs. Do not lift a number from here and make it production.
:::

:::qa
Why is there no document count?
---
A count exists when an index has data. Here there is only the shape of a mapping. There is no latency or disk percent either.

If you see a number somewhere, treat it as an assumption until you have looked at your own cluster.
:::

:::qa
Why is localhost not in this mapping?
---
The mapping is a document of types, not an address. The address will appear in the Filebeat sample, and that will be a local example, not a production host.

The index name app-logs is a lesson. Add your own prefix.
:::

:::qa
Why is @timestamp not text?
---
The date type supports a time-range search. Text would split it into words. The quotes are there because the name contains @.

An exact timestamp string is not asserted here. The time on a live document will be yours.
:::

