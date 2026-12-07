---
title: "Design Docs"
slug: design-docs
section: engineering-communication
code: none
description: "Problem, two options, the decision, and what we will not do The problem, two options, the decision, and what you will not do. A design doc is for work longer than two weeks, or when rollback is expensive. A ticket is enough for a small bug."
tags: [communication, career, english]
---

## Introduction

The first line in this chapter is: "Problem, two options, the decision, and what we will not do". The problem, two options, the decision, and what you will not do. A design doc is for work longer than two weeks, or when rollback is expensive. A ticket is enough for a small bug. The rule comes after the line. Say it with your mouth first. At work and outside, nobody waits while you stare at a chart.

Keep this practice order. Say the line. Then look at how it is built. Then say the three situation lines. Then repair "We should just build it, docs are waste" into "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B". Record one take on your phone. Listen once. Say the rushed word again. Then stop. You do not need ten takes.

## 1. Say the line first

### 1.1 The line in your mouth

Say this first: "Problem, two options, the decision, and what we will not do". The problem, two options, the decision, and what you will not do.

A design doc is for work longer than two weeks, or when rollback is expensive. A ticket is enough for a small bug. Today, in the office, say only that line to a colleague and stop. The listener should leave with one fact. If you start building the sentence from your first language, say the line again. They do not need the grammar name.

### 1.2 Walk the flow

Before you speak, land on the point in this flow that matches your sentence. The wrong point makes the time word sound odd.

Problem: A double charge. A: A lock, one cost. B: An idempotency key. Pick: We pick B. We will not redo checkout. Say the line that belongs to the matching point. If you stall, use "Let me think." and then say "Problem, two options, the decision, and what we will not do" again.

## 2. How the line is built

### 2.1 The pieces

The problem in the user's words.

Option A and B, one cost each. The decision in one line. Out of scope as a list. Open questions at the end. Do not make the doc a novel. Two pages. A diagram if there is a flow. Otherwise words.

### 2.2 The second piece

Do not make the doc a novel.

Do not make the doc a novel. Two pages. A diagram if there is a flow. Otherwise words. Say it once slowly and once at a normal pace. If you stall, say "Let me think." and then return to "Problem, two options, the decision, and what we will not do".

## 3. Three situations, one fact

### 3.1 A short turn

A four-line turn is enough. Do not look at notes.

Here is the turn: Users were charged twice. A lock is option A. An idempotency key is option B. We pick B. We will not redesign checkout. Then ask: What do you think? That is enough for a standup, a counter, or a dinner table. Do not add a fifth line unless someone asks for it.

### 3.2 Who is listening

The fact can stay, while the line changes with the listener.

Office: "Please comment on the decision, not the font." Street: "Two pages. If it is longer, the decision is still hiding." Home: "I will write one design doc outline: problem, A, B, pick." Use this with a teammate or a manager. Use this outside, with a driver, a shop, or a stranger. Use this at home, with family or the people you live with. Pick one situation today. Do not stack all three in the same breath.

## 4. The mistake and the repair

### 4.1 The wrong line

Do not keep "We should just build it, docs are waste". Keep "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B".

Just build brings the same debate back in two weeks.  The line comes from translating word for word, and the repair is to keep the right line in your mouth.

### 4.2 Repair it out loud

Wrong line once, right line twice. The second pass is the one that should stay in your mouth.

If you stall on the repair, say "Let me think." and then "Problem, two options, the decision, and what we will not do". A doc without a decision is notes. Write the decision, even if it is temporary.

## 5. Mistakes to drop

Read the wrong line out loud once, then the right line twice. The second time is the one you want in your mouth. The reason in the middle is there so you do not slide back to the old line tomorrow.

### 5.1 The slip and the fix

People say "We should just build it, docs are waste". Say "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B" instead. Just build brings the same debate back in two weeks.

### 5.2 Say the right line

:::speak
voice: en-US
line: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B | Just build brings the same debate back in two weeks.
:::

Press the speaker, wait, and repeat in the gap. Do not read ahead. One line, then your voice, then the next line.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Problem, two options, the decision, and what we will not do. | The problem, two options, the decision, and what you will not do.
line: Please comment on the decision, not the font. | Use this with a teammate or a manager.
line: Two pages. If it is longer, the decision is still hiding. | Use this outside, with a driver, a shop, or a stranger.
line: I will write one design doc outline: problem, A, B, pick. | Use this at home, with family or the people you live with.
line: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. | Just build brings the same debate back in two weeks.
line: Let me think. | Use this when you need a second, then finish the main line.
line: What do you think? | Ask this back so the other person has a turn.
line: A lock is option A. | The second line of the short turn. Add it only if they are still listening.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Say the line first.** Say this first: "Problem, two options, the decision, and what we will not do". The problem, two options, the decision, and what you will not do.
- **2. How the line is built.** The problem in the user's words.
- **3. Three situations, one fact.** A four-line turn is enough. Do not look at notes.
- **4. The mistake and the repair.** Do not keep "We should just build it, docs are waste". Keep "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B".
- **5. Edge.** Do not change your city or your job in this first pass.

## Practice Questions

1. Say the main line as yourself.

:::answer
**Answer:** Model: Problem, two options, the decision, and what we will not do. Do not change your city or your job in this first pass.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: Problem, two options, the decision, and what we will not do
4. If you stall, say Let me think, then finish the line.

**Edges:** Do not change your city or your job in this first pass.
:::

2. Say the same kind of fact about someone else.

:::answer
**Answer:** Model: Please comment on the decision, not the font. If an ending drops, say the line twice.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: Please comment on the decision, not the font
4. If you stall, say Let me think, then finish the line.

**Edges:** If an ending drops, say the line twice.
:::

3. Say the negative, so the no is clear.

:::answer
**Answer:** Model: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. A head shake is not a sentence.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B
4. If you stall, say Let me think, then finish the line.

**Edges:** A head shake is not a sentence.
:::

4. Turn it into a question.

:::answer
**Answer:** Model: What do you think? Stop after the question. Do not answer it yourself.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: What do you think?
4. If you stall, say Let me think, then finish the line.

**Edges:** Stop after the question. Do not answer it yourself.
:::

5. Repair the wrong line.

:::answer
**Answer:** Model: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B. Just build brings the same debate back in two weeks.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B
4. If you stall, say Let me think, then finish the line.

**Edges:** Just build brings the same debate back in two weeks.
:::

6. Say two lines: the fact, then one detail.

:::answer
**Answer:** Model: Problem, two options, the decision, and what we will not do. A lock is option A. A doc without a decision is notes. Write the decision, even if it is temporary.

1. Say the line once, slowly.
2. Say the line once at a normal pace.
3. Keep this wording: Problem, two options, the decision, and what we will not do. A lock is option A.
4. If you stall, say Let me think, then finish the line.

**Edges:** A doc without a decision is notes. Write the decision, even if it is temporary.
:::

## Assignment

Today, say "Problem, two options, the decision, and what we will not do" to a colleague in the office, then add one detail from the short turn. Record it. Listen once. Repeat the word you rushed. A doc without a decision is notes. Write the decision, even if it is temporary.

## Q&A

:::qa
I freeze in the middle. Which line should I keep ready?
---
Keep this line ready: "Problem, two options, the decision, and what we will not do". The problem, two options, the decision, and what you will not do. A design doc is for work longer than two weeks, or when rollback is expensive. A ticket is enough for a small bug.

If you stop in the middle, say "Let me think." and come back to the same line. Do not start a new story.
:::

:::qa
In what order do the pieces of the line come?
---
The problem in the user's words. Option A and B, one cost each. The decision in one line. Out of scope as a list. Open questions at the end.

Do not make the doc a novel. Two pages. A diagram if there is a flow. Otherwise words.
:::

:::qa
The wrong line feels close enough. People still understand me. Why change it?
---
Just build brings the same debate back in two weeks. The line to keep is: "The problem is double charge. Option A is a lock. Option B is an idempotency key. We pick B".

A listener can often guess the meaning. You still should not depend on that guess every time. The right line makes you clear with less effort from them.
:::

:::qa
What is one version of this line at work?
---
Use this with a teammate or a manager. The line is: "Please comment on the decision, not the font".

In a standup or a short message, that one line is enough. Add a blocker or a question only if you have one.
:::

:::qa
How do I say this outside work, without office words?
---
Use this outside, with a driver, a shop, or a stranger. Say: "Two pages. If it is longer, the decision is still hiding". Use this at home, with family or the people you live with. Say: "I will write one design doc outline: problem, A, B, pick".

You can also use the short turn: Users were charged twice A lock is option A An idempotency key is option B We pick B. We will not redesign checkout
:::

:::qa
What do I say if I forget a word?
---
Say "Let me think." Then use a plain word. Do not wait for the perfect noun.

You can also ask: "What do you think?" Giving the other person a turn buys you a second.
:::

