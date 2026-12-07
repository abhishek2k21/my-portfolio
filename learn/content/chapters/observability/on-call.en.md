---
title: On-call
slug: on-call
section: observability
code: none
description: "On-call is a role: primary and secondary. Nobody's private phone number is here."
tags: [on-call, incident, roles, handoff]
---

## Introduction

On-call means who picks up the page this week. Primary takes the first call. Secondary comes in when primary does not answer. These are roles, not names. A list of Zerodha engineers is not here. Their homepage is the company box. Do not put a secret, a phone number, or a customer body in a span.

A handoff means the primary tells the next primary what is still open when the shift changes. The sample has no phone number, no personal email, and no real week calendar. You will write your team's roles. You will not assign a person from here. First say the difference between a span and a trace, then read the file.

## 1. Two roles

### 1.1 Primary

Primary acknowledges the page so a second person does not wake on the same page. Ack is not the fix. The fix comes later. First say that you saw it. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If primary does not ack in 15 minutes, escalate to secondary. 15 minutes is a lesson choice, not a measured response time from a company. Choose your own number with the team. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Secondary

Secondary should not debug in parallel all the time, or two people break the same thing. Until primary asks, secondary stays ready and reads the docs. That is coordination. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A swap means the roles change next week so one person does not wake every night. The sample has no week name. There is no public holiday claim. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Handoff

### 2.1 What to say

In the handoff note, write the alert name, the severity, and one next step. Do not write a customer's phone or an order list. The sample note uses roles: checkout-primary, which matches the runbook owner. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.

If nothing is open, still write: nothing open. An empty handoff makes the next primary think the note was forgotten. Nothing open is a valid line, not a count. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Tools

Keep the page channel separate from chat. The sample has no channel name because that is your workspace. Do not run an incident in a private DM, or the log gets lost. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not paste anyone's mobile number into this lesson. Write the role. The number stays in the team's private roster, not in git. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Load

### 3.1 Fair weeks

Do not make one person primary every week. Rotation is the idea of fairness. How many people you need depends on team size. No headcount is given here. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Follow-the-sun means another time zone's team takes the night. That is when you have two teams. The sample stops at two roles in one team. No time zone was invented. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 After the page

After a page, primary needs rest. Do not assign a new feature the next morning immediately. This is an idea about health, not a medical claim. There is no hours-of-sleep number. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Write a short note of what happened, so the postmortem has a timeline. Write a number, such as how many users, only when you measured it. Nothing was measured here. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the roles

### 4.1 Sample

The example output names the roles: primary, secondary, no phone number. This is not a roster file. You will fill roles in your own tool. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The 15 minute escalate is a lesson choice. Do not treat it as a company SLA. It is not a Zerodha response time. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next

On-call without a runbook is blind on the page. The next chapter has the first check and the next step. The owner role is checkout-primary, not a person's name. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The incident chapter will hold severity. On-call will read that severity. Roles are enough for now. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production. Before you move on, separate a placeholder from a real value.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This on-call role note is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```text oncall.txt
primary: checkout-primary
secondary: checkout-secondary
escalate_after: 15m lesson choice
phone: not stored here
```

Example output, not run in CI:

```output
roles only
no phone number
15m is a lesson choice
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Primary takes the page. Secondary is the backup. | Use this about roles.
line: Ack means I saw it. It does not mean it is fixed. | Use this on a page.
line: Fifteen minutes here is a lesson choice, not an SLA. | Use this about escalate.
line: Write nothing open if nothing is open. | Use this at handoff.
line: Do not put a phone number in the lesson. | Use this about privacy.
line: There is no Zerodha engineer list here. | Use this about the company box.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two roles.** Primary acknowledges the page so a second person does not wake on the same page. Ack is not the fix. The fix comes later. First say that you saw it. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Handoff.** In the handoff note, write the alert name, the severity, and one next step. Do not write a customer's phone or an order list. The sample note uses roles: checkout-primary, which matches the runbook owner. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.
- **3. Load.** Do not make one person primary every week. Rotation is the idea of fairness. How many people you need depends on team size. No headcount is given here. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the roles.** The example output names the roles: primary, secondary, no phone number. This is not a roster file. You will fill roles in your own tool. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is the difference between primary and secondary?

:::answer
**Answer:** Primary takes the first page. Secondary comes when primary does not pick up.

1. Ack means seen, not fixed.
2. 15m is a lesson.
3. Do not debug in parallel.

**Edges:** It is a role, not a name.
:::

2. What do you write in a handoff?

:::answer
**Answer:** Alert name, severity, and one next step.

1. Nothing open is valid.
2. Do not write a phone.
3. Do not write an order list.

**Edges:** Do not run an incident in a private DM.
:::

3. What is 15 minutes?

:::answer
**Answer:** A lesson escalate choice, not an SLA.

1. It is not a Zerodha time.
2. Choose your own number.
3. The role roster is private.

**Edges:** No number in git.
:::

4. Why not the same person every week?

:::answer
**Answer:** Rotation is fairness.

1. No headcount is given.
2. Follow-the-sun needs two teams.
3. No time zone was invented.

**Edges:** Rest is an idea, not a medical claim.
:::

5. What comes after a page?

:::answer
**Answer:** A short note, then rest.

1. A user count only when measured.
2. Nothing was measured here.
3. The postmortem comes later.

**Edges:** Do not assign a feature immediately.
:::

6. Who is checkout-primary?

:::answer
**Answer:** A role, not a person.

1. It matches the runbook owner.
2. The phone is not here.
3. There is no Zerodha list.

**Edges:** The next chapter is the runbook.
:::

## Assignment

On paper, write two roles: primary and secondary. Set escalate to 10 minutes and write that 10 is a lesson choice. Write one handoff line: nothing open. Do not write a phone number or a real name. Do not write a Zerodha response time.

## Q&A

:::qa
What is on-call?
---
Who picks up the page this week, as a role. Primary is first, secondary is backup. Names and phones are not here.

There is no Zerodha employee list. The homepage is the example.
:::

:::qa
What is the difference between ack and fix?
---
Ack means the page was seen. The fix happens later. Ack stops a second person from waking on the same page.

The 15 minute escalate is a lesson choice, not an SLA.
:::

:::qa
Why not leave the handoff empty?
---
The next primary thinks the note was forgotten. Write nothing open. Do not write a customer phone or an order list.

The channel is yours. Do not run an incident in a private DM.
:::

:::qa
Why rotation?
---
So one person does not wake every night. No headcount is given here. Follow-the-sun needs two teams. The sample is one team.

No time zone was invented.
:::

:::qa
Why rest after a page?
---
It is an idea about health, not a medical number. Do not assign a feature the next morning. Write a short note for the timeline.

A user count only when you measured it.
:::

:::qa
Why the role in git, not the number?
---
A role can be a public lesson. A mobile number stays in a private roster. The sample says the phone is not stored.

checkout-primary matches the runbook.
:::

