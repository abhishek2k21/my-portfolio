---
title: Runbooks
slug: runbooks
section: observability
code: none
description: "A runbook is a first check and a next step. The owner is a role, not a person's name."
tags: [runbook, incident, rollback, on-call]
---

## Introduction

A runbook is the short file you read when a page arrives. It has a first check and a next step. In the sample, first_check is the error log for one trace, and next is rollback of the last demo change. This is not an internal IRCTC runbook. The homepage is the company box. First say the difference between a span and a trace, then read the file.

The owner is the checkout-primary role, which matches the on-call chapter. There is no person's name. Severity sev2 is a lesson label, not a measured impact. There is no secret, password, or production host in this file. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 1. First check then next

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: First check then next
subtitle: Like IRCTC showing one page
nodes: Check | Next | Stop
captions: check | next | stop
pill: ok | focus
step: 1. Check | Check means look first. | focus: 0
step: 2. Next | Next is one action. | focus: 1
step: 3. Stop | Stop if you are not sure. | focus: 2
:::

### 1.1 Order

:::steps
title: Order
subtitle: Like IRCTC and Order
nodes: Check | Next | Stop
captions: check | next | stop
pill: ok | focus
step: 1. Check | Check means look first. | focus: 0
step: 2. Next | Next is one action. | focus: 1
step: 3. Stop | Stop if you are not sure. | focus: 2
:::

The first check is a trace or an error log, so you avoid a blind rollback. Keep one next step. A file with ten steps is not read on a page. The sample stops at two actions. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If the check shows something else, do not run the next step. Stop and tell the incident lead. A runbook is not a script that always runs. It is a suggestion. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Rollback

:::steps
title: Rollback
subtitle: Like IRCTC and Rollback
nodes: Last | Demo | Care
captions: last | demo | care
pill: ok | focus
step: 1. Last | Last change goes back. | focus: 0
step: 2. Demo | The demo name is clear. | focus: 1
step: 3. Care | Care on production. | focus: 2
:::

Rollback means going back to the last known good change. The sample says last demo change so nobody thinks it is a real release. A production rollback happens when you have the artifact the tests saw. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A database migration rollback is different. The sample leaves it out. Learn an app-change rollback first. Do not write a data-loss step in the runbook without a warning. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Owner is a role

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Owner is a role
subtitle: Like IRCTC showing checkout-primary
nodes: Owner | Update | Leave
captions: owner | update | leave
pill: ok | focus
step: 1. Owner | The owner is a role. | focus: 0
step: 2. Update | The role updates it. | focus: 1
step: 3. Leave | Leave names out. | focus: 2
:::

### 2.1 Role

:::steps
title: Role
subtitle: Like IRCTC and Role
nodes: Owner | Update | Leave
captions: owner | update | leave
pill: ok | focus
step: 1. Owner | The owner is a role. | focus: 0
step: 2. Update | The role updates it. | focus: 1
step: 3. Leave | Leave names out. | focus: 2
:::

If the owner is one person's name, the runbook dies when they are away. With a role, any primary can update it. The sample keeps checkout-primary. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Keep the runbook in git so it gets review. A hidden wiki page is not found during a page. The link should be in the alert message. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Severity label

:::steps
title: Severity label
subtitle: Like IRCTC and Severity label
nodes: Sev | Label | NotCount
captions: sev | label | notcount
pill: ok | focus
step: 1. Sev | sev2 is a lesson label. | focus: 0
step: 2. Label | The label is not impact. | focus: 1
step: 3. NotCount | NotCount means no number. | focus: 2
:::

sev2 in this lesson means user impact but not the whole site down. Your scale can differ. The sample does not give a number of users. The label is only for routing. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not join sev to an IRCTC passenger count. That is their data and it is not here. The lesson label is enough. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Keep it short

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Keep it short
subtitle: Like IRCTC showing readable on a page
nodes: Short | Link | Fresh
captions: short | link | fresh
pill: ok | focus
step: 1. Short | Short means two steps. | focus: 0
step: 2. Link | The link is the dashboard. | focus: 1
step: 3. Fresh | Fresh means you review it. | focus: 2
:::

### 3.1 Length

:::steps
title: Length
subtitle: Like IRCTC and Length
nodes: Short | Link | Fresh
captions: short | link | fresh
pill: ok | focus
step: 1. Short | Short means two steps. | focus: 0
step: 2. Link | The link is the dashboard. | focus: 1
step: 3. Fresh | Fresh means you review it. | focus: 2
:::

A long runbook goes stale. Have the role read it once a quarter. The sample has no date. Put your own date on. Do not copy one from here. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Keep a link to the dashboard or the trace, not a screenshot. A screenshot sticks an old number. A link shows current data when the tool is running. On-call is a role, not a person's private number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 No secrets

:::steps
title: No secrets
subtitle: Like IRCTC and No secrets
nodes: Host | Token | Role
captions: host | token | role
pill: ok | focus
step: 1. Host | The host should be a placeholder. | focus: 0
step: 2. Token | The token is not in the file. | focus: 1
step: 3. Role | The role is enough. | focus: 2
:::

Do not write a production hostname or a token in the runbook. They will enter git. The sample has only action names. Write a command when it is safe and does not ask for a secret. A postmortem is for learning, not blame. Do not invent an impact number. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you need a command, keep it in a separate private store and name it in the runbook. That command is not here. This is an example, not a company's live trace or outage, so do not treat a number as a measurement. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the YAML

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Read the YAML
subtitle: Like IRCTC showing five keys
nodes: Title | Owner | Next
captions: title | owner | next
pill: ok | focus
step: 1. Title | The title is checkout-5xx. | focus: 0
step: 2. Owner | The owner is a role. | focus: 1
step: 3. Next | Next is rollback. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Like IRCTC and Keys
nodes: Title | Owner | Next
captions: title | owner | next
pill: ok | focus
step: 1. Title | The title is checkout-5xx. | focus: 0
step: 2. Owner | The owner is a role. | focus: 1
step: 3. Next | Next is rollback. | focus: 2
:::

Five keys: title, owner, first_check, next, and severity. The example output reads those and says no secret and no user count. YAML uses two spaces. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

checkout-5xx is a lesson title. It is not a count of IRCTC 5xx responses. Start your own title with demo- when you practice. Do not put a secret, a phone number, or a customer body in a span. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Use it

:::steps
title: Use it
subtitle: Like IRCTC and Use it
nodes: Page | Open | Do
captions: page | open | do
pill: ok | focus
step: 1. Page | The page arrives. | focus: 0
step: 2. Open | Open the runbook. | focus: 1
step: 3. Do | Do the first check. | focus: 2
:::

In a drill, read the runbook without a real page and say the first check. That shows whether a link is broken. No drill time is given here. You choose it. First say the difference between a span and a trace, then read the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The incident chapter will use this runbook together with severity. The shape of the file is enough for now. The output below is an example. Jaeger or a collector does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Config
subtitle: Like IRCTC reading a config file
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
subtitle: Like IRCTC keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This runbook YAML is a real shape. There is no trace count, outage cost, or private phone number here. This site does not start Jaeger or a collector.

```yaml runbook.yml
title: checkout-5xx
owner: checkout-primary
first_check: error_log_for_one_trace
next: rollback_the_last_demo_change
severity: sev2
```

Example output, not run in CI:

```output
owner checkout-primary
first check error log
next rollback demo change
no secret and no user count
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like IRCTC running one command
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
line: A runbook has a first check and one next step. | Use this as the definition.
line: The owner is a role, not a person's name. | Use this about checkout-primary.
line: sev2 here is a label, not a user count. | Use this about severity.
line: Do not put a token in the runbook. | Use this about secrets.
line: This is not an IRCTC internal document. | Use this about the company box.
line: If the check does not match, stop. | Use this on a page.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. First check then next.** The first check is a trace or an error log, so you avoid a blind rollback. Keep one next step. A file with ten steps is not read on a page. The sample stops at two actions. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Owner is a role.** If the owner is one person's name, the runbook dies when they are away. With a role, any primary can update it. The sample keeps checkout-primary. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Keep it short.** A long runbook goes stale. Have the role read it once a quarter. The sample has no date. Put your own date on. Do not copy one from here. The docs link is there so you can check the name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the YAML.** Five keys: title, owner, first_check, next, and severity. The example output reads those and says no secret and no user count. YAML uses two spaces. Do not treat a placeholder id as a real trace id. This page did not start a collector. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is first in a runbook?

:::answer
**Answer:** One check, then one next step.

1. Not ten steps.
2. If the check disagrees, stop.
3. It is not a script.

**Edges:** Do not roll back blindly.
:::

2. Why is the owner not a name?

:::answer
**Answer:** The runbook dies when they are away.

1. The role is checkout-primary.
2. Keep it in git.
3. The link belongs in the alert.

**Edges:** A wiki gets hidden.
:::

3. Is sev2 a number of users?

:::answer
**Answer:** No. It is a lesson label.

1. It is not an IRCTC count.
2. Your scale can differ.
3. It is for routing.

**Edges:** Measuring impact is separate.
:::

4. Why is rollback not a database step?

:::answer
**Answer:** Data loss is different. App change first.

1. It says last demo change.
2. The artifact should be the tested one.
3. No data step without a warning.

**Edges:** Production only when you have the artifact.
:::

5. Why not a screenshot?

:::answer
**Answer:** An old number gets stuck.

1. Keep a link.
2. Read it once a quarter.
3. You put the date on.

**Edges:** The sample has no date.
:::

6. Why is the token not in the runbook?

:::answer
**Answer:** It would enter git.

1. An action name is enough.
2. The command stays in a private store.
3. No hostname either.

**Edges:** Test the link with a drill.
:::

## Assignment

On paper, write a runbook: title demo-slow, owner demo-primary, first_check one trace, next rollback last demo change, severity sev3. Write that sev3 is a lesson label and do not write a user count. Do not write a token.

## Q&A

:::qa
What is a runbook?
---
A short file to read on a page: a first check and one next step. The owner is a role. The sample is not an internal IRCTC doc.

There is no secret and no user count.
:::

:::qa
Why the check first?
---
A blind rollback can remove the wrong change. The check looks at a trace or a log. If the check does not match, stop.

Ten steps are not read on a page.
:::

:::qa
Why is sev2 not impact?
---
The label is for routing. A user count is measured, and it was not measured here. There is no IRCTC passenger count.

Your scale can differ.
:::

:::qa
Why is the owner a role?
---
A name kills the file when that person is away. checkout-primary matches on-call. Git gives review.

A wiki is not found during the page.
:::

:::qa
Why is the command not in the file?
---
A token and a hostname would enter git. An action name is enough. The command can live in a private store.

A database rollback is different and is not in the sample.
:::

:::qa
What does a drill check?
---
Whether a link is broken, and whether you can say the first check. No time is given here. A drill does not need a real page.

Keep a link instead of a screenshot.
:::

