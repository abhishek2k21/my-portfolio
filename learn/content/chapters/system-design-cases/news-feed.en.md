---
title: "News Feed"
slug: news-feed
section: system-design-cases
description: "In a news feed, one post is copied into follower inboxes, so the home screen does not scan every follow on each open. A very large account turns fanout off."
tags: [news-feed, system-design, case-study]
---

## Introduction

In this chapter you design a home list of posts from people you follow, the way a short interview asks you to. A person is opening home to see new posts. The three functional jobs are these. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from LinkedIn.

The numbers are a lesson assumption. multiply 500 by 200 to get 100000. The unit is inbox writes per second. The first quantity means one new post The second quantity means one inbox copy for one follower, and this lesson uses 200 followers The deep dive has a separate number, 0 1. One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Do not attach these to private LinkedIn traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs.

## 1. Requirements

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Requirements
subtitle: Like LinkedIn showing one post copied into follower inboxes
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | A person is opening home to see new posts., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a home list of posts from people you follow there are three jobs. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. Opening home should be a short wait, because the person does this many times a day. This is not a private requirements list from LinkedIn. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet.

### 1.1 Functional jobs

:::steps
title: Functional jobs
subtitle: Like LinkedIn and Functional jobs
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | A person is opening home to see new posts., so the design starts from their job. | focus: 0
step: 2. Job | Three jobs are written, because the scope is more than one job. | focus: 1
step: 3. Done | The job is done when the result is right, not only when the status is 200. | focus: 2
:::

Write the functional list as verbs, not as boxes. Publish a post. Without that, you start choosing a database while the question is what the person receives. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a LinkedIn feature announcement, because we are building a small lesson system.

A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: publish one post with 200 followers and count 200 inbox writes. A million followers yields fanout 0 and pull 1. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load.

### 1.2 Non-functional limits

:::steps
title: Non-functional limits
subtitle: Like LinkedIn and Non-functional limits
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency is the wait for one request. This lesson does not leave it as a vague feeling. | focus: 0
step: 2. Rate | Throughput is work finished in one second, here inbox writes per second. | focus: 1
step: 3. Miss | The mistake you refuse is this: writing a million inbox rows for one celebrity post. | focus: 2
:::

Non-functional lines need a number, or they are slogans. Opening home should be a short wait, because the person does this many times a day. This lesson copies one post to 200 followers, and refuses that copy for a million-follower account. writing a million inbox rows for one celebrity post. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private LinkedIn SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply.

Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson copies one post to 200 followers, and refuses that copy for a million-follower account. Do not invent a percent uptime and attribute it to LinkedIn. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see.

## 2. Estimation

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Estimation
subtitle: Like LinkedIn showing the arithmetic of a lesson assumption
nodes: Writes | Each | Rate
captions: 500 | 200 | 100000
pill: ok | focus
step: 1. First | The first quantity is 500, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 200, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 100000, meaning inbox writes per second. | focus: 2
:::

The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one new post The second quantity means one inbox copy for one follower, and this lesson uses 200 followers The lesson assumption says: multiply 500 by 200 to get 100000. The result is 100000 inbox writes per second. The program prints 100000. This is not LinkedIn traffic. Do not turn 100000 into a headcount without a unit. Throughput is a rate, not a census.

### 2.1 Compute on paper

:::steps
title: Compute on paper
subtitle: Like LinkedIn and Compute on paper
nodes: Writes | Each | Rate
captions: 500 | 200 | 100000
pill: ok | focus
step: 1. First | The first quantity is 500, because that is the start of the lesson. | focus: 0
step: 2. Second | The second quantity is 200, so this is what you multiply or divide by. | focus: 1
step: 3. Result | The result is 100000, meaning inbox writes per second. | focus: 2
:::

On paper write three lines. multiply 500 by 200 to get 100000. 500 posts each second copied to 200 followers, so 100000 inbox writes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at LinkedIn.

If the first quantity doubles to 1000 and the second stays 200, the new result is 200000. Remembering the old 100000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 100000.

### 2.2 Check with the program

:::steps
title: Check with the program
subtitle: Like LinkedIn and Check with the program
nodes: Source | Run | Match
captions: fixed ints | java | 100000
pill: ok | focus
step: 1. Source | The numbers are fixed in the source, so every run is the same. | focus: 0
step: 2. Run | The program does not prompt, because the output must not depend on typed input. | focus: 1
step: 3. Match | Stdout is 100000. Match it to the paper. | focus: 2
:::

The program is worth trusting only after you have the same number on paper. 500 posts each second copied to 200 followers, so 100000 inbox writes each second. The output 100000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name LinkedIn is not a claim inside that comment.

The second program, CelebPull.java, is not a substitute for the estimation. It computes the deep-dive number 0 1. Do not add the two outputs unless the units match. 100000 and 0 1 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism.

This program runs one estimation sum for a home list of posts from people you follow. The lesson assumption is: 500 posts each second copied to 200 followers, so 100000 inbox writes each second. The output is 100000. This is not a private LinkedIn QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.

```java FeedFanout.java run
public class FeedFanout {
    public static void main(String[] args) {
        // lesson assumption: 500 posts per second copied to 200 follower inboxes
        long fanoutWrites = 500L * 200;
        System.out.println(fanoutWrites);
    }
}
```

**Expected output**

```output
100000
```

## 3. API

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: API
subtitle: Like LinkedIn showing the paths a client can call
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one new post | focus: 0
step: 2. Read | The read call is the one whose rate is 100000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /posts creates the text. GET /feed?cursor= reads the inbox. The status code tells the client what to do next. 400 means the post text is empty. 404 means the cursor points at a deleted post. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from LinkedIn. It is a small lesson contract, so two calls are enough.

### 3.1 Two resources

:::steps
title: Two resources
subtitle: Like LinkedIn and Two resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | The create call is the write: one new post | focus: 0
step: 2. Read | The read call is the one whose rate is 100000, because reads dominate. | focus: 1
step: 3. Code | The status code is separate from the body, so a client can branch without parsing the body. | focus: 2
:::

Do not glue create and read onto one path where the method difference disappears. POST /posts creates the text. GET /feed?cursor= reads the inbox. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.

The response should carry the fields the client needs for the next step, not the entire row. Home needs the next posts and the next cursor, not the full follower list. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the feed is a cursor list, so the cursor is required. All of this is a lesson contract. Do not guess the shape of LinkedIn's production JSON.

### 3.2 Bad input and a missing row

:::steps
title: Bad input and a missing row
subtitle: Like LinkedIn and Bad input and a missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 is for input that is wrong. The post text is empty. | focus: 0
step: 2. 404 | 404 is for a resource that is not there. The cursor names a post that is gone. | focus: 1
step: 3. Client | The client should learn from the message whether to retry or to change input, because the code alone is incomplete. | focus: 2
:::

Do not merge 400 and 404 into one word, error. 400 means the post text is empty. 404 means the cursor points at a deleted post. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate.

Keep a short code and one sentence in the body that names the next action. The post text is empty. The cursor names a post that is gone. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried publish without a key can create two posts with the same text.

## 4. Data model

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Data model
subtitle: Like LinkedIn showing the row and its key
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: A post row holds id, author, text, and time. An inbox row holds user, post id, and time. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

The data model is the rows the two API calls stand on. A post row holds id, author, text, and time. An inbox row holds user, post id, and time. The primary key is the column that keeps one row distinct from another. The post id is the primary key of the post, and the inbox is looked up by user. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from LinkedIn. It is the smallest table for the lesson, so add a column only when some call reads it.

### 4.1 Which row

:::steps
title: Which row
subtitle: Like LinkedIn and Which row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | The table's job is this: A post row holds id, author, text, and time. An inbox row holds user, post id, and time. | focus: 0
step: 2. Fields | Keep only fields some call reads or writes, because an extra column is baggage. | focus: 1
step: 3. Call | Next to each field, decide which API call will use it. | focus: 2
:::

Map the row to the API. The create call inserts the row. The read call finds that row by key. A post row holds id, author, text, and time. An inbox row holds user, post id, and time. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Time orders the home list when many posts arrive in the same second. Keep names plain. A clever abbreviation will stall you next week.

Do not stuff two facts into one row when their lives differ. The post text rarely changes, while the inbox grows on every publish, so they are different rows. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row.

### 4.2 Key and lookup

:::steps
title: Key and lookup
subtitle: Like LinkedIn and Key and lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | The key is: The post id is the primary key of the post, and the inbox is looked up by user. | focus: 0
step: 2. Lookup | The read call asks for the row by this key, so think of the index on it too. | focus: 1
step: 3. Miss | If the key is absent, that is a 404, not an empty success. | focus: 2
:::

When you choose the key, ask whether the read path has that value. The post id is the primary key of the post, and the inbox is looked up by user. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row.

Do not make the lookup a full table scan. At 100000 inbox writes per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same.

## 5. High-level design

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: High-level design
subtitle: Like LinkedIn showing a path across three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | A person is opening home to see new posts. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the post service, the follow list, and the per-user inbox. | focus: 2
:::

A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the post service, the follow list, and the per-user inbox. Write path: store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 100000 inbox writes per second sit on the read path, and writes are 500 per second. This is not an architecture diagram from LinkedIn.

### 5.1 Three boxes

:::steps
title: Three boxes
subtitle: Like LinkedIn and Three boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | A person is opening home to see new posts. is the client. | focus: 0
step: 2. Service | The service applies rules, such as validation and building the key. | focus: 1
step: 3. Store | The store remembers. The three boxes are the post service, the follow list, and the per-user inbox. | focus: 2
:::

Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the post service, the follow list, and the per-user inbox. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 100000 and writes are 500, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.

Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If inbox writes fail halfway, the post still exists and a repair job finishes the copies. Without that line you drew only the happy path. That is the interviewer's next question.

### 5.2 Write path and read path

:::steps
title: Write path and read path
subtitle: Like LinkedIn and Write path and read path
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff. | focus: 0
step: 2. Store | Treat the store as committed only when the key is unique, because a duplicate hides. | focus: 1
step: 3. Read | The read path comes in by key, and 100000 inbox writes per second pass through here. | focus: 2
:::

Say the write path as numbered steps. store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff. Validation should stop at The post text is empty. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, The cursor names a post that is gone. Show the two paths as separate arrows. One arrow will mix create and the later read.

Do not make the read path as heavy as the write path. Reads are 200 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 100000 extra calls. Home must not join every follow on each open when the inbox already has the copies. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row.

## 6. Deep dive

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Deep dive
subtitle: Like LinkedIn showing a celebrity account skipping fanout
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count. | focus: 1
step: 3. Risk | The risk is: Fanout for a million followers writes a million rows for one post and the publish never finishes. | focus: 2
:::

The deep dive stops at the one place the design can break. The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. The program computes this part's number, 0 1. One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal LinkedIn algorithm.

### 6.1 The one mechanism

:::steps
title: The one mechanism
subtitle: Like LinkedIn and The one mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | The input is the lesson numbers, not a live feed from the company. | focus: 0
step: 2. Rule | The rule is: If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count. | focus: 1
step: 3. Risk | The risk is: Fanout for a million followers writes a million rows for one post and the publish never finishes. | focus: 2
:::

The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 0 1. If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.

Tie the risk to a number. Fanout for a million followers writes a million rows for one post and the publish never finishes. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 0 1, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice.

### 6.2 Check the number

:::steps
title: Check the number
subtitle: Like LinkedIn and Check the number
nodes: Paper | Program | 0 1
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | On paper, One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. | focus: 0
step: 2. Program | CelebPull.java runs that same rule. It is a concept model only if the comment says so. | focus: 1
step: 3. 0 1 | Match output 0 1, because that is the checkpoint. | focus: 2
:::

One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Write this walk before the program. The output 0 1 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a LinkedIn production metric.

If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If followers are 5000, the cutoff check is not above, so fanout stays 5000 and pull stays 0. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key.

This second program computes the deep-dive number: One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. The output is 0 1. This is also a lesson assumption, not a measured production counter from LinkedIn. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.

```java CelebPull.java run
public class CelebPull {
    public static void main(String[] args) {
        // above the cutoff the feed is built on read, so fanout writes stay zero
        int followers = 1000000;
        int cutoff = 5000;
        int fanout = followers <= cutoff ? followers : 0;
        int pull = followers > cutoff ? 1 : 0;
        System.out.println(fanout + " " + pull);
    }
}
```

**Expected output**

```output
0 1
```

## 7. Trade-offs

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Trade-offs
subtitle: Like LinkedIn showing one choice and its cost
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: a normal account's home read is a short inbox lookup, not a join over every follow | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 100000 inbox writes per second justifies the gain. | focus: 2
:::

A trade-off means you accept a loss along with a gain. Fanout on write makes home fast and publish heavy. Fanout on read makes publish light and home heavy. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 500 writes and 100000 inbox writes per second, show which side is expensive. This is not an internal policy of LinkedIn. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too.

### 7.1 What you gain

:::steps
title: What you gain
subtitle: Like LinkedIn and What you gain
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | The choice is: a normal account's home read is a short inbox lookup, not a join over every follow | focus: 0
step: 2. Gain | Tie the gain to the person's job, not to the name of a box. | focus: 1
step: 3. Number | Say whether the number 100000 inbox writes per second justifies the gain. | focus: 2
:::

a normal account's home read is a short inbox lookup, not a join over every follow The gain shows up when Read the home feed with a cursor. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 100000 or to 0 1. Do not write a gain you cannot justify with a number. Do not say that LinkedIn made this choice. You do not have that fact.

Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. a normal account's home read is a short inbox lookup, not a join over every follow That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side.

### 7.2 What you give up

:::steps
title: What you give up
subtitle: Like LinkedIn and What you give up
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | The cost is: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path | focus: 0
step: 2. When | This cost grows when the lesson assumption's ratio changes. | focus: 1
step: 3. Switch | Take the other side when follower count crosses the cutoff, here 5000 | focus: 2
:::

publish does 200 extra writes in this lesson, and a celebrity must take the slower read path Do not change 100000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Fanout for a million followers writes a million rows for one post and the publish never finishes. Say which person feels the cost: A person is opening home to see new posts. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss.

Write the switch rule in advance. follower count crosses the cutoff, here 5000 Without a rule you stay stuck on the first choice, even if 200 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for LinkedIn.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this news feed lesson. | The three jobs are the functional scope.
line: The lesson assumption says multiply 500 by 200 to get 100000. | Say the lesson assumption as multiply 500 by 200 to get 100000.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency is one request's wait. Throughput is how many finish per second.
line: The deep-dive check prints 0 1. | The deep-dive check prints 0 1.
line: I will say the gain and the cost before I call either side best. | Say the gain and the cost before calling either side best.
line: These figures are a lesson assumption, not a private LinkedIn measurement. | These figures are a lesson assumption, not a private LinkedIn measurement.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Requirements.** Write the functional list as verbs, not as boxes. Publish a post. Without that, you start choosing a database while the question is what the person receives. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a LinkedIn feature announcement, because we are building a small lesson system.
- **2. Estimation.** On paper write three lines. multiply 500 by 200 to get 100000. 500 posts each second copied to 200 followers, so 100000 inbox writes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at LinkedIn.
- **3. API.** Do not glue create and read onto one path where the method difference disappears. POST /posts creates the text. GET /feed?cursor= reads the inbox. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope.
- **4. Data model.** Map the row to the API. The create call inserts the row. The read call finds that row by key. A post row holds id, author, text, and time. An inbox row holds user, post id, and time. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Time orders the home list when many posts arrive in the same second. Keep names plain. A clever abbreviation will stall you next week.
- **5. High-level design.** Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the post service, the follow list, and the per-user inbox. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 100000 and writes are 500, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level.
- **6. Deep dive.** The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 0 1. If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished.
- **7. Trade-offs.** a normal account's home read is a short inbox lookup, not a join over every follow The gain shows up when Read the home feed with a cursor. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 100000 or to 0 1. Do not write a gain you cannot justify with a number. Do not say that LinkedIn made this choice. You do not have that fact.

## Practice Questions

1. What is the lesson-assumption result? The first quantity is 500 and the second is 200.

:::answer
**Answer:** On paper, multiply 500 by 200 to get 100000. The unit is inbox writes per second.

1. The first quantity is 500.
2. The second quantity is 200.
3. Arithmetic: multiply 500 by 200 to get 100000.
4. This is inbox writes per second, not users.

**Edges:** If the first quantity doubles to 1000 and the second stays 200, the new result is 200000.
:::

2. What does the deep-dive program CelebPull.java print, and which rule produces that number?

:::answer
**Answer:** The output is 0 1. Write the rule in one line on paper.

1. Input: followers 1000000 and cutoff 5000
2. Rule: If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count.
3. The paper result should be 0 1.
4. Match the program. Do not treat the program as the first answer.

**Edges:** If followers are 5000, the cutoff check is not above, so fanout stays 5000 and pull stays 0.
:::

3. If the first quantity stays 500 and the second quantity becomes 1, what is the new result?

:::answer
**Answer:** The second quantity changed, so apply the operator again.

1. The first quantity is still 500.
2. The second quantity is now 1.
3. A multiply gives 500 times 1 = 500. A divide gives 500 / 1 = 500.
4. The old 100000 stays right only when it already equals 500.

**Edges:** Do not add a peak into this new rate. A peak is a separate assumption.
:::

4. The client sends bad input. Which status, and what does a retry mean?

:::answer
**Answer:** Bad input is 400. A retry with the same input is useless.

1. The post text is empty.
2. The status is 400.
3. A retry with the same body will not change the result.
4. The client has to change the input.

**Edges:** If the row is missing, that is not 400. It is 404. The cursor names a post that is gone.
:::

5. Which key does the read path use to find the row?

:::answer
**Answer:** The key the client has, and the key that is unique.

1. The post id is the primary key of the post, and the inbox is looked up by user.
2. The create call writes this key or returns it.
3. The read call looks up with it.
4. A duplicate key should fail the insert.

**Edges:** If the client does not have this key, you need an index on another column or the API must return the key.
:::

6. When would you drop the first choice?

:::answer
**Answer:** Tie the switch rule to a number in the assumption.

1. Current choice: a normal account's home read is a short inbox lookup, not a join over every follow
2. Cost: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path
3. Switch when follower count crosses the cutoff, here 5000
4. Until then, keep the first choice on the assumption of 500 and 100000.

**Edges:** If 200 changes to 1, read the switch rule again. The old decision does not stay automatically.
:::

## Assignment

In your copy, change the first quantity to 1000 and keep the second quantity 200 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not LinkedIn traffic, and that the switch rule (follower count crosses the cutoff, here 5000) must be read again at this new result.

## Q&A

:::qa
What are the functional requirements for News Feed?
---
There are three jobs. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Check them by the person's result, not by the name of a box.

If the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from LinkedIn.
:::

:::qa
How do you compute the lesson-assumption read rate?
---
The arithmetic is: multiply 500 by 200 to get 100000. The unit is inbox writes per second. The first quantity means one new post The program prints 100000 after you have the same figure on paper.

This is not a LinkedIn QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 100000 as if it were still true.
:::

:::qa
What do you do when the client sends bad input?
---
Return 400. The post text is empty. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.

404 is different. The cursor names a post that is gone. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from LinkedIn.
:::

:::qa
What is the primary key, and why?
---
The post id is the primary key of the post, and the inbox is looked up by user. The read path finds the row with it, so the key and the common read should be the same thing.

An insert with a duplicate key should fail. A full table scan is expensive at 100000 inbox writes per second. This is not a LinkedIn schema. Add a column only when some call reads it.
:::

:::qa
What do you run in the deep dive?
---
The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. The program output is 0 1. If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count.

Fanout for a million followers writes a million rows for one post and the publish never finishes. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from LinkedIn.
:::

:::qa
What is the trade-off?
---
Fanout on write makes home fast and publish heavy. Fanout on read makes publish light and home heavy. Gain: a normal account's home read is a short inbox lookup, not a join over every follow Cost: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path

Switch when follower count crosses the cutoff, here 5000 The assumption is 500 writes and 100000 inbox writes per second. This is not a LinkedIn policy. Do not change the number to make the cost look small.
:::

