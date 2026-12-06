---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "A flaky test passes and fails with no product change. Timing, animation, and shared data are three causes."
tags: [flaky, timing, shared-data]
---

## Introduction

Flaky means a test passes and fails with no product change. The build is the same, the code is the same, and the result differs. Three common causes are timing, animation, and shared data. Timing means the element arrived late and you clicked early. Animation means the element was visible and still moving. Shared data means two tests used the same coupon or the same row. FlakyCause prints a fix for each of the three. SharedCoupon fails a coupon on a second use and passes a fresh code. This is not a private order from Swiggy. It is a classroom cart.

A fresher calls a flaky test a product bug or ignores it. Both are wrong. One fail is still one fail. If a second run on the same build passes, the hypothesis is flaky. Write the hypothesis on its own line, not inside the steps. The fix follows the cause. For timing, wait until visible. For animation, wait until idle. For shared data, a fresh row per test. Sleep is not the fix for all three. These causes are common on an app like Swiggy. You claim no flake rate. You learn the three names.

## 1. Three causes

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Three causes
subtitle: Like Swiggy showing a coupon and a wait
nodes: Timing | Motion | Share | Fix
captions: late | move | row | line
pill: ok | focus
step: 1. Timing | The timing fix is wait until visible. | focus: 0
step: 2. Motion | The animation fix is wait until idle. | focus: 1
step: 3. Share | The shared-data fix is a fresh row. | focus: 2
step: 4. Fix | The program prints three lines. | focus: 3
:::

### 1.1 Name and fix

:::steps
title: Name and fix
subtitle: Like Swiggy and Name and fix
nodes: Timing | Motion | Share | Fix
captions: late | move | row | line
pill: ok | focus
step: 1. Timing | The timing fix is wait until visible. | focus: 0
step: 2. Motion | The animation fix is wait until idle. | focus: 1
step: 3. Share | The shared-data fix is a fresh row. | focus: 2
step: 4. Fix | The program prints three lines. | focus: 3
:::

FlakyCause joins three causes to three fixes. timing becomes wait until visible. animation becomes wait until idle. shared-data becomes fresh row per test. The output is three lines in a fixed order. There is no random source, so this model is not itself flaky. A real suite is flaky when the cause stays in the code. On a checkout like Swiggy the button arrives after a spinner. You claim no spinner seconds. You name the cause. Sleep 5 seconds is not in the three lines. If you think that is the fix, read the chapter again.

Do not write the three causes in one bug. The timing ticket is separate from the shared coupon ticket. Otherwise the fix will be half done and the test will move again. On an app like Swiggy one order flow can hold all three. You separate them with three checks. Is the locator stable? Is there a wait condition? Is the data fresh? If it still fails after three yes answers, a product bug is more likely. Blaming the product before the three is early. That order is the cheap one.

Flaky means a test passes and fails with no product change. The three causes are timing, animation, and shared data.

```java FlakyCause.java run
public class FlakyCause {
    static String fix(String cause) {
        if (cause.equals("timing")) {
            return "wait until visible";
        }
        if (cause.equals("animation")) {
            return "wait until idle";
        }
        if (cause.equals("shared-data")) {
            return "fresh row per test";
        }
        return "investigate";
    }

    public static void main(String[] args) {
        // concept-model
        String[] causes = {"timing", "animation", "shared-data"};
        for (String cause : causes) {
            System.out.println(cause + " -> " + fix(cause));
        }
    }
}
```

**Expected output**

```output
timing -> wait until visible
animation -> wait until idle
shared-data -> fresh row per test
```

### 1.2 A shared coupon

:::steps
title: A shared coupon
subtitle: Like Swiggy and A shared coupon
nodes: Old | Fail | Fresh | Pass
captions: SAVE10 | used | new | ok
pill: ok | focus
step: 1. Old | SAVE10 was already used. | focus: 0
step: 2. Fail | The second use prints fail. | focus: 1
step: 3. Fresh | SAVE10-a is a fresh code. | focus: 2
step: 4. Pass | The fresh code prints pass. | focus: 3
:::

SharedCoupon shows that the same code fails across two tests. When fresh is false, the line is fail SAVE10 already used. When fresh is true, the line is pass SAVE10-a applied. SAVE10 is a classroom coupon, not a live Swiggy offer. The second test picks up the leftover of the first. So the result is pass or fail depending on suite order. The order changed, the result changed, and the product did not. That is shared-data flaky. The fix: each test brings its own code. The row in the data folder is unique. Do not hide the constant SAVE10 inside the test.

Parallel runs come later. A shared coupon breaks even faster in parallel because both tests run together. It can already break sequentially if there is no cleanup. Cleanup means making the coupon available again after the test, or deleting it. Better: a unique code instead of delete. Cleanup gets forgotten. A unique code does not collide with the other test even if you forget. A shared id does the same thing in a kitchen queue like Swiggy. You do not create a real order id. You learn the rule from SAVE10 and SAVE10-a.

The same coupon fails on a second use. A fresh code passes. This models shared data.

```java SharedCoupon.java run
public class SharedCoupon {
    static String use(String code, boolean fresh) {
        if (!fresh) {
            return "fail " + code + " already used";
        }
        return "pass " + code + " applied";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(use("SAVE10", false));
        System.out.println(use("SAVE10-a", true));
    }
}
```

**Expected output**

```output
fail SAVE10 already used
pass SAVE10-a applied
```

## 2. Timing and animation

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Timing and animation
subtitle: Like Swiggy showing a late button and a moving button
nodes: Early | Sleep | Wait | Limit
captions: click | bad | visible | end
pill: ok | focus
step: 1. Early | An early click is a timing fail. | focus: 0
step: 2. Sleep | A fixed sleep is not the fix. | focus: 1
step: 3. Wait | wait until visible is the fix. | focus: 2
step: 4. Limit | After the limit, timeout is a different bug. | focus: 3
:::

### 2.1 A late button

:::steps
title: A late button
subtitle: Like Swiggy and A late button
nodes: Early | Sleep | Wait | Limit
captions: click | bad | visible | end
pill: ok | focus
step: 1. Early | An early click is a timing fail. | focus: 0
step: 2. Sleep | A fixed sleep is not the fix. | focus: 1
step: 3. Wait | wait until visible is the fix. | focus: 2
step: 4. Limit | After the limit, timeout is a different bug. | focus: 3
:::

Timing is flaky when the button sometimes arrives in 200 ms and sometimes in 800 ms, and you kept a 500 ms sleep. Sometimes pass, sometimes fail. Wait until visible clicks at both speeds as long as they are inside the limit. A menu image like Swiggy can be slow. You do not call 800 their number. You name the condition. The timing line of FlakyCause prints that fix. You can join it to the numbers in the WaitTimeout chapter. They are one story. Sleep is the villain of that story.

Do not call it flaky when every run times out. That is a stable fail. Flaky is when the result changes. A stable fail is the product or the locator. Timing is flaky when the click sometimes lands. In the report, write how many runs and how many fails. Do not build a flake rate from one run. There is no Swiggy dashboard here. In the lesson you learn the signal of two runs. If you have more than two, note the count. Do not invent a percentage. A percentage without a count is a lie.

### 2.2 A moving button

:::steps
title: A moving button
subtitle: Like Swiggy and A moving button
nodes: Show | Move | Idle | Click
captions: see | anim | stop | then
pill: ok | focus
step: 1. Show | The button is visible. | focus: 0
step: 2. Move | It is still sliding. | focus: 1
step: 3. Idle | The idle wait is the end of the slide. | focus: 2
step: 4. Click | The click comes after idle. | focus: 3
:::

Animation is flaky because visible becomes true while the button is still moving. The click lands in the wrong place. Sometimes on the button, sometimes beside it. Wait until idle means the motion has finished. A cart drawer on an app like Swiggy may slide. You claim no animation library. You think in states: visible and idle. Visible alone is not enough. The animation line of the program says that. You do not compare pixels in this course. You use the word idle. Later a tool will give that word an API.

Do not hide animation behind a long timeout. A long timeout sometimes lands the click on the right moment and sometimes does not. It is still flaky, and it is also slow. Idle is a condition. Timeout is an end. They differ. Whether a drawer like Swiggy slides for 300 ms or 700, idle catches both. A fixed 400 ms sleep gets stuck in the middle. Keep the numbers in the classroom. Name the cause animation when a screenshot shows motion. The screenshot belongs to the reporting chapter. The name is enough here.

## 3. Shared data in more detail

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Shared data in more detail
subtitle: Like Swiggy showing your own row
nodes: Coupon | User | Cart | Row
captions: code | login | items | id
pill: ok | focus
step: 1. Coupon | One coupon across two tests. | focus: 0
step: 2. User | One demo user that both tests edit. | focus: 1
step: 3. Cart | One cart that still holds the first item. | focus: 2
step: 4. Row | The fix is a row of its own for each test. | focus: 3
:::

### 3.1 What gets shared

:::steps
title: What gets shared
subtitle: Like Swiggy and What gets shared
nodes: Coupon | User | Cart | Row
captions: code | login | items | id
pill: ok | focus
step: 1. Coupon | One coupon across two tests. | focus: 0
step: 2. User | One demo user that both tests edit. | focus: 1
step: 3. Cart | One cart that still holds the first item. | focus: 2
step: 4. Row | The fix is a row of its own for each test. | focus: 3
:::

Share is not only a coupon. A demo user whose address the first test changes, while the second test expects the old address, is shared data too. A cart that still holds an item is the same. An app like Swiggy has both an address and a cart. You do not write a real address. You write a lesson row: user demo-a, cart empty at the start. Each test starts empty or with its own item. Delete at the end. Unique is better than delete, as with the coupon. The data folder of the framework holds these rows. A hardcoded SAVE10 inside the test breaks the rule.

Depending on test order is the smell of flaky. Run the test alone. If it passes alone and fails in the suite, look for share. A suite like Swiggy can be long. In the classroom you learn the smell from two tests. The first uses SAVE10. The second expects the same code. Alone, the second passes. Together, it fails. That is the SharedCoupon story if you read the fresh flag as suite order. False means the previous one remained. True means its own code. Running alone is the first debug step.

### 3.2 The report

:::steps
title: The report
subtitle: Like Swiggy and The report
nodes: Build | Runs | Cause | Fix
captions: same | two | name | line
pill: ok | focus
step: 1. Build | Write the same build id. | focus: 0
step: 2. Runs | Write the result of two runs. | focus: 1
step: 3. Cause | Choose one cause. | focus: 2
step: 4. Fix | Write the fix for that cause. | focus: 3
:::

A flaky report has four lines. Build lesson-42 on both runs. Run 1 fail, run 2 pass. Cause shared-data. Fix: a fresh coupon per test. Without the four, the ticket is thin. Do not invent a Swiggy incident number. lesson-42 is enough. Keep one cause. If you write three causes in one ticket, nobody will fix it. If you are not sure, write cause not proven, and write what you checked: locator stable, wait present, data shared. Honesty closes a flake sooner.

Do not hide a flaky test behind a retry. A retry runs three times, shows a pass, and leaves the cause in place. Sometimes CI has a retry. Call it temporary, not a fix. You claim nothing about whether a pipeline like Swiggy retries. In the classroom, if you used a retry, write it in the report: retried 2, still not a fix. The program does not retry. It prints fail or pass directly. A direct result is better. A hidden result slowly makes the suite a lie.

## 4. The habit

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: The habit
subtitle: Like Swiggy showing three checks first
nodes: Locator | Wait | Data | Then
captions: id | visible | fresh | bug
pill: ok | focus
step: 1. Locator | Is the id stable? | focus: 0
step: 2. Wait | Is there a condition, not a sleep? | focus: 1
step: 3. Data | Is the row fresh? | focus: 2
step: 4. Then | Then consider a product bug. | focus: 3
:::

### 4.1 This first

:::steps
title: This first
subtitle: Like Swiggy and This first
nodes: Locator | Wait | Data | Then
captions: id | visible | fresh | bug
pill: ok | focus
step: 1. Locator | Is the id stable? | focus: 0
step: 2. Wait | Is there a condition, not a sleep? | focus: 1
step: 3. Data | Is the row fresh? | focus: 2
step: 4. Then | Then consider a product bug. | focus: 3
:::

On every flaky suspicion, ask the same three questions. Is the locator absolute or random? Is the wait a sleep? Is the data shared? After the three, look at the product. On a food app like Swiggy you can ask these in one minute. The program's fixes are the three answers. Remember them. In an interview, give the SAVE10 example. Say the fresh code passes. Say the numbers are a classroom. Say you did not hide it with a retry. That minute makes you sound senior because you separate cause and fix.

If the three answers are yes and it still fails, write a normal product bug. Remove the flaky label. The label belongs when the result changes. Calling a stable fail flaky breaks the developer's trust. A team like Swiggy needs a true signal. Give a true signal in the classroom too. The program gives a stable output so you can see that the model itself is repeatable. The test should be like that. Repeatable is the target. Flaky is a miss of that target.

### 4.2 Browsers next

:::steps
title: Browsers next
subtitle: Like Swiggy and Browsers next
nodes: One | Many | Same | Gap
captions: now | later | data | layout
pill: ok | focus
step: 1. One | The model is one browser for now. | focus: 0
step: 2. Many | The next chapter has three names. | focus: 1
step: 3. Same | Data stays fresh on every browser. | focus: 2
step: 4. Gap | A layout gap can be a separate cause. | focus: 3
:::

The next chapter has chromium, firefox, and webkit. Do not blame the browser for a flake until you have seen two runs on one browser. A site like Swiggy can run on all three. You will not launch all three. You will print the names. A shared coupon will fail on every browser if the code is the same. A fresh code will pass on every browser. Changing the browser is not the data fix. Data first, then the browser. Reverse that and you will hunt a layout while the coupon was already spent.

The sentence for this chapter: flaky means pass and fail with no product change, and you name timing, animation, or shared data before you blame the product. The Swiggy coupon story is SAVE10. The fix is a fresh row. Sleep is not the fix. Retry is not the fix. Those four lines recall the whole chapter. Say them and move on. Cross-browser comes after that, with no launch.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Flaky means pass and fail with no product change. | Pass and fail, no product change.
line: I name timing, animation, or shared data. | Name one of the three causes.
line: A fresh coupon is the fix for shared data. | A fresh coupon fixes shared data.
line: Sleep is not the fix. | Sleep is not the fix.
line: A retry is temporary, not a fix. | A retry is temporary.
line: I run the test alone before I blame the suite. | Run the test alone first.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three causes.** FlakyCause joins three causes to three fixes. timing becomes wait until visible. animation becomes wait until idle. shared-data becomes fresh row per test. The output is three lines in a fixed order. There is no random source, so this model is not itself flaky. A real suite is flaky when the cause stays in the code. On a checkout like Swiggy the button arrives after a spinner. You claim no spinner seconds. You name the cause. Sleep 5 seconds is not in the three lines. If you think that is the fix, read the chapter again.
- **2. Timing and animation.** Timing is flaky when the button sometimes arrives in 200 ms and sometimes in 800 ms, and you kept a 500 ms sleep. Sometimes pass, sometimes fail. Wait until visible clicks at both speeds as long as they are inside the limit. A menu image like Swiggy can be slow. You do not call 800 their number. You name the condition. The timing line of FlakyCause prints that fix. You can join it to the numbers in the WaitTimeout chapter. They are one story. Sleep is the villain of that story.
- **3. Shared data in more detail.** Share is not only a coupon. A demo user whose address the first test changes, while the second test expects the old address, is shared data too. A cart that still holds an item is the same. An app like Swiggy has both an address and a cart. You do not write a real address. You write a lesson row: user demo-a, cart empty at the start. Each test starts empty or with its own item. Delete at the end. Unique is better than delete, as with the coupon. The data folder of the framework holds these rows. A hardcoded SAVE10 inside the test breaks the rule.
- **4. The habit.** On every flaky suspicion, ask the same three questions. Is the locator absolute or random? Is the wait a sleep? Is the data shared? After the three, look at the product. On a food app like Swiggy you can ask these in one minute. The program's fixes are the three answers. Remember them. In an interview, give the SAVE10 example. Say the fresh code passes. Say the numbers are a classroom. Say you did not hide it with a retry. That minute makes you sound senior because you separate cause and fix.

## Practice Questions

1. What is the definition of flaky?

:::answer
**Answer:** The test passes and fails with no product change. The build stays the same.

1. One fail is still one fail.
2. A second run that passes is a hypothesis.
3. The hypothesis stays out of the steps.
4. There are three causes.

**Edges:** A stable timeout is not flaky.
:::

2. What are the three causes and their fixes?

:::answer
**Answer:** Timing is wait until visible. Animation is wait until idle. Shared data is a fresh row per test.

1. The program prints three lines.
2. Sleep is not the fix for all three.
3. Do not write three causes in one ticket.
4. There is no random source in this model.

**Edges:** There is no claim of a Swiggy flake rate.
:::

3. Why does SAVE10 fail the second time?

:::answer
**Answer:** It was already used. The fresh code SAVE10-a passes.

1. This is not a live offer.
2. Suite order changes the result.
3. A unique code is better than cleanup.
4. Keep the row in the data folder.

**Edges:** A hardcoded coupon inside the test breaks the rule.
:::

4. Why is animation different from visible?

:::answer
**Answer:** The button is visible and still moving. The click lands in the wrong place. Idle is the end of the motion.

1. A long timeout is still flaky.
2. There is no pixel compare in this course.
3. The drawer time is a classroom number.
4. The screenshot comes later.

**Edges:** Visible alone is not enough.
:::

5. The test passes alone and fails in the suite. What do you look for?

:::answer
**Answer:** Shared data. A dependency on order. A coupon, a user, or a cart.

1. Running alone is the first step.
2. An address change is share too.
3. Do not write a real address.
4. A fresh row is the fix.

**Edges:** Changing the browser is not the data fix.
:::

6. Why do you not call a retry a fix?

:::answer
**Answer:** A retry shows a pass and leaves the cause. Write in the report that you retried and it is still not a fix.

1. The program does not retry.
2. A direct result is better.
3. There is no claim about a pipeline.
4. Call it temporary.

**Edges:** A hidden result makes the suite a lie.
:::

## Assignment

Build a table of the three causes: cause, signal, and fix. In one column write the SAVE10 shared example. Then write a new Java class that prints a separate fix for animation and for timing, and fail already edited for a shared user. Concept model, no random, no sleep. Do not edit FlakyCause.java. Do not write a real Swiggy coupon.

## Q&A

:::qa
What is a flaky test?
---
A test that passes and fails on the same build with no product change. One fail is not yet flaky. It is one fail. The second run builds the hypothesis.

The three causes are timing, animation, and shared data. Sleep and retry are not the fixes. There is no claim of a Swiggy rate.
:::

:::qa
Why is sleep not the fix for timing?
---
The button sometimes arrives in 200 ms and sometimes in 800. A 500 ms sleep gets stuck in the middle. wait until visible catches both while they are inside the limit.

If every run times out, that is a stable fail, not flaky. Do not invent a percentage without a count.
:::

:::qa
How do you tell animation apart from visible?
---
Visible means it showed. Idle means it stopped. A click in between lands in the wrong place. The fix is wait until idle.

A long timeout is a slow flake. There is no pixel compare here. Name it animation when there is motion.
:::

:::qa
Why does a shared coupon break even before parallel runs?
---
Even sequentially, without cleanup the second test picks up the leftover. The order changed and the result changed.

A unique code is better than cleanup. SAVE10-a passes. It is not a real offer. Keep the row in the data folder.
:::

:::qa
How do you write a retry in the report?
---
Retried 2, still not a fix. The cause is a separate line. The retry is temporary.

The program gives pass or fail directly. Hiding it makes the suite a lie. You claim nothing about a pipeline.
:::

:::qa
When do you write a product bug?
---
When the locator is stable, the wait is a condition, the data is fresh, and every run still fails. Then remove the flaky label.

When the result changes, it is flaky. When the result stays, it is a stable fail. Keep the signal true.
:::

