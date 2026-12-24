---
title: "Test gates"
slug: test-gates
section: cicd
description: "The test command exit code is the red gate. junit publishes the report and can mark the build unstable."
tags: ["jenkins", "junit", "test"]
code: none
template: concept
---

## Why it matters

If you only write an XML file and let the command exit zero, the pipeline moves on even when an assertion failed. An empty report can look green too, once you allow an empty result. Where you'll see this in a real job: the test command is the red gate, and junit shows the detail. An interviewer often asks how the exit code, unstable, and an empty report differ. This chapter teaches those two signals.

## Definition

A test gate is the check that must pass before anything moves forward. It relies on two signals: first, the test command itself exits non-zero when an assertion fails so `sh` turns the build red; second, the `junit` step publishes the XML report so the log shows which test broke.

In a small example, echo prints `run unit tests` as a placeholder, and the path is `build/test-results/*.xml`. `allowEmptyResults` is not written, so a missing report fails the build. This page does not run a real test suite, and echo does not create XML.

## How it works

### The exit code is the red gate

When a Gradle or Maven test command fails, the process exits non-zero. The `sh` step treats that exit as a build failure. That is the red gate. If you only create XML and give the command a zero exit, the pipeline can move on, which is wrong. The sample has `echo 'run unit tests'`, not real Gradle, because this page does not start the tool. The shape is: command first, then junit publish. In your repo, replace echo with a command that exits non-zero on failure.

Green on a laptop does not make the pipeline green. The agent runs the command written in the file. A zero exit means the step passed. A non-zero exit means the build is red. Echo always returns zero, so this step cannot be the gate. Read it as a placeholder. When you change the command, first watch a known failing test go red.

### junit marks the build unstable

`junit 'build/test-results/*.xml'` brings the report into the Jenkins UI. If the report contains even one failure, the build becomes unstable by default, unless you set `skipMarkingBuildUnstable`. The sample does not set that option. Unstable means yellow: the report was published, but the result is not clean. Do not treat it as a replacement for the red exit code. Keep both signals. The command turns red, and junit shows the detail. If you depend only on unstable, a later step can move a yellow result forward as if it were success.

Do not call yellow a green success. Three lines are enough in an interview: the exit code is the red gate, junit is detail and the unstable signal, and an empty report fails by default. Unstable means the build did not stop, and the result is not clean either. Do not let deploy run on yellow. Leave the default in place at the start, and keep the command's exit code strict.

### An empty report is not a pass

`allowEmptyResults` defaults to false. If the report file is missing or the result is empty, the build fails. That is useful because a forgotten test command does not leave the pipeline looking green. Do not call an empty folder a pass. `allowEmptyResults true` hides a misconfigured job. The docs say this setting makes mistakes harder to catch. The sample does not write the option, so the default fail stays. A wrong path should turn the build red.

If a filter is so strict that zero tests run, do not be happy about green. The gate needs at least one expected suite. There is no sample count here, because this is not a live suite. If checkout deletes the test file and the command still exits zero, the XML is empty. Default junit fails on that empty result. Do not ignore that failure.

### Publish the report after the command

The order is: run the tests, let the XML appear, then publish with `junit`. If you publish first, the file does not exist yet. In the sample, echo comes first and junit comes after, so this order is visible. Gradle Surefire often writes XML under `build/test-results`, though your layout can differ, so the glob must match where the tool writes. A wrong glob looks like a missing file and fails the build by default, so check the path in one local run first.

Do not put non-report files in the glob. The pattern should cover only report files. The sample path `build/test-results/*.xml` is a common shape, not a private folder name. When you copy it, use your own folder. If the command fails and turns the stage red, and you still want the report, `post` is a later topic. Keep a straight order at the start. Red gate first, then the report.

| | Test command exit | `junit` step |
| --- | --- | --- |
| What it is | Non-zero on failure, build goes red | Publish XML, yellow on a failure |
| Syntax | `sh`, or a real command in place of echo | `junit 'build/test-results/*.xml'` |
| When to use | Every gate, this is the stop | When the log needs the detail |
| Speed or memory | The process stops at once | Parse the report, list it in the UI |
| Common pitfall | A zero exit with an empty suite | `allowEmptyResults true` turns empty into a pass |

Keep the exit code as the red gate and junit as the detail, because yellow alone does not stop deploy.

### What the sample actually does

The file has `agent any`, one Test stage, echo, and a junit glob. There is no `allowEmptyResults`, so fail-on-empty stays. There is no `skipMarkingBuildUnstable` either, so a failure report marks the build unstable. Those three facts come straight from the file. The example output is the sample for when the XML was found. This page did not create XML. A missing report means the path is wrong or the command never wrote the file.

After you copy it, remove echo and write your test command, and match the glob to the folder where XML is created. Do not write `allowEmptyResults true` until you deliberately want an optional report. Never make deploy depend on an optional report, and keep in mind this file has no account id and no token.

## Example

The Test stage below runs echo first, then publishes the XML glob. The step reference is [junit](https://www.jenkins.io/doc/pipeline/steps/junit/). Deploy is the next chapter. Here you only have the gate.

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

Guess whether the publish line comes after the command.

```output
run unit tests
junit report published
Finished: SUCCESS
```

The first line is echo. The second line is for the case where the report was found. `Finished: SUCCESS` is the end of the sample, not the result of a live suite. This page did not create XML. An empty glob should not produce this success.

Try it yourself. Why leave `allowEmptyResults` at the default false?

:::answer
A missing or empty report fails the build, so a forgotten test command does not leave the pipeline looking green. `true` hides a misconfigured job. Do not write the option at the start. The exit code stays a separate red gate. junit is the detail and the yellow signal.
:::

## Common mistakes

- Giving the test command a zero exit when an assertion failed. XML alone does not make the red gate.
- Setting `allowEmptyResults true` at the start. An empty folder looks like a pass.
- Trusting only unstable. Yellow does not stop deploy by itself.
- Putting junit before the command. The report file does not exist yet.
- Putting logs or keys in the glob. The pattern should cover only the XML report.

## Summary

- **Exit.** The test command exits non-zero on failure. That is the red gate.
- **junit.** The XML is published. A failure report marks the build unstable by default.
- **Empty.** A missing report fails, unless you set `allowEmptyResults` to true.
- **Order.** The command writes the XML first, then `junit` publishes it.
- **Echo.** The sample echo does not run a suite. The real command must be able to exit non-zero.

In the next chapter, Deployments, you will read the main branch, input, and a credential id.

## Practice

1. Why are the exit code and junit unstable different?

:::answer
A non-zero exit makes `sh` turn the build red, and the next stage does not start. junit publishes the report and, on a failure, marks the build unstable by default, which is yellow. Yellow means the result is not clean, and it is not a replacement for red. Keep both. The command stops the line, and the report shows the detail. Do not deploy on yellow alone.
:::

2. Why is empty XML not a success?

:::answer
`allowEmptyResults` defaults to false. If the report is missing or the result is empty, the build fails. If the test file is deleted and the command still exits zero, empty XML should not be green. `true` hides that mistake. Do not write that option at the start.
:::

## Interview Q&A

:::qa
What are the two signals of a test gate?
---
The first signal is the test command's exit code. When an assertion fails, the process exits non-zero, and sh turns the build red. The second signal is the junit step, which publishes XML and marks the build unstable on a failure. Unstable is yellow, not red. Keep both. A report alone does not stop the pipeline if the command exits zero.
:::

:::qa
Why not write allowEmptyResults true at the start?
---
The default is false, so a missing or empty report fails the build. Set it to true and a forgotten test command can still leave the job looking green. The docs treat this setting as something that hides mistakes. The sample does not include the option. A wrong path should turn the build red. An empty folder is not a pass.
:::

:::qa
Why is the report not published before the command?
---
junit reads the XML that the test command writes. Publish first and the file does not exist yet, and a missing report fails the build by default. In the sample, echo comes first and junit comes after, so the order is visible. Echo itself does not create XML. In your repo, replace echo with a command that exits non-zero on failure, then point the glob at the folder where the XML is created.
:::

:::qa
Why not call unstable a success?
---
Unstable means the report contained a failure, but the build did not stop on a red exit. A yellow result is not clean. Do not let deploy run on this signal, because a later step can ignore yellow. The real stop comes from the exit code. In an interview, say this: the exit code is the red gate, junit is detail and the unstable signal, and an empty report fails by default.
:::
