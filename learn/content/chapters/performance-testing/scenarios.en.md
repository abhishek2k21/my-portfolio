---
title: "Load Scenarios"
slug: scenarios
section: performance-testing
code: none
description: "Smoke 5, average 50, peak 200, soak 30, and a spike from 5 to 200. All are lesson assumptions. This is not an IRCTC booking line. The tool does not start."
tags: [scenario, smoke, peak]
---

## Introduction

A scenario is the name of a plan: which count, how long, and for which question. In this chapter there is one path, a classroom booking path, not a live checkout from another chapter. The counts are these. Smoke is 5 users, only to see that the path answers. Average is 50, an ordinary lesson load. Peak is 200, the large lesson count. Soak is 30, the long idea. A spike goes from 5 to 200, a sudden jump. None of these is an IRCTC ticket line. You do not know a real rush number and you do not write one. The YAML says not_live_bookings true. The tool does not start.

The k6 10 VUs are not in this list. The JMeter 20 is not here either. Do not push them in. Each file has its own question. The name IRCTC on this page is a story, not proof. A fresher reads 200 as the morning crowd. You say 200 is a lesson assumption. Duration is not in the YAML, so do not invent minutes and write them in a report. When duration is absent, write duration not set. That is honesty too.

## 1. Five names

### 1.1 Small and ordinary

The job of smoke is not to measure speed. Smoke asks whether the path answers, at a small count. 5 users is a lesson choice. You claim no IRCTC login page. Average 50 is the number from the earlier load chapter, and it is still an assumption. Do not call it peak. Ordinary means the everyday lesson plan, not a real everyday line. If smoke already shows an error, do not run peak. Nothing runs here, but remember the rule. Small first, then large.

You may compare 50 users with 5 only inside this file, because both sit on the same label and the same path. Not against a real IRCTC day. Not against the k6 10. In the report write the source lesson-scenarios.yml. Without a source, 50 could have come from anywhere. The reader needs the source. You give it.

### 1.2 Large, long, sudden

Do not call a peak of 200 an IRCTC morning. You did not measure it. Soak at 30 users is an idea, not a run of many hours. The YAML has no minutes. A spike from 5 to 200 exists to show a sudden jump. An average would hide that jump, so the spike has its own name. All three numbers are assumptions. not_live_bookings true stops them from becoming proof of bookings. If someone flips it to false, you set it back to true.

Think about peak only after smoke is clean. Smoke did not run here, so peak does not run either. That is an order, not a measurement. An IRCTC waitlist does not come from your 200. A fresher treats a spike as proof of a bug. A spike is a plan. A bug exists when a run fails. The run did not happen. You show a plan, not an incident.

## 2. One path

### 2.1 The source

Several scenarios on one path exist so you can change the question without changing the system name. The IRCTC story stays one story. The count changes. If you write a new company name on every count, the reader will think five different sites were measured. They were not. One file, five numbers, one flag. The example output should show all five numbers and the flag. Also write duration not set, because that field is absent.

Assignment: do not change smoke_users 5 to 3 in the old file. Make a new file with search_smoke 3, label lesson assumption, not_live_bookings true, and duration not set. Do not write an IRCTC booking id. Do not start a tool. In the example output write search smoke 3 and not a booking line.

### 2.2 A bad mix

Three mixes are wrong. The k6 10, the JMeter 20, and this file's 200 on one graph. A station name, such as a city, so it looks live. Minutes that are not in the YAML. All three are lies about IRCTC. You do not build that graph. You build a list where every row has a source. A row contains only a number that is in the file. 5, 50, 200, 30, and a spike from 5 to 200. That is all.

Keep the spike apart from the peak. In this lesson's words, peak is a steady large count. A spike is a jump. Both touch 200, but the question differs. Both could exist at a railway site like IRCTC. You do not write their schedule. You say same number, different question. 200 appears twice because the end of the jump and the peak level were set equal in the lesson, not because someone measured them.

## 3. The report line

### 3.1 How you write it

A report line looks like this: peak, 200, lesson-scenarios.yml, lesson assumption, not live bookings. The name IRCTC is an optional story, not the source of the number. If a line says only IRCTC 200, cut it. The reader needs the source. Duration not set is a separate line. Do not leave it blank, or someone will fill in 60 minutes. An empty field invites a lie. You say the field out loud.

Five lines, five scenarios. Smoke 5. Average 50. Peak 200. Soak 30. Spike 5 to 200. The same source on every line. IRCTC only in the title. Do not turn the company into a number inside the table. This keeps a fresher's report clean. When a real run exists, the source will be a run id. For now the source is the file. Both need a source. A number without a source is gossip.

### 3.2 Results next

The next chapter will have 1000 requests, 10 errors, and a p95 of 450 ms as a lesson assumption. That is not the output of this scenario file. Do not attach it here. IRCTC speed is not 450 ms in this sentence. That number will belong to the chapter whose story is PhonePe, and it will still be an assumption. You keep the pages apart. A scenario is a count. A result is samples. Merge them in one line only when one run produced both. That run does not exist.

A bottleneck comes after that. You will then think about errors, a database, a pool, or a lock. You will not write an IRCTC incident. For now you only remember five names and you remember the flag. The tool is off. Duration is not set. This chapter is complete here. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 4. What you say

### 4.1 One minute

One minute: smoke 5, average 50, peak 200, soak 30, spike from 5 to 200. All are lesson assumptions. Not an IRCTC ticket line. Duration is not in the YAML, so it is not set. The tool does not start. The source is the file name. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

If someone asks how many tickets sold in the morning, say this file has no tickets at all. It has users, and those are an assumption. There is no booking id. There is no station. The answer is five numbers and one flag. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

### 4.2 Remember

Four lines. No peak before smoke. 10 and 20 live in other files. 200 is in both peak and spike, and the question differs. The 450 ms in results is not the output of this page. IRCTC is the story. The flag is true. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

The next page will teach you to read a table. Requests, errors, and p95. That will be an assumption too. Do not join it to this YAML. You close scenarios here. Five names are enough. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

Five counts are lesson assumptions. Not an IRCTC booking. The tool does not start.

```yaml lesson-scenarios.yml
label: lesson assumption
smoke_users: 5
average_users: 50
peak_users: 200
soak_users: 30
spike_from: 5
spike_to: 200
not_live_bookings: true
```

Example output, not run in CI:

```output
label lesson assumption
smoke 5
average 50
peak 200
soak 30
spike 5 to 200
duration not set
not live bookings
tool not started
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Smoke is 5. Peak is 200. Both are lesson assumptions. | 5 and 200 are assumptions.
line: This is not an IRCTC ticket line. | Not a ticket line.
line: Duration is not set. I do not invent minutes. | Duration is not set.
line: I do not mix these counts with the other tool cards. | Do not mix the cards.
line: Peak and spike can share 200 and still be different questions. | Same number, different question.
line: Every row needs a file name as its source. | Every row needs a source.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Five names.** The job of smoke is not to measure speed. Smoke asks whether the path answers, at a small count. 5 users is a lesson choice. You claim no IRCTC login page. Average 50 is the number from the earlier load chapter, and it is still an assumption. Do not call it peak. Ordinary means the everyday lesson plan, not a real everyday line. If smoke already shows an error, do not run peak. Nothing runs here, but remember the rule. Small first, then large.
- **2. One path.** Several scenarios on one path exist so you can change the question without changing the system name. The IRCTC story stays one story. The count changes. If you write a new company name on every count, the reader will think five different sites were measured. They were not. One file, five numbers, one flag. The example output should show all five numbers and the flag. Also write duration not set, because that field is absent.
- **3. The report line.** A report line looks like this: peak, 200, lesson-scenarios.yml, lesson assumption, not live bookings. The name IRCTC is an optional story, not the source of the number. If a line says only IRCTC 200, cut it. The reader needs the source. Duration not set is a separate line. Do not leave it blank, or someone will fill in 60 minutes. An empty field invites a lie. You say the field out loud.
- **4. What you say.** One minute: smoke 5, average 50, peak 200, soak 30, spike from 5 to 200. All are lesson assumptions. Not an IRCTC ticket line. Duration is not in the YAML, so it is not set. The tool does not start. The source is the file name. This is a classroom. This is not live traffic from a company. A number you see is an assumption. The tool does not start here.
- **5. Edge.** You do not write a booking id.

## Practice Questions

1. What are the five scenario counts?

:::answer
**Answer:** Smoke 5, average 50, peak 200, soak 30, spike from 5 to 200. All assumptions.

1. Not an IRCTC ticket line.
2. Duration is not set.
3. The tool is off.
4. The flag not live bookings is true.

**Edges:** You do not write a booking id.
:::

2. What is the order of smoke and peak?

:::answer
**Answer:** Smoke first. If smoke has an error, no peak. No run happened here.

1. 5 checks the path, not speed.
2. 200 is not the morning crowd.
3. The order is not a measurement.
4. You do not write an incident.

**Edges:** A waitlist does not come from 200.
:::

3. Why does 200 appear twice?

:::answer
**Answer:** Peak is the steady large count. The spike's end is a jump. The lesson set them equal. Nobody measured them.

1. The question differs.
2. You do not write a schedule.
3. An average hides a spike.
4. The flag stays true.

**Edges:** Same number, different question.
:::

4. Why not leave duration blank?

:::answer
**Answer:** Someone will fill an empty field with 60 minutes. Write duration not set.

1. The YAML has no minutes.
2. Write the file name as the source.
3. IRCTC 200 alone is not enough.
4. A number without a source is gossip.

**Edges:** Do not invent minutes.
:::

5. Why are 10 and 20 not in this file?

:::answer
**Answer:** Those belong to the k6 and JMeter cards. Different questions. The mix is a lie.

1. Do not put them on one graph.
2. Do not add a station name.
3. Five numbers are enough.
4. The company is not the number.

**Edges:** Write a source on every row.
:::

6. Why is 450 ms not on this page?

:::answer
**Answer:** That will be an assumption in the next results chapter. It is not the output of this YAML.

1. A scenario is a count.
2. A result is samples.
3. No run produced both.
4. Keep the pages apart.

**Edges:** There is no IRCTC speed claim.
:::

## Assignment

New yaml: search_smoke 3, label lesson assumption, not_live_bookings true, duration not set. Do not change the old smoke 5. Do not write an IRCTC booking id. Do not start a tool. Example output: search smoke 3, not a booking line.

## Q&A

:::qa
What is a scenario?
---
The name of a plan: which count, and for which question. Smoke 5, average 50, peak 200, soak 30, spike from 5 to 200.

All are lesson assumptions. Not an IRCTC ticket line. The tool does not start.
:::

:::qa
Why does smoke come before peak?
---
Smoke asks whether the path answers, at a small count. Do not run a large count on an error.

No run happened here. The order is a rule, not a measurement. You do not write an incident.
:::

:::qa
Why is 200 written in two places?
---
Peak is a steady large count. A spike is a jump. The lesson set the number equal.

Nothing was measured. Same number, different question. There is no schedule claim.
:::

:::qa
Why not leave duration blank?
---
Someone will fill in 60 minutes. Write duration not set. The YAML has no minutes.

The file name must be the source. IRCTC 200 alone is gossip.
:::

:::qa
Why not put the other files' users here?
---
10 belongs to k6. 20 belongs to JMeter. The mix is a false graph.

Only 5, 50, 200, 30, and a spike from 5 to 200. No station name.
:::

:::qa
Why keep results apart from this file?
---
A scenario is a count. A result is samples. 450 ms is not the output of this YAML.

Join them when one run produced both. That run does not exist.
:::

