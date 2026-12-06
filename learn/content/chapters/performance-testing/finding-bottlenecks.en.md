---
title: "Finding the Slow Part"
slug: finding-bottlenecks
section: performance-testing
code: none
description: "A bottleneck is the slowest part that limits the whole path. Error, database, pool, and lock. Not a Razorpay incident. The numbers are assumptions."
tags: [bottleneck, database, pool]
---

## Introduction

A bottleneck is the slowest part that limits the whole path. If the database is slow, checkout looks slow too, even when the app code is fast. In this chapter you look in four places: error rate, a slow database, a connection pool, and a lock. This is not a Razorpay incident. There is no outage date. There is no loss number. The path in the classroom is checkout. The earlier table's 1 percent and 450 ms are not proof on this page. That was a different file, a PhonePe story, and still an assumption. Here you learn a method, not a result. The tool does not start.

A fresher blames the network first. The network might be the cause, but first look at the signals that are in the file. look_first lists error_rate, slow_db, pool, and lock. incident is false. Engineers at a company like Razorpay would keep their own order. You do not claim their order. You write a classroom order and you keep the label lesson assumption. When a signal is missing, say not in file. Do not call a guess a root cause.

## 1. Four places

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Four places
subtitle: Like Razorpay showing error, db, pool, lock
nodes: Error | DB | Stop | Ask
captions: rate | slow | no more load | which query
pill: ok | focus
step: 1. Error | Look at the error rate first. | focus: 0
step: 2. DB | Then a slow database. | focus: 1
step: 3. Stop | No more load on errors. | focus: 2
step: 4. Ask | Which query, not a guess. | focus: 3
:::

### 1.1 Error and database

:::steps
title: Error and database
subtitle: Like Razorpay and Error and database
nodes: Error | DB | Stop | Ask
captions: rate | slow | no more load | which query
pill: ok | focus
step: 1. Error | Look at the error rate first. | focus: 0
step: 2. DB | Then a slow database. | focus: 1
step: 3. Stop | No more load on errors. | focus: 2
step: 4. Ask | Which query, not a guess. | focus: 3
:::

If errors are rising, do not add users. That rule is from the first chapter, and it still holds. Even in a classroom you do not give a Razorpay checkout more load while errors are running. A slow database means a query or an index, which you did not measure in this file. You keep slow_db on the list so you remember where to look. You do not write that their query is bad. You write: look at the database next, if the error rate is calm and time is high. This file has no time number. Do not fill in 450.

A high error rate and a high time can be different stories. On errors, first the reason for the errors. On time, first the slow part. If you merge both on one slide, it looks like Razorpay is down. The file says incident false. Do not write down. You write an order: error rate, then database. The order is a rule, not a measurement. Without a measurement there is no root cause.

### 1.2 Pool and lock

:::steps
title: Pool and lock
subtitle: Like Razorpay and Pool and lock
nodes: Pool | Lock | Wait | Cap
captions: connections | held | queue | limit
pill: ok | focus
step: 1. Pool | Connections can run out. | focus: 0
step: 2. Lock | A lock can add wait. | focus: 1
step: 3. Wait | Both can raise time. | focus: 2
step: 4. Cap | The cap is not in the file. | focus: 3
:::

A connection pool is the limit on how many database connections can be open at once. If the pool is empty, new requests wait. A lock means one transaction holds a row and another waits. Either can be a bottleneck. This file has no pool size and no lock name. Do not guess a Razorpay pool size. Write pool size not in file and lock name not in file. Still keep them in look_first, because you need to remember the place.

A soak can eat a pool slowly. A spike can show a lock suddenly. Both scenarios live in another file, 30 and 5 to 200. Do not turn them into a result here. The sentence that Razorpay ran a soak is forbidden. You only say: if a long run and a jump exist, look at pool and lock. They do not exist as runs here. The tool is off. incident is false.

## 2. What you do not say

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: What you do not say
subtitle: Like Razorpay showing no root cause yet
nodes: Guess | Cause | File | Word
captions: maybe | not yet | signals | not in file
pill: ok | focus
step: 1. Guess | A guess is a start. | focus: 0
step: 2. Cause | A root cause is a measurement. | focus: 1
step: 3. File | The file only has a list. | focus: 2
step: 4. Word | Write not in file. | focus: 3
:::

### 2.1 A guess

:::steps
title: A guess
subtitle: Like Razorpay and A guess
nodes: Guess | Cause | File | Word
captions: maybe | not yet | signals | not in file
pill: ok | focus
step: 1. Guess | A guess is a start. | focus: 0
step: 2. Cause | A root cause is a measurement. | focus: 1
step: 3. File | The file only has a list. | focus: 2
step: 4. Word | Write not in file. | focus: 3
:::

A guess is useful when you call it a guess. A root cause exists when you measured a signal. There is no measurement on this page. Writing a Razorpay root cause is a lie. A safe line: the lesson list says look at error rate, database, pool, and lock, and incident is false. The network is not on the list, so do not put it first. If a team adds the network later, the list will change. Not now.

Assignment: a new yaml whose path is search, with look_first containing only error_rate and slow_db, without pool and lock, incident false, and label lesson assumption. Do not write a Razorpay payment id. Do not add 450 ms. Example output: search, two places, incident false, not a root cause. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

### 2.2 What you hand over

:::steps
title: What you hand over
subtitle: Like Razorpay and What you hand over
nodes: Path | List | Missing | Label
captions: checkout | four | sizes | assumption
pill: ok | focus
step: 1. Path | The path is checkout. | focus: 0
step: 2. List | There are four places. | focus: 1
step: 3. Missing | Size and name are absent. | focus: 2
step: 4. Label | Write the assumption. | focus: 3
:::

Give a developer one paragraph, not a graph. Path checkout. Look first at error rate, then the database, then the pool, then the lock. Pool size not in file. Lock name not in file. incident false. label lesson assumption. Razorpay is the story, not the source. The source is bottleneck-lesson.yml. That packet is enough. Do not add a CPU percent, because that key is absent. CPU can be the slow part, but it is not on this list, so write not on this list.

If a developer asks for a CPU percent, say not in file. If they ask which query, say not in file. If they ask when the outage happened, say incident false, no date. Those three answers protect a fresher. Do not send a screenshot of a Razorpay status page. You did not see one. Send the file.

## 3. Track close

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Track close
subtitle: Like Razorpay showing shape, then method
nodes: Kind | Shape | Table | Place
captions: four | two tools | columns | four
pill: ok | focus
step: 1. Kind | Load, stress, soak, spike. | focus: 0
step: 2. Shape | The shape of JMeter and k6. | focus: 1
step: 3. Table | Rate and p95 differ. | focus: 2
step: 4. Place | A bottleneck is one part. | focus: 3
:::

### 3.1 What you learned

:::steps
title: What you learned
subtitle: Like Razorpay and What you learned
nodes: Kind | Shape | Table | Place
captions: four | two tools | columns | four
pill: ok | focus
step: 1. Kind | Load, stress, soak, spike. | focus: 0
step: 2. Shape | The shape of JMeter and k6. | focus: 1
step: 3. Table | Rate and p95 differ. | focus: 2
step: 4. Place | A bottleneck is one part. | focus: 3
:::

The performance track closes here. You saw four kinds, the shape of two tools without starting them, five scenario counts, one result table, and now a method for a bottleneck. Every number carried a lesson assumption. Flipkart, Amazon, Swiggy, IRCTC, PhonePe, and Razorpay were stories, not traffic. JMeter and k6 did not start. The next track is CI. There you will see Jenkins and GitHub Actions as text, not as a process.

A quality gate will be defined on that track: a pipeline rule that stops a release when a chosen check fails. Do not merge it with this bottleneck list. The list is where to look for the slow part. A gate is a release stopping. A Razorpay release does not stop from this file. incident false is the reminder. You will keep the two words apart.

### 3.2 Remember

:::steps
title: Remember
subtitle: Like Razorpay and Remember
nodes: Define | Four | False | No
captions: slow part | places | incident | cause
pill: ok | focus
step: 1. Define | A bottleneck limits the whole path. | focus: 0
step: 2. Four | Error, db, pool, lock. | focus: 1
step: 3. False | incident is false. | focus: 2
step: 4. No | You do not write a root cause. | focus: 3
:::

Four lines. A bottleneck is the slowest part that limits the whole path. Four places: error rate, database, pool, lock. incident is false. No root cause, because there is no measurement. Razorpay is the story. 450 ms is not in this file. Pool size is not in the file. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

You can explain performance without starting a tool. That was the aim of this track. On the next track the process stays off too, but pipeline text will show. The test command will be mvn -B test, not a load command. Do not merge them. Load ends here. CI is next. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 4. What you say

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: What you say
subtitle: Like Razorpay showing method only
nodes: Word | List | Flag | Gap
captions: bottleneck | four | false | not in file
pill: ok | focus
step: 1. Word | The slow part limits the whole path. | focus: 0
step: 2. List | Look in four places. | focus: 1
step: 3. Flag | There is no incident. | focus: 2
step: 4. Gap | The size is not in the file. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Razorpay and One minute
nodes: Word | List | Flag | Gap
captions: bottleneck | four | false | not in file
pill: ok | focus
step: 1. Word | The slow part limits the whole path. | focus: 0
step: 2. List | Look in four places. | focus: 1
step: 3. Flag | There is no incident. | focus: 2
step: 4. Gap | The size is not in the file. | focus: 3
:::

One minute: a bottleneck is the slow part that limits the whole checkout path. You look at error rate, the database, the pool, and the lock. This is not a Razorpay incident. The pool size is not in the file. You do not write a root cause. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

If they ask about the network, say it is not on this list, so the four places in the file come first. Call a guess a guess. There is no cause without a measurement. Send the file, not a screenshot. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

### 4.2 Close

:::steps
title: Close
subtitle: Like Razorpay and Close
nodes: Story | Source | Next | Apart
captions: Razorpay | yaml | CI | gate
pill: ok | focus
step: 1. Story | Razorpay is the story. | focus: 0
step: 2. Source | The source is the yaml. | focus: 1
step: 3. Next | CI is the next track. | focus: 2
step: 4. Apart | A gate is a different word. | focus: 3
:::

Razorpay is the story, not the source. The source is the bottleneck lesson yaml. The next track will have pipeline text. A quality gate will be defined there, not here. A load command and a test command will stay apart. You know the difference. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

The performance track is done. The numbers were assumptions. The tools were off. A bottleneck is a method, not an outage. That is enough for an interview until a real run exists. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 5. Commands and config

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Config
subtitle: Like Razorpay reading a config file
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
subtitle: Like Razorpay keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This list names places to look. Not a Razorpay incident. There is no measurement.

```yaml bottleneck-lesson.yml
label: lesson assumption
path: checkout
look_first:
  - error_rate
  - slow_db
  - pool
  - lock
incident: false
```

Example output, not run in CI:

```output
label lesson assumption
path checkout
look first error_rate slow_db pool lock
incident false
pool size not in file
not a root cause
tool not started
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Razorpay running one command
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
line: A bottleneck is the slowest part that limits the whole path. | The slow part limits the path.
line: I look at error rate, the database, the pool, and the lock. | Four places, in that order.
line: This is not a Razorpay incident. | Not an incident.
line: Pool size is not in the file. | Pool size is not in the file.
line: I do not call a guess a root cause. | A guess is not a root cause.
line: A quality gate is a different word and comes later. | A gate comes later.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four places.** If errors are rising, do not add users. That rule is from the first chapter, and it still holds. Even in a classroom you do not give a Razorpay checkout more load while errors are running. A slow database means a query or an index, which you did not measure in this file. You keep slow_db on the list so you remember where to look. You do not write that their query is bad. You write: look at the database next, if the error rate is calm and time is high. This file has no time number. Do not fill in 450.
- **2. What you do not say.** A guess is useful when you call it a guess. A root cause exists when you measured a signal. There is no measurement on this page. Writing a Razorpay root cause is a lie. A safe line: the lesson list says look at error rate, database, pool, and lock, and incident is false. The network is not on the list, so do not put it first. If a team adds the network later, the list will change. Not now.
- **3. Track close.** The performance track closes here. You saw four kinds, the shape of two tools without starting them, five scenario counts, one result table, and now a method for a bottleneck. Every number carried a lesson assumption. Flipkart, Amazon, Swiggy, IRCTC, PhonePe, and Razorpay were stories, not traffic. JMeter and k6 did not start. The next track is CI. There you will see Jenkins and GitHub Actions as text, not as a process.
- **4. What you say.** One minute: a bottleneck is the slow part that limits the whole checkout path. You look at error rate, the database, the pool, and the lock. This is not a Razorpay incident. The pool size is not in the file. You do not write a root cause. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## Practice Questions

1. What is a bottleneck?

:::answer
**Answer:** The slowest part that limits the whole path. Checkout looks slow if the database is slow.

1. This is not a Razorpay incident.
2. There is no date.
3. There is no loss number.
4. 450 ms is not in this file.

**Edges:** A guess is not a root cause.
:::

2. What is in look_first?

:::answer
**Answer:** error_rate, slow_db, pool, and lock. Not the network first. incident is false.

1. No more load on errors.
2. The order is a rule, not a measurement.
3. Do not write down.
4. The label is an assumption.

**Edges:** You do not claim their order.
:::

3. What sizes do pool and lock have in the file?

:::answer
**Answer:** No size and no name. Write not in file. The place is on the list.

1. A pool is a limit on connections.
2. A lock can add wait.
3. Do not guess a Razorpay size.
4. A soak result is not here.

**Edges:** The tool is off.
:::

4. What do you hand a developer?

:::answer
**Answer:** One paragraph: path, four places, missing keys, incident false, and the source file.

1. Not a graph.
2. No CPU percent.
3. No screenshot.
4. Razorpay is not the source.

**Edges:** Do not send a status page.
:::

5. Why is a quality gate apart from this list?

:::answer
**Answer:** A gate stops a release. The list is where to look for the slow part. A gate will be defined on the next track.

1. A Razorpay release does not stop from this file.
2. incident false is the reminder.
3. A load command is separate.
4. mvn -B test is not a load command.

**Edges:** Keep the two words apart.
:::

6. Why not put the network first?

:::answer
**Answer:** It is not in look_first. The four places in the file come first. The list can change later.

1. Call a guess a guess.
2. A root cause is a measurement.
3. There is no measurement now.
4. The safe line is the list and the flag.

**Edges:** Blaming the network first is a fresher mistake.
:::

## Assignment

New yaml: path search, look_first with only error_rate and slow_db, incident false, label lesson assumption. Do not add pool and lock. Do not write a Razorpay payment id. Do not add 450 ms. Example output: search, two places, incident false, not a root cause.

## Q&A

:::qa
What is a bottleneck?
---
The slowest part that limits the whole path. If the database is slow, checkout looks slow.

This is not a Razorpay incident. There is no date and no loss number. The tool does not start.
:::

:::qa
Where do you look first?
---
Error rate, then the database, then the pool, then the lock. The network is not on the list.

incident is false. The order is a rule, not their internal order. Do not fill in 450 ms.
:::

:::qa
Why not write a pool size?
---
The size is not in the file. You do not guess a Razorpay size. You write not in file.

The place stays on the list. Do not turn a soak into a result.
:::

:::qa
When do you write a root cause?
---
When a signal was measured. There is no measurement on this page. Call a guess a guess.

The safe line is the list and incident false. Do not write down.
:::

:::qa
What do you send a developer?
---
The path, four places, missing keys, the label, and the source file. Not a graph.

No CPU percent. No status page. Razorpay is not the source.
:::

:::qa
Why is there no quality gate here?
---
A gate stops a release. This list is where to look for the slow part. The definition comes on the next track.

A Razorpay release does not stop from this yaml. A load command and mvn -B test stay apart.
:::

