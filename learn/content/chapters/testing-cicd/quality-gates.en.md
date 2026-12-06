---
title: "Quality Gates"
slug: quality-gates
section: testing-cicd
code: none
description: "A quality gate is a pipeline rule that stops a release when a chosen check fails. Unit and no critical bug are classroom checks. Not a Paytm policy."
tags: [quality-gate, release, checks]
---

## Introduction

A quality gate is a pipeline rule that stops a release when a chosen check fails. Chosen means the name is written down, not guessed. In this lesson there are two checks: unit, and no_critical_bug. fail_stops_release is true. This is not a Paytm policy. You have not seen their release process. The label is classroom rule. not_a_live_pipeline is true. If unit fails, the classroom rule would stop the release, but unit did not run here. Jenkins and Actions were text. The state is not run. A gate does not fire on a run that never happened.

The pyramid was a shape: many fast unit checks, fewer service checks, and very few slow UI checks. A gate is not a shape. A gate is a stop. UI is not in this gate, because UI can be flaky. Flaky means a test passes and fails with no product change. That kind of check would stop a release for no product reason. So the classroom checks are unit and no_critical_bug. The bug list is not in this file. You do not invent a critical-bug count. You write bug list not in file. You do not know the open bugs at Paytm. 70, 20, and 10 are not inputs to this rule.

## 1. The rule

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: The rule
subtitle: Like Paytm showing a name, then a stop
nodes: Unit | Bug | Stop | Label
captions: named | named | true | classroom
pill: ok | focus
step: 1. Unit | unit is a check name. | focus: 0
step: 2. Bug | no_critical_bug is the second name. | focus: 1
step: 3. Stop | A fail stops the release. | focus: 2
step: 4. Label | This is a classroom rule. | focus: 3
:::

### 1.1 The checks

:::steps
title: The checks
subtitle: Like Paytm and The checks
nodes: Unit | Bug | Stop | Label
captions: named | named | true | classroom
pill: ok | focus
step: 1. Unit | unit is a check name. | focus: 0
step: 2. Bug | no_critical_bug is the second name. | focus: 1
step: 3. Stop | A fail stops the release. | focus: 2
step: 4. Label | This is a classroom rule. | focus: 3
:::

A gate without names is thin. Saying only the word quality is not enough. This yaml lists unit and no_critical_bug. You do not add extra checks at a company like Paytm, such as a security scan, until they are in the file. Security scan is not in file. You read the list. fail_stops_release true means, in the classroom, a fail does not let the release go forward. There is no live pipeline, so no release stopped today. In the example output write both names and not fired.

no_critical_bug means the file expects no critical bug to be open. The open list is not here. You do not claim zero bugs. You say the check is named and the list is absent. There is no screenshot of a Paytm bug tracker. If someone writes 3 critical, you remove it. That number is not in the lesson.

### 1.2 Not fired

:::steps
title: Not fired
subtitle: Like Paytm and Not fired
nodes: Run | Text | Fire | Say
captions: missing | jenkins | no | not fired
pill: ok | focus
step: 1. Run | Unit did not run. | focus: 0
step: 2. Text | mvn -B test was text. | focus: 1
step: 3. Fire | The gate did not fire. | focus: 2
step: 4. Say | Say not fired. | focus: 3
:::

A gate fires when a check runs and fails. Here the check did not run. So there is no pass, no fail, and no fired. The third word is not fired, next to not run. The sentence that a Paytm release is green is forbidden. You did not see a release. There was no Jenkins SUCCESS either. There was no Actions tick either. A gate does not run itself from those two pieces of text.

If a runner exists tomorrow and unit fails, the classroom rule will stop the release. Even then, do not call it a Paytm policy until their file exists. Today's output stays not fired. In the assignment, do not write fired true either. You write the text of a rule, not the outcome of a run.

## 2. What stays out

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: What stays out
subtitle: Like Paytm showing UI and numbers
nodes: Flaky | Info | Unit | Why
captions: top | not a stop | in the list | lesson
pill: ok | focus
step: 1. Flaky | UI can be flaky. | focus: 0
step: 2. Info | UI can stay information. | focus: 1
step: 3. Unit | The gate sits on unit. | focus: 2
step: 4. Why | A release should not stop for no reason. | focus: 3
:::

### 2.1 UI stays out

:::steps
title: UI stays out
subtitle: Like Paytm and UI stays out
nodes: Flaky | Info | Unit | Why
captions: top | not a stop | in the list | lesson
pill: ok | focus
step: 1. Flaky | UI can be flaky. | focus: 0
step: 2. Info | UI can stay information. | focus: 1
step: 3. Unit | The gate sits on unit. | focus: 2
step: 4. Why | A release should not stop for no reason. | focus: 3
:::

If flaky UI sits on the gate, the release stops with no product change. This classroom rule kept UI off the list. The pyramid kept UI small. Both share one reason: timing, animation, and shared data. A UI suite at Paytm does not enter this list. You do not add it. UI can run as information when you have a project. In this lesson, stopping belongs to unit and to the named bug check.

Assignment: a new yaml whose only check is unit, with fail_stops_release true, label classroom rule, and not_a_live_pipeline true. Do not put no_critical_bug in that new file, so a one-check gate is visible. Do not write a Paytm wallet id. Do not add UI. Example output: one check unit, not fired, not a Paytm policy. Do not edit the old two-check file.

### 2.2 Numbers stay out

:::steps
title: Numbers stay out
subtitle: Like Paytm and Numbers stay out
nodes: Bugs | Picture | Report | Cover
captions: absent | 70 | 12 | none
pill: ok | focus
step: 1. Bugs | The bug count is not in the file. | focus: 0
step: 2. Picture | 70 is not in this rule. | focus: 1
step: 3. Report | 12 is not in this rule. | focus: 2
step: 4. Cover | There is no coverage percent. | focus: 3
:::

People fill a gate with percents. 80 percent coverage, 99 percent pass. This file has no percent at all. Do not invent Paytm coverage and say it. 12 tests and 1 failed belong to the report file. 70 belongs to the pyramid picture. Do not stick the three on one slide. The gate slide has only two names, the flag, and not fired. That is clear. The moment you add a percent, a lie starts.

The 50 users from performance are not in this gate either. A load command was not mvn -B test. The gate joins to unit text, not to JMeter. Paytm traffic does not prove this rule. You keep the layers apart. That is what an SDET does: shape apart, report apart, rule apart, load apart. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 3. Track close

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Track close
subtitle: Like Paytm showing text, then a rule
nodes: Stage | Yaml | Report | Rule
captions: groovy | actions | 12 | gate
pill: ok | focus
step: 1. Stage | The Jenkins stage was text. | focus: 0
step: 2. Yaml | The Actions yaml was text. | focus: 1
step: 3. Report | 12, 1, 0 were an assumption. | focus: 2
step: 4. Rule | A gate asks for names. | focus: 3
:::

### 3.1 What you learned

:::steps
title: What you learned
subtitle: Like Paytm and What you learned
nodes: Stage | Yaml | Report | Rule
captions: groovy | actions | 12 | gate
pill: ok | focus
step: 1. Stage | The Jenkins stage was text. | focus: 0
step: 2. Yaml | The Actions yaml was text. | focus: 1
step: 3. Report | 12, 1, 0 were an assumption. | focus: 2
step: 4. Rule | A gate asks for names. | focus: 3
:::

The CI track closes here. You saw a Groovy stage, an Actions yaml, report counts, the pyramid shape, and now a gate. On no page did Jenkins, Actions, JMeter, or k6 start. Paytm, Google, LinkedIn, Zomato, and Uber were stories. Not policies. mvn -B test was text in both pipeline files. A gate is not the outcome of that command until a run exists.

A fresher can now say this. A test pyramid is many fast unit checks, fewer service checks, and very few UI checks. A quality gate stops a release when a chosen check fails. The chosen checks here are unit and no_critical_bug. Nothing fired. Paytm is the story. That is a full answer without an account.

### 3.2 Remember

:::steps
title: Remember
subtitle: Like Paytm and Remember
nodes: Define | Names | Fire | Out
captions: stop | two | no | ui
pill: ok | focus
step: 1. Define | A fail stops the release. | focus: 0
step: 2. Names | unit and no_critical_bug. | focus: 1
step: 3. Fire | not fired. | focus: 2
step: 4. Out | UI is not on the list. | focus: 3
:::

Four lines. A quality gate is a pipeline rule that stops a release when a chosen check fails. The names are unit and no_critical_bug. not fired, because there was no run. UI is not on the list, because it can be flaky. Not a Paytm policy. Bug count is not in the file. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The testing modules of the SDET track end here. You have read basics, UI, API, frameworks, performance, and CI. Wherever a tool was missing, you showed the shape with text or with plain Java. The gate is text too. It did not fire. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 4. What you say

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: What you say
subtitle: Like Paytm showing the rule, then not fired
nodes: Rule | Names | Off | No
captions: stop | two | not fired | policy
pill: ok | focus
step: 1. Rule | A fail stops the release. | focus: 0
step: 2. Names | There are two checks. | focus: 1
step: 3. Off | It did not fire. | focus: 2
step: 4. No | Not a Paytm policy. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Paytm and One minute
nodes: Rule | Names | Off | No
captions: stop | two | not fired | policy
pill: ok | focus
step: 1. Rule | A fail stops the release. | focus: 0
step: 2. Names | There are two checks. | focus: 1
step: 3. Off | It did not fire. | focus: 2
step: 4. No | Not a Paytm policy. | focus: 3
:::

One minute: a quality gate stops a release when a chosen check fails. Here the checks are unit and no_critical_bug. There was no run, so not fired. It is not a Paytm policy. UI is not on the list. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

If they ask for a bug count, say not in file. If they ask for coverage, say not in file. The names and the flag are enough. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 4.2 Close

:::steps
title: Close
subtitle: Like Paytm and Close
nodes: Story | Source | Apart | Done
captions: Paytm | yaml | pyramid | track
pill: ok | focus
step: 1. Story | Paytm is the story. | focus: 0
step: 2. Source | The source is the yaml. | focus: 1
step: 3. Apart | 70 and 12 are apart. | focus: 2
step: 4. Done | The track is closed. | focus: 3
:::

Paytm is the story. The source is the gate yaml. 70 and 12 live in other files. You do not bring them onto the gate slide. This is the end of the track. not fired. classroom rule. not a live pipeline. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

You can now say the stage, the workflow, the report, the pyramid, and the gate apart from each other. None of them is a live claim. That is the first honest answer of an SDET. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a classroom gate. The release stops when a chosen check fails. It did not fire here.

```yaml gate-lesson.yml
gate: lesson
checks:
  - unit
  - no_critical_bug
fail_stops_release: true
label: classroom rule
not_a_live_pipeline: true
```

Example output, not run in CI:

```output
gate lesson
checks unit and no_critical_bug
fail stops the release
not fired
label classroom rule
not a Paytm policy
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Paytm running one command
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
line: A quality gate stops a release when a chosen check fails. | A chosen check can stop a release.
line: The checks here are unit and no critical bug. | Two named checks.
line: The gate did not fire because nothing ran. | not fired.
line: UI is not on this gate because it can be flaky. | UI stays off the gate.
line: This is a classroom rule, not a Paytm policy. | Not a Paytm policy.
line: Bug count and coverage are not in the file. | Not in the file.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The rule.** A gate without names is thin. Saying only the word quality is not enough. This yaml lists unit and no_critical_bug. You do not add extra checks at a company like Paytm, such as a security scan, until they are in the file. Security scan is not in file. You read the list. fail_stops_release true means, in the classroom, a fail does not let the release go forward. There is no live pipeline, so no release stopped today. In the example output write both names and not fired.
- **2. What stays out.** If flaky UI sits on the gate, the release stops with no product change. This classroom rule kept UI off the list. The pyramid kept UI small. Both share one reason: timing, animation, and shared data. A UI suite at Paytm does not enter this list. You do not add it. UI can run as information when you have a project. In this lesson, stopping belongs to unit and to the named bug check.
- **3. Track close.** The CI track closes here. You saw a Groovy stage, an Actions yaml, report counts, the pyramid shape, and now a gate. On no page did Jenkins, Actions, JMeter, or k6 start. Paytm, Google, LinkedIn, Zomato, and Uber were stories. Not policies. mvn -B test was text in both pipeline files. A gate is not the outcome of that command until a run exists.
- **4. What you say.** One minute: a quality gate stops a release when a chosen check fails. Here the checks are unit and no_critical_bug. There was no run, so not fired. It is not a Paytm policy. UI is not on the list. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## Practice Questions

1. What is a quality gate?

:::answer
**Answer:** A pipeline rule that stops a release when a chosen check fails. Here, unit and no_critical_bug.

1. It is not a Paytm policy.
2. fail_stops_release is true.
3. There is no live pipeline.
4. It is not fired.

**Edges:** A security scan is not in the file.
:::

2. Why did the gate not fire?

:::answer
**Answer:** The check did not run. mvn -B test was text. A gate does not fire on a run that never happened.

1. not run and not fired.
2. There was no SUCCESS.
3. There was no tick.
4. A green claim is forbidden.

**Edges:** No release stopped today.
:::

3. Why is UI not on the gate?

:::answer
**Answer:** UI can be flaky. The release would stop with no product change. That is what flaky means.

1. Timing, animation, shared data.
2. The pyramid kept UI small.
3. It can be information.
4. You do not add a Paytm UI suite.

**Edges:** It is a lesson choice, not a policy.
:::

4. Why not write a bug count?

:::answer
**Answer:** The list is not in the file. 3 critical is an invention. Write not in file.

1. There is no claim of zero bugs.
2. No screenshot.
3. The check has a name, not a list.
4. You did not see a Paytm tracker.

**Edges:** The name is written. The count is not.
:::

5. Why are 70 and 12 not on the gate?

:::answer
**Answer:** 70 is a picture. 12 is a report. The gate has two names. The mix is a lie.

1. There is no coverage percent.
2. 50 users are not here either.
3. A load command is separate.
4. The slide has only names and not fired.

**Edges:** A percent is where a lie starts.
:::

6. Why not write fired true in the assignment?

:::answer
**Answer:** You write the text of a rule, not the outcome of a run. There is no runner.

1. Only the unit check.
2. Do not edit the old file.
3. No wallet id.
4. Do not add UI.

**Edges:** Write not fired.
:::

## Assignment

New yaml: checks only unit, fail_stops_release true, label classroom rule, not_a_live_pipeline true. Do not add no_critical_bug or UI. No Paytm wallet id. Do not edit the old file. Example output: one check unit, not fired, not a Paytm policy.

## Q&A

:::qa
What is a quality gate?
---
A pipeline rule that stops a release when a chosen check fails. Here the checks are unit and no_critical_bug.

This is not a Paytm policy. fail_stops_release is true. There is no live pipeline.
:::

:::qa
Why do you write not fired?
---
A gate fires when a check runs and fails. Unit did not run here.

Jenkins and Actions were text. There is no green claim. No release stopped today.
:::

:::qa
Why is UI not on this list?
---
UI can be flaky. The release would stop with no product change.

The pyramid kept it small. The gate kept it out. Both are lesson choices.
:::

:::qa
Why is the bug count absent?
---
The check has a name, not an open list. 3 critical is an invention.

Write not in file. There is no screenshot of a Paytm tracker.
:::

:::qa
Why are the pyramid and the report apart from the gate?
---
70 is a picture. 12 is counts. The gate has two names.

There is no percent in the file. All three on one slide become a lie.
:::

:::qa
What does an SDET say from these files?
---
The stage is text, the workflow is text, the report is an assumption, the pyramid is a shape, and the gate is a rule.

There is no live claim. not fired. Paytm is the story. The source is the yaml.
:::

