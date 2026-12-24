---
title: Runbooks
slug: runbooks
section: observability
code: none
description: "A runbook is a first check and a next step. The owner is a role, not a person's name."
tags: [runbook, incident, rollback, on-call]
---

## Introduction

A runbook is the concise guide an on-call responder opens as soon as a page arrives, giving a clear first check and one concrete next step. In our sample, `first_check` looks at the error log for a single trace and `next` rolls back the last demo change. This is a generic learning example rather than an internal IRCTC runbook, and neither Jaeger nor a collector runs here.

The `owner` field uses the `checkout-primary` role (matching the on-call chapter) rather than an individual's name, and `severity: sev2` is simply a lesson label rather than a measured impact. No secrets, passwords, or production hosts appear in this file.

## 1. First check then next

### 1.1 Order

Starting with a trace or error log check prevents blind rollbacks when something else is broken, and keeping only one next step ensures the responder can act quickly—nobody reads a ten-step novel at 3 a.m.

If the first check shows an unexpected symptom, stop instead of blindly running the next step and notify the incident lead. A runbook is a structured guide, not a blind automation script.

### 1.2 Rollback

Rolling back means reverting to the last known good change, and our sample says `rollback_the_last_demo_change` so nobody mistakes it for a live release. In production, only roll back to an artifact that has already passed your test suite.

Database migration rollbacks are far riskier and are intentionally omitted here; master application rollbacks first, and never include a potentially data-destructive step without an explicit warning.

## 2. Owner is a role

### 2.1 Role

If a runbook's owner is a single person's name, it goes unmaintained whenever that person is away. Assigning a role like `checkout-primary` means any current primary can keep it up to date.

Store runbooks in Git so changes go through peer review, and link the runbook directly inside the alert message rather than burying it in an obscure wiki page. Never put secrets, phone numbers, or customer payloads into runbooks or spans.

### 2.2 Severity label

In this lesson, `sev2` indicates noticeable user impact without a full-site outage, though your team's severity scale may differ. The sample omits user counts because the label is purely for routing.

Never tie your severity labels to another company's metrics like IRCTC passenger counts; keep them grounded in your own service's impact.

## 3. Keep it short

### 3.1 Length

Long runbooks quickly rot and become unreliable, so have the owning role review each runbook once a quarter. Our sample omits a review date—add your own date when you create real runbooks.

Link to live dashboards or trace searches rather than pasting static screenshots, which freeze outdated numbers on the page.

### 3.2 No secrets

Never commit production hostnames, API tokens, or credentials into a runbook stored in Git. Keep only safe action names here, and if a sensitive command is required, store it in a secure vault and reference its name in the runbook.

## 4. Read the YAML

### 4.1 Keys

The YAML uses two-space indentation and five keys: `title`, `owner`, `first_check`, `next`, and `severity`, which the example output echoes while confirming there are no secrets or user counts.

Here, `checkout-5xx` is simply a lesson title rather than an IRCTC error count; prefix your own practice titles with `demo-`.

### 4.2 Use it

During a game-day drill, walk through the runbook without an active page and verify the first check to catch broken dashboard links early.

Later, the incident-response chapter pairs this runbook pattern with severity handling, though the YAML shape itself is all you need for now.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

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
- **2. Owner is a role.** If the owner is one person's name, the runbook dies when they are away. With a role, any primary can update it. The sample keeps checkout-primary. Do not treat a placeholder id as a real trace id. This page did not start a collector.
- **3. Keep it short.** A long runbook goes stale. Have the role read it once a quarter. The sample has no date. Put your own date on. Do not copy one from here.
- **4. Read the YAML.** Five keys: title, owner, first_check, next, and severity. The example output reads those and says no secret and no user count. YAML uses two spaces. Do not treat a placeholder id as a real trace id. This page did not start a collector.
- **5. Edge.** Production only when you have the artifact.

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

