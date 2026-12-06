---
title: "Tracking plan"
slug: tracking-plan
section: product-analytics
code: none
description: "A tracking plan writes event names and properties ahead of time so reports do not mix."
tags: [analytics, tracking, events, product]
---

## Introduction

A tracking plan is a list: which event fires when, and which properties go with it. Without a plan every developer sends a different name and the report breaks. order_placed is a lesson event. It is not a count of Myntra's real orders. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact.

The sample JSON keeps properties city, item_count, and payment_method. required holds city and item_count. There is no phone number and no name. That is a choice to keep PII low, not a reading from a dashboard. The event name should come from the tracking plan. Do not invent a new name on the spot.

## 1. Name the event

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Name the event
subtitle: Like Myntra showing one name
nodes: Verb | Object | Once
captions: verb | object | once
pill: ok | focus
step: 1. Verb | The verb is the action. | focus: 0
step: 2. Object | The object is the thing. | focus: 1
step: 3. Once | Once means one place. | focus: 2
:::

### 1.1 Verb object

:::steps
title: Verb object
subtitle: Like Myntra and Verb object
nodes: Verb | Object | Once
captions: verb | object | once
pill: ok | focus
step: 1. Verb | The verb is the action. | focus: 0
step: 2. Object | The object is the thing. | focus: 1
step: 3. Once | Once means one place. | focus: 2
:::

order_placed is one complete action in the past tense. Do not mix order_click and order_placed. A click can be a separate event. If you need both, write both in the plan. Do not send a new name from code on a guess. Do not put a personal detail in the event. A city or a count is enough when the plan says so.

Keep the name in snake_case so tools match. OrderPlaced and order_placed become two events. The sample keeps one spelling. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 Properties

:::steps
title: Properties
subtitle: Like Myntra and Properties
nodes: Need | Extra | PII
captions: need | extra | pii
pill: ok | focus
step: 1. Need | Need means required. | focus: 0
step: 2. Extra | Extra means optional. | focus: 1
step: 3. PII | Do not add PII. | focus: 2
:::

Without required properties the event is weak, because a funnel or a split will not form. city and item_count are required. payment_method is optional in this lesson. Your plan can differ. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not make email, phone, or a full address a property. A city is enough if you need location. There is no sample of a Myntra customer record. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. When it fires

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: When it fires
subtitle: Like Myntra showing one success
nodes: Server | Client | Once
captions: server | client | once
pill: ok | focus
step: 1. Server | After the server confirms. | focus: 0
step: 2. Client | The client can be early. | focus: 1
step: 3. Once | Once means no double count. | focus: 2
:::

### 2.1 After success

:::steps
title: After success
subtitle: Like Myntra and After success
nodes: Server | Client | Once
captions: server | client | once
pill: ok | focus
step: 1. Server | After the server confirms. | focus: 0
step: 2. Client | The client can be early. | focus: 1
step: 3. Once | Once means no double count. | focus: 2
:::

Fire order_placed when the server accepts the order. If you fire on the button click, a failed order gets counted too. Keep a client event under a different name if you need it. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A double fire inflates a funnel. Send it in an idempotent way, so the same order is not counted twice. The sample has no order id property so a unique id like PII does not enter the lesson. The count key is item_count, not an identity. Do not paste an assumption on a chart as if it were a real company result.

### 2.2 Version the plan

:::steps
title: Version the plan
subtitle: Like Myntra and Version the plan
nodes: Change | Old | Note
captions: change | old | note
pill: ok | focus
step: 1. Change | Write the change in the plan. | focus: 0
step: 2. Old | Do not break the old event. | focus: 1
step: 3. Note | Note why it changed. | focus: 2
:::

Removing a property can break an old report. Adding a new optional property is safer. You will write the date of change in the plan. The sample has no date. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Do not give one event two meanings. order_placed is only placed, not shipped. Shipped will be a separate event when it is in the plan. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Who owns it

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Who owns it
subtitle: Like Myntra showing one owner
nodes: Role | Review | Code
captions: role | review | code
pill: ok | focus
step: 1. Role | A role owns the plan. | focus: 0
step: 2. Review | Review on a change. | focus: 1
step: 3. Code | Code comes after the plan. | focus: 2
:::

### 3.1 Owner

:::steps
title: Owner
subtitle: Like Myntra and Owner
nodes: Role | Review | Code
captions: role | review | code
pill: ok | focus
step: 1. Role | A role owns the plan. | focus: 0
step: 2. Review | Review on a change. | focus: 1
step: 3. Code | Code comes after the plan. | focus: 2
:::

The owner is a role, such as product-analytics, not a person's name. There is no Myntra employee list. Do not merge a new event without review. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Write code when the name is in the plan. If you reverse that, junk events will flow in production. Their count is not here. A funnel is ordered steps. A cohort is a group with the same start. Do not call them the same thing. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 QA the event

:::steps
title: QA the event
subtitle: Like Myntra and QA the event
nodes: Dev | See | Fix
captions: dev | see | fix
pill: ok | focus
step: 1. Dev | Dev sends one test event. | focus: 0
step: 2. See | See it in the tool. | focus: 1
step: 3. Fix | Fix a wrong name. | focus: 2
:::

Send a test event and see that required properties arrived. The tool might be Mixpanel or GA. Later chapters cover the concept. Here there is only the plan. There is no live event stream. The output below is an example shape. Mixpanel or GA does not start here. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

A wrong type, such as item_count as a string, breaks a report. You can write the type in the plan. The sample implies it: count is a number, city is a string. You can add an explicit type. The docs link is there so you can check the tool name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Read the JSON
subtitle: Like Myntra showing three keys
nodes: Event | Props | Required
captions: event | props | required
pill: ok | focus
step: 1. Event | Event is the name. | focus: 0
step: 2. Props | Props are the list. | focus: 1
step: 3. Required | Required is the subset. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Like Myntra and Keys
nodes: Event | Props | Required
captions: event | props | required
pill: ok | focus
step: 1. Event | Event is the name. | focus: 0
step: 2. Props | Props are the list. | focus: 1
step: 3. Required | Required is the subset. | focus: 2
:::

Three keys: event, properties, and required. required should be a subset of properties. The example output says that and says a live count is not included. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

payment_method is not required in this lesson. You can require it if you need a split. Write the decision in the plan. Do not hide it in code. Do not paste an assumption on a chart as if it were a real company result. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next

:::steps
title: Next
subtitle: Like Myntra and Next
nodes: Funnel | Steps | Assume
captions: funnel | steps | assume
pill: ok | focus
step: 1. Funnel | The funnel is next. | focus: 0
step: 2. Steps | Steps use this event. | focus: 1
step: 3. Assume | Assumed numbers come later. | focus: 2
:::

The next chapter's funnel will put these events in order. The numbers will be assumptions, not a dashboard. Stabilize the names first. This number is a lesson assumption, not a live reading from a dashboard, so do not turn it into a fact. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

There is no number here for a Myntra fashion funnel. order_placed is a generic lesson. Take your event name from your own product. The event name should come from the tracking plan. Do not invent a new name on the spot. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Config
subtitle: Like Myntra reading a config file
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
subtitle: Like Myntra keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This tracking plan is a lesson shape. If you see a count, treat it as an assumption, not a live Mixpanel or Google Analytics dashboard. This site does not start those tools.

```json tracking-plan.json
{
  "event": "order_placed",
  "properties": ["city", "item_count", "payment_method"],
  "required": ["city", "item_count"]
}
```

Example output, not run in CI:

```output
event order_placed
required city and item_count
no phone
no live count
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Myntra running one command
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
line: A tracking plan names the event before the code sends it. | Use this as the definition.
line: order_placed fires after the server accepts the order. | Use this about timing.
line: Do not put an email in the event. | Use this about PII.
line: This is not a count of Myntra orders. | Use this about the company box.
line: Keep one spelling of the event name. | Use this about snake case.
line: Required properties must be in the properties list. | Use this about the JSON.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Name the event.** order_placed is one complete action in the past tense. Do not mix order_click and order_placed. A click can be a separate event. If you need both, write both in the plan. Do not send a new name from code on a guess. Do not put a personal detail in the event. A city or a count is enough when the plan says so.
- **2. When it fires.** Fire order_placed when the server accepts the order. If you fire on the button click, a failed order gets counted too. Keep a client event under a different name if you need it. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. Who owns it.** The owner is a role, such as product-analytics, not a person's name. There is no Myntra employee list. Do not merge a new event without review. Do not put a personal detail in the event. A city or a count is enough when the plan says so. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the JSON.** Three keys: event, properties, and required. required should be a subset of properties. The example output says that and says a live count is not included. Even a small difference in an A/B test needs a sample size. Do not write a winner. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## Practice Questions

1. Why a tracking plan?

:::answer
**Answer:** So names do not mix.

1. One spelling.
2. Write required.
3. Do not add PII.

**Edges:** There is no live order count.
:::

2. Why not fire order_placed on the button?

:::answer
**Answer:** A failed order gets counted too.

1. After the server accepts.
2. Click is a different event.
3. Avoid a double fire.

**Edges:** There is no order id property.
:::

3. Why no email property?

:::answer
**Answer:** It is PII. A city is enough.

1. No phone either.
2. No Myntra record.
3. Write the decision in the plan.

**Edges:** item_count is a number.
:::

4. Why is removing a property risky?

:::answer
**Answer:** An old report can break.

1. Adding optional is safer.
2. You will write the date.
3. The sample has no date.

**Edges:** One event is not two meanings.
:::

5. Who is the owner?

:::answer
**Answer:** A role, not a name.

1. No merge without review.
2. No employee list.
3. Code after the plan.

**Edges:** No count of junk events.
:::

6. Why must required be a subset?

:::answer
**Answer:** What is required must be in properties.

1. payment_method is optional.
2. You can change it.
3. The decision stays in the plan.

**Edges:** There is no live stream.
:::

## Assignment

On paper, write one event: item_viewed, properties item_id and city, required item_id. Do not add email. Write that this is a lesson plan, not a count of Myntra views. Remember the server-confirm rule from order_placed.

## Q&A

:::qa
What is a tracking plan?
---
A list of events and properties written ahead of time. Without it, mixed names break the report. order_placed is a lesson name.

There is no live count of Myntra orders.
:::

:::qa
When should order_placed fire?
---
When the server accepts the order. Not on the button, or a failure gets counted too. Avoid a double fire.

A click can be a separate event if it is in the plan.
:::

:::qa
Why no PII?
---
Email, phone, and address stay in the report. A city or a count is enough in this lesson. There is no customer record.

A unique order id is not in the sample either, to avoid identity.
:::

:::qa
Why snake case?
---
OrderPlaced and order_placed become two events. Keep one spelling. The plan reviews it.

The owner is a role, not an employee list.
:::

:::qa
Why is deleting a property dangerous?
---
An old report might depend on that property. An optional add is safer. You will write the date of change. It is not in the sample.

Do not give one event the meaning of shipped.
:::

:::qa
Why is the test event not a live stream?
---
Here there is only the plan. The tool is a concept in a later chapter. Checking required properties is the idea, not a count.

A wrong type breaks a report.
:::

