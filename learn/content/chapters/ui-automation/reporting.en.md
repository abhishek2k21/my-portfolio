---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "A pass prints the name. A fail adds a lesson screenshot file. No report library runs. The name does not create a file on disk."
tags: [report, screenshot, fail]
---

## Introduction

A report is the line someone can read later without you. On a pass, the test name and the word pass. On a fail, the name, the word fail, and a screenshot file name. ReportLine prints cart pass and pay fail shot lesson-cart.png. ShotName builds cart-pass.png and pay-fail.png. This is not a private dashboard from LinkedIn. It is a classroom run. No HTML report is built and no png bytes are written. It is a concept model because a library such as Allure or Extent is not here. The name is the skeleton of the report.

A fresher shows only a green bar. A green bar does not say which case it was or what the fail showed. The line needs a name. A fail needs a file name so a person can look later. On a feed like LinkedIn a screenshot is useful because the UI changes. You claim no feed. You keep lesson-cart.png. Whether the file exists is not this chapter's question. The question is that the name is predictable. cart-pass.png tells you the test and the result.

## 1. One line

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: One line
subtitle: Like LinkedIn showing pass or fail
nodes: Pass | Fail | Name | Shot
captions: cart | pay | word | png
pill: ok | focus
step: 1. Pass | cart pass is the short line. | focus: 0
step: 2. Fail | pay fail includes the shot. | focus: 1
step: 3. Name | The test name comes first. | focus: 2
step: 4. Shot | The file name is only on the fail. | focus: 3
:::

### 1.1 Two results

:::steps
title: Two results
subtitle: Like LinkedIn and Two results
nodes: Pass | Fail | Name | Shot
captions: cart | pay | word | png
pill: ok | focus
step: 1. Pass | cart pass is the short line. | focus: 0
step: 2. Fail | pay fail includes the shot. | focus: 1
step: 3. Name | The test name comes first. | focus: 2
step: 4. Shot | The file name is only on the fail. | focus: 3
:::

ReportLine takes a boolean. true prints the name and pass. false prints the name, fail, and lesson-cart.png. Both tests share one png name in this sample so you see that the fail attachment is a fixed string. In a real run the name should be built from the test, which is what ShotName does. On a page like LinkedIn each fail should have its own shot or you will look at the wrong screen. In the classroom, learn a fixed name first, then a dynamic name. There is no green bar here. There is text. Text can be copied. A bar cannot.

A screenshot on a pass is optional. A png on every pass makes the suite heavy and people do not look. On a fail the name is required. A review like LinkedIn reads the fail line. You claim no meeting. You write the line. If you also want a shot on pass, keep a separate flag, not the default. The program does not attach a shot on pass by default. That choice saves disk when you later create a real file. Nothing is created on disk now. Learn the choice first.

A pass prints the name. A fail adds a lesson screenshot file name. No report library runs.

```java ReportLine.java run
public class ReportLine {
    static String line(String name, boolean pass) {
        if (pass) {
            return name + " pass";
        }
        return name + " fail shot lesson-cart.png";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(line("cart", true));
        System.out.println(line("pay", false));
    }
}
```

**Expected output**

```output
cart pass
pay fail shot lesson-cart.png
```

### 1.2 The name formula

:::steps
title: The name formula
subtitle: Like LinkedIn and The name formula
nodes: Test | Status | Dot | Read
captions: cart | pass | png | clear
pill: ok | focus
step: 1. Test | The test name comes first. | focus: 0
step: 2. Status | Then pass or fail. | focus: 1
step: 3. Dot | Then .png. | focus: 2
step: 4. Read | Reading the name tells the result. | focus: 3
:::

ShotName joins the test and the status into a file name. cart and pass become cart-pass.png. pay and fail become pay-fail.png. A dash sits in the middle so the name splits cleanly. No space, because a space breaks a later command. Names with spaces are painful in a report like LinkedIn. In the classroom you keep the dash. The program does not open a file. It returns a string. You can match that string to ReportLine's shot when you want to join them yourself. In the sample, ReportLine uses the fixed lesson-cart.png. The two programs ask different questions: when to attach a shot, and what the name should look like.

Do not put a secret in the name. No user id, no token, and no real profile url in the file name. A real LinkedIn profile slug will not appear here. cart and pay are enough. If you want to add the engine, use webkit-pay-fail.png, as in the previous chapter. Do not push that into ShotName. New class. The old output stays locked. Keep status as pass or fail only. Flaky can be a third status later, not now. Two words keep the report simple. A third word waits until you have written the evidence of two runs.

A screenshot name is built from the test and the status. No file is written to disk.

```java ShotName.java run
public class ShotName {
    static String file(String test, String status) {
        return test + "-" + status + ".png";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(file("cart", "pass"));
        System.out.println(file("pay", "fail"));
    }
}
```

**Expected output**

```output
cart-pass.png
pay-fail.png
```

## 2. What the line means

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: What the line means
subtitle: Like LinkedIn showing who will read it
nodes: You | Dev | Next | Exit
captions: today | fix | day | page
pill: ok | focus
step: 1. You | Today you write the line. | focus: 0
step: 2. Dev | A developer reads the fail line. | focus: 1
step: 3. Next | Tomorrow you will forget. | focus: 2
step: 4. Exit | The exit report counts these lines. | focus: 3
:::

### 2.1 The reader

:::steps
title: The reader
subtitle: Like LinkedIn and The reader
nodes: You | Dev | Next | Exit
captions: today | fix | day | page
pill: ok | focus
step: 1. You | Today you write the line. | focus: 0
step: 2. Dev | A developer reads the fail line. | focus: 1
step: 3. Next | Tomorrow you will forget. | focus: 2
step: 4. Exit | The exit report counts these lines. | focus: 3
:::

The report is for the future. Today you know why pay failed. Tomorrow you will not. The line needs the name, the result, and the shot name. A developer should start without a call. A team like LinkedIn may work async. You claim no chat. You keep the line complete. The exit count from the first track comes from these lines: how many pass, how many fail. The program gives two lines, one pass and one fail. You can count them. One pass, one fail. That is the seed of closure.

The build id should sit with the line when you write a real report. The sample hides the build so the output stays short. Add lesson-42 in your notebook. Not a real LinkedIn build number. Without the build, the shot will not match tomorrow's page. The UI will have changed. You will file a bug from the wrong screen. The build id stops that mistake. You do not need to change the program. You extend the line in your note: pay fail shot pay-fail.png build lesson-42.

### 2.2 What to leave out

:::steps
title: What to leave out
subtitle: Like LinkedIn and What to leave out
nodes: Bar | Secret | Novel | Bytes
captions: color | token | story | png
pill: ok | focus
step: 1. Bar | A green bar alone is not enough. | focus: 0
step: 2. Secret | A token does not go in the line. | focus: 1
step: 3. Novel | A long story is not the line. | focus: 2
step: 4. Bytes | Png bytes are not written to disk. | focus: 3
:::

Do not write a novel in the report. Four words are enough: name, result, shot, and build. A post like LinkedIn can be long. Your test report is not a post. It is an index. A person opens a file from the index. The index is not the file. That is why the program gives a string, not bytes. If you put a base64 image in the program, the output check will break and a secret might slip in. Do not do that. Keep the name. Later a tool will create the file from the name. Learn the name now.

A token, a cookie, or a session id does not belong in the report. The fail line gets shared. Pasting a session id from a company like LinkedIn would be dangerous. The classroom has no such id. If you see one while debugging, do not write it in the line. Not in the shot name either. This is the secret rule from the framework chapter, applied to the report. The program inputs are cart and pay. They are safe. Do not replace them with a password, even in the assignment.

## 3. The count

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The count
subtitle: Like LinkedIn showing how many pass and how many fail
nodes: Pass | Fail | Skip | Say
captions: one | one | zero | exit
pill: ok | focus
step: 1. Pass | The sample has one pass. | focus: 0
step: 2. Fail | The sample has one fail. | focus: 1
step: 3. Skip | Skip is a different word. | focus: 2
step: 4. Say | Exit can hold three counts. | focus: 3
:::

### 3.1 Two numbers

:::steps
title: Two numbers
subtitle: Like LinkedIn and Two numbers
nodes: Pass | Fail | Skip | Say
captions: one | one | zero | exit
pill: ok | focus
step: 1. Pass | The sample has one pass. | focus: 0
step: 2. Fail | The sample has one fail. | focus: 1
step: 3. Skip | Skip is a different word. | focus: 2
step: 4. Say | Exit can hold three counts. | focus: 3
:::

The sample count is 1 pass and 1 fail. Skip is zero because the program does not know skip. Skip is when the case never ran, like blocked. Do not turn it into a fail. In a suite like LinkedIn, skip disappears if you only show pass and fail. Keep a third number in the notebook. Exit report: pass 1, fail 1, skip 0, build lesson-42. That is a classroom count, not a company dashboard. You can count the program's two lines by eye. Automation will count later. Learn to count by eye now.

Do not write a pass percent of 100 by ignoring the fail. If there is one fail, 100 is a lie. A green badge like LinkedIn that hides a fail is a broken report. Write a percent only when pass, fail, and skip are all present. In the sample, 1 and 1 would be 50 percent if skip is 0. Do not make that the headline. The headline is the count. The percent comes later. People forget the scope when they see a percent. 50 from two cases and 50 from two thousand are different. Count first.

### 3.2 The next step after a fail

:::steps
title: The next step after a fail
subtitle: Like LinkedIn and The next step after a fail
nodes: Line | Shot | Bug | Retest
captions: read | name | id | new
pill: ok | focus
step: 1. Line | Take the test name from the line. | focus: 0
step: 2. Shot | Note the shot name. | focus: 1
step: 3. Bug | Add a bug id when you write one. | focus: 2
step: 4. Retest | Retest happens on a new build. | focus: 3
:::

The fail line becomes the bug title: pay failed, shot pay-fail.png. The steps live in the case, apart from this. The report is not a copy of the steps. It is a pointer. On an app like LinkedIn, pay is a lesson action, not real billing. You do not attach an amount. You attach a pointer. The bug life cycle returns here. After Fixed, retest. The report will grow a new line, pass or fail again. Do not delete the old line. History should stay visible. The program gives new lines each run. You keep the old lines in a notebook.

If the shot has a name and the file does not exist, the report is thin when you run a real tool. In this chapter there is no file, so the name is enough and you write in the note: file not created, concept model. Do not claim the png is attached. A reviewer like LinkedIn needs the truth. The classroom does too. When a tool later creates the file, remove the note. Until then keep both the name and the note. That honesty is part of reporting.

## 4. With data rows

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: With data rows
subtitle: Like LinkedIn showing a line for each row
nodes: Row | Line | Fail | Count
captions: one | one | dish | three
pill: ok | focus
step: 1. Row | Each data row gets its own line. | focus: 0
step: 2. Line | The name includes the row id. | focus: 1
step: 3. Fail | An empty dish is a fail. | focus: 2
step: 4. Count | Three lines have their own count. | focus: 3
:::

### 4.1 Three cases

:::steps
title: Three cases
subtitle: Like LinkedIn and Three cases
nodes: Row | Line | Fail | Count
captions: one | one | dish | three
pill: ok | focus
step: 1. Row | Each data row gets its own line. | focus: 0
step: 2. Line | The name includes the row id. | focus: 1
step: 3. Fail | An empty dish is a fail. | focus: 2
step: 4. Count | Three lines have their own count. | focus: 3
:::

The next chapter has three cities. Each city needs its own report line: case 1 pass, case 2 fail, case 3 pass. One line hides three rows. On a list like LinkedIn you want to see one failure apart from the others. In the classroom too. ShotName can build a name per row if you put the case number in the test name. Do not change it yet. The next program, CityRows, will print three passes. RowFail will fail in the middle. The report will count those lines. That is the join.

If you keep one shot for three rows, you will look at the wrong city. The name should include the city or the case number. lesson-cart.png is fine for the sample because there is one fail. It breaks when there are three fails. Like a LinkedIn feed, the wrong item is the wrong context. You can build a name such as pune-fail.png in a new class. Do not touch the old class. The output stays locked. That discipline has stayed through the whole UI track.

### 4.2 Close of the track

:::steps
title: Close of the track
subtitle: Like LinkedIn and Close of the track
nodes: String | Wait | Page | Line
captions: locator | state | method | report
pill: ok | focus
step: 1. String | The locator was a string. | focus: 0
step: 2. Wait | The wait was a state. | focus: 1
step: 3. Page | The page hid the action. | focus: 2
step: 4. Line | The report said the result. | focus: 3
:::

The UI track closes here: you chose a locator, decided a wait, hid it in a page object, modeled Selenium and Playwright, named folders, named three flaky causes, kept three browser names, and wrote the report line. Nobody launched a browser. A LinkedIn dashboard did not open. You have strings that a driver can receive later. That is enough for a fresher interview if you tell the truth: a model, not the jar. The next tracks are API and frameworks. Jars will be missing there too wherever a library is required.

Last practice: write one fail line with the name, the result, the shot, and the build. Let the shot come from the ShotName formula. No secret. Then write the count. Do not make a real LinkedIn post. Classroom cart and pay are enough. When another person can read the line, reporting is done. The data-driven chapter will put the same line on three rows. That is your next ten minutes.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The report line has a name and a result. | Name and result on the line.
line: A fail includes a screenshot name. | A fail includes a shot name.
line: I do not write image bytes in the program. | No image bytes in the program.
line: Skip is not a fail. | Skip is not a fail.
line: I keep the old line when I retest. | The old line stays on retest.
line: The file was not created. The name still matters. | No file yet. The name still matters.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One line.** ReportLine takes a boolean. true prints the name and pass. false prints the name, fail, and lesson-cart.png. Both tests share one png name in this sample so you see that the fail attachment is a fixed string. In a real run the name should be built from the test, which is what ShotName does. On a page like LinkedIn each fail should have its own shot or you will look at the wrong screen. In the classroom, learn a fixed name first, then a dynamic name. There is no green bar here. There is text. Text can be copied. A bar cannot.
- **2. What the line means.** The report is for the future. Today you know why pay failed. Tomorrow you will not. The line needs the name, the result, and the shot name. A developer should start without a call. A team like LinkedIn may work async. You claim no chat. You keep the line complete. The exit count from the first track comes from these lines: how many pass, how many fail. The program gives two lines, one pass and one fail. You can count them. One pass, one fail. That is the seed of closure.
- **3. The count.** The sample count is 1 pass and 1 fail. Skip is zero because the program does not know skip. Skip is when the case never ran, like blocked. Do not turn it into a fail. In a suite like LinkedIn, skip disappears if you only show pass and fail. Keep a third number in the notebook. Exit report: pass 1, fail 1, skip 0, build lesson-42. That is a classroom count, not a company dashboard. You can count the program's two lines by eye. Automation will count later. Learn to count by eye now.
- **4. With data rows.** The next chapter has three cities. Each city needs its own report line: case 1 pass, case 2 fail, case 3 pass. One line hides three rows. On a list like LinkedIn you want to see one failure apart from the others. In the classroom too. ShotName can build a name per row if you put the case number in the test name. Do not change it yet. The next program, CityRows, will print three passes. RowFail will fail in the middle. The report will count those lines. That is the join.

## Practice Questions

1. What does ReportLine print for pass and fail?

:::answer
**Answer:** cart pass. pay fail shot lesson-cart.png.

1. A shot is not the default on pass.
2. There is no green bar here.
3. No file is created on disk.
4. There is no claim of a LinkedIn dashboard.

**Edges:** The fixed png name is for the sample.
:::

2. How does ShotName build the name?

:::answer
**Answer:** test-status.png. cart-pass.png and pay-fail.png. No space.

1. A dash is safe for a later command.
2. No secret in the name.
3. Status is pass or fail.
4. The engine name belongs in a new class.

**Edges:** Flaky is not a third status yet.
:::

3. Why is skip a separate count?

:::answer
**Answer:** Skip never ran. Do not turn it into a fail. Skip is 0 in the sample.

1. The sample is 1 pass and 1 fail.
2. 100 percent by hiding a fail is a lie.
3. The percent is not the headline.
4. Add build lesson-42 in the notebook.

**Edges:** 50 from two cases is not 50 from two thousand.
:::

4. How does a fail line become a bug?

:::answer
**Answer:** The title comes from the line. The steps stay in the case. The report is a pointer.

1. Do not delete the old line.
2. Retest grows a new line.
3. This is not real billing.
4. Do not attach an amount.

**Edges:** History should stay visible.
:::

5. What do you write in the note when the file does not exist?

:::answer
**Answer:** file not created, concept model. Do not claim it is attached.

1. Keep the name anyway.
2. A tool will create the file later.
3. The reviewer needs the truth.
4. Do not put a base64 image in.

**Edges:** A secret does not enter the line.
:::

6. Why not one shot for three rows?

:::answer
**Answer:** You will see the wrong city. The name should include the case or the city.

1. lesson-cart.png is fine for one fail.
2. pune-fail.png belongs in a new class.
3. The old output stays locked.
4. CityRows is in the next chapter.

**Edges:** One line hides three rows.
:::

## Assignment

Write one fail line: name, result, a file from the ShotName formula, and build lesson-42. Do not add a secret. Write the pass, fail, and skip counts. Then write a new Java class that prints pune-fail.png and pune-pass.png. Concept model, no bytes on disk. Do not edit ShotName.java. Do not make a LinkedIn post.

## Q&A

:::qa
What is the minimum content of a test report?
---
The name and the result. On a fail, the shot name. The build in the notebook. A green bar alone is not enough.

This is not a LinkedIn dashboard. The program gives two lines. No file is created. It is a concept model.
:::

:::qa
Why is a screenshot not the default on a pass?
---
The suite gets heavy and people do not look. On a fail the name is required because that is where debug starts.

You can keep a separate flag. The program does not attach a shot on pass by default. Disk is saved later.
:::

:::qa
Why no space in the file name?
---
A space breaks a later command. A dash splits cleanly. cart-pass.png tells you the result when you read it.

No secret, token, or profile slug in the name. cart and pay are safe.
:::

:::qa
When is a pass percent of 100 a lie?
---
When a fail was ignored. The sample is 1 pass and 1 fail. The headline is the count, not the percent.

Do not turn skip into fail. Skip never ran. Do not write a percent without all three numbers.
:::

:::qa
Why is the report not a copy of the steps?
---
It is a pointer. The steps stay in the case. The line can become the bug title. History is not deleted.

Retest grows a new line. The old line stays. An amount is not attached here.
:::

:::qa
Why do you not write that the png is attached in the concept model?
---
Because the file was never created. The note says file not created. The name is still useful. A lie shows the reviewer the wrong screen.

When a tool creates the file, remove the note. Until then keep both.
:::

