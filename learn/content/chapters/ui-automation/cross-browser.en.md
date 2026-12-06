---
title: "Cross-Browser Checks"
slug: cross-browser
section: ui-automation
description: "The names chromium, firefox, and webkit. Nothing is launched. A layout gap fails only when the flag is true."
tags: [browser, chromium, webkit]
---

## Introduction

Cross-browser means thinking about the same lesson flow on three engines: chromium, firefox, and webkit. No browser launches on this machine. BrowserMatrix prints pass lesson for the three names, in a fixed order. BrowserGap prints fail layout when the browser is webkit and cssGap is true. Everything else is pass layout. This is not a private client from WhatsApp. It is a classroom chat screen with a send button. You claim no real message history. You learn the names and one layout flag. The concept-model comment is there because no engine started.

A fresher promises to run the whole suite on every browser. That is expensive and it often gives a flake the name of a browser. First make the flow stable on one browser. Then run the same cases on the next. A layout gap is a different bug from timing. An app like WhatsApp lives on many platforms. You claim no support matrix. In the classroom you keep three names. The order is always chromium, firefox, webkit so the output does not move. A random order would look flaky even though the model is stable.

## 1. Three names

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Three names
subtitle: Like WhatsApp showing one lesson on three engines
nodes: Chromium | Firefox | Webkit | Same
captions: one | two | three | lesson
pill: ok | focus
step: 1. Chromium | The first line is chromium pass lesson. | focus: 0
step: 2. Firefox | The second is firefox pass lesson. | focus: 1
step: 3. Webkit | The third is webkit pass lesson. | focus: 2
step: 4. Same | The lesson is the same on all three. | focus: 3
:::

### 1.1 A fixed order

:::steps
title: A fixed order
subtitle: Like WhatsApp and A fixed order
nodes: Chromium | Firefox | Webkit | Same
captions: one | two | three | lesson
pill: ok | focus
step: 1. Chromium | The first line is chromium pass lesson. | focus: 0
step: 2. Firefox | The second is firefox pass lesson. | focus: 1
step: 3. Webkit | The third is webkit pass lesson. | focus: 2
step: 4. Same | The lesson is the same on all three. | focus: 3
:::

BrowserMatrix walks an array and prints pass lesson beside each name. Pass here means the model treats the flow as complete, not that a real click happened. Read this print as the skeleton of a report. On a chat like WhatsApp the send button may or may not keep the same id on three engines. You claim nothing. You keep the classroom id send, and the matrix holds only the engine name. The locator is another chapter. Here the engine name is the topic. Do not join them into one string. css #send is one column. chromium is another column.

Why is the order fixed? Because CI wants the same lines. If you launched engines in parallel, the print order could move. This course forbids the launch and forbids the race. The array order is the report order. You do not know the order of real WhatsApp devices. You know the classroom order. In an interview say: you would run the same cases, and you would print results in a fixed order so the report does not look flaky. A fixed order is a small discipline that matters in a large suite.

Three browser names print pass in a fixed order. No browser is launched.

```java BrowserMatrix.java run
public class BrowserMatrix {
    public static void main(String[] args) {
        // concept-model
        String[] browsers = {"chromium", "firefox", "webkit"};
        for (String browser : browsers) {
            System.out.println(browser + " pass lesson");
        }
    }
}
```

**Expected output**

```output
chromium pass lesson
firefox pass lesson
webkit pass lesson
```

### 1.2 A layout gap

:::steps
title: A layout gap
subtitle: Like WhatsApp and A layout gap
nodes: Chrome | Gap | Clean | Split
captions: pass | fail | pass | bug
pill: ok | focus
step: 1. Chrome | Chromium passes even when the gap flag is true. | focus: 0
step: 2. Gap | Webkit with gap true is fail layout. | focus: 1
step: 3. Clean | Webkit with gap false is pass. | focus: 2
step: 4. Split | A layout bug is not a timing bug. | focus: 3
:::

BrowserGap makes three calls. chromium with cssGap true is pass layout, because the lesson gap is on webkit. webkit with true is fail layout. webkit with false is pass layout. The three lines are fixed. You see that the browser name alone does not fail the check. The flag is required. A composer like WhatsApp might have a CSS difference. You do not measure that difference. You pass a flag. There is no real screenshot here. fail layout means a separate title in the report: the send button overlaps the text on webkit only. Do not use the timing title.

If chromium also fails, the gap is no longer webkit only. Then think product bug or locator bug. The program still passes chromium when the flag is true, because that is the lesson. In the assignment you can write a case where both fail, in a new class. There is no WhatsApp bug database here. You learn the rule: fail on one engine and pass on another is a layout candidate. Fail on every engine is not a layout candidate. That split saves debug time.

A layout gap fails only on webkit when the flag is true. Chromium stays pass. Nothing is launched.

```java BrowserGap.java run
public class BrowserGap {
    static String check(String browser, boolean cssGap) {
        if (browser.equals("webkit") && cssGap) {
            return "fail layout";
        }
        return "pass layout";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("chromium " + check("chromium", true));
        System.out.println("webkit " + check("webkit", true));
        System.out.println("webkit " + check("webkit", false));
    }
}
```

**Expected output**

```output
chromium pass layout
webkit fail layout
webkit pass layout
```

## 2. How much to run

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: How much to run
subtitle: Like WhatsApp showing not the whole suite
nodes: Smoke | Deep | One | Cost
captions: all | one | first | time
pill: ok | focus
step: 1. Smoke | Smoke can run on three engines. | focus: 0
step: 2. Deep | The deep suite stays on one engine. | focus: 1
step: 3. One | Make chromium stable first. | focus: 2
step: 4. Cost | Think of three times the time in the classroom. | focus: 3
:::

### 2.1 Three on smoke

:::steps
title: Three on smoke
subtitle: Like WhatsApp and Three on smoke
nodes: Smoke | Deep | One | Cost
captions: all | one | first | time
pill: ok | focus
step: 1. Smoke | Smoke can run on three engines. | focus: 0
step: 2. Deep | The deep suite stays on one engine. | focus: 1
step: 3. One | Make chromium stable first. | focus: 2
step: 4. Cost | Think of three times the time in the classroom. | focus: 3
:::

Running the full regression on three browsers every day is often outside the budget. The lesson plan: smoke on three names, the deep suite on chromium only, and layout cases extra on webkit. This is not an official WhatsApp policy. It is a classroom split. Time becomes three times larger if you put everything on all three. A flake will also look three times larger if sleep is still in the code. Remove flaky on one engine first. Then the matrix. Reverse that and you will see three red bars with one cause.

Smoke here is the same small set from the earlier track: a send like a login, one message lesson-hi, the composer open. That set on three engines. The expected result stays the same. Data stays fresh, because changing the browser does not repair a shared coupon. On a chat like WhatsApp a message id should be unique. In the classroom, lesson-msg-1 and lesson-msg-2. BrowserMatrix does not print those ids. It prints the engine. Write the id in a separate column in your notebook. One column, one question.

### 2.2 What should stay the same

:::steps
title: What should stay the same
subtitle: Like WhatsApp and What should stay the same
nodes: Case | Data | Expect | Name
captions: flow | fresh | text | engine
pill: ok | focus
step: 1. Case | The same steps on three engines. | focus: 0
step: 2. Data | A fresh row on every engine. | focus: 1
step: 3. Expect | The expected text stays the same. | focus: 2
step: 4. Name | Only the engine name changes. | focus: 3
:::

If you expect Sent on chromium and OK on webkit, you are testing two products. In the lesson the expected result is one. The engine name is an extra column. A fail is when the text differs. A layout fail is when the text is right and the position is wrong. BrowserGap models position, not text. A bubble's text on WhatsApp is a different assertion. Do not merge them. The two fails are different bugs. One is a copy bug. One is a CSS bug. The developer may differ. Your report keeps them apart.

Same data does not mean the same leftover. A fresh row on every engine, and fresh between engines too. Otherwise firefox fails because chromium ate the coupon. You will call it a webkit gap. That is wrong. The SharedCoupon rule applies here too. A media file like WhatsApp can be shared as well. In the classroom, name the file lesson.png and give each run a unique suffix instead of deleting lesson.png. Changing the browser does not create the suffix. You do.

## 3. A report matrix

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: A report matrix
subtitle: Like WhatsApp showing three lines one table
nodes: Engine | Flow | Layout | Note
captions: name | pass | flag | why
pill: ok | focus
step: 1. Engine | The row name is the engine. | focus: 0
step: 2. Flow | The flow column is pass lesson. | focus: 1
step: 3. Layout | The layout column comes from the flag. | focus: 2
step: 4. Note | A fail gets one reason. | focus: 3
:::

### 3.1 The table

:::steps
title: The table
subtitle: Like WhatsApp and The table
nodes: Engine | Flow | Layout | Note
captions: name | pass | flag | why
pill: ok | focus
step: 1. Engine | The row name is the engine. | focus: 0
step: 2. Flow | The flow column is pass lesson. | focus: 1
step: 3. Layout | The layout column comes from the flag. | focus: 2
step: 4. Note | A fail gets one reason. | focus: 3
:::

The table has three rows. chromium: flow pass, layout pass. firefox: flow pass, layout pass, because this sample does not give firefox a gap. webkit: flow pass, layout fail when the flag is true. You do not call firefox inside BrowserGap. Write pass in the notebook until there is a flag. There is no real table of three WhatsApp clients. Your table is a classroom. Do not leave a cell empty. People read an empty cell as pass. Write pass or not run. not run is not a false pass.

Write not run when the plan included the engine and you did not run it. The exit report should show that gap. It is the known gap from the first track. On a release like WhatsApp that line matters. You claim no release. You write the line: webkit layout not run on this lesson build. fail layout is better when you actually sent the flag. The two differ. The program prints fail only when you send true. You can send false and show pass. Both outputs are in the sample.

### 3.2 Not a device lab

:::steps
title: Not a device lab
subtitle: Like WhatsApp and Not a device lab
nodes: Name | Flag | No | Later
captions: engine | css | launch | real
pill: ok | focus
step: 1. Name | You name the engine. | focus: 0
step: 2. Flag | You pass a layout flag. | focus: 1
step: 3. No | You did not run a phone. | focus: 2
step: 4. Later | A real lab is a later project. | focus: 3
:::

This chapter is not a device lab. No phone, no emulator, no cloud grid. You think with a name and a flag. You will learn the difference between WhatsApp Web and mobile when you have a project. Do not claim now that you ran three browsers. Say: I modeled three names and one layout gap. An interviewer respects the truth. Show the model output. Do not invent a launch video. That is the rule of the course. The concept-model comment exists for that truth.

When a project arrives, the same table still works. Engine column, flow column, layout column, reason. The tool will change. The table will not. You are not choosing a WhatsApp stack. You are choosing a report. Without a report, three browsers are three expensive buttons. With a table, they are evidence. BrowserMatrix and BrowserGap model the first two columns of your table. You write the third column in a notebook. Together they become one page that can join the next reporting chapter.

## 4. A straight answer

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: A straight answer
subtitle: Like WhatsApp showing names first, launch later
nodes: Names | Order | Gap | Truth
captions: three | fixed | webkit | model
pill: ok | focus
step: 1. Names | chromium, firefox, webkit. | focus: 0
step: 2. Order | The print stays in a fixed order. | focus: 1
step: 3. Gap | Layout fail is only the webkit flag. | focus: 2
step: 4. Truth | There was no launch. | focus: 3
:::

### 4.1 Thirty seconds

:::steps
title: Thirty seconds
subtitle: Like WhatsApp and Thirty seconds
nodes: Names | Order | Gap | Truth
captions: three | fixed | webkit | model
pill: ok | focus
step: 1. Names | chromium, firefox, webkit. | focus: 0
step: 2. Order | The print stays in a fixed order. | focus: 1
step: 3. Gap | Layout fail is only the webkit flag. | focus: 2
step: 4. Truth | There was no launch. | focus: 3
:::

Thirty seconds: you keep three engine names in a fixed order so the report does not move. Smoke on all three, the deep suite on one. A layout gap is a separate bug. In this lesson webkit fails when the flag is true and chromium does not. You did not launch anything. This is not a WhatsApp matrix. Then show the three lines. That is enough. Do not name a device farm until you have touched one. You have not. You have touched a model.

If they mix flaky and browser, say two runs on one engine first, then the next engine. Shared data will fail on every engine. Fresh data will pass on every engine. Blame the browser when layout fails on one and passes on another, and the text is the same. A WhatsApp bubble's text is a different case. You can say the split. That split is the skill, not a poster of three logos.

### 4.2 Report next

:::steps
title: Report next
subtitle: Like WhatsApp and Report next
nodes: Line | Shot | Matrix | Join
captions: pass | png | three | one
pill: ok | focus
step: 1. Line | The next chapter has a pass fail line. | focus: 0
step: 2. Shot | A fail gets a file name. | focus: 1
step: 3. Matrix | The engine column goes from here. | focus: 2
step: 4. Join | Together they are one page. | focus: 3
:::

The reporting chapter will attach a screenshot name to a fail. Cross-browser can join the engine into that name: webkit-send-fail.png. BrowserGap only says fail layout for now. You can add the name in the assignment, in a new class. Do not make a real WhatsApp screenshot. A lesson file is enough. Do not write png bytes to disk. Print a string. The course rule: no browser, no image bytes, exact text. The concept model is that text.

After this chapter you have a table and the truth that nothing launched. Keep both. A table without the truth is a lie. The truth without a table is thin. The WhatsApp name is the story. Your work is a fixed order and a separate layout bug. In the next chapter you will learn one line for pass and fail, with a screenshot name. No file will be created there either. A name will. A name is enough when you join it to the report.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I keep chromium, firefox, and webkit in a fixed order. | Three names, fixed order.
line: I did not launch a browser. | No browser was launched.
line: A layout fail is not a timing fail. | Layout is not timing.
line: Smoke can run on three engines. The deep suite stays on one. | Smoke on three. Deep on one.
line: An empty cell is not a pass. | An empty cell is not a pass.
line: Fresh data is required on every engine. | Fresh data on every engine.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three names.** BrowserMatrix walks an array and prints pass lesson beside each name. Pass here means the model treats the flow as complete, not that a real click happened. Read this print as the skeleton of a report. On a chat like WhatsApp the send button may or may not keep the same id on three engines. You claim nothing. You keep the classroom id send, and the matrix holds only the engine name. The locator is another chapter. Here the engine name is the topic. Do not join them into one string. css #send is one column. chromium is another column.
- **2. How much to run.** Running the full regression on three browsers every day is often outside the budget. The lesson plan: smoke on three names, the deep suite on chromium only, and layout cases extra on webkit. This is not an official WhatsApp policy. It is a classroom split. Time becomes three times larger if you put everything on all three. A flake will also look three times larger if sleep is still in the code. Remove flaky on one engine first. Then the matrix. Reverse that and you will see three red bars with one cause.
- **3. A report matrix.** The table has three rows. chromium: flow pass, layout pass. firefox: flow pass, layout pass, because this sample does not give firefox a gap. webkit: flow pass, layout fail when the flag is true. You do not call firefox inside BrowserGap. Write pass in the notebook until there is a flag. There is no real table of three WhatsApp clients. Your table is a classroom. Do not leave a cell empty. People read an empty cell as pass. Write pass or not run. not run is not a false pass.
- **4. A straight answer.** Thirty seconds: you keep three engine names in a fixed order so the report does not move. Smoke on all three, the deep suite on one. A layout gap is a separate bug. In this lesson webkit fails when the flag is true and chromium does not. You did not launch anything. This is not a WhatsApp matrix. Then show the three lines. That is enough. Do not name a device farm until you have touched one. You have not. You have touched a model.

## Practice Questions

1. What does BrowserMatrix print?

:::answer
**Answer:** chromium pass lesson, firefox pass lesson, webkit pass lesson. Fixed order.

1. Nothing launches.
2. Pass means the model treats the flow as complete.
3. The locator is a separate column.
4. A random order is out.

**Edges:** This is not a WhatsApp support matrix.
:::

2. When does BrowserGap fail?

:::answer
**Answer:** When the browser is webkit and cssGap is true. Chromium passes even when the flag is true.

1. The name alone does not fail the check.
2. Layout is not timing.
3. A text assertion is separate.
4. Fail on both engines is not a layout candidate.

**Edges:** Title: the send button overlaps the text on webkit only.
:::

3. Why not the whole suite on three browsers?

:::answer
**Answer:** Time and flakes grow three times. Smoke on all three, deep on one, layout extra on webkit.

1. This is not an official policy.
2. Remove flaky on one engine first.
3. Keep a fresh message id.
4. A coupon is not repaired by a browser change.

**Edges:** Classroom ids look like lesson-msg-1.
:::

4. What does an empty cell say?

:::answer
**Answer:** People read it as pass. Write pass or not run.

1. not run is not a false pass.
2. The known gap belongs in the exit.
3. firefox has no gap in this sample.
4. webkit fails when the flag is true.

**Edges:** Both outputs are in the sample.
:::

5. What is the truth about running three browsers?

:::answer
**Answer:** You did not run them. You modeled three names and one layout flag.

1. Do not name a device farm.
2. There are no screenshot bytes.
3. There is a concept-model comment.
4. An interview respects the truth.

**Edges:** Show the model output.
:::

6. If a shared coupon fails on firefox, what do you think?

:::answer
**Answer:** Data first. A browser change is not the fix. A fresh code should pass on every engine.

1. Layout is when the text is the same and the position differs.
2. Two runs on one engine first.
3. You create the unique suffix.
4. Keep a WhatsApp-like file name as lesson.png.

**Edges:** The wrong title would be a webkit gap.
:::

## Assignment

Build a notebook table: chromium, firefox, and webkit, with a flow column and a layout column. Do not leave a cell empty. Then write a new Java class that prints webkit-send-fail.png when the gap is true and pass layout when it is false. Chromium always prints pass layout. Concept model, no launch, no png bytes. Do not edit BrowserGap.java. Do not make a WhatsApp screenshot.

## Q&A

:::qa
What is cross-browser testing in this course?
---
A fixed order of three names and one layout flag. Nothing launches. chromium, firefox, and webkit print pass lesson.

webkit with the gap flag true is fail layout. This is not a WhatsApp matrix. It is a concept model. The report order does not move.
:::

:::qa
Why do you not run the full suite on all three?
---
Time and flakes grow. The lesson is smoke on all three, deep on one, and layout extra on one. It is not an official policy.

Make it stable on one engine first. Do not call shared data a browser bug. Each engine needs a fresh row.
:::

:::qa
How are a layout bug and a text bug different?
---
If the text differs, it is a copy bug. If the text is the same and the position is wrong, it is layout. BrowserGap models position.

Keep the titles apart. The developer may differ. Do not merge bubble text into an overlap title.
:::

:::qa
Why is an empty cell a problem?
---
The reader treats it as pass. Write pass or not run. not run is a known gap, not a false pass.

That line belongs in the exit report. The program prints fail when the flag is true.
:::

:::qa
Have you used a device lab?
---
Not in this course. I modeled three names and one flag. Nothing launched. I will say that truth in an interview.

When a project arrives, the same table still works. The tool will change. The columns will not.
:::

:::qa
How does a fixed order protect you from looking flaky?
---
A parallel launch can move the print. The array order stays. CI gets the same lines.

A random order makes a stable model look flaky. There is no race in this course.
:::

