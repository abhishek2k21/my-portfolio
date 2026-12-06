---
title: "Test gates"
slug: test-gates
section: cicd
code: none
description: "The test command is the red gate, and the junit step publishes the report and can mark the build unstable."
tags: [jenkins, junit, tests, gate]
---

## Introduction

A test gate is a check you do not move past. There are two parts. First, the test command itself exits non-zero when an assertion fails, so the sh step turns the build red. Second, the junit step publishes the XML report so the log shows which test broke. If a step can fail, write down that the next step does nothing until that failure is fixed.

The Jenkins junit step, by default, marks the build unstable when it finds failed tests. It does not mark the build failed by itself. A missing or empty report fails the build until you set allowEmptyResults to true. Do not flip that option at the start. The sample echo is a placeholder and the path is build/test-results/*.xml. No test suite runs here. The step reference is [junit](https://www.jenkins.io/doc/pipeline/steps/junit/). Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## 1. Two different signals

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Two different signals
subtitle: Like IRCTC showing red and yellow
nodes: Command | Exit | Red
captions: command | exit | red
pill: ok | focus
step: 1. Command | The command runs the tests. | focus: 0
step: 2. Exit | A non-zero exit is a failure. | focus: 1
step: 3. Red | Red stops the build. | focus: 2
:::

### 1.1 Exit code is red

:::steps
title: Exit code is red
subtitle: Like IRCTC and Exit code is red
nodes: Command | Exit | Red
captions: command | exit | red
pill: ok | focus
step: 1. Command | The command runs the tests. | focus: 0
step: 2. Exit | A non-zero exit is a failure. | focus: 1
step: 3. Red | Red stops the build. | focus: 2
:::

When a Gradle or Maven test command fails, the process exits non-zero. The sh step treats that exit as a build failure. That is the red gate. If you only write an XML file and still exit zero, the pipeline can move on, which is wrong. A green line with a skipped check is not a success, so name the check that must actually run.

The sample uses echo 'run unit tests', not real Gradle, because this page does not start the tool. You are looking at the shape: command first, then junit publish. In your repo, replace echo with the command that exits non-zero on failure. When you retell this to a friend, use the demo order service and do not invent a private company story.

### 1.2 junit marks unstable

:::steps
title: junit marks unstable
subtitle: Like IRCTC and junit marks unstable
nodes: XML | Unstable | Read
captions: xml | unstable | read
pill: ok | focus
step: 1. XML | The XML report is published. | focus: 0
step: 2. Unstable | Unstable is the yellow signal. | focus: 1
step: 3. Read | Read which test broke. | focus: 2
:::

junit 'build/test-results/*.xml' brings the report into the Jenkins UI. If the report contains even one failure, the build becomes unstable by default, unless skipMarkingBuildUnstable is set. Unstable means yellow: the report was published, but the result is not clean. Do not treat it as a replacement for the red exit code. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

Keep both signals. Let the command go red, and let junit show the detail. If you depend only on unstable, some later step can treat yellow as good enough to continue. Leave the defaults at the start, and keep the command exit code strict. Point at one line in the file and say what job that line has, then do the same for the next line.

## 2. Empty is not green

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Empty is not green
subtitle: Like IRCTC showing an empty report
nodes: Path | Empty | Fail
captions: path | empty | fail
pill: ok | focus
step: 1. Path | The path looks for XML. | focus: 0
step: 2. Empty | An empty result is not success. | focus: 1
step: 3. Fail | Failure is the default. | focus: 2
:::

### 2.1 Missing files fail

:::steps
title: Missing files fail
subtitle: Like IRCTC and Missing files fail
nodes: Path | Empty | Fail
captions: path | empty | fail
pill: ok | focus
step: 1. Path | The path looks for XML. | focus: 0
step: 2. Empty | An empty result is not success. | focus: 1
step: 3. Fail | Failure is the default. | focus: 2
:::

allowEmptyResults defaults to false. That means a missing report file, or an empty result, fails the build. That is useful because a forgotten test command does not leave the pipeline looking green. Do not call an empty folder a pass. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

When you set allowEmptyResults to true, a misconfigured job hides. The docs say this setting makes mistakes harder to spot. The sample does not set the option, so the default failure stays. If the path is wrong, the build should go red. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

### 2.2 A skipped suite

:::steps
title: A skipped suite
subtitle: Like IRCTC and A skipped suite
nodes: Skip | Zero | Gate
captions: skip | zero | gate
pill: ok | focus
step: 1. Skip | Skip means the tests did not run. | focus: 0
step: 2. Zero | Zero tests is not green. | focus: 1
step: 3. Gate | The gate needs a count. | focus: 2
:::

If a filter is so strict that zero tests run, do not celebrate green. A gate needs at least an expected count, even if that check is your own. No sample count is given here because this is not a live suite. If a step can fail, write down that the next step does nothing until that failure is fixed.

Picture a demo order service where the checkout test file was deleted and the command still exited zero. The XML will be empty. Default junit fails on that empty result. Do not ignore that failure. Put the test file back. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## 3. Where the report sits

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Where the report sits
subtitle: Like IRCTC showing an xml path
nodes: Tool | XML | Glob
captions: tool | xml | glob
pill: ok | focus
step: 1. Tool | The tool writes the report. | focus: 0
step: 2. XML | XML is the JUnit format. | focus: 1
step: 3. Glob | The glob matches the path. | focus: 2
:::

### 3.1 The glob

:::steps
title: The glob
subtitle: Like IRCTC and The glob
nodes: Tool | XML | Glob
captions: tool | xml | glob
pill: ok | focus
step: 1. Tool | The tool writes the report. | focus: 0
step: 2. XML | XML is the JUnit format. | focus: 1
step: 3. Glob | The glob matches the path. | focus: 2
:::

Gradle Surefire often writes XML under build/test-results, but your layout can differ. The glob has to be where the tool writes. A wrong glob looks like a missing file, and the build fails by default. Look at the path in one local run first. A green line with a skipped check is not a success, so name the check that must actually run.

Do not include non-report files in the glob. The Jenkins docs say the pattern should cover report files only. The sample path build/test-results/*.xml is a common shape, not a private path from a company. When you copy it, put your own folder in. When you retell this to a friend, use the demo order service and do not invent a private company story.

### 3.2 Publish after the command

:::steps
title: Publish after the command
subtitle: Like IRCTC and Publish after the command
nodes: Run | Write | Publish
captions: run | write | publish
pill: ok | focus
step: 1. Run | Run the command first. | focus: 0
step: 2. Write | The command writes the XML. | focus: 1
step: 3. Publish | Publish with junit after that. | focus: 2
:::

The order is: run the tests, let the XML appear, then publish with junit. If you publish first, the file does not exist yet. In the sample, echo comes first and junit comes after, so this order shows. Know that echo does not create XML. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

If the command fails and turns the sh stage red, and you still want the report published, read about post or catch later. At the start, keep a straight order. Red gate first, then the report. Do not tangle both into one confused step. Point at one line in the file and say what job that line has, then do the same for the next line.

## 4. Read the sample

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Read the sample
subtitle: Like IRCTC showing a file with junit
nodes: Echo | Path | Option
captions: echo | path | option
pill: ok | focus
step: 1. Echo | Echo is a placeholder. | focus: 0
step: 2. Path | The path is a glob. | focus: 1
step: 3. Option | The option is left at the default. | focus: 2
:::

### 4.1 What is real

:::steps
title: What is real
subtitle: Like IRCTC and What is real
nodes: Echo | Path | Option
captions: echo | path | option
pill: ok | focus
step: 1. Echo | Echo is a placeholder. | focus: 0
step: 2. Path | The path is a glob. | focus: 1
step: 3. Option | The option is left at the default. | focus: 2
:::

The file has agent any, one Test stage, echo, and a junit glob. allowEmptyResults is not written, so the default fail-on-empty stays. skipMarkingBuildUnstable is absent too, so a failure in the report marks the build unstable. Those three facts come straight from the file. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

The example output shows run unit tests and junit report published. That sample is the case where XML was found. This page did not create XML. If your run says the report is missing, the path is wrong or the command never wrote the file. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

### 4.2 What you will change

:::steps
title: What you will change
subtitle: Like IRCTC and What you will change
nodes: Command | Glob | Keep
captions: command | glob | keep
pill: ok | focus
step: 1. Command | The command becomes your test command. | focus: 0
step: 2. Glob | The glob becomes your folder. | focus: 1
step: 3. Keep | Keep the empty-results option off. | focus: 2
:::

After you copy it, remove echo and write your test command that exits non-zero on failure. Match the glob to the folder where XML is created. Do not write allowEmptyResults true until you truly want an optional report, and do not hang deploy on that optional report. If a step can fail, write down that the next step does nothing until that failure is fixed.

Do not call yellow unstable a green success in an interview. Say: the exit code is the red gate, junit is the detail and the unstable signal, and an empty report fails by default. Those three lines are enough. Do not treat the sample output as a result from a live IRCTC system. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## 5. Commands and config

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Config
subtitle: Like IRCTC reading a config file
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
subtitle: Like IRCTC keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Jenkins junit step is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                echo 'run unit tests'
                junit 'build/test-results/*.xml'
            }
        }
    }
}
```

Example output, not run in CI:

```output
run unit tests
junit report published
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like IRCTC running one command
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
line: The test command exit code is the red gate. | Use this first.
line: The junit step publishes the report and can mark the build unstable. | Use this for the yellow signal.
line: An empty report is not a pass. | Use this when zero tests ran.
line: Do not set allowEmptyResults true at the start. | Use this when someone hides a missing file.
line: Publish the report after the command writes it. | Use this for the order.
line: The sample did not run a test suite. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two different signals.** When a Gradle or Maven test command fails, the process exits non-zero. The sh step treats that exit as a build failure. That is the red gate. If you only write an XML file and still exit zero, the pipeline can move on, which is wrong. A green line with a skipped check is not a success, so name the check that must actually run.
- **2. Empty is not green.** allowEmptyResults defaults to false. That means a missing report file, or an empty result, fails the build. That is useful because a forgotten test command does not leave the pipeline looking green. Do not call an empty folder a pass. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.
- **3. Where the report sits.** Gradle Surefire often writes XML under build/test-results, but your layout can differ. The glob has to be where the tool writes. A wrong glob looks like a missing file, and the build fails by default. Look at the path in one local run first. A green line with a skipped check is not a success, so name the check that must actually run.
- **4. Read the sample.** The file has agent any, one Test stage, echo, and a junit glob. allowEmptyResults is not written, so the default fail-on-empty stays. skipMarkingBuildUnstable is absent too, so a failure in the report marks the build unstable. Those three facts come straight from the file. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## Practice Questions

1. Which signal is the red gate?

:::answer
**Answer:** The test command's non-zero exit, which fails the sh step.

1. Do not let the command exit zero on failure.
2. XML alone is not enough.
3. Echo in the sample is a placeholder.

**Edges:** Writing a report file and still exiting zero is not the gate.
:::

2. What does junit mark the build as when a test fails?

:::answer
**Answer:** Unstable by default, unless skipMarkingBuildUnstable is set.

1. Do not call yellow red.
2. The detail is in the report.
3. The exit code is a separate signal.

**Edges:** Do not treat unstable as a replacement for success.
:::

3. Why do you not set allowEmptyResults true at the start?

:::answer
**Answer:** Because a missing report can still leave the build looking green.

1. Keep the default false.
2. An empty folder is not a pass.
3. The docs say mistakes hide.

**Edges:** An optional report should not be the base of a deploy.
:::

4. What do you see when the glob is wrong?

:::answer
**Answer:** A missing report, and the build fails by default.

1. Look at the path in a local run.
2. Do not put non-report files in the glob.
3. The sample path is not private.

**Edges:** If the tool writes to another folder, move the glob there.
:::

5. Why do you not publish before the command?

:::answer
**Answer:** Because the XML does not exist yet.

1. Tests first.
2. Then junit.
3. Echo does not create XML.

**Edges:** Publishing from post is a later topic.
:::

6. Why are zero tests not green?

:::answer
**Answer:** A gate needs an expected count, not an empty pass.

1. Do not let a filter cut every test.
2. Empty XML fails by default.
3. There is no live count here.

**Edges:** Do not treat a deleted test file as success.
:::

## Assignment

On paper, write a Test stage: first the name of a test command that exits non-zero on failure, then a junit glob. Do not write allowEmptyResults. Under it, write three lines: what the red signal is, what the yellow signal is, and what should happen on an empty report. Do not write a real failure count. This is the shape of the lesson, not a result from a live suite.

## Q&A

:::qa
What are the two signals in a test gate?
---
The first signal is the test command exit code. A non-zero exit turns the sh step red. The second signal is the junit report, which shows detail and, by default, marks the build unstable when tests fail.

Do not merge them into one. XML alone is not the red gate if the command exits zero. The exit code alone also drops the detail of which test broke. Echo in the sample is a placeholder, not a real suite.
:::

:::qa
What is the difference between unstable and failed?
---
Failed, or red, in this lesson arrives when the sh step sees a non-zero exit. Unstable, or yellow, is the junit step default when the report contains a failure and skipMarkingBuildUnstable was not set.

Do not call yellow green. It says the report was published but is not clean. Red says the command broke the gate. Say this difference directly in an interview.
:::

:::qa
Why do you not treat an empty report as a pass?
---
Because the test command can be forgotten, or a filter can leave zero tests. The default of allowEmptyResults is false, so a missing or empty result fails the build. The docs say setting it true hides misconfiguration.

The sample does not set the option, so the default stays. Calling an empty folder a success makes the gate useless. If a test file is deleted and the exit is still zero, the empty XML should still fail.
:::

:::qa
How do you choose the glob?
---
The glob should be the path where the tool writes XML. Gradle often uses build/test-results, but the layout can change. A wrong glob fails like a missing file.

Keep only report files in the pattern, not random logs. The sample path is a common shape, not a private folder from a company. Look at the path from a local run, then copy.
:::

:::qa
Why is it wrong to run junit before the command?
---
The report file appears after the command. If you publish first, the file is missing and the build fails by default, even when the tests are written correctly. The order is command, file, then junit.

Echo in the sample does not create the file. It only shows the place. A real command will write the XML. Publishing from a post block is a later topic, for when you still want the report after a red exit.
:::

:::qa
Is the output in this chapter a result from a live suite?
---
No. The output is an example of the order: an echo line, then a published line. This page did not run tests and did not create an XML file. No failure count here is a real measurement.

On your own run, look at the path and the exit code. A missing report means the glob or the command is wrong. Do not treat the sample as production numbers from IRCTC or any other company.
:::

