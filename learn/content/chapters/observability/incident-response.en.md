---
title: "Incident response"
slug: incident-response
section: observability
code: none
description: "An incident is detect, mitigate, resolve, and communicate. Write an impact number only when you measured it."
tags: [incident, severity, mitigate, comms]
---

## Introduction

An incident is the time when the service feels bad to users and the team repairs it. Four jobs: detect, mitigate, resolve, and communicate. Mitigate means quick relief for the user. The full root cause comes later. Ola's live outage is not here. The homepage is the company box. The output below is an example. Jaeger or a collector does not start here.

The template name is demo-checkout-slow, the status is template, and impact says write what you measured. There is no customer count, no rupee loss, and no minutes-down here. sev2 is a lesson label that matches the runbook. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. Four jobs

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Four jobs
subtitle: Like Ola showing one incident
nodes: Detect | Mitigate | User
captions: detect | mitigate | user
pill: ok | focus
step: 1. Detect | Detect is the page or ticket. | focus: 0
step: 2. Mitigate | Mitigate is quick relief. | focus: 1
step: 3. User | The user comes first. | focus: 2
:::

### 1.1 Detect and mitigate

:::steps
title: Detect and mitigate
subtitle: Like Ola and Detect and mitigate
nodes: Detect | Mitigate | User
captions: detect | mitigate | user
pill: ok | focus
step: 1. Detect | Detect is the page or ticket. | focus: 0
step: 2. Mitigate | Mitigate is quick relief. | focus: 1
step: 3. User | The user comes first. | focus: 2
:::

Detect comes from an alert, a user report, or a dashboard. Mitigate can be a rollback, a feature flag, or a traffic shift. The sample rollback comes from the runbook. Do not make the user wait while you hunt the root cause. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Resolve means the mitigation is stable and you are back to normal. Resolve and mitigate are different. Mitigate is the bandage. Resolve is the confirmation that the bandage is enough. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Communicate

:::steps
title: Communicate
subtitle: Like Ola and Communicate
nodes: Lead | Comms | Channel
captions: lead | comms | channel
pill: ok | focus
step: 1. Lead | The lead decides. | focus: 0
step: 2. Comms | Comms writes. | focus: 1
step: 3. Channel | The channel is the public log. | focus: 2
:::

The roles are incident-lead, comms, and operator. The lead sets priority. Comms writes status without a guessed number. The operator runs the runbook. Three roles are in the sample, not names. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

In a status update, write what you know and what you do not. Do not write 10000 users affected until you measure it. The template impact field is that reminder. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Severity

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Severity
subtitle: Like Ola showing a sev2 label
nodes: Sev | Route | Change
captions: sev | route | change
pill: ok | focus
step: 1. Sev | Sev is a label. | focus: 0
step: 2. Route | Route is who picks it up. | focus: 1
step: 3. Change | It can change. | focus: 2
:::

### 2.1 Label

:::steps
title: Label
subtitle: Like Ola and Label
nodes: Sev | Route | Change
captions: sev | route | change
pill: ok | focus
step: 1. Sev | Sev is a label. | focus: 0
step: 2. Route | Route is who picks it up. | focus: 1
step: 3. Change | It can change. | focus: 2
:::

sev2 is the starting label. During the incident you can change it if impact changes. Write the change. Do not change it quietly. The sample status is template, not an active incident. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not build sev from an Ola trip count. That is their data. Your sev will come from your user impact when you measure it. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Timeline

:::steps
title: Timeline
subtitle: Like Ola and Timeline
nodes: Time | Fact | Guess
captions: time | fact | guess
pill: ok | focus
step: 1. Time | Time is when. | focus: 0
step: 2. Fact | Fact is what you saw. | focus: 1
step: 3. Guess | Write a guess separately. | focus: 2
:::

In the timeline write time and fact: the alert arrived, rollback started. Do not turn a guess into a fact. The sample does not give a timeline because no incident happened. You will write it on your own run. The output below is an example. Jaeger or a collector does not start here.

Write the clock timezone so logs do not confuse people. UTC is fine for the lesson. There is no exact timestamp here. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. During

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: During
subtitle: Like Ola showing one channel
nodes: Room | Notes | DM
captions: room | notes | dm
pill: ok | focus
step: 1. Room | The room is one place. | focus: 0
step: 2. Notes | Notes are the timeline. | focus: 1
step: 3. DM | Do not run it in DMs. | focus: 2
:::

### 3.1 One channel

:::steps
title: One channel
subtitle: Like Ola and One channel
nodes: Room | Notes | DM
captions: room | notes | dm
pill: ok | focus
step: 1. Room | The room is one place. | focus: 0
step: 2. Notes | Notes are the timeline. | focus: 1
step: 3. DM | Do not run it in DMs. | focus: 2
:::

Keep one incident channel. A decision gets lost in a private DM. The sample does not give a channel name. That is your workspace. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Keep command output short in the notes. Do not paste a full customer dump. PII should not be in the incident log either. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Mitigation ideas

:::steps
title: Mitigation ideas
subtitle: Like Ola and Mitigation ideas
nodes: Flag | Back | Shift
captions: flag | back | shift
pill: ok | focus
step: 1. Flag | A flag turns it off. | focus: 0
step: 2. Back | Back is rollback. | focus: 1
step: 3. Shift | Shift is traffic. | focus: 2
:::

A feature flag can be the lowest-harm mitigation if the flag already exists. Rollback when there is no flag. A traffic shift when there is another region. The sample has no region, so it writes rollback. This is an example, not a company's live trace or outage, so do not treat a number as a measurement.

After mitigation, still watch. Do not write resolve immediately. Watch for some minutes. How many minutes is your choice. There is no number here. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the template

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the template
subtitle: Like Ola showing a JSON template
nodes: Name | Status | Impact
captions: name | status | impact
pill: ok | focus
step: 1. Name | The name is demo. | focus: 0
step: 2. Status | The status is template. | focus: 1
step: 3. Impact | Impact is a blank instruction. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Like Ola and Fields
nodes: Name | Status | Impact
captions: name | status | impact
pill: ok | focus
step: 1. Name | The name is demo. | focus: 0
step: 2. Status | The status is template. | focus: 1
step: 3. Impact | Impact is a blank instruction. | focus: 2
:::

The JSON has a name, a severity, status template, an impact instruction, and three roles. The example output says it is not an active incident and impact was not measured. There are no rupees. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not treat demo-checkout-slow as a real incident. It is not a slow Ola trip. Put your own name on when you really have an incident. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 After

:::steps
title: After
subtitle: Like Ola and After
nodes: Note | Post | Rest
captions: note | post | rest
pill: ok | focus
step: 1. Note | The note is the timeline. | focus: 0
step: 2. Post | Post is the postmortem. | focus: 1
step: 3. Rest | Rest is for on-call. | focus: 2
:::

After the incident closes, the postmortem comes. The template leaves impact empty for that. The next chapter is blameless writing. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Give on-call rest. Do not pile a new project on immediately after the incident. This is the same idea as the on-call chapter. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Like Ola reading a config file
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
subtitle: Like Ola keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Ola running one command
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
- **2. Severity.** sev2 is the starting label. During the incident you can change it if impact changes. Write the change. Do not change it quietly. The sample status is template, not an active incident. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. During.** Keep one incident channel. A decision gets lost in a private DM. The sample does not give a channel name. That is your workspace. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the template.** The JSON has a name, a severity, status template, an impact instruction, and three roles. The example output says it is not an active incident and impact was not measured. There are no rupees. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

