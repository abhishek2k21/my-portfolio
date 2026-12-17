---
title: "Test Reporting"
slug: reporting
section: ui-automation
description: "A Surefire report writes the test name, the failure, and the message. A screenshot name is a clue. It is proof when someone opens it."
tags: ["report", "surefire", "failure"]
code: none
template: concept
---

## Why it matters

A green bar alone does not say which test it was, or what text arrived on a failure. Tomorrow someone else will read the log, and they will not call you. An interviewer asks why Surefire's `testcase` line keeps the name. Where you'll see this in a real job, the failure of `meeraCanSignIn` writes expected Meera and actual Register, and the shot's name sits next to that failure. Without the name, the colour of the suite does no work.

## Definition

A report is the record that writes the check's name, pass or fail, and a place to look. That record is called a test report. Maven Surefire writes it as XML. A screenshot's name is a clue. It becomes proof when a person opens the file.

The small example is one `testcase` of `tests.LoginTest`, named `meeraCanSignIn`. On a failure the `failure` element keeps the message: expected Meera but was Register. On a pass that `failure` element is not there at all.

## How it works

### Name, result, and a place

The first part of the line is the class name, `tests.LoginTest`. The second part is the method name, `meeraCanSignIn`. Without those two, green does not say which case went red or green. `testsuite` has `tests` and `failures` counts. The count says one test ran and one failed. A count is not a name. When there are ten tests tomorrow, a count of `1` will not say which method it was. The `name` and `classname` on `testcase` do that job.

The `message` on `failure` keeps expected and actual. `type` is the exception's class, here `org.opentest4j.AssertionFailedError`. Without the message you do not know whether Register arrived or some other word. Without the type you do not know whether this was an assert or a timeout. Both attributes are there for that reason. If the report hides them and shows only a red colour, the reader is left with a question.

### Surefire XML is Maven's record

After `mvn test`, Surefire writes XML under `target/surefire-reports`. The file name comes from the class, such as `TEST-tests.LoginTest.xml`. XML is the form so another tool can read it, not only an eye. One `testsuite` is one class. Each `@Test` inside it is a `testcase`. A passing `testcase` is empty, only the name and the classname. A failing `testcase` has `failure` inside it.

The sample in this chapter shows that shape. Time and system-out can be extra in a real file. The sample keeps the message short so expected and actual show. Angle brackets are escaped in XML. Here the message is plain words, so the line is easy to read. The meaning is the same: Meera was expected, and Register was actual.

### A screenshot is a clue, not proof

A shot's name can sit next to the failure, such as `login-fail.png`. An Allure-style line calls it an attachment. Keep the name predictable: the test name, then fail, then png. A random suffix does not let tomorrow's person find the file. The name is a clue. It does not say that anyone looked at the picture. The picture is proof when someone opens the file and sees that same Register on the screen. A closed file proves nothing. The shot can be old, it can belong to the wrong test, or it can be empty.

Do not keep a shot by default on a pass. A png for every pass fills the suite, and people do not open it. The failure is the moment the screen was wrong, so the name belongs there. If you also want a shot on a pass, that is a separate flag, not the default. The reader of the report should see the failure quickly, not buried under passing png files.

### A green bar is not a report

The IDE's green bar says that nothing is red on this machine right now. It does not write the class name into a file. CI does not open that bar tomorrow. Surefire XML and the console line `Failures: 1` stay as files. They contain the method name. Do not call the bar a report. A report is what still shows Meera and Register two weeks later.

| | Surefire XML | Green bar |
| --- | --- | --- |
| What it is | A file with the class, the method, and the failure message | The colour of this moment, with no name |
| Syntax | `<testcase name="meeraCanSignIn">` | One green or red colour |
| When you use it | When someone else reads the failure tomorrow | When you are looking locally right now |
| Speed or memory | One small XML file | Nothing is saved |
| Common pitfall | Leaving the message empty | Treating the colour as the report |

For tomorrow's reader, pick Surefire XML, because `meeraCanSignIn` and Register stay written in it. A green bar is only the colour of this moment.

## Example

The XML of a failing suite has this shape. The XML below and the console line are a sample.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<testsuite name="tests.LoginTest" tests="1" failures="1" errors="0">
  <testcase name="meeraCanSignIn" classname="tests.LoginTest">
    <failure message="expected Meera but was Register" type="org.opentest4j.AssertionFailedError"/>
  </testcase>
</testsuite>
```

```output
Tests run: 1, Failures: 1, Errors: 0, Skipped: 0
tests.LoginTest.meeraCanSignIn FAILED
attachment login-fail.png
```

`testsuite` counts one test and one failure. The `testcase` name is `meeraCanSignIn` and the class is `tests.LoginTest`. The `failure` message says expected was Meera and actual was Register. The type is the assert's error, not a timeout. The console repeats those counts, then writes the method name as FAILED. `attachment login-fail.png` is a clue. When someone opens that file and sees Register, the shot becomes proof. On a pass, `failures="0"` and the `failure` element is not there at all.

Try it yourself. Remove `name` from the XML and leave only `failures="1"`. What does tomorrow's reader not know?

:::answer
They do not know which method failed. The count only says there was one failure. `name="meeraCanSignIn"` and `classname="tests.LoginTest"` are that place. Without the message they also do not know that Register arrived. The colour saves neither fact.
:::

## Common mistakes

- Treating a green or red bar as the report, with no method name.
- Leaving the `failure` message empty, so Register disappears.
- Building the shot's name with a random suffix, so the file cannot be found tomorrow.
- Keeping a png on every pass, and hiding the failure line under them.
- Calling a closed `login-fail.png` proof, without opening the file.

## Summary

- **Name.** `testcase` writes both the class and the method, not the count alone.
- **Message.** `failure` keeps expected Meera and actual Register.
- **Surefire.** The XML under `target/surefire-reports` is the record, not the green bar.
- **Shot.** `login-fail.png` is a clue. It is proof when someone opens the file.
- **Pass.** On a pass there is no `failure` element, and a shot is not the default.

The next chapter is Data-Driven UI, where one method runs many rows.

## Practice

1. `meeraCanSignIn` fails and the actual text is Register. Which two attributes are required in the XML?

:::answer
`name="meeraCanSignIn"` and `classname="tests.LoginTest"` sit on `testcase`, so the method's place is known. On `failure`, `message` writes expected Meera and actual Register, and `type` is `AssertionFailedError`. `failures="1"` alone does not say which test it was or what text arrived.
:::

2. Why is `login-fail.png` a clue and not proof?

:::answer
The name says which file to look at. It does not say that anyone looked at the picture. The file can be old, it can belong to the wrong test, or it can be empty. Proof happens when someone opens it and Register is on the screen. A closed file proves nothing.
:::

## Interview Q&A

:::qa
What should a test report contain?
---
The check's name, pass or fail, and a place to look. In Surefire the `name` on `testcase` is `meeraCanSignIn` and the `classname` is `tests.LoginTest`. On a failure the `failure` message writes expected Meera and actual Register. A green bar alone does not save those three facts. A count of `failures="1"` cannot take the place of the name.
:::

:::qa
How does Surefire XML connect to the console line?
---
The XML counts tests and failures on `testsuite`, and it makes each method a `testcase`. The console says the same counts as `Tests run: 1, Failures: 1`, then writes `tests.LoginTest.meeraCanSignIn FAILED`. Both are a record of one run. The bar does not keep that run in a file. Tomorrow's reader needs the XML or the console line.
:::

:::qa
Why is a screenshot not proof?
---
`login-fail.png` is a clue to where the file is. It becomes proof when a person opens it and the same failure is on the screen. A closed file can be old, wrong, or empty. On a pass this png is not the default, because people do not open it and the suite fills up. Keep the name next to the failure.
:::

:::qa
How does a passing testcase look different from a failing one?
---
A passing `testcase` is empty, only name and classname. A failing one has a `failure` element inside, with message and type. On `testsuite`, `failures="0"` is the pass count. With `failures="1"` the message shows Register for meeraCanSignIn. Do not make both an empty tag, or a red test will look like a pass.
:::
