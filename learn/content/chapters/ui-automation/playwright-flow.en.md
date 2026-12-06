---
title: "A Playwright Flow"
slug: playwright-flow
section: ui-automation
description: "Playwright auto-waits before a click. Ready false waits and ready true clicks. No browser opens."
tags: [playwright, auto-wait, expect]
---

## Introduction

A Playwright flow also waits until ready before a click. The difference is that the wait often hides inside the action. You do not write a separate sleep. The lesson button is pay. This is not a private page from Google. It is a classroom control. PlaywrightFlow prints auto-wait css #pay when ready is false and click css #pay when ready is true. PlaywrightReady prints pass visible when visible and fail not visible when hidden. Both are concept models. There is no browser, no network, and no Playwright jar. The output is fixed.

In the Selenium chapter you named the wait as its own step. In Playwright that step sticks to the action. The ideas are one: no click while hidden. The syntax differs. Say that in an interview. A button on a search page like Google can arrive late. You claim no timing. You pass a boolean named ready. The page object still applies. The test says pay. The method auto-waits inside. The locator css #pay is a stable id. An absolute xpath stays out of this flow too.

## 1. Auto-wait

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Auto-wait
subtitle: Like Google showing when the pay button is ready
nodes: False | True | Click | Hide
captions: wait | go | css | inside
pill: ok | focus
step: 1. False | Ready false prints auto-wait. | focus: 0
step: 2. True | Ready true prints click. | focus: 1
step: 3. Click | Both lines keep the same locator. | focus: 2
step: 4. Hide | The wait hides inside the action. | focus: 3
:::

### 1.1 The ready flag

:::steps
title: The ready flag
subtitle: Like Google and The ready flag
nodes: False | True | Click | Hide
captions: wait | go | css | inside
pill: ok | focus
step: 1. False | Ready false prints auto-wait. | focus: 0
step: 2. True | Ready true prints click. | focus: 1
step: 3. Click | Both lines keep the same locator. | focus: 2
step: 4. Hide | The wait hides inside the action. | focus: 3
:::

PlaywrightFlow takes one boolean. False means the button is not ready, so auto-wait. True means click. The locator css #pay is on both lines so you see that the string did not change and the decision did. This is like SeleniumFlow, with the wait word stuck to the action. On a page like Google you write fewer separate wait lines when the tool waits by itself. In the classroom you still know the wait happened. Hidden is not the same as forgotten. In the report you can write auto-wait then click. Writing only click is thin when the fail is about timing.

Auto-wait still has a limit. It does not wait forever. You can think of the wait chapter's 1000 classroom milliseconds here. The program does not print that number because this chapter shows the decision, not the clock. If you forget the limit, a test can sit forever. Real Playwright has a default timeout. Do not turn that number into a Google number. When you build a project, read the docs. Here a boolean is enough. The concept-model comment exists because the jar is missing.

This models Playwright auto-wait. Ready false prints auto-wait and ready true prints click. There is no browser.

```java PlaywrightFlow.java run
public class PlaywrightFlow {
    static String act(boolean ready) {
        if (ready) {
            return "click css #pay";
        }
        return "auto-wait css #pay";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(act(false));
        System.out.println(act(true));
    }
}
```

**Expected output**

```output
auto-wait css #pay
click css #pay
```

### 1.2 Expect visible

:::steps
title: Expect visible
subtitle: Like Google and Expect visible
nodes: See | Pass | Hide | Fail
captions: state | ok | no | line
pill: ok | focus
step: 1. See | A visible state is a pass. | focus: 0
step: 2. Pass | The program prints pass visible. | focus: 1
step: 3. Hide | A hidden state is a fail. | focus: 2
step: 4. Fail | The program prints fail not visible. | focus: 3
:::

PlaywrightReady is a check in the shape of expect. Visible prints pass visible. Hidden prints fail not visible. This is a model of an assertion, not an assertion library. The test expects these words. On a results page like Google you expect the title to be visible, not an html dump. Keep the words short. pass visible means the control showed. fail not visible means it did not. Do not merge both into the single word timeout. Timeout is the end of a wait. Expect is the result. They are different lines in the report.

Read expect together with the locator. Is css #pay visible or not? A wrong locator makes expect fail every time and you will blame the product. String first, then expect. That is the order of the earlier chapters. There is no real Google result id here. The classroom id is pay. If you also want to expect text, keep a separate call: pass text Paid. Do not stuff it into this program. One expect, one question. Two questions, two lines. The atomic rule still holds.

This models an expect-visible check. Visible prints pass and hidden prints fail. No assertion library runs.

```java PlaywrightReady.java run
public class PlaywrightReady {
    static String expectVisible(String state) {
        if (state.equals("visible")) {
            return "pass visible";
        }
        return "fail not visible";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(expectVisible("visible"));
        System.out.println(expectVisible("hidden"));
    }
}
```

**Expected output**

```output
pass visible
fail not visible
```

## 2. Beside Selenium

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Beside Selenium
subtitle: Like Google showing a wait beside or inside
nodes: Sel | Pw | Same | Say
captions: step | inside | idea | both
pill: ok | focus
step: 1. Sel | Selenium names the wait as its own step. | focus: 0
step: 2. Pw | Playwright sticks the wait inside the action. | focus: 1
step: 3. Same | Both refuse a click while hidden. | focus: 2
step: 4. Say | Say both in an interview. | focus: 3
:::

### 2.1 Where it is written

:::steps
title: Where it is written
subtitle: Like Google and Where it is written
nodes: Sel | Pw | Same | Say
captions: step | inside | idea | both
pill: ok | focus
step: 1. Sel | Selenium names the wait as its own step. | focus: 0
step: 2. Pw | Playwright sticks the wait inside the action. | focus: 1
step: 3. Same | Both refuse a click while hidden. | focus: 2
step: 4. Say | Say both in an interview. | focus: 3
:::

The difference is only in the writing. In SeleniumResult, step 3 wait visible is its own line. In PlaywrightFlow, auto-wait is on the same line as the click when ready is false. When ready is true, the line is click and you treat the wait as already done. Both models are sound. A team like Google will choose one tool. You claim no choice of theirs. You can read both. A fresher does not need a fight. The line to say is: you can wait explicitly or you can use auto-wait, and you still need a stable locator.

A weak comparison says Playwright is always fast and Selenium is always slow. Fast or slow depends on the locator and the wait, not on the brand. An absolute xpath breaks both. A fixed sleep makes both flaky. The same would be true on a page like Google. Do not become a poster for a brand. Name the failure: bad locator, still hidden, clicked too early. Those three are independent of the tool. That is why fundamentals came first. The tool came later.

### 2.2 The page method

:::steps
title: The page method
subtitle: Like Google and The page method
nodes: Name | Flag | Return | Test
captions: pay | ready | word | thin
pill: ok | focus
step: 1. Name | The method name is pay. | focus: 0
step: 2. Flag | The ready flag stays inside the method. | focus: 1
step: 3. Return | The return is auto-wait or click. | focus: 2
step: 4. Test | The test only says pay. | focus: 3
:::

The page object rule still holds. The test says pay. The method calls PlaywrightFlow.act. CSS does not appear in the test. On a search like Google the pay button text can change. The name pay stays. The string css #pay stays in a field. The ready flag comes from the test only while you are testing the model. In a real run the page builds the flag from the state. In the concept model you pass the flag so both branches print. Without the flag you would see one line and the other branch would stay dark.

Expect is a separate method, not the inside of click. pay clicks. expectVisible checks. Put both in one method and the return means two things. The test will not know whether the click happened or the assert failed. A page like Google holds many expects. Keep them apart. PlaywrightReady is that separate method. The output says pass or fail, not click. From the word you recognise the layer. If the layers mix, the bug report goes bad.

## 3. When you write a fail

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: When you write a fail
subtitle: Like Google showing pass visible is its own line
nodes: Pass | Fail | Title | Map
captions: see | miss | bug | text
pill: ok | focus
step: 1. Pass | pass visible is the happy path. | focus: 0
step: 2. Fail | fail not visible is the actual result of a bug. | focus: 1
step: 3. Title | The title names the locator and the state. | focus: 2
step: 4. Map | Screen text is a separate map. | focus: 3
:::

### 3.1 Two lines

:::steps
title: Two lines
subtitle: Like Google and Two lines
nodes: Pass | Fail | Title | Map
captions: see | miss | bug | text
pill: ok | focus
step: 1. Pass | pass visible is the happy path. | focus: 0
step: 2. Fail | fail not visible is the actual result of a bug. | focus: 1
step: 3. Title | The title names the locator and the state. | focus: 2
step: 4. Map | Screen text is a separate map. | focus: 3
:::

Write a fail when the expected result is pass visible and the actual result is fail not visible. Title: the pay control stayed hidden. Locator css #pay. Build lesson-42. Do not write a real Google build number. lesson-42 is the classroom. If the actual result is that auto-wait never finished, use a different title: pay never became ready before the lesson limit. The two bugs differ. One is an expect fail. The other is a wait timeout. PlaywrightReady prints the first. The limit case belongs to the wait chapter. Do not merge them here.

If the screen shows Paid, write a map: pass visible means the lesson button shows Paid. A wrong map makes you call the product a fail when only the word differs. There is no exact copy of a Google page here. Keep Paid as a classroom label. When the label changes, change the map. Change the locator only when the id changes. Those are two edits. Do not change both in one commit without a reason. A reviewer should see which line was the product and which line was the hook.

### 3.2 A flaky signal

:::steps
title: A flaky signal
subtitle: Like Google and A flaky signal
nodes: Once | Twice | Cause | Fix
captions: red | green | timing | wait
pill: ok | focus
step: 1. Once | One fail can be timing. | focus: 0
step: 2. Twice | If the next run passes, think flaky. | focus: 1
step: 3. Cause | Timing, animation, or shared data. | focus: 2
step: 4. Fix | Auto-wait catches timing. | focus: 3
:::

If the first run says fail not visible and the second says pass visible, the product may not have changed. That is a flaky signal. Flaky means the test passes and fails with no product change. Playwright auto-wait reduces timing trouble. It does not end the trouble when the cause is animation or shared data. The next chapter has a program for the three causes. Remember the names now. A page like Google can have animation. You claim no animation of theirs. You recognise the signal: same build, two results.

Do not turn a flaky signal into a product bug until you have seen a second run. One fail is one fail. Two results with no code change are a flaky hypothesis. Keep the hypothesis out of the steps, as in the bug chapter. A separate line: the second run passed on the same lesson build. That line tells the developer. PlaywrightReady can print both results if you pass both states. That is what the program does, in one run, because you supply the state. In a real browser you would run twice. In the model you supply both inputs together.

## 4. One answer

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: One answer
subtitle: Like Google showing auto-wait then expect
nodes: Wait | Expect | Locator | Tool
captions: ready | visible | css | either
pill: ok | focus
step: 1. Wait | Ready false is auto-wait. | focus: 0
step: 2. Expect | Visible is pass. Hidden is fail. | focus: 1
step: 3. Locator | css #pay is a stable id. | focus: 2
step: 4. Tool | Selenium or Playwright, the order stays. | focus: 3
:::

### 4.1 Thirty seconds

:::steps
title: Thirty seconds
subtitle: Like Google and Thirty seconds
nodes: Wait | Expect | Locator | Tool
captions: ready | visible | css | either
pill: ok | focus
step: 1. Wait | Ready false is auto-wait. | focus: 0
step: 2. Expect | Visible is pass. Hidden is fail. | focus: 1
step: 3. Locator | css #pay is a stable id. | focus: 2
step: 4. Tool | Selenium or Playwright, the order stays. | focus: 3
:::

Thirty seconds: Playwright waits inside the action. If it is not ready, auto-wait. If it is ready, click. Expect visible is a separate check. The locator is a stable css id. This is not a Google page. It is a classroom pay button. In Selenium the wait was its own step. The idea is the same. You do not fight about brands. You name the failure. Say that and show the two program lines. Do not write a long import on the whiteboard. The import would not compile here.

If they ask whether you have run Playwright, tell the truth: in this course you ran a model, not the jar. You pass a ready flag and print both branches. In a real project you will take the version from the docs and keep the same method name on the page object. That honest line works in an interview at Google or anywhere else. A claim that you automated their site will not hold. Name the classroom. Show the skill.

### 4.2 Folders next

:::steps
title: Folders next
subtitle: Like Google and Folders next
nodes: Tests | Pages | Data | Config
captions: calls | methods | rows | url
pill: ok | focus
step: 1. Tests | Tests only say pay. | focus: 0
step: 2. Pages | Pages keep the locator and the wait. | focus: 1
step: 3. Data | Data rows are a separate folder. | focus: 2
step: 4. Config | The url lives in config. | focus: 3
:::

The next chapter is folders: tests, pages, data, and config. The Playwright flow will live in pages. The test folder will keep only the call. The data folder will keep cities or amounts. Config will keep a url, not a password. A large repo like Google would split this way. You claim no repo of theirs. You learn four names. The flow is still one file because the chapter is small. A folder appears when the files grow. Design first, then the folder. Reverse that and you get a jungle of empty folders.

Assignment: a new class that prints auto-wait and click for a search button, plus a separate method that prints pass or fail for visible. Concept model, no jar, no sleep. Do not edit PlaywrightFlow.java. Do not scrape a real Google search box. The classroom id search-go is enough. Two methods, two outputs. When both match, you are ready for the framework shape. The question there will be which folder these methods live in.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Playwright waits inside the action. | The wait sits inside the action.
line: If it is not ready, I auto-wait. | Not ready means auto-wait.
line: Expect visible is a separate check. | Expect visible is separate.
line: I still need a stable locator. | A stable locator is still required.
line: I will not fight about the tool brand. | No fight about the brand.
line: Two results on the same build can mean flaky. | Same build, two results, maybe flaky.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Auto-wait.** PlaywrightFlow takes one boolean. False means the button is not ready, so auto-wait. True means click. The locator css #pay is on both lines so you see that the string did not change and the decision did. This is like SeleniumFlow, with the wait word stuck to the action. On a page like Google you write fewer separate wait lines when the tool waits by itself. In the classroom you still know the wait happened. Hidden is not the same as forgotten. In the report you can write auto-wait then click. Writing only click is thin when the fail is about timing.
- **2. Beside Selenium.** The difference is only in the writing. In SeleniumResult, step 3 wait visible is its own line. In PlaywrightFlow, auto-wait is on the same line as the click when ready is false. When ready is true, the line is click and you treat the wait as already done. Both models are sound. A team like Google will choose one tool. You claim no choice of theirs. You can read both. A fresher does not need a fight. The line to say is: you can wait explicitly or you can use auto-wait, and you still need a stable locator.
- **3. When you write a fail.** Write a fail when the expected result is pass visible and the actual result is fail not visible. Title: the pay control stayed hidden. Locator css #pay. Build lesson-42. Do not write a real Google build number. lesson-42 is the classroom. If the actual result is that auto-wait never finished, use a different title: pay never became ready before the lesson limit. The two bugs differ. One is an expect fail. The other is a wait timeout. PlaywrightReady prints the first. The limit case belongs to the wait chapter. Do not merge them here.
- **4. One answer.** Thirty seconds: Playwright waits inside the action. If it is not ready, auto-wait. If it is ready, click. Expect visible is a separate check. The locator is a stable css id. This is not a Google page. It is a classroom pay button. In Selenium the wait was its own step. The idea is the same. You do not fight about brands. You name the failure. Say that and show the two program lines. Do not write a long import on the whiteboard. The import would not compile here.

## Practice Questions

1. What does PlaywrightFlow do when ready is false and when it is true?

:::answer
**Answer:** False prints auto-wait css #pay. True prints click css #pay.

1. The locator is the same on both lines.
2. The wait is inside the action.
3. There is no jar.
4. The limit is not forever.

**Edges:** Do not call 1000 a Google timeout.
:::

2. Why is expect visible separate from the click?

:::answer
**Answer:** The return should mean one thing. A click and an assert fail become fuzzy inside one method.

1. pass visible is the happy path.
2. fail not visible is a separate bug.
3. Timeout is a different line.
4. One expect, one question.

**Edges:** A text expect is a separate call.
:::

3. What is the difference between Selenium and Playwright here?

:::answer
**Answer:** Selenium names the wait as its own step. Playwright sticks it inside the action. Both refuse a click while hidden.

1. The brand does not make it fast or slow.
2. An absolute xpath breaks both.
3. Both need a stable locator.
4. Do not fight about the tool.

**Edges:** The three failure names are independent of the tool.
:::

4. How does a flaky signal show up?

:::answer
**Answer:** On the same build the first run is fail not visible and the second is pass visible. The product may not have changed.

1. One fail is still one fail.
2. Keep the hypothesis out of the steps.
3. Auto-wait reduces timing trouble.
4. Animation and shared data can remain.

**Edges:** In the model you supply both states in one run.
:::

5. What is the job of the Paid map?

:::answer
**Answer:** pass visible means the lesson button shows Paid. Change the locator only when the id changes.

1. When the label changes, change the map.
2. Do not put both edits in one commit without a reason.
3. There is no exact Google copy.
4. The classroom label is Paid.

**Edges:** A wrong map makes the product look like a fail.
:::

6. What is the true answer to whether you have run Playwright?

:::answer
**Answer:** In this course you ran a model, not the jar. In a real project you will take the version from the docs.

1. The method name will stay.
2. Do not claim you automated their site.
3. Name the classroom pay button.
4. The import would not compile here.

**Edges:** The honest line works in an interview.
:::

## Assignment

Write a new class for a search button. For search-go, ready false prints auto-wait css #search-go and ready true prints click css #search-go. A separate method prints pass visible or fail not visible. Concept model, no sleep, no jar import. Do not edit PlaywrightFlow.java. Do not scrape a Google page. Write the two output blocks yourself.

## Q&A

:::qa
What does auto-wait mean?
---
The action itself waits until the control is ready. You do not write a separate sleep. The program prints auto-wait when ready is false and click when it is true.

A limit still exists. A forever wait sticks the test. The classroom uses a boolean. There is no Google timeout number here.
:::

:::qa
Are expect and timeout the same thing?
---
No. Expect is the result: visible or not. Timeout is the end of a wait when the limit is full.

Each bug title is different. PlaywrightReady prints the expect. The limit case lives in the wait chapter. Do not merge them.
:::

:::qa
How do you compare with Selenium without a fight?
---
Selenium writes the wait as its own step. Playwright keeps it inside the action. Both refuse a click while hidden. Both need a locator.

The brand does not make it fast. An absolute xpath and a sleep break both tools. I name the failure.
:::

:::qa
What does the page object do in the Playwright model?
---
The test says pay. The method keeps the flag and the locator. CSS stays out of the test. Expect is a separate method so the return means one thing.

In the model the test passes the ready flag so both branches show. In a real run the page builds the flag from the state.
:::

:::qa
What do two results on the same build mean?
---
It can be a flaky signal. One fail is still one fail. If the second run passes, write a hypothesis, not inside the steps.

Auto-wait reduces timing trouble. Animation and shared data are another chapter. Same build, two results: that is the signal.
:::

:::qa
Why do you not run the Playwright jar?
---
It is not part of this course's CI on this machine. An import would break the compile. A model if prints the same decision.

The truth is that I ran the model. In a real project I will take the version from the docs. I will not claim I automated their site.
:::

