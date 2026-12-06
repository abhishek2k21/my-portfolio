---
title: Postmortems
slug: postmortems
section: observability
code: none
description: "A postmortem is blameless. Write impact when a number was measured, and do not invent one."
tags: [postmortem, blameless, incident, learning]
---

## Introduction

A postmortem is the story written after an incident so the next time is better. Blameless means you do not blame a person. You understand the system. Docs: [postmortem culture](https://sre.google/workbook/postmortem-culture/). A real Netflix outage report is not here. The homepage is the company box. The docs link is there so you can check the name yourself.

The template says leave impact blank until you have a measurement. The timeline is detect, mitigate, resolve. An action item has an owner, a date, and a check, but no real date and no rupee amount. The name is demo checkout template. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Blameless

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Blameless
subtitle: Like Netflix showing the system
nodes: Person | System | Learn
captions: person | system | learn
pill: ok | focus
step: 1. Person | A person slipped, the system allowed it. | focus: 0
step: 2. System | The system guard was missing. | focus: 1
step: 3. Learn | Learn for next time. | focus: 2
:::

### 1.1 Person and system

:::steps
title: Person and system
subtitle: Like Netflix and Person and system
nodes: Person | System | Learn
captions: person | system | learn
pill: ok | focus
step: 1. Person | A person slipped, the system allowed it. | focus: 0
step: 2. System | The system guard was missing. | focus: 1
step: 3. Learn | Learn for next time. | focus: 2
:::

If you write 'X pressed the wrong button', people will hide. Write which guard was missing, such as a review or a flag. The template sets blameless true. There is no name. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Blameless does not end accountability. An action item has a role as owner. The owner finishes the work. Hunting for a culprit is a different activity, and it is useless here. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 What went well

:::steps
title: What went well
subtitle: Like Netflix and What went well
nodes: Good | Slow | Both
captions: good | slow | both
pill: ok | focus
step: 1. Good | Good is what was fast. | focus: 0
step: 2. Slow | Slow is where you stuck. | focus: 1
step: 3. Both | Write both. | focus: 2
:::

Do not write only the bad parts. Also write what went well, such as the rollback being easy to find, so that habit stays. The sample has no minutes. You will write your run's time when you have it. Do not treat a placeholder id as a real trace id. This page did not start a collector.

The slow part should be a fact, not a guess. Tie it to the timeline. If you do not have the fact, write unknown. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Timeline and impact

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Timeline and impact
subtitle: Like Netflix showing blank impact
nodes: Detect | Mitigate | Resolve
captions: detect | mitigate | resolve
pill: ok | focus
step: 1. Detect | Detect is when you knew. | focus: 0
step: 2. Mitigate | Mitigate is relief. | focus: 1
step: 3. Resolve | Resolve is confirmation. | focus: 2
:::

### 2.1 Three beats

:::steps
title: Three beats
subtitle: Like Netflix and Three beats
nodes: Detect | Mitigate | Resolve
captions: detect | mitigate | resolve
pill: ok | focus
step: 1. Detect | Detect is when you knew. | focus: 0
step: 2. Mitigate | Mitigate is relief. | focus: 1
step: 3. Resolve | Resolve is confirmation. | focus: 2
:::

The template gives three words, not timestamps. Timestamps will come from your incident notes. There is no 14:02 UTC here because no incident happened. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

You can write steps in between, but the three jobs should stay clear. Only 'we fixed it' is not enough. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Impact blank

:::steps
title: Impact blank
subtitle: Like Netflix and Impact blank
nodes: Measure | Blank | NoRupee
captions: measure | blank | norupee
pill: ok | focus
step: 1. Measure | Measure, then a number. | focus: 0
step: 2. Blank | Blank for now. | focus: 1
step: 3. NoRupee | NoRupee means do not invent a loss. | focus: 2
:::

Write users, minutes, or money in impact only when they come from a dashboard or a log. The template gives a blank instruction. Netflix revenue loss is not here and should not be. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you do not have a number, write unknown. Do not write zero until zero was measured. Zero is also a reading. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Action items

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Action items
subtitle: Like Netflix showing one piece of work
nodes: Owner | Date | Check
captions: owner | date | check
pill: ok | focus
step: 1. Owner | The owner is a role. | focus: 0
step: 2. Date | You will set the date. | focus: 1
step: 3. Check | The check shows it is done. | focus: 2
:::

### 3.1 Owner date check

:::steps
title: Owner date check
subtitle: Like Netflix and Owner date check
nodes: Owner | Date | Check
captions: owner | date | check
pill: ok | focus
step: 1. Owner | The owner is a role. | focus: 0
step: 2. Date | You will set the date. | focus: 1
step: 3. Check | The check shows it is done. | focus: 2
:::

An action item has three things: who (a role), when (your date), and what the check is. Without a check the item never finishes. The sample has placeholder words, not a real calendar date. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not put more than three action items at the start of one postmortem. What will not happen makes the list a lie. One strong item is better. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Follow through

:::steps
title: Follow through
subtitle: Like Netflix and Follow through
nodes: Review | Done | Close
captions: review | done | close
pill: ok | focus
step: 1. Review | Review next week. | focus: 0
step: 2. Done | Done comes from the check. | focus: 1
step: 3. Close | Close when the check passes. | focus: 2
:::

Do not leave the action item only in the incident channel. Make a ticket and review it. How many weeks is your choice. There is no SLA of actions here. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If an item is cancelled, write why. Removing it quietly breaks trust. Blameless stays alive only when the list is true. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the template

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Read the template
subtitle: Like Netflix showing a JSON template
nodes: Title | Blank | Items
captions: title | blank | items
pill: ok | focus
step: 1. Title | The title is demo. | focus: 0
step: 2. Blank | Impact is blank. | focus: 1
step: 3. Items | Items have three parts. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Like Netflix and Fields
nodes: Title | Blank | Items
captions: title | blank | items
pill: ok | focus
step: 1. Title | The title is demo. | focus: 0
step: 2. Blank | Impact is blank. | focus: 1
step: 3. Items | Items have three parts. | focus: 2
:::

The JSON has title demo checkout template, blameless true, an impact instruction, a timeline of three words, and action items of three words. The example output says no revenue number and no real date. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not connect this template to a Netflix show or outage. It is a learning outline. After your own incident you will copy it and fill numbers you measured. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Share

:::steps
title: Share
subtitle: Like Netflix and Share
nodes: Team | Public | Care
captions: team | public | care
pill: ok | focus
step: 1. Team | The team reads inside. | focus: 0
step: 2. Public | Public means think first. | focus: 1
step: 3. Care | Care means remove PII. | focus: 2
:::

Sharing inside is useful. When you share outside, remove customer data. The template has no PII. Your write-up might, so remove it. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

In the postmortem meeting, read the timeline. Do not assign blame. There is no minute count for the meeting here. Keep it short. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

This postmortem template is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```json postmortem.json
{
  "title": "demo checkout template",
  "blameless": true,
  "impact": "leave blank until you have a measurement",
  "timeline": ["detect", "mitigate", "resolve"],
  "action_items": ["one owner", "one date", "one check"]
}
```

Example output, not run in CI:

```output
blameless true
impact left blank
no revenue number
no real date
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
line: A postmortem looks at the missing guard, not the person. | Use this as the definition.
line: Leave impact blank until you measure it. | Use this about numbers.
line: An action item needs an owner, a date, and a check. | Use this about follow-up.
line: Do not invent a revenue number. | Use this about impact.
line: This template is not a Netflix outage report. | Use this about the company box.
line: Unknown is honest when you have no number. | Use this instead of a fake zero.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Blameless.** If you write 'X pressed the wrong button', people will hide. Write which guard was missing, such as a review or a flag. The template sets blameless true. There is no name. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Timeline and impact.** The template gives three words, not timestamps. Timestamps will come from your incident notes. There is no 14:02 UTC here because no incident happened. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Action items.** An action item has three things: who (a role), when (your date), and what the check is. Without a check the item never finishes. The sample has placeholder words, not a real calendar date. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the template.** The JSON has title demo checkout template, blameless true, an impact instruction, a timeline of three words, and action items of three words. The example output says no revenue number and no real date. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What does blameless mean?

:::answer
**Answer:** Understand the system. Do not blame a person.

1. Write the missing guard.
2. Accountability is the action item.
3. There is no name in the template.

**Edges:** Do not write the button sentence.
:::

2. Why is impact blank?

:::answer
**Answer:** Until there is a measurement.

1. Zero is also a reading.
2. Write unknown.
3. No Netflix revenue.

**Edges:** Write it when it comes from a dashboard.
:::

3. What are the three parts of an action item?

:::answer
**Answer:** Owner role, date, and a check.

1. You will set the real date.
2. Not more than three at the start.
3. Without a check it does not finish.

**Edges:** If cancelled, write why.
:::

4. Why are there no timeline timestamps here?

:::answer
**Answer:** No incident happened.

1. There are three words.
2. 14:02 would be invented.
3. They will come from your notes.

**Edges:** Keep a guess as unknown.
:::

5. Why write what went well?

:::answer
**Answer:** So the good habit stays.

1. There are no minutes in the sample.
2. The slow part should be a fact.
3. Write both.

**Edges:** Only 'we fixed it' is not enough.
:::

6. What when you share outside?

:::answer
**Answer:** Remove PII.

1. The template has no PII.
2. Your write-up might have it.
3. Keep the meeting short.

**Edges:** No minute count is given.
:::

## Assignment

On paper, write a postmortem template: title demo login template, blameless true, impact unknown, timeline detect mitigate resolve. Write one action item: owner demo-primary, date your-date, check a drill of the runbook. Do not write a rupee amount or a real timestamp.

## Q&A

:::qa
Why write a postmortem?
---
So the system is better next time. Blameless looks at the missing guard, not the person. This is not a Netflix report. It is a template.

The docs are on postmortem culture.
:::

:::qa
Why not write a name?
---
People hide. Write the guard, such as a review or a flag. Accountability comes from the action item's owner role.

The template has no name at all.
:::

:::qa
When is impact unknown?
---
When the number was not measured. Do not write zero until zero was measured. Do not invent revenue.

Users, minutes, and money should come from a dashboard.
:::

:::qa
How does an action item get completed?
---
The check passes. A role owns it. The date is yours. Without a check the list becomes a lie.

Do not put more than three at the start. Write a reason if you cancel.
:::

:::qa
Why are timestamps not in the template?
---
No incident happened, so 14:02 would be invented. There are three beats. Time will come from your notes.

Do not turn a guess into a fact.
:::

:::qa
What do you not do in the meeting?
---
You do not assign blame. You read the timeline. There is no minute count here. You remove PII before sharing outside.

The template is an outline. You fill it after you measure.
:::

