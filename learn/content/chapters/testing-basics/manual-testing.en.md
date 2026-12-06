---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
code: none
description: "Scripted cases and an exploratory session are both manual. The session has a time box and written notes."
tags: [manual, exploratory, session]
---

## Introduction

Manual testing means you run the steps yourself and you write the actual result from what you see. There are two ways. A scripted case is written ahead of time: steps, data, and an expected result. An exploratory session is a time box where you take a mission, learn the product, and write notes. Both are manual. Exploratory does not mean random clicking. There is a mission, such as 'find how a failed lesson payment looks'. This is not a copy of a live payment flow from Razorpay. It is a classroom checkout with amount 100 and a demo card name, not a real card number.

Automation comes later. First you need to know what you expect. A manual run is where you see whether the expected result is real. If you automate before the expected result is written, you will rerun a wrong script every day. In this chapter you will write one scripted case and one 25 minute session. Twenty-five minutes is a classroom assumption, not a company SLA. A tester on a payment product like Razorpay makes this choice often: which risk is scripted and which risk wants a session. You claim no internal split of theirs.

## 1. Two ways

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Two ways
subtitle: Like Razorpay showing a script and a session
nodes: Ready | Run | Match | Log
captions: written | do | expect | result
pill: ok | focus
step: 1. Ready | The steps are already written. | focus: 0
step: 2. Run | You run them as written. | focus: 1
step: 3. Match | You see whether actual matches expected. | focus: 2
step: 4. Log | The result is pass, fail, or blocked. | focus: 3
:::

### 1.1 A scripted case

:::steps
title: A scripted case
subtitle: Like Razorpay and A scripted case
nodes: Ready | Run | Match | Log
captions: written | do | expect | result
pill: ok | focus
step: 1. Ready | The steps are already written. | focus: 0
step: 2. Run | You run them as written. | focus: 1
step: 3. Match | You see whether actual matches expected. | focus: 2
step: 4. Log | The result is pass, fail, or blocked. | focus: 3
:::

Scripted manual testing is the straight path for regression and sanity. The case already exists. You read it and run it. The lesson case is amount 100, demo card name lesson-visa, expected status paid, and an order id that is not empty. You do not add a quiet step and then mark a pass. If a new step is required, update the case and run it again. Write the screen text as the actual result, not only a green dot. A checkout like Razorpay can hold many states. In the classroom keep paid and failed. A real card, a CVV, or an OTP will not appear on this page.

A scripted case is weak when the expected result says payment works. Works means something different to every reader. A paid status and an order id are concrete. A fail is when the status is failed or the id is empty. Blocked is when the demo card is not configured. The three results stay apart. You do not mix them in one column. Being manual does not erase the difference. Automation will ask for the same three results. Today you learn to write them by hand so tomorrow the assertion text can be the same words.

### 1.2 An exploratory mission

:::steps
title: An exploratory mission
subtitle: Like Razorpay and An exploratory mission
nodes: Mission | Time | Charter | Notes
captions: why | box | focus | write
pill: ok | focus
step: 1. Mission | One question is the centre of the session. | focus: 0
step: 2. Time | The box is 25 minutes. | focus: 1
step: 3. Charter | Where you will look is written. | focus: 2
step: 4. Notes | What you saw is written during the session. | focus: 3
:::

Write the charter of an exploratory session: the mission, the time box, and where you will not go. The lesson charter is: in 25 minutes, learn how a failed payment looks when the lesson amount is 100 and the demo card is named lesson-fail. Do not open live cards. Do not change merchant settings. The time box exists so you do not wander the whole product. After 25 minutes you stop, even if curiosity remains. The remaining curiosity is the next charter, not extra time on this one. A product like Razorpay may run such sessions. Your 25 minutes are a classroom assumption.

During the session, do not write clicked around. Write: tried amount 100 with lesson-fail, saw status failed, saw no order id, saw the message declined on the lesson screen. Then one question: does the cart stay filled after decline? That question can become the next charter or a new scripted case. The output of exploratory work is a list of bugs and new case ideas. The output is not that you got tired. If you wrote nothing, the session did not happen, even if the mouse moved. The notes are the evidence.

## 2. Notes

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Notes
subtitle: Like Razorpay showing the record of a session
nodes: Setup | Try | Saw | Next
captions: build | input | actual | idea
pill: ok | focus
step: 1. Setup | Build id and the demo card name. | focus: 0
step: 2. Try | The input you tried, exactly. | focus: 1
step: 3. Saw | The text the screen showed. | focus: 2
step: 4. Next | One next question or a bug id. | focus: 3
:::

### 2.1 What to write

:::steps
title: What to write
subtitle: Like Razorpay and What to write
nodes: Setup | Try | Saw | Next
captions: build | input | actual | idea
pill: ok | focus
step: 1. Setup | Build id and the demo card name. | focus: 0
step: 2. Try | The input you tried, exactly. | focus: 1
step: 3. Saw | The text the screen showed. | focus: 2
step: 4. Next | One next question or a bug id. | focus: 3
:::

Keep the note to four lines so you can read it later. Setup: build lesson-42, card lesson-fail. Try: amount 100, submit once. Saw: status failed, message declined, order id absent. Next: BUG-8 drafted, plus a question about the cart. You can write four lines in five minutes. Do not reconstruct a long story from memory after the session. Write in the middle. A dashboard like Razorpay may offer a screenshot. Write the text first and the screenshot name after. A screenshot alone does not replace the word declined if you never typed the message.

Open a bug when you already had an expected result, or when something contradicts the charter. The charter asked to see a failed payment. That can be expected behaviour, not a bug. A bug is when an order id still appears after decline, or when the amount looks charged twice. In the lesson you do not run the second case. You note that a double charge is a risk that wants a scripted case. Exploratory work showed the risk. The scripted case will catch it. The jobs differ. Do not turn the session into bug hunting only. Learning is an output too.

### 2.2 The time box

:::steps
title: The time box
subtitle: Like Razorpay and The time box
nodes: Start | Mid | Stop | Debrief
captions: 0 | note | 25 | five
pill: ok | focus
step: 1. Start | Start by reading the charter. | focus: 0
step: 2. Mid | Keep writing notes in the middle. | focus: 1
step: 3. Stop | Stop at 25 minutes. | focus: 2
step: 4. Debrief | Spend five minutes choosing the next charter. | focus: 3
:::

Extending the time box is easy and it breaks the plan. Keep 25 minutes because the lesson is small. A real team might keep 60 or 90. That is their decision, not your claim. When the clock ends, you do not take one more click. You debrief: did the mission get an answer, which bug opened, which question remains. The debrief is five minutes. Without it the next step of the session disappears and tomorrow you wander the same place. On a complex screen like Razorpay this discipline matters. The classroom checkout is small, and you still keep the box so the habit forms.

If the session is blocked, for example the demo card is missing, do not fill the time box with fake bugs. Write blocked, the owner, and stop. Start a second mission with the remaining minutes only when the plan allows it. Otherwise you will drift into out of scope, such as merchant settings. The do-not lines of the charter earn their place here. Manual testing still has entry criteria. If the build is missing, the session does not start. Do not look busy with the mouse. Write blocked. That is the same honesty as in the smoke test.

## 3. When manual is the right tool

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: When manual is the right tool
subtitle: Like Razorpay showing think before the tool
nodes: New | Learn | Write | Then
captions: screen | session | case | script
pill: ok | focus
step: 1. New | A new screen wants a session first. | focus: 0
step: 2. Learn | You write the expected result from what you see. | focus: 1
step: 3. Write | Then a scripted case is born. | focus: 2
step: 4. Then | Automation comes after that case. | focus: 3
:::

### 3.1 The first time

:::steps
title: The first time
subtitle: Like Razorpay and The first time
nodes: New | Learn | Write | Then
captions: screen | session | case | script
pill: ok | focus
step: 1. New | A new screen wants a session first. | focus: 0
step: 2. Learn | You write the expected result from what you see. | focus: 1
step: 3. Write | Then a scripted case is born. | focus: 2
step: 4. Then | Automation comes after that case. | focus: 3
:::

The first time you see checkout, you do not yet have the right expected result. The session finds that expected result. You note the exact text of the decline message. The next time, that text is the expected result of a scripted case. The time after that, automation asserts the same text. Reverse the order and you will check yesterday's wrong text every day. Manual comes first because learning is still in progress. When the rule is stable and repeats daily, automation becomes the cheaper run. A product like Razorpay can change often. In the classroom you run one flow in this order: session, script, later tool.

Some checks stay manual. New copy, a new layout, a one-time migration. Automating them is expensive because the expected result will change next week. Write in the plan: this risk stays manual. Then nobody thinks you forgot. The exploratory charter is the home of that risk. Build a scripted case when the message stays the same for two sprints. That choice is strategy, and the plan records it for one round. In an interview say: you automate stable checks and you keep a session for the part that is still moving.

### 3.2 Mistakes by hand

:::steps
title: Mistakes by hand
subtitle: Like Razorpay and Mistakes by hand
nodes: Skip | Memory | Mix | Fix
captions: step | later | goal | note
pill: ok | focus
step: 1. Skip | Do not mark a pass after skipping a step. | focus: 0
step: 2. Memory | Do not write the result later from memory. | focus: 1
step: 3. Mix | Do not mix two missions in one session. | focus: 2
step: 4. Fix | Come back to the four-line note. | focus: 3
:::

A common manual mistake is to skip a step and still write pass because it would have worked anyway. That pass is false. A second mistake is writing notes after the session, when you have forgotten the exact message text. A third mistake is putting two missions in one box: failed payment and refund together. When time ends, both are half done. One mission, one box. On a screen like Razorpay, refund is a separate charter. Keep it for the next 25 minutes. Today is only the decline.

A test by hand still wants a build id. Without it, your note will not match the screen on another day. Write lesson-42 on every note. Write lesson-fail as the data, not a real card and not a real tax id. If you happen to see a real secret, do not copy it into the note. Stop the session and tell the owner that a secret landed in the test data. That is the security type, which was only a name in an earlier chapter. Here you do one thing: you do not copy the secret. This page is not a deep security test.

## 4. Before automation

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Before automation
subtitle: Like Razorpay showing the tool waits for a stable case
nodes: Stable | Repeat | Data | Words
captions: two sprints | daily | named | exact
pill: ok | focus
step: 1. Stable | The message stays the same for two sprints. | focus: 0
step: 2. Repeat | The check runs every day. | focus: 1
step: 3. Data | The demo card name is fixed. | focus: 2
step: 4. Words | The expected text is exact. | focus: 3
:::

### 4.1 The ready signal

:::steps
title: The ready signal
subtitle: Like Razorpay and The ready signal
nodes: Stable | Repeat | Data | Words
captions: two sprints | daily | named | exact
pill: ok | focus
step: 1. Stable | The message stays the same for two sprints. | focus: 0
step: 2. Repeat | The check runs every day. | focus: 1
step: 3. Data | The demo card name is fixed. | focus: 2
step: 4. Words | The expected text is exact. | focus: 3
:::

The ready signal for automation is four yes answers. The message is stable. The check is needed every day. The data name is fixed, not random. The expected text is exact. If one yes is missing, keep it manual. You will not open Selenium in this chapter. The next track brings locators and waits, and those programs will be concept models because no browser daemon runs here. Today you only decide which manual case is a candidate for that track. The lesson candidate is: paid status for amount 100 with lesson-visa. Whatever is still moving, such as new decline copy, stays in a session.

Give the candidate case a label: automation-later. Write the label on the risk card in the plan. Then you do not forget, and you also do not rush. The cost of early automation is that you write a locator before the text. The text changes, the suite breaks, and you tested the locator rather than the product. Manual notes capture that text. Without those notes the next track is weak. On a checkout like Razorpay, the text is the user's signal. You will make the classroom message declined a candidate only after it has looked the same twice.

### 4.2 A handoff note

:::steps
title: A handoff note
subtitle: Like Razorpay and A handoff note
nodes: Case | Data | Expect | Not
captions: id | card | text | secret
pill: ok | focus
step: 1. Case | The case id is in the handoff. | focus: 0
step: 2. Data | The demo card name is there. | focus: 1
step: 3. Expect | The exact status text is there. | focus: 2
step: 4. Not | A secret and a live URL are absent. | focus: 3
:::

When a case is automation-later, write a short handoff. Case id PAY-1. Data: amount 100, card lesson-visa. Expected: status paid, order id not empty. Build lesson-42. Out: do not use a real card, do not hit production. That is enough for the reader of the next chapter. You are not writing code yet. You are writing the contract the code will follow later. Without the contract, automation invents its own expected result. The handoff is the paper for that contract. A private Razorpay test account will not appear in this handoff.

The next part of this track is UI automation. There you will print a locator string and a wait decision, without a browser. Today, remember that the string will look for the expected text in this handoff. If you wrote the wrong text, the test is wrong even when the locator is right. Manual testing ends here: you saw, you wrote, and you gave the next person the same words. The session note and the scripted case are both sources of those words. Keep both. Do not treat one as the enemy of the other.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Exploratory testing has a mission and a time box. | A mission and a time box.
line: I write notes during the session, not after. | Write notes during the session.
line: A decline can be the expected result. | A decline can be expected.
line: I stop when the time box ends. | Stop when the time box ends.
line: I will not put a real card number in the note. | A real card number stays out of the note.
line: Automation waits until the expected text is stable. | Automation waits for stable expected text.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two ways.** Scripted manual testing is the straight path for regression and sanity. The case already exists. You read it and run it. The lesson case is amount 100, demo card name lesson-visa, expected status paid, and an order id that is not empty. You do not add a quiet step and then mark a pass. If a new step is required, update the case and run it again. Write the screen text as the actual result, not only a green dot. A checkout like Razorpay can hold many states. In the classroom keep paid and failed. A real card, a CVV, or an OTP will not appear on this page.
- **2. Notes.** Keep the note to four lines so you can read it later. Setup: build lesson-42, card lesson-fail. Try: amount 100, submit once. Saw: status failed, message declined, order id absent. Next: BUG-8 drafted, plus a question about the cart. You can write four lines in five minutes. Do not reconstruct a long story from memory after the session. Write in the middle. A dashboard like Razorpay may offer a screenshot. Write the text first and the screenshot name after. A screenshot alone does not replace the word declined if you never typed the message.
- **3. When manual is the right tool.** The first time you see checkout, you do not yet have the right expected result. The session finds that expected result. You note the exact text of the decline message. The next time, that text is the expected result of a scripted case. The time after that, automation asserts the same text. Reverse the order and you will check yesterday's wrong text every day. Manual comes first because learning is still in progress. When the rule is stable and repeats daily, automation becomes the cheaper run. A product like Razorpay can change often. In the classroom you run one flow in this order: session, script, later tool.
- **4. Before automation.** The ready signal for automation is four yes answers. The message is stable. The check is needed every day. The data name is fixed, not random. The expected text is exact. If one yes is missing, keep it manual. You will not open Selenium in this chapter. The next track brings locators and waits, and those programs will be concept models because no browser daemon runs here. Today you only decide which manual case is a candidate for that track. The lesson candidate is: paid status for amount 100 with lesson-visa. Whatever is still moving, such as new decline copy, stays in a session.

## Practice Questions

1. Why is exploratory testing not random clicking?

:::answer
**Answer:** Because there is a mission, a time box, and notes. Without notes the session did not happen.

1. Write where you will not go in the charter.
2. Stop at 25 minutes.
3. Saw and next are separate lines.
4. Remaining curiosity is the next charter.

**Edges:** Twenty-five minutes is a classroom assumption, not a company SLA.
:::

2. What should the expected result of a scripted case look like?

:::answer
**Answer:** Concrete, such as status paid and an order id that is not empty. Payment works is too weak.

1. Write the screen text as the actual result.
2. If a new step is required, update the case and run it again.
3. Pass, fail, and blocked stay apart.
4. A real card does not appear on this page.

**Edges:** A green dot does not replace the expected result.
:::

3. Why is a decline not always a bug?

:::answer
**Answer:** If the charter asked to see a failed payment, decline can be expected. A bug is when an order id still appears after decline.

1. Expected behaviour and a bug are different.
2. Turn a double charge into a scripted risk.
3. Do not make the session only bug hunting.
4. Write the message text in the note.

**Edges:** Learning is also an output of the session.
:::

4. Why do you avoid two missions in one time box?

:::answer
**Answer:** Both stay half done. Failed payment today, refund in the next 25 minutes.

1. One mission, one box.
2. Choose the next item in the debrief.
3. If blocked, do not fill the box with fake bugs.
4. Do not slide into out of scope.

**Edges:** Merchant settings are outside this charter.
:::

5. What is the ready signal for automation?

:::answer
**Answer:** The message is stable, the check is needed daily, the data name is fixed, and the expected text is exact.

1. If one yes is missing, keep it manual.
2. Apply the label automation-later.
3. Write the text before the locator.
4. Selenium does not open in this chapter.

**Edges:** New decline copy stays in a session.
:::

6. What stays out of a handoff note?

:::answer
**Answer:** A real card, a secret, and a production URL. The case id, the demo data, and the exact expected result stay in.

1. A lesson id such as PAY-1 is fine.
2. Amount 100 is a classroom value.
3. Write build lesson-42.
4. Leave out a private test account.

**Edges:** The handoff is the contract later code will follow.
:::

## Assignment

Write one scripted lesson case: amount 100, card lesson-visa, expected status paid, order id not empty. Then write a 25 minute exploratory charter whose mission is a failed payment, card lesson-fail. Write an example four-line note: setup, try, saw, next. End with a handoff that carries the label automation-later and no real card. Do not copy a private Razorpay flow.

## Q&A

:::qa
What is the difference between scripted and exploratory testing?
---
A scripted case is written ahead of time and you run it as written. In exploratory work there is a mission and a time box, the steps are learned on the way, and the notes are the evidence.

Both are manual. Exploratory work is not random. The outputs differ: pass, fail, and blocked for the script, and bugs plus new case ideas for the session. Do not treat one as the enemy of the other.
:::

:::qa
Why do you avoid extending the time box?
---
Extending it breaks the plan and you drift out of scope. Twenty-five minutes is the classroom box. When the clock ends, debrief, and skip the extra click.

The debrief holds the mission's answer, the bug, and the remaining question. Without it you wander the same place tomorrow. A real team might keep 60 minutes. That is their decision, not your claim.
:::

:::qa
Why does manual testing come before automation?
---
Because the expected text is seen first, written second, and asserted third. The reverse order reruns the wrong text every day.

Stable, daily, fixed data, and exact words are the four yes answers. If one is missing, keep it manual. The locator does not come before the text.
:::

:::qa
What do you write when a session is blocked?
---
Blocked, the owner, and stop. You do not fill the time box with fake bugs. A missing demo card is that case.

Start a new mission with the remaining minutes only when the plan allows it. Otherwise you slide into out of scope, such as merchant settings. Entry criteria apply to manual testing too.
:::

:::qa
Why does a real card stay out of the note?
---
It is a secret. The lesson card name is lesson-visa or lesson-fail. You do not copy a real number, a CVV, or an OTP.

If a secret lands in the test data, stop the session and tell the owner. A deep security test is not the job of this page. The rule here is: do not copy it.
:::

:::qa
What is a handoff note for?
---
It is the contract later automation will follow. Case id, demo data, the exact expected result, the build, and what not to do. Without it the script invents an expected result.

The label automation-later sits on the risk card in the plan. A private account does not enter the handoff. The locator in the next track will look for this text.
:::

