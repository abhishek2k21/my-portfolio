---
title: "Distributed Cache"
slug: distributed-cache
section: system-design-cases
description: "A distributed cache places a key on a slot and a slot on a node, because many app servers share one memory. If a node dies, its keys can miss, because a cache is a copy for speed, not the record itself."
tags: [distributed-cache, system-design, case-study]
---

## Introduction

In this chapter you design a shared cache that maps a key to a node, the way a short interview asks you to. An app server is reading a hot product key. The three functional jobs are these. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Amazon.

The numbers are a lesson assumption. multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second. The first quantity means one cache get The second quantity means 1024 bytes moved for that get The deep dive has a separate number, 10 2. Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Do not attach these to private Amazon traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs.

## 1. Requirements

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Requirements
subtitle: Like Amazon showing key 42 landing on a slot and a node
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | An app server is reading a hot product key., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a shared cache that maps a key to a node there are three jobs. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A get should be shorter than the database read it replaces. This is not a private requirements list from Amazon. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet.

### 1.1 Functional jobs

:::steps
title: Functional jobs
subtitle: Like Amazon and Functional jobs
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | An app server is reading a hot product key., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Write the functional list as verbs, not as boxes. Get a value by key. Without that, you start choosing a database while the question is what the person receives. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Amazon feature announcement, because we are building a small lesson system.

A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: key 42 with 16 slots and 4 nodes prints slot 10 and node 2. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load.

### 1.2 Non-functional limits

:::steps
title: Non-functional limits
subtitle: Like Amazon and Non-functional limits
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency is the wait for one request. This lesson does not leave it as a vague feeling. | focus: 0
step: 2. Rate | Throughput is work finished in one second, here bytes moved per second. | focus: 1
step: 3. Miss | The mistake you refuse is this: treating a cache miss as a missing product. | focus: 2
:::

Non-functional lines need a number, or they are slogans. A get should be shorter than the database read it replaces. This lesson moves 1024 bytes on each of 20000 gets a second. treating a cache miss as a missing product. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Amazon SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply.

Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson moves 1024 bytes on each of 20000 gets a second. Do not invent a percent uptime and attribute it to Amazon. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see.

## 2. Estimation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Estimation
subtitle: Like Amazon showing the arithmetic of a lesson assumption
nodes: Writes | Each | Rate
captions: 20000 | 1024 | 20480000
pill: ok | focus
step: 1. First | The first quantity is 20000, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 1024, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 20480000, meaning bytes moved per second. | focus: 2
:::

The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one cache get The second quantity means 1024 bytes moved for that get The lesson assumption says: multiply 20000 by 1024 to get 20480000. The result is 20480000 bytes moved per second. The program prints 20480000. This is not Amazon traffic. Do not turn 20480000 into a headcount without a unit. Throughput is a rate, not a census.

### 2.1 Compute on paper

:::steps
title: Compute on paper
subtitle: Like Amazon and Compute on paper
nodes: Writes | Each | Rate
captions: 20000 | 1024 | 20480000
pill: ok | focus
step: 1. First | The first quantity is 20000, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 1024, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 20480000, meaning bytes moved per second. | focus: 2
:::

On paper write three lines. multiply 20000 by 1024 to get 20480000. 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Amazon.

If the first quantity doubles to 40000 and the second stays 1024, the new result is 40960000. Remembering the old 20480000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 20480000.

### 2.2 Check with the program

:::steps
title: Check with the program
subtitle: Like Amazon and Check with the program
nodes: Source | Run | Match
captions: fixed ints | java | 20480000
pill: ok | focus
step: 1. Source | The numbers are fixed in the source, so every run is the same. | focus: 0
step: 2. Run | The program does not prompt, because the output must not depend on typed input. | focus: 1
step: 3. Match | Stdout is 20480000. Match it to the paper. | focus: 2
:::

The program is worth trusting only after you have the same number on paper. 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. The output 20480000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Amazon is not a claim inside that comment.

The second program, CacheSlot.java, is not a substitute for the estimation. It computes the deep-dive number 10 2. Do not add the two outputs unless the units match. 20480000 and 10 2 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism.

This program runs one estimation sum for a shared cache that maps a key to a node. The lesson assumption is: 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. The output is 20480000. This is not a private Amazon QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.

```java CacheBandwidth.java run
public class CacheBandwidth {
    public static void main(String[] args) {
        // lesson assumption: 20000 gets per second and a 1024 byte value
        long bytes = 20000L * 1024;
        System.out.println(bytes);
    }
}
```

**Expected output**

```output
20480000
```

## 3. API

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: API
subtitle: Like Amazon showing the paths a client can call
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one cache get | focus: 0
step: 2. Read | The read call is the one whose rate is 20480000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. GET /cache/{key} returns the value or a miss. PUT /cache/{key} stores a value and a TTL. The status code tells the client what to do next. 400 means the key is empty. A miss is not a 404 of the product. The product still lives in the database. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Amazon. It is a small lesson contract, so two calls are enough.

### 3.1 Two resources

:::steps
title: Two resources
subtitle: Like Amazon and Two resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one cache get | focus: 0
step: 2. Read | The read call is the one whose rate is 20480000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

Do not glue create and read onto one path where the method difference disappears. GET /cache/{key} returns the value or a miss. PUT /cache/{key} stores a value and a TTL. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.

The response should carry the fields the client needs for the next step, not the entire row. The app server needs the value or a clear miss, not the slot table. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, there is no list of all keys in this lesson. All of this is a lesson contract. Do not guess the shape of Amazon's production JSON.

### 3.2 Bad input and a missing row

:::steps
title: Bad input and a missing row
subtitle: Like Amazon and Bad input and a missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 is for input that is wrong. The cache key is empty. | focus: 0
step: 2. 404 | 404 is for a resource that is not there. This lesson does not use 404 for a cache miss. The caller falls through to the database. | focus: 1
step: 3. Client | The client should learn from the message whether to retry or to change input, because the code alone is incomplete. | focus: 2
:::

Do not merge 400 and 404 into one word, error. 400 means the key is empty. A miss is not a 404 of the product. The product still lives in the database. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate.

Keep a short code and one sentence in the body that names the next action. The cache key is empty. This lesson does not use 404 for a cache miss. The caller falls through to the database. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a repeated get is safe. A repeated put overwrites the value for that key.

## 4. Data model

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Data model
subtitle: Like Amazon showing the row and its key
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

The data model is the rows the two API calls stand on. A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. The primary key is the column that keeps one row distinct from another. The cache key is the primary lookup. The slot is derived, not typed by the client. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Amazon. It is the smallest table for the lesson, so add a column only when some call reads it.

### 4.1 Which row

:::steps
title: Which row
subtitle: Like Amazon and Which row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

Map the row to the API. The create call inserts the row. The read call finds that row by key. A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Expiry is the TTL. After it, the entry is stale and the next get is a miss. Keep names plain. A clever abbreviation will stall you next week.

Do not stuff two facts into one row when their lives differ. The cache entry can vanish. The product row in the database must not vanish with it. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row.

### 4.2 Key and lookup

:::steps
title: Key and lookup
subtitle: Like Amazon and Key and lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | The key is: The cache key is the primary lookup. The slot is derived, not typed by the client. | focus: 0
step: 2. Lookup | The read call asks for the row by this key, so think of the index on it too. | focus: 1
step: 3. Miss | If the key is absent, that is a 404, not an empty success. | focus: 2
:::

When you choose the key, ask whether the read path has that value. The cache key is the primary lookup. The slot is derived, not typed by the client. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row.

Do not make the lookup a full table scan. At 20480000 bytes moved per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same.

## 5. High-level design

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: High-level design
subtitle: Like Amazon showing a path across three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | An app server is reading a hot product key. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the app server, the cache nodes, and the database behind a miss. | focus: 2
:::

A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the app server, the cache nodes, and the database behind a miss. Write path: hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 20480000 bytes moved per second sit on the read path, and writes are 20000 per second. This is not an architecture diagram from Amazon.

### 5.1 Three boxes

:::steps
title: Three boxes
subtitle: Like Amazon and Three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | An app server is reading a hot product key. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the app server, the cache nodes, and the database behind a miss. | focus: 2
:::

Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the app server, the cache nodes, and the database behind a miss. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 20480000 and writes are 20000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.

Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If that node is down, the get misses and the database still answers. Without that line you drew only the happy path. That is the interviewer's next question.

### 5.2 Write path and read path

:::steps
title: Write path and read path
subtitle: Like Amazon and Write path and read path
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put. | focus: 0
step: 2. Store | Treat the store as committed only when the key is unique, because a duplicate hides. | focus: 1
step: 3. Read | The read path comes in by key, and 20480000 bytes moved per second pass through here. | focus: 2
:::

Say the write path as numbered steps. hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put. Validation should stop at The cache key is empty. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, This lesson does not use 404 for a cache miss. The caller falls through to the database. Show the two paths as separate arrows. One arrow will mix create and the later read.

Do not make the read path as heavy as the write path. Reads are 1024 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 20480000 extra calls. Do not ask every node for one key when the slot already names one node. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row.

## 6. Deep dive

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Deep dive
subtitle: Like Amazon showing a key choosing a slot then a node
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2. | focus: 1
step: 3. Risk | The risk is: If two servers use different slot counts, the same key lands on different nodes and you get silent misses. | focus: 2
:::

The deep dive stops at the one place the design can break. The hard part is computing slot and node with modulo so every server agrees where key 42 lives. The program computes this part's number, 10 2. Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Amazon algorithm.

### 6.1 The one mechanism

:::steps
title: The one mechanism
subtitle: Like Amazon and The one mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2. | focus: 1
step: 3. Risk | The risk is: If two servers use different slot counts, the same key lands on different nodes and you get silent misses. | focus: 2
:::

The hard part is computing slot and node with modulo so every server agrees where key 42 lives. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 10 2. slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.

Tie the risk to a number. If two servers use different slot counts, the same key lands on different nodes and you get silent misses. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 10 2, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice.

### 6.2 Check the number

:::steps
title: Check the number
subtitle: Like Amazon and Check the number
nodes: Paper | Program | 10 2
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | On paper, Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. | focus: 0
step: 2. Program | CacheSlot.java runs that same rule. It is a concept model only if the comment says so. | focus: 1
step: 3. 10 2 | Match output 10 2, because that is the checkpoint. | focus: 2
:::

Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Write this walk before the program. The output 10 2 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Amazon production metric.

If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the key is 0, the slot is 0 and the node is 0. That is valid, not an error. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key.

This second program computes the deep-dive number: Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. The output is 10 2. This is also a lesson assumption, not a measured production counter from Amazon. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.

```java CacheSlot.java run
public class CacheSlot {
    public static void main(String[] args) {
        // the key picks a slot, and the slot picks a node
        int slots = 16;
        int key = 42;
        int slot = key % slots;
        int nodes = 4;
        int node = slot % nodes;
        System.out.println(slot + " " + node);
    }
}
```

**Expected output**

```output
10 2
```

## 7. Trade-offs

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Trade-offs
subtitle: Like Amazon showing one choice and its cost
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: every app server can find key 42 on node 2 without asking the others | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 20480000 bytes moved per second justifies the gain. | focus: 2
:::

A trade-off means you accept a loss along with a gain. One copy of a key is cheap and disappears with the node. A replica, meaning a second copy on another node, survives that loss and costs memory. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 20000 writes and 20480000 bytes moved per second, show which side is expensive. This is not an internal policy of Amazon. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too.

### 7.1 What you gain

:::steps
title: What you gain
subtitle: Like Amazon and What you gain
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: every app server can find key 42 on node 2 without asking the others | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 20480000 bytes moved per second justifies the gain. | focus: 2
:::

every app server can find key 42 on node 2 without asking the others The gain shows up when Put a value with a TTL, which means a time after which the entry is stale. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 20480000 or to 10 2. Do not write a gain you cannot justify with a number. Do not say that Amazon made this choice. You do not have that fact.

Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. every app server can find key 42 on node 2 without asking the others That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side.

### 7.2 What you give up

:::steps
title: What you give up
subtitle: Like Amazon and What you give up
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | The cost is: when node 2 dies, those keys miss until they are put again | focus: 0
step: 2. When | This cost grows when the lesson assumption's ratio changes. | focus: 1
step: 3. Switch | Take the other side when a miss storm on the database is worse than the memory of a second copy | focus: 2
:::

when node 2 dies, those keys miss until they are put again Do not change 20480000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. If two servers use different slot counts, the same key lands on different nodes and you get silent misses. Say which person feels the cost: An app server is reading a hot product key. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss.

Write the switch rule in advance. a miss storm on the database is worse than the memory of a second copy Without a rule you stay stuck on the first choice, even if 1024 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Amazon.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this distributed cache lesson. | The three jobs are the functional scope.
line: The lesson assumption says multiply 20000 by 1024 to get 20480000. | Say the lesson assumption as multiply 20000 by 1024 to get 20480000.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency is one request's wait. Throughput is how many finish per second.
line: The deep-dive check prints 10 2. | The deep-dive check prints 10 2.
line: I will say the gain and the cost before I call either side best. | Say the gain and the cost before calling either side best.
line: These figures are a lesson assumption, not a private Amazon measurement. | These figures are a lesson assumption, not a private Amazon measurement.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Requirements.** Write the functional list as verbs, not as boxes. Get a value by key. Without that, you start choosing a database while the question is what the person receives. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Amazon feature announcement, because we are building a small lesson system.
- **2. Estimation.** On paper write three lines. multiply 20000 by 1024 to get 20480000. 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Amazon.
- **3. API.** Do not glue create and read onto one path where the method difference disappears. GET /cache/{key} returns the value or a miss. PUT /cache/{key} stores a value and a TTL. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.
- **4. Data model.** Map the row to the API. The create call inserts the row. The read call finds that row by key. A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Expiry is the TTL. After it, the entry is stale and the next get is a miss. Keep names plain. A clever abbreviation will stall you next week.
- **5. High-level design.** Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the app server, the cache nodes, and the database behind a miss. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 20480000 and writes are 20000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.
- **6. Deep dive.** The hard part is computing slot and node with modulo so every server agrees where key 42 lives. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 10 2. slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.
- **7. Trade-offs.** every app server can find key 42 on node 2 without asking the others The gain shows up when Put a value with a TTL, which means a time after which the entry is stale. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 20480000 or to 10 2. Do not write a gain you cannot justify with a number. Do not say that Amazon made this choice. You do not have that fact.

## Practice Questions

1. What is the lesson-assumption result? The first quantity is 20000 and the second is 1024.

:::answer
**Answer:** On paper, multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second.

1. The first quantity is 20000.
2. The second quantity is 1024.
3. Arithmetic: multiply 20000 by 1024 to get 20480000.
4. This is bytes moved per second, not users.

**Edges:** If the first quantity doubles to 40000 and the second stays 1024, the new result is 40960000.
:::

2. What does the deep-dive program CacheSlot.java print, and which rule produces that number?

:::answer
**Answer:** The output is 10 2. Write the rule in one line on paper.

1. Input: key 42, 16 slots, 4 nodes
2. Rule: slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2.
3. The paper result should be 10 2.
4. Match the program. Do not treat the program as the first answer.

**Edges:** If the key is 0, the slot is 0 and the node is 0. That is valid, not an error.
:::

3. If the first quantity stays 20000 and the second quantity becomes 1, what is the new result?

:::answer
**Answer:** The second quantity changed, so apply the operator again.

1. The first quantity is still 20000.
2. The second quantity is now 1.
3. A multiply gives 20000 times 1 = 20000. A divide gives 20000 / 1 = 20000.
4. The old 20480000 stays right only when it already equals 20000.

**Edges:** Do not add a peak into this new rate. A peak is a separate assumption.
:::

4. The client sends bad input. Which status, and what does a retry mean?

:::answer
**Answer:** Bad input is 400. A retry with the same input is useless.

1. The cache key is empty.
2. The status is 400.
3. A retry with the same body will not change the result.
4. The client has to change the input.

**Edges:** If the row is missing, that is not 400. It is 404. This lesson does not use 404 for a cache miss. The caller falls through to the database.
:::

5. Which key does the read path use to find the row?

:::answer
**Answer:** The key the client has, and the key that is unique.

1. The cache key is the primary lookup. The slot is derived, not typed by the client.
2. The create call writes this key or returns it.
3. The read call looks up with it.
4. A duplicate key should fail the insert.

**Edges:** If the client does not have this key, you need an index on another column or the API must return the key.
:::

6. When would you drop the first choice?

:::answer
**Answer:** Tie the switch rule to a number in the assumption.

1. Current choice: every app server can find key 42 on node 2 without asking the others
2. Cost: when node 2 dies, those keys miss until they are put again
3. Switch when a miss storm on the database is worse than the memory of a second copy
4. Until then, keep the first choice on the assumption of 20000 and 20480000.

**Edges:** If 1024 changes to 1, read the switch rule again. The old decision does not stay automatically.
:::

## Assignment

In your copy, change the first quantity to 40000 and keep the second quantity 1024 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Amazon traffic, and that the switch rule (a miss storm on the database is worse than the memory of a second copy) must be read again at this new result.

## Q&A

:::qa
What are the functional requirements for Distributed Cache?
---
There are three jobs. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Check them by the person's result, not by the name of a box.

If the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Amazon.
:::

:::qa
How do you compute the lesson-assumption read rate?
---
The arithmetic is: multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second. The first quantity means one cache get The program prints 20480000 after you have the same figure on paper.

This is not a Amazon QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 20480000 as if it were still true.
:::

:::qa
What do you do when the client sends bad input?
---
Return 400. The cache key is empty. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.

404 is different. This lesson does not use 404 for a cache miss. The caller falls through to the database. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Amazon.
:::

:::qa
What is the primary key, and why?
---
The cache key is the primary lookup. The slot is derived, not typed by the client. The read path finds the row with it, so the key and the common read should be the same thing.

An insert with a duplicate key should fail. A full table scan is expensive at 20480000 bytes moved per second. This is not a Amazon schema. Add a column only when some call reads it.
:::

:::qa
What do you run in the deep dive?
---
The hard part is computing slot and node with modulo so every server agrees where key 42 lives. The program output is 10 2. slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2.

If two servers use different slot counts, the same key lands on different nodes and you get silent misses. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Amazon.
:::

:::qa
What is the trade-off?
---
One copy of a key is cheap and disappears with the node. A replica, meaning a second copy on another node, survives that loss and costs memory. Gain: every app server can find key 42 on node 2 without asking the others Cost: when node 2 dies, those keys miss until they are put again

Switch when a miss storm on the database is worse than the memory of a second copy The assumption is 20000 writes and 20480000 bytes moved per second. This is not a Amazon policy. Do not change the number to make the cost look small.
:::

