---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
description: "The workflow file .github/workflows/tests.yml runs mvn -B test on push. Checkout fetches the code, and setup-java installs Temurin 21."
tags: ["github-actions", "workflow", "maven"]
code: none
template: concept
---

## Why it matters

A Jenkinsfile asks for a machine you joined yourself. On GitHub the same tests can run from a workflow as soon as code is pushed, if the file is in the repo. Without the file you say from memory that tests run on push, and the next person has to hunt for the command. An interviewer asks for checkout, the Java setup, and the Maven step as separate parts. Where you'll see this in a real job: `.github/workflows/tests.yml` is part of the repo, and a push can consider that file, and this page does not start a runner.

## Definition

A GitHub Actions workflow is a YAML file that runs jobs on events. The English name is workflow. The file in this chapter is `.github/workflows/tests.yml`. The event is `push`. The job is `test`. The steps fetch the code, install Java 21, and run `mvn -B test`. Tiny example: `actions/checkout@v4` provides the repo, `actions/setup-java@v4` provides Temurin 21, and the last step is Maven test. Checkout comes first, because Maven has no project without `pom.xml`.

## How it works

### Where the file lives, and the event

GitHub looks for a workflow when the file is inside `.github/workflows/` and the extension is `.yml`. The name `tests.yml` is there so you can call it the tests file. `name: tests` is what the UI shows. The file name and `name` can differ. Do not treat them as one word. `on: [push]` means a push can consider this workflow. Here `[push]` is a scalar, not a block list. A scalar is easier to read because there is one event. A pull request event is not in this file. You add it when you mean to change the question. A push means a new commit arrived on a branch. Without `on`, the file sits there and no event picks it up.

A workflow and a job are different. The workflow is the whole file. A job is a group of steps inside that file. In this file the job name is `test`. `runs-on: ubuntu-latest` gives that job the label of a Linux machine. The label is a promise that a runner, when one exists, will provide a machine with that label. The label is not itself the machine. You can change the label when a team asks for Windows. Linux is enough for a Java project, because Maven runs there.

### Checkout and Java, then Maven

The first step is `actions/checkout@v4`. Checkout is first because, without the code, Maven cannot find `pom.xml`. `@v4` is the major version of the action. A major version is pinned so you upgrade on purpose, and new code does not arrive every day. The second step is `actions/setup-java@v4`. Under `with`, the keys are `distribution: temurin` and `java-version: "21"`. Temurin is the OpenJDK build from Eclipse. 21 is the release these course examples are written for. The version is a quoted string so YAML does not cut it as a number. Setup Java sets `JAVA_HOME` and puts `java` on the PATH. Without this step, `mvn` can run on the wrong Java, or Java can be missing entirely.

The third step is `run: mvn -B test`. It is the same command the Jenkins stage used. `-B` is batch mode, so no prompt appears. A workflow also has nobody sitting in front of it. Maven Surefire runs the tests and writes XML under `target/surefire-reports`. This file has no `junit` publisher. Reading the report belongs to the next chapter. The question here is how the command is written inside a workflow. The same command in two places exists so you do not invent two suites. The Jenkinsfile and this YAML both say `mvn -B test`.

### The indent is two spaces

YAML uses indent to show parent and child. In this file each level is two spaces. A tab is not allowed, because the width of a tab looks different in every editor and the parser rejects the line. Under `jobs`, `test` is at two spaces. `runs-on` and `steps` are at four spaces. A list item `- uses` sits two more spaces in. `with` is under that step, and `distribution` is further in than `with`. One space too few or too many and `java-version` lands under the wrong parent, and the setup action never reads it. That is why you save the file with spaces.

`run` and `uses` are both shapes of a step. `uses` brings an action. `run` is a shell command. The three steps are one list, so the order is fixed: checkout, then Java, then Maven. Reverse the order and Maven runs before the code, and `pom.xml` is missing. The exit code belongs to the step. If Maven fails, the step fails and the job fails. The file itself does not change. You read the same YAML again.

| | uses step | run step |
| --- | --- | --- |
| What it is | An action that installs a tool | A shell command |
| Syntax | `uses: actions/checkout@v4` | `run: mvn -B test` |
| When to use | You need the code or Java | You need to run the suite |
| Speed or memory | The action download | Compile and test time |
| Common pitfall | Dropping `@v4` | Running Maven before the Java setup |

Choose `run` for Maven, because the suite is one command. Choose `uses` for checkout and Java, because those actions already do that work.

`ubuntu-latest` means a current Ubuntu image. The exact image number can change over time. The Java version in the file is written as 21, so the compiler stays on 21 even when the image changes. The two pins are different. One is a machine label. The other is the language version.

## Example

The full file is below. The indent is two spaces, with no tabs. Keep it at `.github/workflows/tests.yml`.

```yaml
name: tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
      - run: mvn -B test
```

`on: [push]` makes push the event. The job `test` runs steps on `ubuntu-latest`. The first step checks out the repo. The second installs Temurin 21. The third runs `mvn -B test`.

The line below is a lesson sample. Guess the job result.

```output
job test: mvn -B test, exit 0, java 21 temurin
```

Exit 0 means Maven tests passed in this lesson sample. Java 21 Temurin is the setup the YAML asked for. This is not a stamp from a company's live run. A fail does not keep exit 0. A non-zero exit fails the job, and the file stays as it was.

Try it yourself. Change `java-version` from `"21"` to `"17"` and leave the command `mvn -B test`. What changes?

:::answer
The command stays the same, so the suite stays the same. Java becomes 17, so the compiler and the runtime version change. The examples in this course are written for 21. Write 17 when the project asks for 17. The distribution stays temurin.
:::

## Common mistakes

- Keeping the file outside `.github/workflows/`, so a push never finds it.
- Removing `on: [push]` and expecting the file to run by itself.
- Writing `mvn -B test` before checkout.
- Leaving `java-version` empty instead of 21.
- Indenting with tabs, so the parser rejects the line.

## Summary

- **File.** `.github/workflows/tests.yml` is the workflow. `name: tests` is the UI name.
- **Event.** `on: [push]` ties a push to this file.
- **Checkout.** `actions/checkout@v4` fetches the repo, so `pom.xml` is there.
- **Java.** `actions/setup-java@v4` sets distribution `temurin` and `java-version` `"21"`.
- **Maven.** `run: mvn -B test` is the same suite command, in batch mode.

The next chapter is Reading a Test Report. There pass, fail, and skip are separate counts, and Surefire XML shows those counts.

## Practice

1. What are the three steps, in order, and why is that the order?

:::answer
First actions/checkout@v4 fetches the repo. Then actions/setup-java@v4 installs Temurin 21. Then run mvn -B test runs the suite. Checkout is first because Maven has no project without pom.xml. Java comes before Maven because the command needs java. Reverse the order and the step can fail.
:::

2. What does `on: [push]` do in the file?

:::answer
It is the event. On a push, the workflow can be considered. Without this line the file sits in the repo and no event picks it up. [push] is a scalar. The job test runs the steps after that. This line does not itself run Maven. Maven is the third step.
:::

## Interview Q&A

:::qa
Which steps are in the GitHub Actions file that runs tests?
---
The file is .github/workflows/tests.yml. The event is on push. The job test runs on ubuntu-latest. The first step is actions/checkout@v4. The second is actions/setup-java@v4, with distribution temurin and java-version 21. The third step is run mvn -B test. -B is batch mode, so no prompt appears.
:::

:::qa
Why do you write temurin and 21 in setup-java?
---
distribution temurin is the OpenJDK build the action downloads. java-version 21 is the release these course examples are written for. Both sit under with, under the uses line. The version is quoted so YAML does not cut it. Without the setup, mvn can run on the wrong Java, or Java can be missing.
:::

:::qa
Why is the checkout step first?
---
Maven needs pom.xml and the src folder. Checkout brings those files into the workspace. The Java setup and mvn come after that. Without checkout, the run step executes the command in an empty folder and the project is missing. actions/checkout@v4 pins the major version of the action, so an upgrade is a choice.
:::

:::qa
What happens to the YAML file when the job fails?
---
The file stays as it was. The exit code belongs to the step. If mvn -B test fails, that step exits non-zero and the job fails. You read the YAML again and fix the command. The runs-on label is a promise of a machine. The label itself is not a pass or a fail. The result belongs to the command.
:::
