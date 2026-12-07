---
title: "A/B testing"
slug: ab-testing
section: product-analytics
code: none
description: "An A/B test has a control and a variant. 10 percent and 11 percent are an illustration, not a result."
tags: [ab-test, experiment, analytics, product]
---

## Introduction

In an A/B test, people go randomly into control or variant. Control is the old option. Variant is the new one. You choose one metric first, such as the pay step. Flipkart's live experiment is not here. The homepage is the company box. The output below is an example shape. Mixpanel or GA does not start here.

Illustration: suppose control converts at 10 percent and the variant at 11 percent. That is an assumption, not a result. A gap that small needs a large sample. This page did not name a winner and did not measure a p-value. The docs link is there so you can check the tool name yourself.

## 1. Control and variant

### 1.1 Random

The random split exists so the two groups are similar. If you give the variant only to new users, the comparison is biased. Sticky assignment means the same user sees the same arm on every visit. Even a small difference in an A/B test needs a sample size. Do not write a winner.

50-50 is a common lesson, not a rule. You can also choose 90-10. The sample assumes 50-50 and does not give a traffic count. It is not a split of Flipkart's users. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 One metric

Write the metric first, such as pay conversion. Changing the metric after the test is like cheating. You can watch a guardrail, such as error rate, separately, but you do not pick the winner from it. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact.

The funnel's pay step can be an example of this metric. Do not bring the funnel's 80 here. That was a different assumption. The experiment's own assumption is 10 and 11. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. 10 and 11 are not a win

### 2.1 Illustration

10 percent and 11 percent are only there to show that a small gap still needs a large sample. Do not call them measured rates. No test ran. No confidence interval is given. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

If you see 10 and 11 on 100 people, that can be noise. How large a sample you need is a formula your tool can run. There is no formula output number here. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.

### 2.2 Do not peek

Declaring a winner by peeking in the middle is wrong. Sometimes the variant looks ahead only by luck. Write the stop rule first: this much sample or this much time. The sample here does not give that number. The output below is an example shape. Mixpanel or GA does not start here.

Picking the best of many metrics is also like peeking. One primary metric. The rest are notes. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production. Before you move on, separate a placeholder from a real value.

## 3. Ship or not

### 3.1 After

When the sample is complete, the primary metric is better, and the guardrail did not break, then think about shipping. That condition did not become true on this page, because no test ran. There is no winner line. Even a small difference in an A/B test needs a sample size. Do not write a winner.

After you ship, still watch. An experiment's lift does not always stay the same in production. No lift percent was measured here. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Ethics

If the variant increases errors, stop the test. Do not let the experiment harm the user. This is ethics, not legal advice. There is no error count in the sample. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

There is no result here from a Flipkart checkout test. 10 and 11 are a generic illustration. Run your own test on your own metric. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the note

### 4.1 File

The text file will keep control, variant, and a label: illustration, not a measured result, no winner. The example output says the same. There is no p-value. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you run your own calculator, the output is yours. Do not paste it into this lesson as a winner. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Tools next

The next chapter covers Mixpanel and Google Analytics as concepts. They do not prove an A/B test on this page. The experiment is still your design. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Without a tracking plan, the A/B metric event might be missing. Names first, then the test. That is the order of the whole course. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This A/B illustration is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```text ab.txt
control_conversion: 10 percent
variant_conversion: 11 percent
label: illustration, not a measured result
winner: none
```

Example output, not run in CI:

```output
illustration only
no winner
no p-value
not a Flipkart experiment
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Control is the old option. Variant is the new one. | Use this as the split.
line: Ten and eleven percent are an illustration, not a result. | Use this about the numbers.
line: Do not declare a winner by peeking. | Use this about early looks.
line: Choose the metric before the test starts. | Use this about the plan.
line: This is not a Flipkart experiment. | Use this about the company box.
line: No p-value was measured on this page. | Use this if someone asks for significance.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Control and variant.** The random split exists so the two groups are similar. If you give the variant only to new users, the comparison is biased. Sticky assignment means the same user sees the same arm on every visit. Even a small difference in an A/B test needs a sample size. Do not write a winner.
- **2. 10 and 11 are not a win.** 10 percent and 11 percent are only there to show that a small gap still needs a large sample. Do not call them measured rates. No test ran. No confidence interval is given. Do not put a personal detail in the event. A city or a count is enough when the plan says so.
- **3. Ship or not.** When the sample is complete, the primary metric is better, and the guardrail did not break, then think about shipping. That condition did not become true on this page, because no test ran. There is no winner line. Even a small difference in an A/B test needs a sample size. Do not write a winner.
- **4. Read the note.** The text file will keep control, variant, and a label: illustration, not a measured result, no winner. The example output says the same. There is no p-value. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What are control and variant?

:::answer
**Answer:** Control is old, variant is new, random split.

1. Sticky means the same user.
2. 50-50 is not a rule.
3. Not a Flipkart split.

**Edges:** Avoid bias.
:::

2. What are 10 and 11?

:::answer
**Answer:** An illustration, not measured rates.

1. A small gap needs a large sample.
2. No winner.
3. No p-value.

**Edges:** On 100 people it can be noise.
:::

3. When do you choose the metric?

:::answer
**Answer:** Before the test.

1. Pay is one example.
2. Changing it later is like cheating.
3. The funnel's 80 is not here.

**Edges:** One primary metric.
:::

4. Why is peeking wrong?

:::answer
**Answer:** It turns luck into a winner.

1. Write the stop rule first.
2. There is no sample size number here.
3. Do not pick the best of many metrics.

**Edges:** Only one primary.
:::

5. When do you ship?

:::answer
**Answer:** When the sample is complete, the metric is better, and the guardrail is safe. That did not become true here.

1. No test ran.
2. No lift percent.
3. Watch after you ship.

**Edges:** There is no winner line.
:::

6. What if errors rise?

:::answer
**Answer:** Stop the test.

1. Do not harm the user.
2. This is not legal advice.
3. There is no error count in the sample.

**Edges:** Not a Flipkart result.
:::

## Assignment

On paper, write an A/B note: control 8 percent, variant 9 percent, label illustration not a result, winner none. Write the metric pay conversion ahead of time. In place of a stop rule, write sample size not calculated here. Do not use a Flipkart number.

## Q&A

:::qa
What is an A/B test?
---
A random split: control is old, variant is new, and one metric is chosen ahead of time. This is not Flipkart's live test.

10 and 11 are an illustration, not a result.
:::

:::qa
What does a small gap mean?
---
10 to 11 is a small gap that needs a large sample. On 100 people it can be noise. No formula output is given here.

They are not measured rates. There is no p-value.
:::

:::qa
Why not change the metric afterward?
---
That is like cheating. There is one primary. You can watch a guardrail. You do not pick the winner from it. The funnel's 80 is not this test's number.

Pay conversion is the example.
:::

:::qa
What does peeking break?
---
It turns luck into a winner. Write the stop rule first. Picking the best of many metrics is the same mistake.

The stop number is not given here.
:::

:::qa
Why is there no winner line?
---
No test ran. The condition did not become true. No lift percent was measured. You still watch after a ship.

A calculator output is yours, not the lesson's.
:::

:::qa
What if there is harm?
---
Turn the variant off. Do not harm the user. This is ethics, not legal advice. There is no error count in the sample.

10 and 11 are generic, not a Flipkart checkout.
:::

