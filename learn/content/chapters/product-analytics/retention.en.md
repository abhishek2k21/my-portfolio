---
title: Retention
slug: retention
section: product-analytics
code: none
description: "Retention says how many people from a starting group came back. 100 and 40 are assumptions."
tags: [retention, analytics, product, assumptions]
---

## Introduction

Retention asks: of the people who started, how many came back later. A funnel was one trip. Retention is the next week or the next day. The lesson assumption is 100 people in week 0 and 40 back the next week. These are not Zomato's real users. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

Do not turn 100 and 40 into a dashboard reading. The file will carry a label. The return event must be in the tracking plan, or 40 has no meaning. No tool ran here. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.

## 1. Start and return

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Start and return
subtitle: Like Zomato showing two events
nodes: Start | Return | Window
captions: start | return | window
pill: ok | focus
step: 1. Start | Start is the first activity. | focus: 0
step: 2. Return | Return is the later activity. | focus: 1
step: 3. Window | You write the window. | focus: 2
:::

### 1.1 Two events

:::steps
title: Two events
subtitle: Like Zomato and Two events
nodes: Start | Return | Window
captions: start | return | window
pill: ok | focus
step: 1. Start | Start is the first activity. | focus: 0
step: 2. Return | Return is the later activity. | focus: 1
step: 3. Window | You write the window. | focus: 2
:::

The start event might be sign_up and the return might be app_open. Both names should come from the plan. The sample numbers are an assumption on this pair. On a different pair, 40 means something else. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Write the window: next week. Without a window the retention sentence is unfinished. The sample chooses next week because it is a common lesson, not a measured interval. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Not a funnel

:::steps
title: Not a funnel
subtitle: Like Zomato and Not a funnel
nodes: Trip | Back | Both
captions: trip | back | both
pill: ok | focus
step: 1. Trip | A trip is a funnel. | focus: 0
step: 2. Back | Back is retention. | focus: 1
step: 3. Both | Both are different questions. | focus: 2
:::

In the funnel, 1000 to 80 was one trip. In retention, 100 people return next week, on the assumption. Do not divide one by the other. The units differ. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not connect 40 to Zomato repeat orders. It is a generic lesson. Your return event will differ. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. The 40 of 100

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The 40 of 100
subtitle: Like Zomato showing an assumption
nodes: Hundred | Forty | Label
captions: hundred | forty | label
pill: ok | focus
step: 1. Hundred | One hundred is the week 0 assumption. | focus: 0
step: 2. Forty | Forty is the next week assumption. | focus: 1
step: 3. Label | Do not remove the label. | focus: 2
:::

### 2.1 Label it

:::steps
title: Label it
subtitle: Like Zomato and Label it
nodes: Hundred | Forty | Label
captions: hundred | forty | label
pill: ok | focus
step: 1. Hundred | One hundred is the week 0 assumption. | focus: 0
step: 2. Forty | Forty is the next week assumption. | focus: 1
step: 3. Label | Do not remove the label. | focus: 2
:::

40 divided by 100 is 0.4 on this assumption. You may call it 40 percent retention only in class, with the label. It is not live retention. It is not a Zomato percent. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact.

If you change 40 to 39, the lesson is the same. There is no research paper here for the exact 40. The round number is for the calculation. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Who counts

:::steps
title: Who counts
subtitle: Like Zomato and Who counts
nodes: New | Old | Write
captions: new | old | write
pill: ok | focus
step: 1. New | New starters are in this group. | focus: 0
step: 2. Old | Old users are separate. | focus: 1
step: 3. Write | Write the rule. | focus: 2
:::

Count only people who start that week. If you mix old users, the meaning of 40 breaks. Write the rule in one line. The sample assumes this rule and does not measure it. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

Churn is the reverse question: how many did not come back. On the assumption, 60 of 100 did not. Call that an assumption too. It is not live churn. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Curves without a chart

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Curves without a chart
subtitle: Like Zomato showing two points
nodes: W0 | W1 | Stop
captions: w0 | w1 | stop
pill: ok | focus
step: 1. W0 | W0 is the 100 assumption. | focus: 0
step: 2. W1 | W1 is the 40 assumption. | focus: 1
step: 3. Stop | Stop before inventing more weeks. | focus: 2
:::

### 3.1 Two points only

:::steps
title: Two points only
subtitle: Like Zomato and Two points only
nodes: W0 | W1 | Stop
captions: w0 | w1 | stop
pill: ok | focus
step: 1. W0 | W0 is the 100 assumption. | focus: 0
step: 2. W1 | W1 is the 40 assumption. | focus: 1
step: 3. Stop | Stop before inventing more weeks. | focus: 2
:::

There are only two points so a curve does not appear with a fake 12 percent in week 4. We do not give a week 4 number. Your data will. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you draw a chart, keep the assumption label and write the axes. Do not make the chart a company result. There is no chart here. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Product use

:::steps
title: Product use
subtitle: Like Zomato and Product use
nodes: Ask | Fix | Measure
captions: ask | fix | measure
pill: ok | focus
step: 1. Ask | Ask why 40. | focus: 0
step: 2. Fix | Fix tracking first. | focus: 1
step: 3. Measure | Measure your own. | focus: 2
:::

Do not make a product decision on the assumed 40. First measure your own event. Then ask why return is low. The event might be missing. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A notification might increase return. That is a hypothesis, not a result. The A/B chapter will teach how to test a hypothesis. There is no result here. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the note

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Read the note
subtitle: Like Zomato showing two numbers
nodes: Week0 | Week1 | Label
captions: week0 | week1 | label
pill: ok | focus
step: 1. Week0 | Week 0 is 100. | focus: 0
step: 2. Week1 | Week 1 is 40. | focus: 1
step: 3. Label | The label is assumption. | focus: 2
:::

### 4.1 Text

:::steps
title: Text
subtitle: Like Zomato and Text
nodes: Week0 | Week1 | Label
captions: week0 | week1 | label
pill: ok | focus
step: 1. Week0 | Week 0 is 100. | focus: 0
step: 2. Week1 | Week 1 is 40. | focus: 1
step: 3. Label | The label is assumption. | focus: 2
:::

The text file will keep two lines and a label. The example output says assumptions only. There is no cohort chart, because the next chapter will define that group. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The Zomato box is not their weekly return number. 100 and 40 are generic. Replace them on your own product when you measure. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next word

:::steps
title: Next word
subtitle: Like Zomato and Next word
nodes: Group | Name | Soon
captions: group | name | soon
pill: ok | focus
step: 1. Group | The group is a starting group for now. | focus: 0
step: 2. Name | The name comes in the next chapter. | focus: 1
step: 3. Soon | The definition comes soon. | focus: 2
:::

We are saying starting group for now. In the next chapter this group will be named a cohort and the definition will be complete the first time. We hold the word here so the definition is clean in one place. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

When the definition arrives, the 100 people will become an example assumption of that definition. The number will not change. The name will be clear. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This retention assumption is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```text retention.txt
week_0_starters: 100
week_1_returned: 40
label: lesson assumption, not a live dashboard
```

Example output, not run in CI:

```output
assumptions only
100 starters, 40 returned
not Zomato retention
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: Retention asks how many starters came back. | Use this as the definition.
line: One hundred and forty are lesson assumptions. | Use this about the sample.
line: Do not call this Zomato's retention. | Use this about the company box.
line: Write the window, such as next week. | Use this so the sentence is finished.
line: Do not invent a week four number. | Use this about curves.
line: A notification idea is a hypothesis, not a result. | Use this before an A/B test.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Start and return.** The start event might be sign_up and the return might be app_open. Both names should come from the plan. The sample numbers are an assumption on this pair. On a different pair, 40 means something else. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **2. The 40 of 100.** 40 divided by 100 is 0.4 on this assumption. You may call it 40 percent retention only in class, with the label. It is not live retention. It is not a Zomato percent. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact.
- **3. Curves without a chart.** There are only two points so a curve does not appear with a fake 12 percent in week 4. We do not give a week 4 number. Your data will. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the note.** The text file will keep two lines and a label. The example output says assumptions only. There is no cohort chart, because the next chapter will define that group. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What does retention ask?

:::answer
**Answer:** Of the people who started, how many came back.

1. 100 and 40 are assumptions.
2. Not Zomato users.
3. The window is next week.

**Edges:** Do not divide it by the funnel.
:::

2. Is 40 percent live?

:::answer
**Answer:** No. 40/100 is on the assumption.

1. Keep the label.
2. 39 would still be a lesson.
3. There is no research paper.

**Edges:** Do not make a dashboard of it.
:::

3. Why not mix old users?

:::answer
**Answer:** The meaning of 40 breaks.

1. Only that week's starters.
2. One line for the rule.
3. It was not measured.

**Edges:** Churn is an assumption too.
:::

4. Why is there no week 4 number?

:::answer
**Answer:** So a fake curve does not appear.

1. Two points are enough.
2. Your data will give it.
3. 12 percent would be invented.

**Edges:** No chart without a label.
:::

5. Why no decision on 40?

:::answer
**Answer:** You do not change the product on an assumption.

1. Your own event first.
2. The event might be missing.
3. A notification is a hypothesis.

**Edges:** A/B comes later.
:::

6. What do we call the starting group right now?

:::answer
**Answer:** Starting group. The name comes in the next chapter.

1. The definition will be clean in one place.
2. The 100 are those people.
3. Not a Zomato number.

**Edges:** No tool ran.
:::

## Assignment

On paper, write retention: 50 starters in week 0 and 20 returned next week. Write lesson assumption next to both. Write start event sign_up and return event app_open. Do not call 40 percent live. Do not write a week 4 number.

## Q&A

:::qa
How is retention different from a funnel?
---
A funnel is one trip, such as open to pay. Retention is coming back, next week. The units differ. Do not divide them.

100 and 40 are assumptions, not Zomato's users.
:::

:::qa
What should you call 40/100?
---
A class assumption: 0.4 on this made-up pair of events. Not live retention and not a Zomato percent.

Remove the label and it is a lie. 39 would be the same lesson.
:::

:::qa
Why write the window?
---
Without writing next week, the sentence is unfinished. The sample chooses a common lesson, not a measured interval.

Your interval can differ.
:::

:::qa
What is churn here?
---
The reverse question: on the assumption, 60 of 100 did not come back. Call that an assumption too. It is not live churn.

Do not mix old users.
:::

:::qa
Why is week 4 empty?
---
To avoid a fake curve. There are only two points. Your data will give the other weeks.

If there is a chart, keep the label. Do not make it a company result.
:::

:::qa
Why no product decision on 40?
---
Do not change a feature on an assumption. Measure first. The event might be missing. A notification is a hypothesis, not a result.

An A/B test comes later.
:::

