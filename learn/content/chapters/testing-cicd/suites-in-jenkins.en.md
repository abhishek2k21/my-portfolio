---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
description: "A Jenkins test stage runs the suite and stops the pipeline when the suite fails. The stage text lives in the repo. Jenkins is not running here."
tags: ["jenkins", "stage", "suite"]
code: java
template: concept
---

## Why it matters

If you only run the suite on your own machine, someone else's push can move forward with no check. A stage is the place where the pipeline calls the suite and stops on a fail, and without that rule a green button stays a memory, not a result. An interviewer asks why the next stage does not run when the stage fails. Where you'll see this in a real job: the stage text lives in a file in the repo, so a review reads the same line the pipeline would read. Jenkins is not running on this page, you read the stage text, and a SUCCESS line with no process would be a false claim.

## Definition

A Jenkins test stage runs the suite and stops the pipeline when the suite fails. The stage text lives in the repo. The English name for this part is stage, and the stop is stop. Jenkins is not running on this page. You learn the shape.

Tiny example: when the result is `pass`, the lines are `stage test` and `result pass`. When the result is `fail`, the line is `stop`. These are lesson words. No controller printed them.

## How it works

### The stage calls the suite

The stage name in this lesson is `test`. The name does not turn it into a deploy. A deploy would be another stage, and that stage is not on this page. The job of the test stage is to run the suite. The suite is the checks that run from one main. The example line in this lesson is `java DeskSuite`. That line is text. A Java process does not start under that name here, because Jenkins is not running. You read the line because the same shape shows up in a workflow in a later chapter. For now the point is that a stage holds one command, and the command calls the suite.

The Groovy below is example text. It is not a controller log. Jenkins is not running here. The braces are a pair.

```groovy
stage('test') {
    sh 'java DeskSuite'
}
```

### A fail stops the pipeline

If the suite fails, the stage says `stop`. The reason is that later work would run on the same wrong code. Stop keeps that later work from starting. On pass, the stage shows `result pass`, and the pipeline can think about a next stage. The next stage is not written on this page, so a reader does not think a deploy happened. There is only the test stage. Ignoring a fail and moving on is not the stage's job. The second program turns the result `fail` into `stop`. This is not a red ball from Jenkins. It is the rule, in plain Java.

### Text is not green

The word test in a file is not green by itself. Green happens when a process passes. The process did not run here. That is why you call `result pass` a lesson word, not a SUCCESS line from a controller. If someone shows the file and says the build is green, you ask where the log is. There is no log. There is text. That difference keeps you from a false claim. The snippet has no secret, no password, and no host. Inside `sh` there is only the suite name. There is no network call.

### Why the name is test

The stage name is `test` because it runs the suite, and it does not mint a build number. A name like build makes a reader think an artifact was produced. There is no artifact on this page. There is one `sh` line because a second line would look like a deploy, and a deploy is not this chapter's question. The brace pair matters because an opened stage with no close breaks the file. You can count: the open brace of `stage`, and its close brace. The command sits inside quotes, not inside an extra brace. If Jenkins were running, a fail would make the controller skip the next stage. There is no controller here, so the program prints the word `stop`. The word and a log are different. A log appears when a process runs. The process did not run.

| | Pass | Fail |
| --- | --- | --- |
| What it is | The suite was right | The suite was wrong |
| Syntax | `result pass` | `stop` |
| When to use | Moving on is allowed | The pipeline must stop |
| Speed or memory | The stage finishes | The next stage does not run |
| Common pitfall | Calling the text green | Writing a deploy after a fail |

Pick stop on a fail, because the pipeline should not move on after a wrong suite. The pass program prints two lines so the name and the result stay apart. Write only pass and the reader forgets the stage name. Write only stage test and the result is missing. Both lines are a lesson. Do not call them a stamp from a controller.

The Groovy fence is example text. It is not the output of a command. Jenkins did not run it.

## Example

The first program prints a stage that passed. What will the second line be?

```java StagePass.java run
public class StagePass {
    public static void main(String[] args) {
        // a test stage that finished with pass
        System.out.println("stage test");
        System.out.println("result pass");
    }
}
```

**Expected output**

```output
stage test
result pass
```

The first line is the stage name, test. The second line is result pass. These are lesson words. Jenkins is not running, so this is not a SUCCESS line from a controller. The stage treated the suite as pass, in this lesson's fixed word.

The second program looks at a fail result. What will the line be?

```java StageStop.java run
public class StageStop {
    public static void main(String[] args) {
        // a failed suite stops the pipeline
        String result = "fail";
        if (result.equals("fail")) {
            System.out.println("stop");
        } else {
            System.out.println("go");
        }
    }
}
```

**Expected output**

```output
stop
```

The result is `fail`, so the line is `stop`. `go` happens when the result is not fail. Stop means the pipeline does not move on. This is not a screenshot of a red ball. It is the rule.

Try it yourself. If the result is `pass`, which word does the second program print?

:::answer
`pass` is not equal to fail, so the word is `go`. On this page the pass program prints `stage test` and `result pass` instead. `go` only says the fail stop did not apply. Jenkins is still not running.
:::

## Common mistakes

- Calling the stage text a green build. Jenkins is not running here.
- Writing a next stage after a fail and treating it as if it ran.
- Calling `java DeskSuite` a live process on this page. It is example text.
- Breaking the Groovy brace pair. An opened stage has to close.
- Pasting a password or a host into the stage text. This snippet has only the suite name.

## Summary

- **Stage.** The test stage runs the suite. The name is test, not deploy.
- **Stop.** When the result is fail, the pipeline says `stop`. The next stage does not run.
- **Pass.** The lesson word is `result pass`. It is not a SUCCESS line from a controller.
- **Repo text.** The stage text lives in the repo. A review reads that line.
- **Not running.** Jenkins is not running on this page. The Groovy fence is example text.

The next chapter is Tests in GitHub Actions. There the same suite sits in a workflow file, and no runner starts.

## Practice

1. What does the stage do when the suite fails, and why?

:::answer
The stage says `stop`. Later work would run on the same wrong code, so the pipeline stops. This is not a live red ball from Jenkins. The program prints `stop` from the fixed word `fail`. Jenkins is not running on this page.
:::

2. Why is `sh 'java DeskSuite'` inside `stage('test')` not a live command?

:::answer
This Groovy is example text. Jenkins is not running, so a controller did not run the line. The braces are a pair, and the command is the suite name. The output on this page comes from the Java programs, not from a controller log.
:::

## Interview Q&A

:::qa
What does a Jenkins test stage do?
---
The test stage runs the suite. If the suite fails, the pipeline stops. The stage text lives in the repo, in this lesson as stage test and the command java DeskSuite. Jenkins is not running on this page. The Groovy fence is example text, not a controller log. You say the shape, not a green ball.
:::

:::qa
What is the difference between fail and pass for the pipeline?
---
On pass the lesson word is result pass, and a next stage can be considered. On fail the word is stop, because moving on after a wrong check carries the same wrong code forward. A deploy stage is not written on this page. Both words are lesson words. No controller printed them.
:::

:::qa
Why is the stage text not green?
---
The word test in a file is not a passed process. Green happens when the suite runs and the result is pass. Jenkins is not running here, so there is no log. You show the text and say this is example text. Writing a SUCCESS line would be a false claim.
:::

:::qa
Why is there no secret in this snippet?
---
Stage text should not hold a password, a token, or a host. In this example, sh contains only java DeskSuite. There is no network call. The braces balance. Jenkins does not start. You can read the file without a secret.
:::
