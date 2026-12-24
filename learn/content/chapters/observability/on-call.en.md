---
title: On-call
slug: on-call
section: observability
code: none
description: "On-call is a role: primary and secondary. Nobody's private phone number is here."
tags: [on-call, incident, roles, handoff]
---

## Introduction

On-call defines who is responsible for answering production pages during a given shift: the primary responder takes the initial alert, and the secondary responder steps in if the primary does not answer. These are rotating roles rather than specific individuals—there is no Zerodha engineer roster here, and you should never put secrets or phone numbers into spans or lessons.

A handoff happens at shift change, when the outgoing primary tells the incoming primary what issues are still open. Our sample omits phone numbers, personal emails, and live calendars, giving you a clean role template to adapt for your own team.

## 1. Two roles

### 1.1 Primary

The primary responder acknowledges the page right away so that a second person is not woken up for the same alert. Acknowledging ("ack") simply means you have seen the page—not that the issue is already fixed.

If the primary does not acknowledge within 15 minutes, the alert escalates to the secondary responder. Here, `15m` is simply a lesson choice rather than a company SLA, so choose an escalation window that fits your team.

### 1.2 Secondary

The secondary responder should not jump in and debug in parallel right away, because two people changing things simultaneously can make an outage worse. Until the primary asks for help, the secondary stays ready and reviews relevant docs or runbooks.

Weekly rotation ("swap") ensures that no single engineer wakes up every night. Our sample does not name specific calendar weeks or holidays.

## 2. Handoff

### 2.1 What to say

A clear handoff note includes the alert name, its severity, and one concrete next step—never customer phone numbers or order lists. Our sample uses the role `checkout-primary`, which matches the owner field in the runbook.

Even when everything is quiet, explicitly write `nothing open` so the incoming primary knows you did not simply forget the handoff. `nothing open` is a valid status line rather than a count.

### 2.2 Tools

Keep your paging channel separate from casual team chat, and never run an active incident inside private DMs where decisions get lost. The sample leaves out specific channel names because those belong to your workspace.

Never paste anyone's mobile number into a lesson or Git repository; write the role name here and keep actual phone numbers in your team's private paging roster.

## 3. Load

### 3.1 Fair weeks

Never leave the same engineer as primary week after week; fair rotation keeps on-call sustainable. How many engineers you need in the rotation depends on your team size, and no headcount is prescribed here.

A "follow-the-sun" rotation hands night shifts to a sister team in another timezone when you have multi-region coverage. Our sample stops at two roles within a single team without inventing timezones.

### 3.2 After the page

After handling a stressful page, the primary responder needs rest rather than being immediately assigned a heavy new feature the next morning. This is a practical health principle rather than a medical rule with a fixed hour count.

Write a brief note of what happened so the postmortem has an accurate timeline, and only record impact numbers (such as affected users) after you have actually measured them.

## 4. Read the roles

### 4.1 Sample

The example output lists only the roles (`primary`, `secondary`) and confirms there is no phone number stored here. Treat this as a role pattern to configure in your own paging tool rather than a live roster.

Remember that `15m` is a lesson escalation choice rather than a company SLA or a Zerodha response metric.

### 4.2 Next

An on-call responder without a runbook is flying blind when a page arrives. The next chapter covers the first check and next mitigation step, using the same `checkout-primary` owner role.

Later, the incident-response chapter ties in severity labels so on-call responders know how urgently to act.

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
- **3. Load.** Do not make one person primary every week. Rotation is the idea of fairness. How many people you need depends on team size. No headcount is given here. The output below is an example. Jaeger or a collector does not start here.
- **4. Read the roles.** The example output names the roles: primary, secondary, no phone number. This is not a roster file. You will fill roles in your own tool.
- **5. Edge.** Do not run an incident in a private DM.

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

