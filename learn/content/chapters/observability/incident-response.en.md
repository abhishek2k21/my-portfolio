---
title: "Incident response"
slug: incident-response
section: observability
code: none
description: "An incident is detect, mitigate, resolve, and communicate. Write an impact number only when you measured it."
tags: [incident, severity, mitigate, comms]
---

## Introduction

An incident is any period when a service degrades for users and the engineering team steps in to restore it. Incident response revolves around four core jobs: detect, mitigate, resolve, and communicate. Mitigating means giving users quick relief right away, while investigating the full root cause comes later. This chapter uses static templates rather than a live Ola outage, and neither Jaeger nor a collector runs on this page.

In our sample template, the incident name is `demo-checkout-slow`, the status is `template`, and the `impact` field reminds you to write only what you actually measured. No customer count, rupee loss, or downtime duration is included here, and `sev2` is simply a lesson label matching the runbook.

## 1. Four jobs

### 1.1 Detect and mitigate

Detection starts from an alert, a user report, or a dashboard anomaly, whereas mitigation can be a rollback, a feature flag toggle, or a traffic shift. Our sample uses a rollback from the runbook so users are not left waiting while engineers hunt for the root cause. Remember that on-call is a rotating role rather than a specific person's private phone number.

Resolution means the mitigation is holding steady and the system has returned to normal. Mitigation and resolution are distinct steps: mitigation is the immediate bandage, while resolution confirms that the bandage is working. Afterward, a postmortem captures lessons without blame, and you should never invent an impact number.

### 1.2 Communicate

Typical incident roles include `incident-lead`, `comms`, and `operator`: the lead sets priorities, comms writes status updates without guessing numbers, and the operator executes the runbook. Our sample lists those three role names rather than real people, and every value remains an illustrative example rather than a live outage.

In every status update, state clearly what you know and what you do not know yet. Never write "10,000 users affected" until you have measured it—which is exactly what the template's `impact` instruction reinforces.

## 2. Severity

### 2.1 Label

`sev2` serves as the starting severity label, and you can upgrade or downgrade it during the incident if user impact changes—just document the change openly rather than altering it silently. Because the sample status is `template`, it does not represent an active incident, and you should never put secrets, phone numbers, or customer payloads into spans or incident notes.

Do not derive severity from another company's metrics like Ola trip counts; base your severity on your own measured user impact.

### 2.2 Timeline

In an incident timeline, record timestamps alongside verified facts—such as when the alert fired or when the rollback started—without turning guesses into facts. Because no real incident occurred here, the sample omits a timeline, which you will fill in during your own run.

Always include the timezone (such as UTC for consistency) so engineers across locations do not misread log timestamps.

## 3. During

### 3.1 One channel

Keep all incident coordination in a single dedicated incident channel, because decisions made in private DMs get lost and confuse responders. The sample omits a channel name since that belongs to your team's workspace.

Keep pasted command output brief in your incident notes, and never dump full customer records or PII into the incident log.

### 3.2 Mitigation ideas

Toggling an existing feature flag is often the lowest-risk mitigation, whereas a rollback works when no flag exists and a traffic shift helps when you have a healthy secondary region. Since this sample has no secondary region, it uses a rollback.

Do not mark an incident as resolved the second you apply a mitigation; keep watching your dashboards and logs for several minutes to confirm stability before closing.

## 4. Read the template

### 4.1 Fields

The JSON template defines `name`, `severity`, `status: "template"`, an `impact` reminder, and the three `roles`. The example output confirms this is not an active incident and that no impact or rupee loss was measured.

Treat `demo-checkout-slow` purely as a placeholder rather than a real incident or a slow Ola trip, and substitute your own incident name when an actual event occurs.

### 4.2 After

Once the incident is closed, the team writes a blameless postmortem—which is why the template leaves `impact` empty until you have verified numbers.

Just as importantly, give the on-call engineer time to rest after a stressful page instead of piling new project work onto them the next morning.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This incident template is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```json incident.json
{
  "name": "demo-checkout-slow",
  "severity": "sev2",
  "status": "template",
  "impact": "write what you measured, do not invent a number",
  "roles": ["incident-lead", "comms", "operator"]
}
```

Example output, not run in CI:

```output
status template
severity sev2 lesson label
impact not measured
not an active incident
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Mitigate first. Find the root cause after the user is safe. | Use this at the start of an incident.
line: Write an impact number only after you measure it. | Use this in status updates.
line: sev2 here is a label, not a customer count. | Use this about severity.
line: This template is not an active incident. | Use this about the sample.
line: Keep one incident channel, not a private DM. | Use this about comms.
line: This is not a live Ola outage. | Use this about the company box.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four jobs.** Detect comes from an alert, a user report, or a dashboard. Mitigate can be a rollback, a feature flag, or a traffic shift. The sample rollback comes from the runbook. Do not make the user wait while you hunt the root cause. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Severity.** sev2 is the starting label. During the incident you can change it if impact changes. Write the change. Do not change it quietly. The sample status is template, not an active incident. Do not put a secret, a phone number, or a customer body in a span.
- **3. During.** Keep one incident channel. A decision gets lost in a private DM. The sample does not give a channel name. That is your workspace. On-call is a role, not a person's private number.
- **4. Read the template.** The JSON has a name, a severity, status template, an impact instruction, and three roles. The example output says it is not an active incident and impact was not measured. There are no rupees.
- **5. Edge.** A flag can be the lowest harm.

## Practice Questions

1. What is the difference between mitigate and resolve?

:::answer
**Answer:** Mitigate is quick relief. Resolve is confirmation that it is enough.

1. Root cause comes later.
2. The user should not wait.
3. Rollback is one mitigation.

**Edges:** A flag can be the lowest harm.
:::

2. Why is the impact field a blank instruction?

:::answer
**Answer:** A number only when you measured it.

1. Do not write 10000.
2. There are no rupees.
3. There is no Ola trip count.

**Edges:** The status is template.
:::

3. What are the three roles?

:::answer
**Answer:** Lead, comms, and operator.

1. No names.
2. Comms does not write a guess.
3. The operator runs the runbook.

**Edges:** Keep one channel.
:::

4. Can sev2 change?

:::answer
**Answer:** Yes, if impact changes, and you write it.

1. Not quietly.
2. This is not an active incident.
3. The label is routing.

**Edges:** There is no user count here.
:::

5. Where does a guess go in the timeline?

:::answer
**Answer:** Separate, not mixed with facts.

1. Write time and fact.
2. UTC is fine.
3. There is no exact stamp here.

**Edges:** No incident happened.
:::

6. Why not a DM?

:::answer
**Answer:** The decision gets lost.

1. One channel.
2. Do not paste PII.
3. Keep output short.

**Edges:** No customer dump.
:::

## Assignment

On paper, write an incident template: name demo-login-slow, severity sev3, status template, impact write what you measured. Write the three roles. Do not write a user count or a rupee amount. Write one line that mitigation comes first and root cause later.

## Q&A

:::qa
What are the four jobs in an incident?
---
Detect, mitigate, resolve, and communicate. Mitigate gives the user quick relief. The root cause comes later.

This is not a live Ola outage. It is a template.
:::

:::qa
When do you write an impact number?
---
When you have measured it. The template says write what you measured. Do not invent 10000 users or a rupee loss.

sev2 is a label, not a count.
:::

:::qa
What does comms not write?
---
A guess. Write what is known and what is not. The operator runs the runbook. The lead sets priority.

There are roles, not names.
:::

:::qa
Why is rollback not always the mitigation?
---
A feature flag can do less harm if it already exists. A traffic shift needs another region. The sample has no region, so it writes rollback.

A database rollback is different.
:::

:::qa
Why not turn a timeline guess into a fact?
---
The postmortem would learn the wrong thing later. Write the guess separately. There is no exact timestamp here because no incident happened.

Write UTC on your own run.
:::

:::qa
Why not resolve immediately?
---
After mitigation, watch for some minutes. You choose how many. There is no number here. Resolve is confirmation, not the bandage.

Then the postmortem and rest.
:::

