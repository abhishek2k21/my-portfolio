---
title: "URL Shortener"
slug: url-shortener
section: system-design-cases
description: "A URL shortener takes a long link and returns a short code, because a long URL is awkward to share. A redirect sends that code back to the long link."
tags: [url-shortener, system-design, case-study]
---

## Introduction

In this chapter you design a short code that redirects to one long URL, the way a short interview asks you to. A person is pasting a long link into a chat box. The three functional jobs are these. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Google.

The numbers are a lesson assumption. multiply 100 by 100 to get 10000. The unit is redirects per second. The first quantity means one new short code stored for a long URL The second quantity means one redirect that looks the code up The deep dive has a separate number, 5. An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Do not attach these to private Google traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs.

## 1. Requirements

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Requirements
subtitle: Like Google showing a long link becoming a short code
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | A person is pasting a long link into a chat box., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a short code that redirects to one long URL there are three jobs. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A redirect should be a short wait, because the person is only passing through. This is not a private requirements list from Google. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet.

### 1.1 Functional jobs

:::steps
title: Functional jobs
subtitle: Like Google and Functional jobs
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | A person is pasting a long link into a chat box., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Write the functional list as verbs, not as boxes. Create a short code for one long URL. Without that, you start choosing a database while the question is what the person receives. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Google feature announcement, because we are building a small lesson system.

A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: POST a long URL and then GET the code, and the Location header matches that same URL. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load.

### 1.2 Non-functional limits

:::steps
title: Non-functional limits
subtitle: Like Google and Non-functional limits
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency is the wait for one request. This lesson does not leave it as a vague feeling. | focus: 0
step: 2. Rate | Throughput is work finished in one second, here redirects per second. | focus: 1
step: 3. Miss | The mistake you refuse is this: sending the visitor to the wrong long URL. | focus: 2
:::

Non-functional lines need a number, or they are slogans. A redirect should be a short wait, because the person is only passing through. Reads are far above writes in this lesson, so the read path has to stay small. sending the visitor to the wrong long URL. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Google SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply.

Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that Reads are far above writes in this lesson, so the read path has to stay small. Do not invent a percent uptime and attribute it to Google. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see.

## 2. Estimation

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Estimation
subtitle: Like Google showing the arithmetic of a lesson assumption
nodes: Writes | Each | Rate
captions: 100 | 100 | 10000
pill: ok | focus
step: 1. First | The first quantity is 100, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 100, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 10000, meaning redirects per second. | focus: 2
:::

The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one new short code stored for a long URL The second quantity means one redirect that looks the code up The lesson assumption says: multiply 100 by 100 to get 10000. The result is 10000 redirects per second. The program prints 10000. This is not Google traffic. Do not turn 10000 into a headcount without a unit. Throughput is a rate, not a census.

### 2.1 Compute on paper

:::steps
title: Compute on paper
subtitle: Like Google and Compute on paper
nodes: Writes | Each | Rate
captions: 100 | 100 | 10000
pill: ok | focus
step: 1. First | The first quantity is 100, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 100, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 10000, meaning redirects per second. | focus: 2
:::

On paper write three lines. multiply 100 by 100 to get 10000. 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Google.

If the first quantity doubles to 200 and the second stays 100, the new result is 20000. Remembering the old 10000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 10000.

### 2.2 Check with the program

:::steps
title: Check with the program
subtitle: Like Google and Check with the program
nodes: Source | Run | Match
captions: fixed ints | java | 10000
pill: ok | focus
step: 1. Source | The numbers are fixed in the source, so every run is the same. | focus: 0
step: 2. Run | The program does not prompt, because the output must not depend on typed input. | focus: 1
step: 3. Match | Stdout is 10000. Match it to the paper. | focus: 2
:::

The program is worth trusting only after you have the same number on paper. 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. The output 10000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Google is not a claim inside that comment.

The second program, Base62Len.java, is not a substitute for the estimation. It computes the deep-dive number 5. Do not add the two outputs unless the units match. 10000 and 5 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism.

This program runs one estimation sum for a short code that redirects to one long URL. The lesson assumption is: 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. The output is 10000. This is not a private Google QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.

```java ShortReads.java run
public class ShortReads {
    public static void main(String[] args) {
        // lesson assumption: 100 new links per second and 100 reads per write
        int writes = 100;
        int readsPerWrite = 100;
        System.out.println(writes * readsPerWrite);
    }
}
```

**Expected output**

```output
10000
```

## 3. API

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: API
subtitle: Like Google showing the paths a client can call
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one new short code stored for a long URL | focus: 0
step: 2. Read | The read call is the one whose rate is 10000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /links accepts the long URL and returns the code. GET /{code} answers 302 with a Location header. The status code tells the client what to do next. 400 means the long URL is empty. 404 means the code is not in the table. 410 means the code expired. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Google. It is a small lesson contract, so two calls are enough.

### 3.1 Two resources

:::steps
title: Two resources
subtitle: Like Google and Two resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one new short code stored for a long URL | focus: 0
step: 2. Read | The read call is the one whose rate is 10000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

Do not glue create and read onto one path where the method difference disappears. POST /links accepts the long URL and returns the code. GET /{code} answers 302 with a Location header. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.

The response should carry the fields the client needs for the next step, not the entire row. The create response needs the code and nothing else the client will not show. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, there is no list call, so a cursor is out of scope. All of this is a lesson contract. Do not guess the shape of Google's production JSON.

### 3.2 Bad input and a missing row

:::steps
title: Bad input and a missing row
subtitle: Like Google and Bad input and a missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 is for input that is wrong. The long URL is empty or has no scheme. | focus: 0
step: 2. 404 | 404 is for a resource that is not there. No row exists for that code. | focus: 1
step: 3. Client | The client should learn from the message whether to retry or to change input, because the code alone is incomplete. | focus: 2
:::

Do not merge 400 and 404 into one word, error. 400 means the long URL is empty. 404 means the code is not in the table. 410 means the code expired. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate.

Keep a short code and one sentence in the body that names the next action. The long URL is empty or has no scheme. No row exists for that code. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a second POST without a stored key can mint a second code for the same URL.

## 4. Data model

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Data model
subtitle: Like Google showing the row and its key
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: One links row holds code, long_url, created_at, and expires_at. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

The data model is the rows the two API calls stand on. One links row holds code, long_url, created_at, and expires_at. The primary key is the column that keeps one row distinct from another. The primary key is the short code, because the redirect looks up by code. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Google. It is the smallest table for the lesson, so add a column only when some call reads it.

### 4.1 Which row

:::steps
title: Which row
subtitle: Like Google and Which row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: One links row holds code, long_url, created_at, and expires_at. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

Map the row to the API. The create call inserts the row. The read call finds that row by key. One links row holds code, long_url, created_at, and expires_at. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. expires_at is the column that turns a later read into a 410. Keep names plain. A clever abbreviation will stall you next week.

Do not stuff two facts into one row when their lives differ. The long URL and the click log have different lives, so clicks do not belong on this row. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row.

### 4.2 Key and lookup

:::steps
title: Key and lookup
subtitle: Like Google and Key and lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | The key is: The primary key is the short code, because the redirect looks up by code. | focus: 0
step: 2. Lookup | The read call asks for the row by this key, so think of the index on it too. | focus: 1
step: 3. Miss | If the key is absent, that is a 404, not an empty success. | focus: 2
:::

When you choose the key, ask whether the read path has that value. The primary key is the short code, because the redirect looks up by code. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row.

Do not make the lookup a full table scan. At 10000 redirects per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same.

## 5. High-level design

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: High-level design
subtitle: Like Google showing a path across three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | A person is pasting a long link into a chat box. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the API service, the link table, and a cache of hot codes. | focus: 2
:::

A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the API service, the link table, and a cache of hot codes. Write path: validate the URL, take the next id, encode it, insert the row, and return the code. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 10000 redirects per second sit on the read path, and writes are 100 per second. This is not an architecture diagram from Google.

### 5.1 Three boxes

:::steps
title: Three boxes
subtitle: Like Google and Three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | A person is pasting a long link into a chat box. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the API service, the link table, and a cache of hot codes. | focus: 2
:::

Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API service, the link table, and a cache of hot codes. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 10000 and writes are 100, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.

Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the cache is down, the redirect still reads the table, only slower. Without that line you drew only the happy path. That is the interviewer's next question.

### 5.2 Write path and read path

:::steps
title: Write path and read path
subtitle: Like Google and Write path and read path
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: validate the URL, take the next id, encode it, insert the row, and return the code. | focus: 0
step: 2. Store | Treat the store as committed only when the key is unique, because a duplicate hides. | focus: 1
step: 3. Read | The read path comes in by key, and 10000 redirects per second pass through here. | focus: 2
:::

Say the write path as numbered steps. validate the URL, take the next id, encode it, insert the row, and return the code. Validation should stop at The long URL is empty or has no scheme. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No row exists for that code. Show the two paths as separate arrows. One arrow will mix create and the later read.

Do not make the read path as heavy as the write path. Reads are 100 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 10000 extra calls. A redirect should not call a second service to re-check the URL. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row.

## 6. Deep dive

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Deep dive
subtitle: Like Google showing how many base62 digits a counter needs
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0. | focus: 1
step: 3. Risk | The risk is: A counter code is short and easy to guess, so a stranger can walk neighboring codes. | focus: 2
:::

The deep dive stops at the one place the design can break. The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. The program computes this part's number, 5. An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Google algorithm.

### 6.1 The one mechanism

:::steps
title: The one mechanism
subtitle: Like Google and The one mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0. | focus: 1
step: 3. Risk | The risk is: A counter code is short and easy to guess, so a stranger can walk neighboring codes. | focus: 2
:::

The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 5. Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.

Tie the risk to a number. A counter code is short and easy to guess, so a stranger can walk neighboring codes. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 5, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice.

### 6.2 Check the number

:::steps
title: Check the number
subtitle: Like Google and Check the number
nodes: Paper | Program | 5
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | On paper, An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. | focus: 0
step: 2. Program | Base62Len.java runs that same rule. It is a concept model only if the comment says so. | focus: 1
step: 3. 5 | Match output 5, because that is the checkpoint. | focus: 2
:::

An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Write this walk before the program. The output 5 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Google production metric.

If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the id were 62 to the third, the loop would print 4, not 5. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key.

This second program computes the deep-dive number: An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. The output is 5. This is also a lesson assumption, not a measured production counter from Google. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.

```java Base62Len.java run
public class Base62Len {
    public static void main(String[] args) {
        // how many base62 digits an id of 62^4 needs
        long id = 62L * 62 * 62 * 62;
        int len = 0;
        long n = id;
        while (n > 0) {
            n /= 62;
            len++;
        }
        System.out.println(len);
    }
}
```

**Expected output**

```output
5
```

## 7. Trade-offs

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Trade-offs
subtitle: Like Google showing one choice and its cost
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: you get a 5 character code from a counter and a redirect that can be cached | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 10000 redirects per second justifies the gain. | focus: 2
:::

A trade-off means you accept a loss along with a gain. A counter gives short codes and a simple insert. Random codes are harder to guess and use more characters. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 100 writes and 10000 redirects per second, show which side is expensive. This is not an internal policy of Google. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too.

### 7.1 What you gain

:::steps
title: What you gain
subtitle: Like Google and What you gain
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: you get a 5 character code from a counter and a redirect that can be cached | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 10000 redirects per second justifies the gain. | focus: 2
:::

you get a 5 character code from a counter and a redirect that can be cached The gain shows up when Redirect a visitor from that code to the long URL. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 10000 or to 5. Do not write a gain you cannot justify with a number. Do not say that Google made this choice. You do not have that fact.

Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. you get a 5 character code from a counter and a redirect that can be cached That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side.

### 7.2 What you give up

:::steps
title: What you give up
subtitle: Like Google and What you give up
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | The cost is: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires | focus: 0
step: 2. When | This cost grows when the lesson assumption's ratio changes. | focus: 1
step: 3. Switch | Take the other side when the product must hide codes from strangers, or the read rate drops near the write rate | focus: 2
:::

neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires Do not change 10000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. A counter code is short and easy to guess, so a stranger can walk neighboring codes. Say which person feels the cost: A person is pasting a long link into a chat box. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss.

Write the switch rule in advance. the product must hide codes from strangers, or the read rate drops near the write rate Without a rule you stay stuck on the first choice, even if 100 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Google.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this url shortener lesson. | The three jobs are the functional scope.
line: The lesson assumption says multiply 100 by 100 to get 10000. | Say the lesson assumption as multiply 100 by 100 to get 10000.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency is one request's wait. Throughput is how many finish per second.
line: The deep-dive check prints 5. | The deep-dive check prints 5.
line: I will say the gain and the cost before I call either side best. | Say the gain and the cost before calling either side best.
line: These figures are a lesson assumption, not a private Google measurement. | These figures are a lesson assumption, not a private Google measurement.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Requirements.** Write the functional list as verbs, not as boxes. Create a short code for one long URL. Without that, you start choosing a database while the question is what the person receives. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Google feature announcement, because we are building a small lesson system.
- **2. Estimation.** On paper write three lines. multiply 100 by 100 to get 10000. 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Google.
- **3. API.** Do not glue create and read onto one path where the method difference disappears. POST /links accepts the long URL and returns the code. GET /{code} answers 302 with a Location header. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.
- **4. Data model.** Map the row to the API. The create call inserts the row. The read call finds that row by key. One links row holds code, long_url, created_at, and expires_at. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. expires_at is the column that turns a later read into a 410. Keep names plain. A clever abbreviation will stall you next week.
- **5. High-level design.** Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API service, the link table, and a cache of hot codes. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 10000 and writes are 100, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.
- **6. Deep dive.** The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 5. Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.
- **7. Trade-offs.** you get a 5 character code from a counter and a redirect that can be cached The gain shows up when Redirect a visitor from that code to the long URL. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 10000 or to 5. Do not write a gain you cannot justify with a number. Do not say that Google made this choice. You do not have that fact.

## Practice Questions

1. What is the lesson-assumption result? The first quantity is 100 and the second is 100.

:::answer
**Answer:** On paper, multiply 100 by 100 to get 10000. The unit is redirects per second.

1. The first quantity is 100.
2. The second quantity is 100.
3. Arithmetic: multiply 100 by 100 to get 10000.
4. This is redirects per second, not users.

**Edges:** If the first quantity doubles to 200 and the second stays 100, the new result is 20000.
:::

2. What does the deep-dive program Base62Len.java print, and which rule produces that number?

:::answer
**Answer:** The output is 5. Write the rule in one line on paper.

1. Input: the id is 62*62*62*62
2. Rule: Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0.
3. The paper result should be 5.
4. Match the program. Do not treat the program as the first answer.

**Edges:** If the id were 62 to the third, the loop would print 4, not 5.
:::

3. If the first quantity stays 100 and the second quantity becomes 1, what is the new result?

:::answer
**Answer:** The second quantity changed, so apply the operator again.

1. The first quantity is still 100.
2. The second quantity is now 1.
3. A multiply gives 100 times 1 = 100. A divide gives 100 / 1 = 100.
4. The old 10000 stays right only when it already equals 100.

**Edges:** Do not add a peak into this new rate. A peak is a separate assumption.
:::

4. The client sends bad input. Which status, and what does a retry mean?

:::answer
**Answer:** Bad input is 400. A retry with the same input is useless.

1. The long URL is empty or has no scheme.
2. The status is 400.
3. A retry with the same body will not change the result.
4. The client has to change the input.

**Edges:** If the row is missing, that is not 400. It is 404. No row exists for that code.
:::

5. Which key does the read path use to find the row?

:::answer
**Answer:** The key the client has, and the key that is unique.

1. The primary key is the short code, because the redirect looks up by code.
2. The create call writes this key or returns it.
3. The read call looks up with it.
4. A duplicate key should fail the insert.

**Edges:** If the client does not have this key, you need an index on another column or the API must return the key.
:::

6. When would you drop the first choice?

:::answer
**Answer:** Tie the switch rule to a number in the assumption.

1. Current choice: you get a 5 character code from a counter and a redirect that can be cached
2. Cost: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires
3. Switch when the product must hide codes from strangers, or the read rate drops near the write rate
4. Until then, keep the first choice on the assumption of 100 and 10000.

**Edges:** If 100 changes to 1, read the switch rule again. The old decision does not stay automatically.
:::

## Assignment

In your copy, change the first quantity to 200 and keep the second quantity 100 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Google traffic, and that the switch rule (the product must hide codes from strangers, or the read rate drops near the write rate) must be read again at this new result.

## Q&A

:::qa
What are the functional requirements for URL Shortener?
---
There are three jobs. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Check them by the person's result, not by the name of a box.

If the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Google.
:::

:::qa
How do you compute the lesson-assumption read rate?
---
The arithmetic is: multiply 100 by 100 to get 10000. The unit is redirects per second. The first quantity means one new short code stored for a long URL The program prints 10000 after you have the same figure on paper.

This is not a Google QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 10000 as if it were still true.
:::

:::qa
What do you do when the client sends bad input?
---
Return 400. The long URL is empty or has no scheme. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.

404 is different. No row exists for that code. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Google.
:::

:::qa
What is the primary key, and why?
---
The primary key is the short code, because the redirect looks up by code. The read path finds the row with it, so the key and the common read should be the same thing.

An insert with a duplicate key should fail. A full table scan is expensive at 10000 redirects per second. This is not a Google schema. Add a column only when some call reads it.
:::

:::qa
What do you run in the deep dive?
---
The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. The program output is 5. Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0.

A counter code is short and easy to guess, so a stranger can walk neighboring codes. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Google.
:::

:::qa
What is the trade-off?
---
A counter gives short codes and a simple insert. Random codes are harder to guess and use more characters. Gain: you get a 5 character code from a counter and a redirect that can be cached Cost: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires

Switch when the product must hide codes from strangers, or the read rate drops near the write rate The assumption is 100 writes and 10000 redirects per second. This is not a Google policy. Do not change the number to make the cost look small.
:::

