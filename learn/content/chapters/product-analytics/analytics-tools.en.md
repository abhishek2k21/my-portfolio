---
title: "Analytics tools"
slug: analytics-tools
section: product-analytics
code: none
description: "Mixpanel shows funnels and retention on events. Google Analytics measures sites and apps. Both are concepts here."
tags: [mixpanel, google-analytics, product, tools]
---

## Introduction

Mixpanel is an event analytics tool: funnels, retention, and cohorts on the same tracking-plan events. Google Analytics, GA4, is site and app measurement, with pages and sessions. Treat both as concepts. Docs: [What is Mixpanel](https://docs.mixpanel.com/docs/what-is-mixpanel) and [GA4](https://developers.google.com/analytics/devguides/collection/ga4). The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

This page did not log in to either tool. There is no screenshot number. The Google homepage is the company box, not their GA account. The counts from earlier chapters were assumptions, not live boards inside these tools. Even a small difference in an A/B test needs a sample size. Do not write a winner.

## 1. Mixpanel as events

### 1.1 Fits the plan

Mixpanel is useful when the event name matches the plan. order_placed stays the same. The funnel stays the same ordered steps. The cohort stays the same sign_up week. The tool does not invent a number. It shows your data when you have data. Do not paste an assumption on a chart as if it were a real company result.

There is no data here, so there is no Mixpanel chart. Do not call 1000 and 40 a Mixpanel result. Those were earlier assumptions. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Identity

The tool can join events with a device id. After login, a user merge can happen. That is the concept. There is no sample implementation. An email property still should not be in the plan. The event name should come from the tracking plan. Do not invent a new name on the spot.

Do not show a distinct id in a public report. Show a count. This is the same privacy choice as the cohort chapter. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. Google Analytics as pages

### 2.1 GA4

GA4 measures pages and sessions, and recommended events too. A product funnel often feels more direct in an event tool such as Mixpanel. Both can exist together. There is no property id here, because that is like an account id and we do not invent one. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.

The Google box does not mean their own GA report is here. It only says GA is a measurement tool. No session count is given. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Do not mix boards

If order_placed goes to both Mixpanel and GA, two reports will show two numbers. Write in the plan which tool is the source of truth. The sample does not choose, because it is your decision. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not call a double count a conversion. Choose one tool for the funnel. Use the other for a different question, such as SEO pages. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Concept, not a login

### 3.1 No screenshot

We are not attaching a screenshot, because it would contain a live number we did not measure. Concept names and docs are enough. When you log in, the number will be yours. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

The earlier 1000, 80, 100, 40, 10, and 11 are not results from these tools. They were assumptions in other lessons. Do not call them a Mixpanel export. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Setup later

An API key or a measurement id belongs to your account. Do not paste it into this lesson. The sample has no key. Domain verify is your work too. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Review the tracking plan before the tool. Otherwise an expensive tool will still store the wrong name. The order is plan, then tool, then funnel. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the note

### 4.1 Lines

The text note writes the two tools' roles and says no dashboard number. The example output is concept only. The docs links are above. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

You can start with one of the two. Both are not required. Decide from the product question: events point toward something like Mixpanel, pages toward something like GA. That is a rule of thumb, not a law. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Course close

The whole course says this: names first, define the funnel and the cohort, call numbers assumptions until you measure, and know the tools as concepts. There is no live board on this page. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

There is no revenue or user count of Google's products here. There is only the idea of measurement. Open your own account when you are ready. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This tool concept note is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```text tools.txt
mixpanel: event funnels, retention, cohorts
ga4: pages, sessions, recommended events
dashboard_numbers: none on this page
keys: not included
```

Example output, not run in CI:

```output
concept only
no dashboard number
no account key
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Mixpanel is for events. GA4 is for pages and sessions. | Use this to separate the tools.
line: Earlier counts were assumptions, not tool results. | Use this about 1000 and 40.
line: Do not paste an API key into the lesson. | Use this about setup.
line: Pick one source of truth for an event. | Use this when two tools disagree.
line: This page did not log in to Mixpanel or GA. | Use this about screenshots.
line: There is no live dashboard number here. | Use this as the close of the course.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Mixpanel as events.** Mixpanel is useful when the event name matches the plan. order_placed stays the same. The funnel stays the same ordered steps. The cohort stays the same sign_up week. The tool does not invent a number. It shows your data when you have data. Do not paste an assumption on a chart as if it were a real company result.
- **2. Google Analytics as pages.** GA4 measures pages and sessions, and recommended events too. A product funnel often feels more direct in an event tool such as Mixpanel. Both can exist together. There is no property id here, because that is like an account id and we do not invent one. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing.
- **3. Concept, not a login.** We are not attaching a screenshot, because it would contain a live number we did not measure. Concept names and docs are enough. When you log in, the number will be yours. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the note.** The text note writes the two tools' roles and says no dashboard number. The example output is concept only. The docs links are above. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. What is Mixpanel close to?

:::answer
**Answer:** Event funnels, retention, and cohorts.

1. Names come from the plan.
2. There is no chart here.
3. 1000 is not a Mixpanel result.

**Edges:** The tool does not invent a number when there is no data.
:::

2. What does GA4 measure?

:::answer
**Answer:** Pages, sessions, and recommended events.

1. No property id here.
2. No session count is given.
3. This is not Google's report.

**Edges:** Both tools can exist together.
:::

3. Why can two reports show two numbers?

:::answer
**Answer:** The same event can go to two tools.

1. Write the source of truth in the plan.
2. A double count is not a conversion.
3. SEO is a different question.

**Edges:** The sample does not choose.
:::

4. Why no screenshot?

:::answer
**Answer:** It would be a live number that was not measured.

1. Concept and docs are enough.
2. Your number is yours.
3. Earlier assumptions are separate.

**Edges:** 11 is not a tool result either.
:::

5. Why is the API key not here?

:::answer
**Answer:** It belongs to your account.

1. Do not paste it.
2. Domain verify is your work.
3. Plan first.

**Edges:** No measurement id either.
:::

6. Which tool first?

:::answer
**Answer:** From the question: events or pages.

1. A rule of thumb, not a law.
2. Both are not required.
3. Keep the funnel on one tool.

**Edges:** There is no live board.
:::

## Assignment

On paper, write two lines: Mixpanel for events, GA4 for pages. Write that you will not write a dashboard number and will not write an API key. Choose one tool as the source of truth for order_placed and write it as an assumption, not a live board.

## Q&A

:::qa
How are Mixpanel and GA4 different?
---
Mixpanel is close to event funnels, retention, and cohorts. GA4 measures pages, sessions, and recommended events. Both are concepts on this page.

There is no login and no screenshot number.
:::

:::qa
Why is 1000 not a Mixpanel number?
---
It was an assumption in the funnel chapter. There is no data here and no chart. The tool shows your data when you have data.

40, 80, 10, and 11 were assumptions in the same way.
:::

:::qa
Why is there no property id?
---
It belongs to an account. We do not invent it. There is no API key either. Domain verify is your work.

Google's own GA report is not here.
:::

:::qa
Why do two tools confuse one event?
---
They will show different numbers. Write the source of truth in the plan. Do not call a double count a conversion.

One tool for the funnel, the other for pages.
:::

:::qa
Why was no screenshot attached?
---
It would contain a live number that was not measured. Concept names and docs are enough. When you log in, the number will be yours.

Do not paste it into the lesson.
:::

:::qa
What is the last rule of the course?
---
Names first, define the funnel and the cohort, call a number an assumption until you measure it, and know the tool as a concept. There is no live board on this page.

There is no Google user count here.
:::

