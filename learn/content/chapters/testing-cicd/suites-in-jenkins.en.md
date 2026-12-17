---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
description: "The test stage in a Jenkinsfile runs mvn -B test. Surefire writes XML, and the junit step publishes that XML as the job report."
tags: ["jenkins", "stage", "surefire"]
code: none
template: concept
---

## Why it matters

A green test on your machine and an empty job report leave a review with no way to see which method broke. Without a stage you paste the command into chat and the next person has to hunt for it. An interviewer asks where Maven test runs and how the XML becomes a report. Where you'll see this in a real job: the `Jenkinsfile` lives in the repo, and the stage runs the same command you run on a laptop. This page does not start Jenkins.

## Definition

A Jenkins pipeline is a Groovy file that runs stages in order. The English name is Jenkinsfile. The test stage is the part that runs the suite. The suite in this chapter is `mvn -B test`. The Maven Surefire plugin writes test results as XML files. The `junit` step turns those files into the job report. Tiny example: the stage name is `test`, the command is `mvn -B test`, and the publish path is `target/surefire-reports/*.xml`.

## How it works

### A pipeline stage holds one command

`pipeline` is the root of the whole job. `agent any` means any free machine can take this job. A machine label is a later choice. `any` is here so the file does not stick to one agent name. Inside `stages` there is one `stage('test')`. The name `test` does not turn the stage into a deploy. A deploy would be another stage, and that stage is not in this file. The name matters because the job timeline shows the stage name. Name it `build` and a reader thinks a package is being made, while the command is running tests. Inside steps, `sh` is a shell command. `sh 'mvn -B test'` is the Maven command that runs the project's tests.

`-B` is batch mode. Batch mode exists because nobody sits in front of Jenkins to answer a prompt. Without `-B`, Maven can stop to confirm a version, and the job hangs there. `-B` turns that stop off. If a test fails, Maven exits with a non-zero code and the stage fails. The pipeline does not move to a later stage unless you write an ignore for that fail. This file has no ignore. A fail means the suite stops the line.

### Surefire writes XML

After compile, `mvn test` tells the Surefire plugin to find tests. Surefire runs the JUnit methods under `src/test/java` and writes each suite result as XML in `target/surefire-reports`. XML exists because the result has to travel from one tool to another. A coloured console line falls off when someone copies it. The file stays in the workspace on the machine where the stage ran. The file name comes from the class name, such as `TEST-desk.ui.LoginTest.xml`. Inside, `testsuite` holds the counts and each `testcase` says pass, failure, or skipped. You can read this XML yourself. Jenkins needs that same file.

Surefire still writes XML when a test fails. A failure does not mean the file is missing. A `<failure>` element appears inside the file. If the plugin exits without writing XML, the later step has nothing to publish. That is why the path `target/surefire-reports/*.xml` picks up every file Surefire wrote. The star is there because one project has many test classes and many files.

### The junit step turns XML into a report

`post { always { junit 'target/surefire-reports/*.xml' } }` runs after the stage. `always` is there because the report is needed on success and on failure. Write only `success` and the failed XML never gets published, which is the run where you most want to read the failure. `junit` here is a Jenkins step, not an annotation from the Java library. The step reads the XML and builds the test report in the job UI: how many passed, how many failed, which method, which message. Without this step the XML sits on disk and the job shows only a red ball. A red ball does not say whether `addsToFour` broke or `headingAfterSignIn` broke. The report says the method name.

In this example, `post` is inside the stage, not outside the pipeline. Keeping it inside the stage ties this publish to the test stage. If you add another stage later, that stage gets its own post. If the path is wrong, the step finds no file and the report stays empty, even though the tests already ran. That is why the path is the folder where Surefire writes.

| | mvn -B test | junit publisher |
| --- | --- | --- |
| What it is | The command that runs tests | Turning XML into the job report |
| Syntax | `sh 'mvn -B test'` | `junit 'target/surefire-reports/*.xml'` |
| When to use | You need to run the suite | You need the method name in the job |
| Speed or memory | Compile and test time | Reading files, not running tests again |
| Common pitfall | Dropping `-B` and stopping on a prompt | Publishing only on success instead of always |

Keep both, because the command makes the result and the publisher shows it. Without one of them, either the tests never run, or they run and the report stays empty.

The braces have to balance. `pipeline`, `stages`, `stage`, `steps`, and `post` each close. One missing brace and the file does not parse, so the command never starts. This stage has no secret, no password, and no host. The command is only Maven test.

## Example

The full Jenkinsfile is below. Keep it at the root of the repo as `Jenkinsfile`.

```groovy
pipeline {
  agent any
  stages {
    stage('test') {
      steps { sh 'mvn -B test' }
      post { always { junit 'target/surefire-reports/*.xml' } }
    }
  }
}
```

`stage('test')` is the only stage. `steps` tells Maven to run tests in batch mode. Surefire writes XML under `target/surefire-reports`. `post` with `always` hands that XML to the `junit` step, whether the stage passed or failed.

The file below is a lesson sample. Guess the name of the failing testcase.

```xml
<testsuite name="desk.ui.LoginTest" tests="2" failures="1" skipped="0">
  <testcase name="headingAfterSignIn" classname="desk.ui.LoginTest"/>
  <testcase name="blankEmail" classname="desk.ui.LoginTest">
    <failure message="expected Cards but was Login">expected Cards but was Login</failure>
  </testcase>
</testsuite>
```

`headingAfterSignIn` has no failure element, so it passed. `blankEmail` contains `<failure>`, so it failed. `tests="2"` and `failures="1"` are lesson counts, not a weekly report from a company. The `junit` step reads a file like this and puts the method name in the job report. The message `expected Cards but was Login` is the failure text.

Try it yourself. Remove `always` and write `post { success { junit 'target/surefire-reports/*.xml' } }`. What happens to the report of a failed run?

:::answer
The success block runs only when the stage passes. When a test fails, the stage fails and the junit step does not run. The XML can still sit on disk, but the job report does not show the blankEmail failure. always exists so the failed file is published too.
:::

## Common mistakes

- Running some local class name instead of `sh 'mvn -B test'`.
- Dropping `-B`, so Maven can stop on a prompt.
- Ignoring Surefire XML and reading only the colour of the console.
- Running the `junit` step only on success, so the fail stays hidden.
- Pointing the publisher at a folder other than `target/surefire-reports`.

## Summary

- **Stage.** `stage('test')` runs the suite. The name is not a deploy name.
- **Maven.** `sh 'mvn -B test'` runs tests in batch mode, with no prompt.
- **Surefire.** The plugin writes result XML under `target/surefire-reports`, on pass and on fail.
- **Publisher.** The `junit` step turns those XML files into the job report. It is not an annotation.
- **Always.** `post { always { ... } }` publishes the XML of a failed run as well.

The next chapter is Tests in GitHub Actions. There the same `mvn -B test` lives in a workflow file.

## Practice

1. What do `mvn -B test` and `junit 'target/surefire-reports/*.xml'` each do?

:::answer
mvn -B test runs the tests through Surefire and writes XML under target/surefire-reports. -B is batch mode, so no prompt appears. The junit step reads those XML files and builds the job report. The step does not run the tests again. Without the publisher, the job shows only pass or fail, not the method name.
:::

2. Why is `always` required when a test fails?

:::answer
On a fail, Maven exits non-zero and the stage fails. Surefire still writes XML, and that file contains a failure element. always publishes that file. success publishes only a green run, so a failure such as blankEmail can disappear from the report.
:::

## Interview Q&A

:::qa
What does this Jenkinsfile run in the test stage?
---
The stage name is test. Inside steps, the command is sh mvn -B test. -B is batch mode, so Maven does not wait for a person to answer. Maven Surefire runs the tests and writes XML under target/surefire-reports. Inside post always, the junit step turns those files into the job report. agent any can choose any free machine.
:::

:::qa
Why are Surefire and the Jenkins junit step different?
---
Surefire runs the tests and writes the result XML. The Jenkins junit step reads that XML and shows the method name, the failure message, and the counts in the job UI. The step does not run the tests again. Without both, you either cannot run the suite, or you run it and see only a red ball. A red ball does not say which testcase broke.
:::

:::qa
How is post always different from success?
---
always runs after the stage, whether the tests passed or failed. success runs only when the stage is green. The failed XML is useful when you can see it in the report. Publish only on success and the report of the most important run stays empty. This file uses always.
:::

:::qa
What shows up when the publisher path is wrong?
---
The tests can still run, and Surefire can still write XML in its own folder. If the junit step finds no file on that path, the job's test report stays empty. The path in this Jenkinsfile is target/surefire-reports/*.xml, the same folder where Surefire writes. The star picks up many class files at once. The path and the plugin output have to match.
:::
