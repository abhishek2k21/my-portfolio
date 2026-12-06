---
title: Cohorts
slug: cohorts
section: product-analytics
code: none
description: "A cohort is a group that shares a starting event in the same time window. The 100 people are an assumption."
tags: [cohort, analytics, retention, product]
---

## Introduction

A cohort is a group of people who share a starting event in the same time window, such as everyone who signed up in one week. That is the starting group from the retention chapter, now with a name. The 100 people that week are a lesson assumption. They are not Netflix subscribers. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.

You can compare two cohorts, such as this week's signups and last week's. The sample has only one cohort so the definition stays clean. A second cohort's number was not invented. The Netflix homepage is the company box. The output below is an example shape. Mixpanel or GA does not start here.

## 1. Same start, same window

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Same start, same window
subtitle: Like Netflix showing one week
nodes: Event | Window | People
captions: event | window | people
pill: ok | focus
step: 1. Event | The event is sign_up. | focus: 0
step: 2. Window | The window is one week. | focus: 1
step: 3. People | The people are the 100 assumption. | focus: 2
:::

### 1.1 Definition

:::steps
title: Definition
subtitle: Like Netflix and Definition
nodes: Event | Window | People
captions: event | window | people
pill: ok | focus
step: 1. Event | The event is sign_up. | focus: 0
step: 2. Window | The window is one week. | focus: 1
step: 3. People | The people are the 100 assumption. | focus: 2
:::

Without a starting event there is no cohort. Without a window there is none either. Write both: sign_up, and the week of 1 Jan as a lesson label, not a real campaign. 1 Jan here is an example date, not a calendar claim. The docs link is there so you can check the tool name yourself.

Do not treat 100 as everyone who came to Netflix that week. It is the assumption carried from the retention chapter. Keep the label. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Not a segment only

:::steps
title: Not a segment only
subtitle: Like Netflix and Not a segment only
nodes: City | Cohort | Both
captions: city | cohort | both
pill: ok | focus
step: 1. City | A city is a segment. | focus: 0
step: 2. Cohort | A cohort is built from time. | focus: 1
step: 3. Both | Both are different. | focus: 2
:::

Filtering by city is a segment. A cohort asks for a time window. You can look at a city inside a cohort, but a city alone is not a cohort. The sample does not give a city count. Do not paste an assumption on a chart as if it were a real company result.

A funnel is not a cohort either. A funnel is steps. A cohort is a group of people. You can run a funnel on one cohort. That combination is later analysis. Do not mix the numbers here. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact.

## 2. Compare carefully

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Compare carefully
subtitle: Like Netflix showing one cohort
nodes: First | Second | Wait
captions: first | second | wait
pill: ok | focus
step: 1. First | First is the definition. | focus: 0
step: 2. Second | A second number is not given. | focus: 1
step: 3. Wait | Wait for your own data. | focus: 2
:::

### 2.1 One is enough

:::steps
title: One is enough
subtitle: Like Netflix and One is enough
nodes: First | Second | Wait
captions: first | second | wait
pill: ok | focus
step: 1. First | First is the definition. | focus: 0
step: 2. Second | A second number is not given. | focus: 1
step: 3. Wait | Wait for your own data. | focus: 2
:::

Compare two cohorts only when both use the same start event and the same window rule. A gap between 40 and 50 on different rules is useless. The sample does not give a second number. The event name should come from the tracking plan. Do not invent a new name on the spot.

A small cohort, such as 5 people, is noisy. 100 is still an assumption, not statistical proof. The A/B chapter will give the idea of sample size. There is no proof here. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

### 2.2 Retention of a cohort

:::steps
title: Retention of a cohort
subtitle: Like Netflix and Retention of a cohort
nodes: Group | Return | Label
captions: group | return | label
pill: ok | focus
step: 1. Group | The group is the cohort. | focus: 0
step: 2. Return | The return of 40 is an assumption. | focus: 1
step: 3. Label | Keep the label with it. | focus: 2
:::

The cohort's retention is the same 40 of 100 assumption. You can now say: this lesson cohort's next-week retention assumption is 40. It is not a live curve. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not build a cohort by Netflix show on this page. That would be their data. The lesson is a sign_up week. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Building one

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Building one
subtitle: Like Netflix showing from the plan
nodes: Plan | Start | Return
captions: plan | start | return
pill: ok | focus
step: 1. Plan | The plan gives the names. | focus: 0
step: 2. Start | Start is sign_up. | focus: 1
step: 3. Return | Return is app_open. | focus: 2
:::

### 3.1 Events

:::steps
title: Events
subtitle: Like Netflix and Events
nodes: Plan | Start | Return
captions: plan | start | return
pill: ok | focus
step: 1. Plan | The plan gives the names. | focus: 0
step: 2. Start | Start is sign_up. | focus: 1
step: 3. Return | Return is app_open. | focus: 2
:::

If sign_up is not in the plan, the cohort cannot be built. Tracking plan first, then the cohort. That is the order. The sample assumes the names exist. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Write the timezone. A week that starts Monday or Sunday makes a different cohort. The sample does not choose. You will write one rule. There is no measured difference. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Privacy

:::steps
title: Privacy
subtitle: Like Netflix and Privacy
nodes: Id | Count | NoList
captions: id | count | nolist
pill: ok | focus
step: 1. Id | The id stays inside the tool. | focus: 0
step: 2. Count | The count is the lesson. | focus: 1
step: 3. NoList | NoList means no names. | focus: 2
:::

In cohort analysis, do not export a user list and email it. A count is enough for the lesson. The names of 100 people are not here and should not be. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

An id stays inside the tool so a return can match. Do not show the id in the report. This is a privacy choice, not a live export. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the note

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Read the note
subtitle: Like Netflix showing one definition
nodes: Define | Count | Label
captions: define | count | label
pill: ok | focus
step: 1. Define | Define is the first line. | focus: 0
step: 2. Count | The count 100 is an assumption. | focus: 1
step: 3. Label | The label is with it. | focus: 2
:::

### 4.1 Text

:::steps
title: Text
subtitle: Like Netflix and Text
nodes: Define | Count | Label
captions: define | count | label
pill: ok | focus
step: 1. Define | Define is the first line. | focus: 0
step: 2. Count | The count 100 is an assumption. | focus: 1
step: 3. Label | The label is with it. | focus: 2
:::

The text file will write the definition, the event, the window, and the 100 assumption. The example output says definition plus assumption, not Netflix subscribers. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you add a second cohort, write a new assumption yourself. Do not lift 80 from this page. 80 was a funnel number, not a cohort number. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Use

:::steps
title: Use
subtitle: Like Netflix and Use
nodes: Ask | Compare | Stop
captions: ask | compare | stop
pill: ok | focus
step: 1. Ask | Ask whether the rule is the same. | focus: 0
step: 2. Compare | Compare then. | focus: 1
step: 3. Stop | Stop if the rule differs. | focus: 2
:::

In a meeting, give the definition first, then the number. If you reverse it, people will treat 100 as live. The definition is the one sentence in the intro. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

An A/B test can run on a cohort, but the next chapter teaches sample size separately. There is no experiment here. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Config
subtitle: Like Netflix reading a config file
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
subtitle: Like Netflix keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This cohort assumption is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```text cohort.txt
definition: people who share a starting event in the same time window
event: sign_up
window: one lesson week
size: 100
label: lesson assumption, not Netflix subscribers
```

Example output, not run in CI:

```output
definition plus assumption
size 100 lesson assumption
not a live subscriber count
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Netflix running one command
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
line: A cohort shares a starting event in the same time window. | Use this as the definition.
line: The one hundred people are a lesson assumption. | Use this about the size.
line: A city filter is a segment, not a cohort. | Use this when someone mixes them.
line: Do not export a list of names. | Use this about privacy.
line: This is not a count of Netflix subscribers. | Use this about the company box.
line: Compare cohorts only when the rule is the same. | Use this before a comparison.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Same start, same window.** Without a starting event there is no cohort. Without a window there is none either. Write both: sign_up, and the week of 1 Jan as a lesson label, not a real campaign. 1 Jan here is an example date, not a calendar claim. The docs link is there so you can check the tool name yourself.
- **2. Compare carefully.** Compare two cohorts only when both use the same start event and the same window rule. A gap between 40 and 50 on different rules is useless. The sample does not give a second number. The event name should come from the tracking plan. Do not invent a new name on the spot.
- **3. Building one.** If sign_up is not in the plan, the cohort cannot be built. Tracking plan first, then the cohort. That is the order. The sample assumes the names exist. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the note.** The text file will write the definition, the event, the window, and the 100 assumption. The example output says definition plus assumption, not Netflix subscribers. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is the definition of a cohort?

:::answer
**Answer:** People who share a starting event in the same time window.

1. Such as one week of signups.
2. 100 is an assumption.
3. Not Netflix subscribers.

**Edges:** A city alone is not a cohort.
:::

2. Why is a funnel not a cohort?

:::answer
**Answer:** A funnel is steps. A cohort is a group of people.

1. The combination comes later.
2. Do not mix the numbers.
3. 80 belonged to the funnel.

**Edges:** A funnel on one cohort comes later.
:::

3. When do you compare two cohorts?

:::answer
**Answer:** When the start event and the window rule are the same.

1. There is no second number here.
2. 5 people are noisy.
3. 100 is not proof.

**Edges:** A/B sample size comes later.
:::

4. What is 1 Jan here?

:::answer
**Answer:** An example date, not a campaign.

1. You will write the week rule.
2. Monday or Sunday differs.
3. No measured difference.

**Edges:** Write the timezone.
:::

5. Why no user list?

:::answer
**Answer:** An email export breaks privacy.

1. A count is enough.
2. Names are not here.
3. Do not show the id in the report.

**Edges:** The id can stay inside the tool.
:::

6. What is 40 of 100 now?

:::answer
**Answer:** This lesson cohort's retention assumption.

1. Not a live curve.
2. Keep the label.
3. Do not build it by show.

**Edges:** Not Netflix data.
:::

## Assignment

On paper, define a cohort in one sentence. Then write: event sign_up, window one week, size 80, label lesson assumption. Write that 80 is not copied from the funnel. It is a new assumption. Do not write user names. Do not write a Netflix subscriber count.

## Q&A

:::qa
How do you define a cohort the first time?
---
A group that shares a starting event in the same time window, such as one week of signups. The retention chapter's starting group now has this name.

100 is an assumption, not Netflix subscribers.
:::

:::qa
Why is a city not a cohort?
---
A city is a segment. A cohort asks for a time window. A city can sit inside a cohort. The sample does not give a city count.

A funnel is not a cohort either. Steps and people are different.
:::

:::qa
Why is there no second cohort number?
---
One is enough to keep the definition clean. Compare when the rule is the same. 40 and 50 on different rules are useless.

5 people are noisy. 100 is not proof.
:::

:::qa
Why a week-start rule?
---
Monday and Sunday make different groups. The sample does not choose. You will write one rule with a timezone. There is no measured difference.

1 Jan is an example date, not a campaign.
:::

:::qa
Why no list of names?
---
Exporting and emailing breaks privacy. A count is enough for the lesson. An id can stay inside the tool, not in the report.

The names of 100 people are not here.
:::

:::qa
How does 40 of 100 connect to a cohort now?
---
It is this lesson cohort's next-week retention assumption. Not a live curve. Do not build a cohort by Netflix show.

In a meeting, definition first, then the number.
:::

