---
title: Postmortems
slug: postmortems
section: observability
code: none
description: "A postmortem is blameless. Write impact when a number was measured, and do not invent one."
tags: [postmortem, blameless, incident, learning]
---

## Introduction

A postmortem is the written story of an incident created so that the next outage is easier to prevent or handle. Being blameless means focusing on system gaps rather than blaming an individual, as described in [postmortem culture](https://sre.google/workbook/postmortem-culture/). No real Netflix outage report appears here—this page uses static templates only.

Our sample template (`demo checkout template`) instructs you to leave `impact` blank until you have a verified measurement, structures the timeline into `detect`, `mitigate`, and `resolve`, and gives each action item an owner, a date, and a check without inventing real dates or rupee losses.

## 1. Blameless

### 1.1 Person and system

If a postmortem says "X pressed the wrong button," engineers will hide mistakes instead of surfacing them. Instead, document which safeguard was missing—such as a peer review, a confirmation prompt, or a feature flag—which is why the template sets `blameless: true` without naming individuals.

Blameless does not mean zero accountability: every action item is assigned to a role owner who is responsible for completing the fix. Hunting for a scapegoat is counterproductive and wastes time.

### 1.2 What went well

Do not document only what broke; also record what worked well—such as a rollback being easy to locate—so your team preserves good habits. Our sample omits minute counts because real timings come from your own incident logs.

Every slow step in the timeline must be backed by a verified fact rather than a guess. If you do not have a confirmed fact, write `unknown`, and never paste secrets, phone numbers, or customer payloads into notes.

## 2. Timeline and impact

### 2.1 Three beats

The template lists three timeline stages (`detect`, `mitigate`, `resolve`) rather than timestamps, since real timestamps come from your incident notes—there is no `14:02 UTC` here because no outage occurred.

You can add intermediate events between those three beats, but the core progression should remain clear; simply writing "we fixed it" is never enough.

### 2.2 Impact blank

Only fill in affected users, downtime minutes, or revenue impact when those figures come directly from a dashboard or log query. The template leaves `impact` as a blank instruction, and no Netflix revenue loss is invented here.

If you do not have a measured figure, write `unknown` rather than guessing `0`, because `0` itself implies a measurement was taken.

## 3. Action items

### 3.1 Owner date check

Every action item needs three fields: who owns it (a role), when it is due (a target date), and how completion will be verified (a check). Without a verification check, action items quietly stall.

Limit a single postmortem to at most three concrete action items at the start; an overloaded list of ten items that nobody finishes turns into a lie, whereas one strong, completed fix actually improves reliability.

### 3.2 Follow through

Never leave action items buried in an incident Slack channel—turn them into tracked tickets and review them regularly on your team's cadence.

If an action item is later cancelled, document why rather than deleting it silently, because blameless culture depends on keeping the record honest.

## 4. Read the template

### 4.1 Fields

The JSON template includes `title: "demo checkout template"`, `blameless: true`, an `impact` instruction, a three-item `timeline`, and a three-part `action_items` reminder. The example output confirms there is no revenue number or real calendar date.

Do not connect this outline to a real Netflix outage; after your own incident, copy this structure and fill in the numbers you actually measured.

### 4.2 Share

Sharing postmortems internally helps other teams learn from your failure modes, and if you ever share externally, strip out all customer data and PII first.

During the postmortem review meeting, walk through the timeline together without assigning blame, and keep the meeting concise and focused on system improvements.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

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
- **2. Timeline and impact.** The template gives three words, not timestamps. Timestamps will come from your incident notes. There is no 14:02 UTC here because no incident happened. First say the difference between a span and a trace, then read the file.
- **3. Action items.** An action item has three things: who (a role), when (your date), and what the check is. Without a check the item never finishes. The sample has placeholder words, not a real calendar date. A postmortem is for learning, not blame. Do not invent an impact number.
- **4. Read the template.** The JSON has title demo checkout template, blameless true, an impact instruction, a timeline of three words, and action items of three words. The example output says no revenue number and no real date.
- **5. Edge.** Do not write the button sentence.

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

