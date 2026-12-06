---
title: Waits
slug: waits
section: ui-automation
description: "Click when the element is visible. Wait while it is hidden. Time out when it is missing. The decision comes from state, not from a sleep."
tags: [wait, timeout, visible]
---

## Introduction

A wait decides whether to click now. If the element is visible, click. If it is hidden, wait. If it stays missing and the limit is crossed, time out. The lesson screen is a play button. This is not a private player from Netflix. It is a classroom control whose state you pass into the program. WaitDecision prints three states: visible click, hidden wait, and missing timeout. WaitTimeout uses numbers to show that 200 still waits, 1000 times out, and visible clicks even when the limit is full. There is no Thread.sleep. There is no browser.

A fresher adds a fixed sleep, such as five seconds before every click. That makes the suite slow and it can still break when the page takes six seconds. A sound wait stops on a condition: visible, enabled, or the text arrived. The time limit exists so the test does not sit forever. An implicit wait puts one default on the whole driver. An explicit wait is one condition on one element. In the lesson you think explicit. Both names come up in interviews. Here you model them without Selenium WebDriverWait. That is why the concept-model comment is there.

## 1. Three decisions

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Three decisions
subtitle: Like Netflix showing the state of a play button
nodes: Visible | Hidden | Missing | Click
captions: go | pause | gone | now
pill: ok | focus
step: 1. Visible | Visible means click. | focus: 0
step: 2. Hidden | Hidden means wait. | focus: 1
step: 3. Missing | Missing becomes timeout after the limit. | focus: 2
step: 4. Click | Click happens when the state is visible. | focus: 3
:::

### 1.1 Action from state

:::steps
title: Action from state
subtitle: Like Netflix and Action from state
nodes: Visible | Hidden | Missing | Click
captions: go | pause | gone | now
pill: ok | focus
step: 1. Visible | Visible means click. | focus: 0
step: 2. Hidden | Hidden means wait. | focus: 1
step: 3. Missing | Missing becomes timeout after the limit. | focus: 2
step: 4. Click | Click happens when the state is visible. | focus: 3
:::

WaitDecision takes one string and returns one action. Visible is click because the user can see the button. Hidden is wait because the button may be in the DOM and still sit under an animation or an overlay. Missing is timeout because the locator found nothing. The three output lines are fixed. You learn that a wait is an if, not a magic sleep. A screen like Netflix can show a play button late. You claim no player timing. You name classroom states. The locator comes from the previous chapter. A wrong locator stays missing no matter how long you wait.

Do not treat hidden and missing as one word. Hidden means the element exists and is not ready for a click. Missing means the locator failed. Each one is a different bug. On hidden, look for an animation or an overlay. On missing, look at the locator. If you call both timeout, you send the developer to the wrong place. The program calls missing a timeout because the test should stop after the limit, and the report should say the locator found nothing. A UI like Netflix can hold many overlays. In the classroom you learn three words: click, wait, and timeout.

The state is given. There is no sleep and no browser. Visible means click, hidden means wait, and missing means timeout.

```java WaitDecision.java run
public class WaitDecision {
    static String decide(String state) {
        if (state.equals("visible")) {
            return "click";
        }
        if (state.equals("hidden")) {
            return "wait";
        }
        return "timeout";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("visible " + decide("visible"));
        System.out.println("hidden " + decide("hidden"));
        System.out.println("missing " + decide("missing"));
    }
}
```

**Expected output**

```output
visible click
hidden wait
missing timeout
```

### 1.2 The limit

:::steps
title: The limit
subtitle: Like Netflix and The limit
nodes: Early | Limit | Ready | Stop
captions: 200 | 1000 | see | end
pill: ok | focus
step: 1. Early | At 200, hidden is still wait. | focus: 0
step: 2. Limit | At 1000, hidden is timeout. | focus: 1
step: 3. Ready | Visible is click even at 1000. | focus: 2
step: 4. Stop | Timeout stops the test. | focus: 3
:::

WaitTimeout makes three calls. 200 with a limit of 1000 and hidden is wait, because time remains and the state is not ready. 1000 and hidden is timeout, because the limit is full and the state is still hidden. 1000 and visible is click, because a ready state wins over the clock. The order lets you see that visible is always click. Sleep does not run here. The numbers are only data. Do not read 1000 as a real Netflix timeout. It is a classroom millisecond count. Your team's limit can differ. The idea is: condition first, clock second, and the clock has an end.

Write a timeout apart from a product fail when the reason is the locator. Title: the play button is still hidden after the lesson limit. Actual: state hidden at 1000. Expected: visible then click. If the button is absent, change the title: the locator found nothing. The two reports differ. An implicit wait can hide the difference because every find gets the same delay and you cannot see which call spent the time. An explicit wait names one element. In an interview say: you wait for a condition on one element, and you keep a limit so the run ends. A fixed sleep is not your first choice.

Waited time and the limit are numbers, not a live clock. A visible state clicks. Crossing the limit times out.

```java WaitTimeout.java run
public class WaitTimeout {
    static String after(int waitedMs, int limitMs, String state) {
        if (state.equals("visible")) {
            return "click";
        }
        if (waitedMs >= limitMs) {
            return "timeout";
        }
        return "wait";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(after(200, 1000, "hidden"));
        System.out.println(after(1000, 1000, "hidden"));
        System.out.println(after(1000, 1000, "visible"));
    }
}
```

**Expected output**

```output
wait
timeout
click
```

## 2. Why not a fixed sleep

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Why not a fixed sleep
subtitle: Like Netflix showing stop on a condition
nodes: Five | Six | Cost | Flake
captions: sleep | late | suite | red
pill: ok | focus
step: 1. Five | Five seconds on every step makes the suite slow. | focus: 0
step: 2. Six | A page that takes six seconds still fails. | focus: 1
step: 3. Cost | Ten steps waste a minute. | focus: 2
step: 4. Flake | Pass and fail can swap with no product change. | focus: 3
:::

### 2.1 Slow and still broken

:::steps
title: Slow and still broken
subtitle: Like Netflix and Slow and still broken
nodes: Five | Six | Cost | Flake
captions: sleep | late | suite | red
pill: ok | focus
step: 1. Five | Five seconds on every step makes the suite slow. | focus: 0
step: 2. Six | A page that takes six seconds still fails. | focus: 1
step: 3. Cost | Ten steps waste a minute. | focus: 2
step: 4. Flake | Pass and fail can swap with no product change. | focus: 3
:::

A fixed sleep loses in two directions. If the page is fast, you waited for nothing. If the page is slow, you clicked too early anyway. Both lose. A condition wait clicks quickly on a fast page and keeps waiting on a slow page until the limit. That is what WaitTimeout shows: wait at 200, click when visible. Timing is a large cause of a flaky test. Flaky means the test passes and fails with no product change. Sleep hides timing. It does not repair it. A media app like Netflix often shows a spinner. You claim no spinner seconds. You name the condition: visible.

Animation is a second reason. The button is on screen and still moving, so the click lands on the wrong coordinate. Do not treat the state as visible until the animation is idle. The flaky chapter gives that its own fix: wait until idle. For now, know that hidden is sometimes the name of an animation. You can see it in a screenshot, and a screenshot does not replace the wait. Condition first. The reporting chapter will attach a screenshot to a fail. Here you decide from a state string. No pixel compare runs.

### 2.2 Implicit and explicit

:::steps
title: Implicit and explicit
subtitle: Like Netflix and Implicit and explicit
nodes: Driver | Element | One | Name
captions: default | one | style | say
pill: ok | focus
step: 1. Driver | Implicit is a default on the whole driver. | focus: 0
step: 2. Element | Explicit is one condition on one element. | focus: 1
step: 3. One | Mixing both at once is hard to reason about. | focus: 2
step: 4. Name | In an interview, say explicit first. | focus: 3
:::

An implicit wait gives every findElement a default time. You forget it is on, and then you add an explicit wait too. Together the timing becomes strange. The lesson rule is: pick one style. Here it is explicit, because you name the state. Keep implicit only when the whole team agrees and you document it. The program does not print implicit. You remember it as a word. Tests for an app like Netflix should share one style. You claim no style of theirs. In the classroom you choose explicit because the state string is clear.

Name an explicit wait after the condition, not after the seconds. Wait until play is visible. Wait 5 seconds is a bad name because it is a sleep. The methods decide and after do that naming job. When you later attach a real driver, the method name can stay and the body can change. That is the point of a concept model. You keep the body as an if so the output can be checked. Real WebDriverWait is not on this machine. Do not import it. The compile would fail. Keep the concept-model comment so a reader knows this is a model.

## 3. A wait in the report

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: A wait in the report
subtitle: Like Netflix showing the reason for a timeout
nodes: Locator | State | Limit | Shot
captions: string | word | number | later
pill: ok | focus
step: 1. Locator | Which string was waiting. | focus: 0
step: 2. State | What the last state was. | focus: 1
step: 3. Limit | What the limit was. | focus: 2
step: 4. Shot | The screenshot belongs to a later chapter. | focus: 3
:::

### 3.1 Which line

:::steps
title: Which line
subtitle: Like Netflix and Which line
nodes: Locator | State | Limit | Shot
captions: string | word | number | later
pill: ok | focus
step: 1. Locator | Which string was waiting. | focus: 0
step: 2. State | What the last state was. | focus: 1
step: 3. Limit | What the limit was. | focus: 2
step: 4. Shot | The screenshot belongs to a later chapter. | focus: 3
:::

Write three facts in a timeout report. Locator: css #play. Last state: hidden. Limit: 1000 lesson ms. Expected: visible. With that, a developer can see that the click never happened. The word timeout alone is not enough. A player like Netflix can hold many buttons. Without the locator you do not know which one. Without the state you do not know whether it was missing or hidden. Without the limit you do not know whether you allowed a millisecond or a minute. These three lines come straight from the concept model. You copy them into a bug when a classroom page is actually late. There is no page here, so the bug is optional. The facts are required.

If timeout keeps returning, check the locator first, then the product. An absolute xpath will go missing and time out. Do not call that a slow product. The reject from the locator chapter earns its place here. If a stable id still times out, then look at the state. If it stays hidden, think animation or overlay. If it stays missing, the hook is gone. That order is the cheap debug. The reverse order takes you inside the player when the string was wrong. A fresher should be able to say this order. The wait chapter follows the locator chapter for that reason.

### 3.2 After the click

:::steps
title: After the click
subtitle: Like Netflix and After the click
nodes: Click | Next | Text | Stop
captions: go | state | word | done
pill: ok | focus
step: 1. Click | Click only after visible. | focus: 0
step: 2. Next | The next screen has its own wait. | focus: 1
step: 3. Text | The expected text is a separate condition. | focus: 2
step: 4. Stop | One wait, one condition. | focus: 3
:::

After the click, the next wait belongs to the next element. After play, you wait until the title is visible, and you still do not sleep. Do not put two conditions in one wait. If you need visible and text together, use two waits or one clearly named condition. In the lesson, play visible is separate from title text. Stuff both into one if and the fail becomes fuzzy. The page object chapter will keep these waits inside methods, not inside the test. For now, think of the method name: clickPlayWhenVisible. The name states the condition. A flow like Netflix changes many screens. Each screen has its own wait.

Data-driven rows come later. Each row should share the same wait condition, not a private sleep. Different seconds for Pune and Jaipur make the run flaky. Keep one condition and separate data. That is a rule of a later chapter. Remember it now. The limit in WaitTimeout is the same 1000 across the three calls. Do not change the limit per row unless the requirement says one screen is slow on purpose. Document a slow screen. Do not hide it. In the classroom every screen uses one limit.

## 4. The answer you say

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The answer you say
subtitle: Like Netflix showing condition then the limit
nodes: If | Limit | Sleep | Report
captions: state | end | no | facts
pill: ok | focus
step: 1. If | I branch on the state. | focus: 0
step: 2. Limit | The limit gives the test an end. | focus: 1
step: 3. Sleep | A fixed sleep is not the first choice. | focus: 2
step: 4. Report | On timeout I write the locator and the state. | focus: 3
:::

### 4.1 Thirty seconds

:::steps
title: Thirty seconds
subtitle: Like Netflix and Thirty seconds
nodes: If | Limit | Sleep | Report
captions: state | end | no | facts
pill: ok | focus
step: 1. If | I branch on the state. | focus: 0
step: 2. Limit | The limit gives the test an end. | focus: 1
step: 3. Sleep | A fixed sleep is not the first choice. | focus: 2
step: 4. Report | On timeout I write the locator and the state. | focus: 3
:::

The interview line: you click when the element is visible, you wait while it is hidden, and you time out when the limit passes and it is still missing. You do not start with a fixed sleep. The lesson numbers are 200 and 1000, a classroom, not a Netflix player budget. Then say the three output lines. That is enough. If they ask about implicit waits, say that is a driver default and you prefer an explicit condition so you know which element is waiting. Mixing the two makes time strange. One style, written down.

If they ask about flaky timing, say three causes get detail later: timing, animation, and shared data. This chapter catches timing with a condition. Idle-after-animation is the next fix. A shared coupon is a different chapter. You can name all three now and show the timing model now. The Netflix name only says a play button can arrive late. You do not know their incident times. You know the states. That is the honest answer.

### 4.2 Your own model

:::steps
title: Your own model
subtitle: Like Netflix and Your own model
nodes: New | Fixed | Comment | Out
captions: class | lines | mark | match
pill: ok | focus
step: 1. New | Put a new state in a new class. | focus: 0
step: 2. Fixed | Keep the output in a fixed order. | focus: 1
step: 3. Comment | Write the concept-model comment. | focus: 2
step: 4. Out | Match the expected lines to the run. | focus: 3
:::

In the assignment you can add an enabled state. Visible but disabled is wait. Visible and enabled is click. That is a new if. Do not push it into WaitDecision. New file, new public class, a concept-model comment, no sleep, and no WebDriver import. Write three or four output lines yourself. Do not hunt a real Netflix control. Classroom names are enough. When the output matches, the page object chapter will keep this decision inside a method. The test will only say clickPlay. The wait stays inside the method.

This chapter closes on click, wait, and timeout. Those three mean something when the locator is right. When the locator is wrong, timeout is the name of missing. Sleep hides both. Write the condition. Write the limit. Write both in the report. The next chapter's page object will wrap the three inside a class so the test does not repeat them. The split matters on a screen like Netflix. It matters in the classroom too. A browser still will not start. The model is enough.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I click when the element is visible. | Click when it is visible.
line: I wait while it is hidden. | Wait while it is hidden.
line: I time out when the limit passes and it is still missing. | Timeout when it is still missing after the limit.
line: A fixed sleep is not my first choice. | A fixed sleep is not the first choice.
line: I write the locator and the last state in the report. | Write the locator and the last state.
line: These numbers are a classroom limit. | These numbers are a classroom limit.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three decisions.** WaitDecision takes one string and returns one action. Visible is click because the user can see the button. Hidden is wait because the button may be in the DOM and still sit under an animation or an overlay. Missing is timeout because the locator found nothing. The three output lines are fixed. You learn that a wait is an if, not a magic sleep. A screen like Netflix can show a play button late. You claim no player timing. You name classroom states. The locator comes from the previous chapter. A wrong locator stays missing no matter how long you wait.
- **2. Why not a fixed sleep.** A fixed sleep loses in two directions. If the page is fast, you waited for nothing. If the page is slow, you clicked too early anyway. Both lose. A condition wait clicks quickly on a fast page and keeps waiting on a slow page until the limit. That is what WaitTimeout shows: wait at 200, click when visible. Timing is a large cause of a flaky test. Flaky means the test passes and fails with no product change. Sleep hides timing. It does not repair it. A media app like Netflix often shows a spinner. You claim no spinner seconds. You name the condition: visible.
- **3. A wait in the report.** Write three facts in a timeout report. Locator: css #play. Last state: hidden. Limit: 1000 lesson ms. Expected: visible. With that, a developer can see that the click never happened. The word timeout alone is not enough. A player like Netflix can hold many buttons. Without the locator you do not know which one. Without the state you do not know whether it was missing or hidden. Without the limit you do not know whether you allowed a millisecond or a minute. These three lines come straight from the concept model. You copy them into a bug when a classroom page is actually late. There is no page here, so the bug is optional. The facts are required.
- **4. The answer you say.** The interview line: you click when the element is visible, you wait while it is hidden, and you time out when the limit passes and it is still missing. You do not start with a fixed sleep. The lesson numbers are 200 and 1000, a classroom, not a Netflix player budget. Then say the three output lines. That is enough. If they ask about implicit waits, say that is a driver default and you prefer an explicit condition so you know which element is waiting. Mixing the two makes time strange. One style, written down.

## Practice Questions

1. What action follows visible, hidden, and missing?

:::answer
**Answer:** Visible clicks. Hidden waits. Missing becomes timeout after the limit.

1. The program prints three lines.
2. There is no sleep.
3. A wrong locator stays missing.
4. Hidden and missing are different bugs.

**Edges:** 1000 is not a real Netflix timeout.
:::

2. What does WaitTimeout do at 200 and at 1000?

:::answer
**Answer:** 200 and hidden is wait. 1000 and hidden is timeout. 1000 and visible is click.

1. Visible wins over the clock.
2. The numbers are data, not a live clock.
3. The limit has an end.
4. The three calls are in a fixed order.

**Edges:** Your team's limit can differ.
:::

3. Why is a fixed sleep weak?

:::answer
**Answer:** A fast page wastes the time and a slow page still gets an early click. Both lose.

1. A condition clicks early on a fast page.
2. Timing is a large flaky cause.
3. Flaky means pass and fail with no product change.
4. Idle after animation is a separate fix.

**Edges:** Sleep hides timing.
:::

4. What is the difference between implicit and explicit?

:::answer
**Answer:** Implicit is a driver default. Explicit is one condition on one element.

1. Mixing both makes time strange.
2. The lesson chooses explicit.
3. Name the wait after the condition, not the seconds.
4. Do not import WebDriverWait.

**Edges:** Document one style.
:::

5. Which facts belong in a timeout report?

:::answer
**Answer:** The locator, the last state, the limit, and the expected visible.

1. The word timeout alone is not enough.
2. If it is missing, write that the locator found nothing.
3. Check the locator first, then the product.
4. An absolute xpath can become missing.

**Edges:** The screenshot belongs to a later chapter.
:::

6. How does an enabled state join the assignment?

:::answer
**Answer:** Visible and disabled is wait. Visible and enabled is click. New class, not the old file.

1. Keep the concept-model comment.
2. Do not add a sleep.
3. Do not import WebDriver.
4. Write the output yourself and match it.

**Edges:** Later the test will only say clickPlay.
:::

## Assignment

Write a new class that prints wait for visible-disabled and click for visible-enabled. Also keep wait for hidden and timeout for missing. Add a concept-model comment, no sleep, and no WebDriver import. Write four expected lines and match them to the run. Do not edit WaitDecision.java. Do not measure a real Netflix control. Keep the numbers in the classroom.

## Q&A

:::qa
What do you check before a click?
---
The state. Visible means click. Hidden means wait. Missing becomes timeout after the limit. That is an if, not a sleep.

A wrong locator stays missing. First the stable id from the locator chapter, then this wait. 200 and 1000 are classroom numbers, not a player budget.
:::

:::qa
How does a fixed sleep become flaky?
---
Sometimes the page arrives before the sleep and you waste the time. Sometimes the page arrives after the sleep and the click is early. Pass and fail swap with no product change.

A condition wait clicks early on a fast page and waits up to the limit on a slow page. Timing is one flaky cause. Animation and shared data are separate causes.
:::

:::qa
Why do you avoid making an implicit wait the default?
---
Every find gets the same delay and you cannot see which call spent the time. An explicit wait names one element.

Using both together makes time strange. The lesson picks one style: explicit. If a team keeps implicit, document it. Do not hide it.
:::

:::qa
What do you write in a timeout bug?
---
The locator, the last state, the limit, and the expected result. The word timeout alone is not enough. Hidden and missing get different titles.

Check the locator first. An absolute xpath can go missing and make the product look slow. Go inside the player only after a stable id still times out.
:::

:::qa
What is the concept model standing in for?
---
WebDriverWait or Playwright auto-wait. Those libraries are not on this machine. An if on the state prints the same decision.

Do not import them. The compile would fail. Keep a name that can later take a real body, such as click when visible. Keep the output fixed.
:::

:::qa
Why do you avoid two conditions in one wait?
---
The fail would not say whether visible was missing or the text never arrived. Play visible is separate from title text.

A page object will keep these inside methods. The test only names the action. Each screen has its own wait. Do not change the limit per data row unless the requirement says so.
:::

