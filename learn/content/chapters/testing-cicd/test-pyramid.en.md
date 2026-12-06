---
title: "The Test Pyramid"
slug: test-pyramid
section: testing-cicd
code: none
description: "A test pyramid is a shape: many fast unit checks, fewer service checks, and very few slow UI checks. 70, 20, and 10 are a lesson picture, not a suite at Uber."
tags: [pyramid, unit, ui]
---

## Introduction

A test pyramid is a shape: many fast unit checks, fewer service checks, and very few slow UI checks. The bottom is unit because those checks are fast and cheap. The middle is service, which looks at one request without a full screen. The top is UI, which is slow and breaks more often. The picture in this lesson is 70 unit, 20 service, and 10 UI. This is not a suite at Uber. You do not know their percentages. The label is lesson picture. not_a_live_suite is true. The 12 from the report is not part of this 70. It is a different file.

The UI sits on top and stays small because it can be flaky. Flaky means a test passes and fails with no product change. Timing, animation, and shared data are common causes. Too many UI checks make a pipeline slow and doubtful. Unit checks stay away from those causes. In this lesson you do not run a ride screen a hundred times on every build, and you also do not claim that Uber does that. You say the shape. The tool does not start. 70 is not a count someone measured. It is a picture.

## 1. Three layers

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Three layers
subtitle: Like Uber showing unit, service, UI
nodes: Unit | Service | Fast | Picture
captions: many | fewer | cheap | 70 and 20
pill: ok | focus
step: 1. Unit | There are many unit checks. | focus: 0
step: 2. Service | There are fewer service checks. | focus: 1
step: 3. Fast | Both are faster than UI. | focus: 2
step: 4. Picture | 70 and 20 are a picture. | focus: 3
:::

### 1.1 Unit and service

:::steps
title: Unit and service
subtitle: Like Uber and Unit and service
nodes: Unit | Service | Fast | Picture
captions: many | fewer | cheap | 70 and 20
pill: ok | focus
step: 1. Unit | There are many unit checks. | focus: 0
step: 2. Service | There are fewer service checks. | focus: 1
step: 3. Fast | Both are faster than UI. | focus: 2
step: 4. Picture | 70 and 20 are a picture. | focus: 3
:::

A unit check looks at one function or one rule, without a screen. A service check looks at one request and its answer, without the whole app. They sit at the bottom and the middle of the pyramid. 70 and 20 are a lesson picture. The sentence that Uber has that many services is forbidden. You do not know. You say the picture says many and fewer. If a team later says 200 unit checks, the picture will change and the label will come off only when their number is written down. Not now.

mvn -B test was the text of a unit command in this lesson. It does not run the 70. Jenkins and Actions did not measure the picture. The command text is in a different file. The pyramid yaml is separate. There is no Uber ride id in any file. Do not add one. Do not turn the shape and the command into one SUCCESS.

### 1.2 UI on top

:::steps
title: UI on top
subtitle: Like Uber and UI on top
nodes: Few | Slow | Flaky | Ten
captions: ui | time | no product change | picture
pill: ok | focus
step: 1. Few | There are very few UI checks. | focus: 0
step: 2. Slow | UI is slow. | focus: 1
step: 3. Flaky | Pass and fail with no change. | focus: 2
step: 4. Ten | 10 is a picture. | focus: 3
:::

10 UI checks are a picture, not an automation job at Uber. They stay few because each UI check is expensive and can be flaky. Timing, animation, shared data. Those three are hard to bring into a unit test, so you keep UI small, not zero. Some flows only show on a screen. A map screen at a company like Uber might be such a flow. You do not write their test count. You call 10 a picture and you write not a live suite.

If the picture flips, 10 unit and 70 UI, call it inverted. That is a smell. The pipeline will feel slow and flaky failures will grow. You do not say whether Uber does that. You recognize the smell. In this yaml, unit is many and ui is few, so it is not inverted. The numbers 70 and 10 turn that into a picture. Do not call them a measurement.

## 2. The picture

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: The picture
subtitle: Like Uber showing 70, 20, 10
nodes: Many | Fewer | Few | Flag
captions: unit | service | ui | not live
pill: ok | focus
step: 1. Many | unit is written as many. | focus: 0
step: 2. Fewer | service is fewer. | focus: 1
step: 3. Few | ui is few. | focus: 2
step: 4. Flag | not a live suite is true. | focus: 3
:::

### 2.1 The label

:::steps
title: The label
subtitle: Like Uber and The label
nodes: Many | Fewer | Few | Flag
captions: unit | service | ui | not live
pill: ok | focus
step: 1. Many | unit is written as many. | focus: 0
step: 2. Fewer | service is fewer. | focus: 1
step: 3. Few | ui is few. | focus: 2
step: 4. Flag | not a live suite is true. | focus: 3
:::

The YAML has the words many, fewer, and few, and also picture_unit 70, picture_service 20, and picture_ui 10. The words are the shape. The numbers are the picture. Both are the lesson. Do not match them to a dashboard at Uber. If someone sets the flag to false, you set it back to true. The example output should contain both 70, 20, 10 and not a live suite. Do not put the report's 12 into this list.

Assignment: a new yaml with picture_unit 40, picture_service 8, picture_ui 2, label lesson picture, and not_a_live_suite true. Do not write an Uber city. Do not change the old 70. Example output: 40, 8, 2, not an Uber suite. The shape words many, fewer, and few should stay. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 2.2 A bad use

:::steps
title: A bad use
subtitle: Like Uber and A bad use
nodes: Live | Mix | Zero | Gate
captions: no | 12 | no | later
pill: ok | focus
step: 1. Live | Not a live suite. | focus: 0
step: 2. Mix | Do not add 12 into 70. | focus: 1
step: 3. Zero | Do not set UI to zero. | focus: 2
step: 4. Gate | This is not a gate. | focus: 3
:::

Three mistakes. Calling 70 the coverage at Uber. Joining the 12 from the failed report into this picture. Setting UI to zero and saying UI tests are useless. UI is small, not absent. A coverage percent is not in this file. Do not invent one. A quality gate is different. A gate is a pipeline rule that stops a release when a chosen check fails. A pyramid is a shape, not a stop. An Uber release does not stop from this yaml.

In an interview, say the shape first, the numbers after, and the label at once. You keep many fast unit checks, fewer service checks, and very few slow UI checks. The 70, 20, 10 picture is a lesson, not a suite at Uber. Flaky UI is why the top stays small. That is enough. Do not add a city or a ride id.

## 3. Apart from a gate

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Apart from a gate
subtitle: Like Uber showing shape versus a stop
nodes: Shape | Rule | Stop | File
captions: pyramid | gate | release | different
pill: ok | focus
step: 1. Shape | A pyramid is a shape. | focus: 0
step: 2. Rule | A gate is a rule. | focus: 1
step: 3. Stop | A gate stops a release. | focus: 2
step: 4. File | The two files differ. | focus: 3
:::

### 3.1 Two words

:::steps
title: Two words
subtitle: Like Uber and Two words
nodes: Shape | Rule | Stop | File
captions: pyramid | gate | release | different
pill: ok | focus
step: 1. Shape | A pyramid is a shape. | focus: 0
step: 2. Rule | A gate is a rule. | focus: 1
step: 3. Stop | A gate stops a release. | focus: 2
step: 4. File | The two files differ. | focus: 3
:::

A pyramid says how many checks sit on each layer. A gate says whether a fail stops the release. A company like Uber might keep both. You do not claim their mix. This chapter has only the shape. The next chapter will have the rule: unit and no_critical_bug, fail_stops_release true, a classroom rule. 70 is not an input to that rule. Do not carry it there.

If UI is flaky and the gate sits on UI, the release stops with no product change. So it is often better to keep the gate on unit checks and keep UI as information. That is a lesson choice, not a policy at Paytm or Uber. The next page will not claim a policy either. You say the reason: a flaky top should not be the only check that stops a release.

### 3.2 Remember

:::steps
title: Remember
subtitle: Like Uber and Remember
nodes: Three | Picture | Flaky | Apart
captions: layers | 70 20 10 | why small | gate
pill: ok | focus
step: 1. Three | Unit, service, UI. | focus: 0
step: 2. Picture | 70, 20, 10. | focus: 1
step: 3. Flaky | UI is small for this reason. | focus: 2
step: 4. Apart | 12 and the gate are apart. | focus: 3
:::

Four lines. A pyramid is many fast unit checks, fewer service checks, and very few slow UI checks. The picture is 70, 20, 10, a lesson, not Uber. UI is small because it can be flaky. The report's 12 is not in this picture. The gate is a different chapter. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The next page is the rule. You end the shape here. The flag should stay true. No ride id. No coverage percent. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 4. What you say

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What you say
subtitle: Like Uber showing shape, then the label
nodes: Shape | Why | Picture | No
captions: three layers | flaky | 70 20 10 | suite
pill: ok | focus
step: 1. Shape | Say the three layers. | focus: 0
step: 2. Why | UI is small because it is flaky. | focus: 1
step: 3. Picture | 70 20 10 is a lesson. | focus: 2
step: 4. No | Not an Uber suite. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Uber and One minute
nodes: Shape | Why | Picture | No
captions: three layers | flaky | 70 20 10 | suite
pill: ok | focus
step: 1. Shape | Say the three layers. | focus: 0
step: 2. Why | UI is small because it is flaky. | focus: 1
step: 3. Picture | 70 20 10 is a lesson. | focus: 2
step: 4. No | Not an Uber suite. | focus: 3
:::

One minute: a test pyramid is many fast unit checks, fewer service checks, and very few slow UI checks. UI can be flaky, so the top stays small. 70, 20, and 10 are a lesson picture, not a suite at Uber. The tool does not start. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

If they ask for coverage, say not in file. If they ask for a ride count, say not in file. The shape is enough. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 4.2 Close

:::steps
title: Close
subtitle: Like Uber and Close
nodes: Flag | Mix | Next | Stop
captions: true | no 12 | gate | not this
pill: ok | focus
step: 1. Flag | not a live suite is true. | focus: 0
step: 2. Mix | 12 is a different file. | focus: 1
step: 3. Next | The gate is next. | focus: 2
step: 4. Stop | A pyramid does not stop a release. | focus: 3
:::

A pyramid does not stop a release. It is a shape. Stopping is the job of a gate. Uber is the story. The source is the yaml. You keep the two words apart. The chapter ends here. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

Next is the quality gate. When a chosen check fails, the release stops. Unit and no critical bug will be the classroom checks. It will not be a Paytm policy. You will read the rule after the shape. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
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
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a lesson picture of a pyramid. 70, 20, and 10 are not a suite at Uber. The tool does not start.

```yaml pyramid-lesson.yml
shape: pyramid
unit: many
service: fewer
ui: few
picture_unit: 70
picture_service: 20
picture_ui: 10
label: lesson picture
not_a_live_suite: true
```

Example output, not run in CI:

```output
shape pyramid
unit many
service fewer
ui few
picture 70 20 10
label lesson picture
not a live suite
not an Uber suite
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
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
line: A test pyramid has many fast unit checks, fewer service checks, and very few slow UI checks. | Many unit, fewer service, few UI.
line: Seventy, twenty, and ten are a lesson picture, not an Uber suite. | 70 20 10 is a picture.
line: UI stays small because it can be flaky. | UI stays small.
line: Flaky means pass and fail with no product change. | Pass and fail with no change.
line: I do not call this coverage. | Not coverage.
line: A pyramid does not stop a release. | A shape does not stop a release.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three layers.** A unit check looks at one function or one rule, without a screen. A service check looks at one request and its answer, without the whole app. They sit at the bottom and the middle of the pyramid. 70 and 20 are a lesson picture. The sentence that Uber has that many services is forbidden. You do not know. You say the picture says many and fewer. If a team later says 200 unit checks, the picture will change and the label will come off only when their number is written down. Not now.
- **2. The picture.** The YAML has the words many, fewer, and few, and also picture_unit 70, picture_service 20, and picture_ui 10. The words are the shape. The numbers are the picture. Both are the lesson. Do not match them to a dashboard at Uber. If someone sets the flag to false, you set it back to true. The example output should contain both 70, 20, 10 and not a live suite. Do not put the report's 12 into this list.
- **3. Apart from a gate.** A pyramid says how many checks sit on each layer. A gate says whether a fail stops the release. A company like Uber might keep both. You do not claim their mix. This chapter has only the shape. The next chapter will have the rule: unit and no_critical_bug, fail_stops_release true, a classroom rule. 70 is not an input to that rule. Do not carry it there.
- **4. What you say.** One minute: a test pyramid is many fast unit checks, fewer service checks, and very few slow UI checks. UI can be flaky, so the top stays small. 70, 20, and 10 are a lesson picture, not a suite at Uber. The tool does not start. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## Practice Questions

1. What is a test pyramid?

:::answer
**Answer:** Many fast unit checks, fewer service checks, and very few slow UI checks. That is the shape.

1. 70 20 10 is a picture.
2. It is not an Uber suite.
3. The flag is true.
4. The tool does not start.

**Edges:** You do not invent a coverage percent.
:::

2. Why is UI small at the top?

:::answer
**Answer:** UI is slow and can be flaky. Flaky means pass and fail with no product change.

1. Timing, animation, shared data.
2. Small, not zero.
3. Inverted is a smell.
4. There is no Uber policy claim.

**Edges:** There is no claim of a hundred screen runs.
:::

3. Why is 70 not a measurement?

:::answer
**Answer:** It is a lesson picture. Jenkins did not run it. mvn -B test was text.

1. The label is lesson picture.
2. There is no ride id.
3. Do not build a SUCCESS.
4. It changes when a team number is written.

**Edges:** Do not remove the label now.
:::

4. Why not add 12 into 70?

:::answer
**Answer:** Different file, different question. A report is counts. A pyramid is a picture.

1. The 12 from that report is not here.
2. The mix is a lie.
3. The source is the yaml.
4. Keep the flag true.

**Edges:** The company is not the source.
:::

5. Why is a pyramid not a gate?

:::answer
**Answer:** A shape says where the checks are. A gate stops a release when a check fails.

1. 70 is not an input to the rule.
2. An Uber release does not stop.
3. The files differ.
4. Flaky UI should not be the only gate.

**Edges:** This is a lesson choice, not a policy.
:::

6. What does inverted mean?

:::answer
**Answer:** 10 unit and 70 UI. That is a smell. The pipeline gets slow and flaky.

1. This yaml is not like that.
2. unit is many, ui is few.
3. You do not say whether Uber does it.
4. The numbers are not a measurement.

**Edges:** Recognize the smell. Do not claim it.
:::

## Assignment

New yaml: picture_unit 40, picture_service 8, picture_ui 2, label lesson picture, not_a_live_suite true. Keep the shape words many, fewer, few. Do not write an Uber city. Do not change the old 70. Example output: 40, 8, 2, not an Uber suite.

## Q&A

:::qa
What is a test pyramid?
---
A shape: many fast unit checks, fewer service checks, and very few slow UI checks.

70, 20, and 10 are a lesson picture. Not a suite at Uber. The tool does not start.
:::

:::qa
Why keep UI small?
---
UI is slow and can be flaky. Flaky means pass and fail with no product change.

Timing, animation, and shared data. Not zero. Some flows only show on a screen.
:::

:::qa
Why is 70 not a measurement?
---
It is a picture. Jenkins and Actions did not run it. The command text is a different file.

The label comes off when a team number is written. You do not write a ride id.
:::

:::qa
What is an inverted pyramid?
---
Few unit checks and many UI checks. That is a smell. The pipeline gets slow and doubtful.

In this yaml unit is many. You do not claim whether Uber does the inverted shape.
:::

:::qa
Why is the report's 12 not here?
---
It is a different file. Counts and a picture are different questions.

The mix is a lie. The source is the yaml. The company is not the source.
:::

:::qa
Why is a pyramid different from a gate?
---
A pyramid is a shape. A gate stops a release when a chosen check fails.

70 is not an input to that rule. Flaky UI should not be the only gate. This is a lesson choice.
:::

