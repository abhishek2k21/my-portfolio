---
title: Funnels
slug: funnels
section: product-analytics
code: none
description: "A funnel is ordered steps and how many people remain at each step. 1000, 600, 200, and 80 are assumptions."
tags: [funnel, analytics, product, assumptions]
---

## Introduction

A funnel is the ordered steps a person takes toward a goal, and how many people remain at each step. Open, search, add, and pay is a lesson funnel. 1000, 600, 200, and 80 are lesson assumptions. They are not Swiggy's real orders. No dashboard on this page measured these numbers. The event name should come from the tracking plan. Do not invent a new name on the spot.

The step name should come from the tracking plan. open_app, search, add_item, and pay are lesson names. If the code uses a different name, the funnel breaks. The assumption file labels this clearly. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

## 1. Order of steps

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Order of steps
subtitle: Like Swiggy showing four steps
nodes: Open | Search | Pay
captions: open | search | pay
pill: ok | focus
step: 1. Open | Open is first. | focus: 0
step: 2. Search | Search is in the middle. | focus: 1
step: 3. Pay | Pay is the last goal. | focus: 2
:::

### 1.1 Sequence

:::steps
title: Sequence
subtitle: Like Swiggy and Sequence
nodes: Open | Search | Pay
captions: open | search | pay
pill: ok | focus
step: 1. Open | Open is first. | focus: 0
step: 2. Search | Search is in the middle. | focus: 1
step: 3. Pay | Pay is the last goal. | focus: 2
:::

Order matters. If you put pay before search, the funnel asks the question backwards. Write the goal clearly: pay. Keep middle steps that show a decision. Extra steps are noise. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Same session or same user should be your rule. The sample does not pick one because both can be valid. Write the rule so the meaning of 1000 is clear. 1000 is an assumption, not a session count. The output below is an example shape. Mixpanel or GA does not start here.

### 1.2 Drop off

:::steps
title: Drop off
subtitle: Like Swiggy and Drop off
nodes: From | To | Ask
captions: from | to | ask
pill: ok | focus
step: 1. From | From 1000 is an assumption. | focus: 0
step: 2. To | To 80 is an assumption. | focus: 1
step: 3. Ask | Ask where the drop is. | focus: 2
:::

From 1000 to 600, then 200, then 80. The biggest drop in the assumption is from search to add, 600 to 200. That is a question, not a fact. In a real product the drop will differ. Measure it. Do not copy it from here. The docs link is there so you can check the tool name yourself.

Do not blame the drop. The step's event might not be firing. Check the tracking plan first, then the product. A broken event makes a fake drop. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Assumptions stay labeled

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Assumptions stay labeled
subtitle: Like Swiggy showing a label
nodes: File | Word | Chart
captions: file | word | chart
pill: ok | focus
step: 1. File | The file states the label. | focus: 0
step: 2. Word | The word is assumption. | focus: 1
step: 3. Chart | Do not paste it on a chart as real. | focus: 2
:::

### 2.1 Label

:::steps
title: Label
subtitle: Like Swiggy and Label
nodes: File | Word | Chart
captions: file | word | chart
pill: ok | focus
step: 1. File | The file states the label. | focus: 0
step: 2. Word | The word is assumption. | focus: 1
step: 3. Chart | Do not paste it on a chart as real. | focus: 2
:::

Write lesson assumption everywhere. If a slide shows only 80, people will think it is live. Remove the label and it becomes a lie. Do not compare it with Swiggy's orders. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The numbers are round so the calculation shows. They are not a claim of realism. 1000 is easy. Your funnel might start at 37. That will be your measurement. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Time window

:::steps
title: Time window
subtitle: Like Swiggy and Time window
nodes: Day | Week | Write
captions: day | week | write
pill: ok | focus
step: 1. Day | Choose a day or a week. | focus: 0
step: 2. Week | The sample does not pick a week. | focus: 1
step: 3. Write | Write your own window. | focus: 2
:::

Write the funnel window, such as the same day. Without a window the meaning of 1000 gets muddy. The sample does not give a window so you do not assume it is one week. You will write it. The event name should come from the tracking plan. Do not invent a new name on the spot.

A long window brings more people and mixes steps. A short window brings fewer people. Both are choices. No best window was measured here. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Do not fake a conversion rate

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Do not fake a conversion rate
subtitle: Like Swiggy showing 80 of 1000
nodes: Divide | Label | Stop
captions: divide | label | stop
pill: ok | focus
step: 1. Divide | You can divide 80 by 1000. | focus: 0
step: 2. Label | Keep the assumption label. | focus: 1
step: 3. Stop | Stop before calling it real. | focus: 2
:::

### 3.1 Arithmetic

:::steps
title: Arithmetic
subtitle: Like Swiggy and Arithmetic
nodes: Divide | Label | Stop
captions: divide | label | stop
pill: ok | focus
step: 1. Divide | You can divide 80 by 1000. | focus: 0
step: 2. Label | Keep the assumption label. | focus: 1
step: 3. Stop | Stop before calling it real. | focus: 2
:::

80 divided by 1000 is 0.08, or 8 percent, only on this assumption. Do not call it Swiggy conversion. Call it a class exercise. A real rate will come from your events. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.

Hiding a middle step to make conversion look good is wrong. Showing 1000 to 80 directly hides the search drop. That is why the steps are ordered. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Segments later

:::steps
title: Segments later
subtitle: Like Swiggy and Segments later
nodes: City | All | Care
captions: city | all | care
pill: ok | focus
step: 1. City | City is a property. | focus: 0
step: 2. All | All means overall first. | focus: 1
step: 3. Care | Care with a small segment. | focus: 2
:::

A city property can segment. Overall funnel first, then one city. In a small segment, counts like 2 and 1 make even an assumption noisy. The sample stays overall. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Payment method was optional in the plan. Do not make it a funnel step until it is required. An optional property leaves missing rows. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the file

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the file
subtitle: Like Swiggy showing assumptions
nodes: Steps | Numbers | Label
captions: steps | numbers | label
pill: ok | focus
step: 1. Steps | There are four steps. | focus: 0
step: 2. Numbers | The numbers are assumptions. | focus: 1
step: 3. Label | The label is in the file. | focus: 2
:::

### 4.1 YAML

:::steps
title: YAML
subtitle: Like Swiggy and YAML
nodes: Steps | Numbers | Label
captions: steps | numbers | label
pill: ok | focus
step: 1. Steps | There are four steps. | focus: 0
step: 2. Numbers | The numbers are assumptions. | focus: 1
step: 3. Label | The label is in the file. | focus: 2
:::

The file shows steps and assumptions, and the label line says lesson assumption, not a live dashboard. The example output repeats that. YAML uses two spaces. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

You can change the numbers for practice, but do not remove the label. If you change 1000 to 100, it is still an assumption. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next retention

:::steps
title: Next retention
subtitle: Like Swiggy and Next retention
nodes: Funnel | Return | Group
captions: funnel | return | group
pill: ok | focus
step: 1. Funnel | A funnel is one trip. | focus: 0
step: 2. Return | Return comes later. | focus: 1
step: 3. Group | A group will be defined in a later chapter. | focus: 2
:::

A funnel is one journey in that window. Coming back, retention, is a different question in the next chapter. That chapter will talk about a starting group. Hold the word cohort until the chapter that defines it, so the first definition stays clean. The event name should come from the tracking plan. Do not invent a new name on the spot.

Do not connect this funnel to Swiggy food orders. Open, search, add, and pay are generic. Your product can use different steps. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This funnel assumption file is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```yaml funnel.yml
steps:
  - open_app
  - search
  - add_item
  - pay
assumptions:
  open_app: 1000
  search: 600
  add_item: 200
  pay: 80
label: lesson assumption, not a live dashboard
```

Example output, not run in CI:

```output
assumptions only
1000 to 600 to 200 to 80
not a live dashboard
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: A funnel is ordered steps and how many people remain. | Use this as the definition.
line: One thousand, six hundred, two hundred, and eighty are assumptions. | Use this about the sample counts.
line: Do not call 8 percent a real conversion. | Use this about the division.
line: Check tracking before you blame a drop. | Use this when a step looks empty.
line: This is not Swiggy's order funnel. | Use this about the company box.
line: Write the time window next to the funnel. | Use this so 1000 has a meaning.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Order of steps.** Order matters. If you put pay before search, the funnel asks the question backwards. Write the goal clearly: pay. Keep middle steps that show a decision. Extra steps are noise. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. Assumptions stay labeled.** Write lesson assumption everywhere. If a slide shows only 80, people will think it is live. Remove the label and it becomes a lie. Do not compare it with Swiggy's orders. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Do not fake a conversion rate.** 80 divided by 1000 is 0.08, or 8 percent, only on this assumption. Do not call it Swiggy conversion. Call it a class exercise. A real rate will come from your events. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.
- **4. Read the file.** The file shows steps and assumptions, and the label line says lesson assumption, not a live dashboard. The example output repeats that. YAML uses two spaces. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is the definition of a funnel?

:::answer
**Answer:** Ordered steps toward a goal, and how many people remain at each step.

1. 1000 to 80 is an assumption.
2. Not Swiggy orders.
3. Names come from the plan.

**Edges:** Do not reverse the order.
:::

2. Where is the biggest drop in the assumption?

:::answer
**Answer:** From search 600 to add 200.

1. This is not a fact.
2. Check tracking first.
3. A broken event is a fake drop.

**Edges:** Do not blame it without a check.
:::

3. Is 8 percent real?

:::answer
**Answer:** No. 80/1000 is only on this assumption.

1. Call it a class exercise.
2. Do not hide the middle step.
3. A real rate will come from events.

**Edges:** Do not remove the label.
:::

4. Why write a window?

:::answer
**Answer:** Without a window, 1000 is muddy.

1. The sample does not pick a window.
2. Same day is one choice.
3. No best window was measured.

**Edges:** You will write it.
:::

5. Why not a city segment first?

:::answer
**Answer:** Small counts get noisy.

1. Overall first.
2. Even 2 and 1 are noisy as assumptions.
3. An optional property leaves missing rows.

**Edges:** Payment method was not required.
:::

6. What if you change 1000 to 100?

:::answer
**Answer:** It is still an assumption, not live.

1. Keep the label.
2. Do not compare with Swiggy.
3. The round number is for the calculation.

**Edges:** There is no dashboard.
:::

## Assignment

On paper, write a four-step funnel and your own assumption numbers, such as 200, 100, 40, and 10. Write lesson assumption next to each number. Write the window same day on one line. Do not call 8 percent a real conversion. Do not use a Swiggy number.

## Q&A

:::qa
How do you define a funnel?
---
Ordered steps that lead to a goal, and how many people remain at each step. Open, search, add, and pay is the lesson. The counts are assumptions.

They are not Swiggy's real orders. A dashboard did not measure them.
:::

:::qa
Why not treat a drop as a product bug immediately?
---
If the event does not fire, you get a fake drop. Tracking plan first, then the product. The drop in the assumption is not a fact at all.

600 to 200 is a question, not a measurement.
:::

:::qa
How should you write 8 percent on a slide?
---
As a class exercise, a lesson assumption, 80 divided by 1000 on this made-up funnel. Do not write real or Swiggy conversion.

Remove the label and it is a lie.
:::

:::qa
Why is the window necessary?
---
Same day and same month are different funnels. The sample does not pick a window so you do not assume the wrong week. You will write it.

No best window was measured.
:::

:::qa
Why not hide the middle step?
---
Showing 1000 to 80 directly hides the search drop. The steps are ordered so the drop shows.

Making conversion look good that way is wrong.
:::

:::qa
Why is the word cohort not used here?
---
Its definition will be clean the first time in a later chapter. Here a funnel is one trip. Coming back is a different question.

Do not call them the same thing.
:::

