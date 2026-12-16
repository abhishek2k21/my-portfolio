---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
description: "A GitHub Actions workflow runs the same suite on a runner when code is pushed. The workflow file is YAML in the repo. No runner starts here."
tags: ["github-actions", "workflow", "push"]
code: java
template: concept
---

## Why it matters

If you only run the suite on one machine, code on another machine can get a different result. A workflow is the text that runs the same suite on a push, so every push goes through the same step, and without that file the test stays a local habit. An interviewer asks what the workflow trigger is, and what the job says when a step exits non-zero. Where you'll see this in a real job: the YAML lives in the repo and a review reads that file. No runner starts on this page.

## Definition

A GitHub Actions workflow runs the same suite on a runner when code is pushed. The workflow file is YAML, and it lives in the repo. The English name for this file is workflow, and the machine is a runner. No runner starts on this page. You read the shape of the file.

Tiny example: the lines are `on push`, `job test`, and `pass`. When a step's exit code is 1, the line is `fail`. These are lesson words. No runner executed them.

## How it works

### A push is what the file names

`on: push` means the workflow can be considered when code is pushed. No push happens on this page. The line is text. The job name is `test`. A job is the group that runs steps. The step `run: java DeskSuite` is the same suite the stage in the previous chapter called. Two files, one suite. Jenkins was not running there, and no runner is running here. The shape is the same because the suite is one main. The tool can be different. The command name should stay the same, or you start comparing two different suites.

The YAML below is example text. It is not a run a runner started. No runner starts here.

```yaml
name: tests
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: suite
        run: java DeskSuite
```

### A non-zero exit is a fail

When a step finishes a process, the process leaves an exit code. Zero means pass in this lesson. Anything other than zero, such as 1, is fail. The reason is that the tool reads the result as a number, not as your line it looked fine. The second program turns code 1 into `fail`. This is not a red cross from GitHub. It is the rule. If you write a non-zero code as pass, the workflow would lie. The suite failed and the badge would look green. That is why fail is its own word.

### There is no runner here

`runs-on: ubuntu-latest` is a label for the kind of machine the job would ask for, when a runner exists. There is no runner on this page. Do not treat the label as a machine. The file is what you review. The run does not happen. That is why `pass` is a lesson word, not a live status of a job. Actions and Jenkins do not start in this build. You can read both shapes. Do not call one file's result the other file's log.

### The name tests, the job test

The workflow name is `tests` so the file can be found. The job name is `test` so the group of steps is visible. Do not fold them into one word. The workflow is the file. The job is a group inside that file. The step is one line in that group, `java DeskSuite`. That same name was in the Jenkins example text. The two files keep one suite name, so you do not think Actions ran some other suite. In both places no process started. `runs-on: ubuntu-latest` is a promise of a machine, not the machine itself. When a runner exists, a controller asks for a machine with that label. There is no runner here, so the label is text. An exit code belongs to that step, not to the file. The file stays as it was. Code 1 would be the answer from the step's process, when a process runs. The program shows that answer as the lesson word `fail`. Every code other than zero is fail, in this lesson, because the tool reads the number.

The YAML is example text. There is no live log under it. What the Java program prints are lesson words, not a runner's output.

| | Workflow file | Started runner |
| --- | --- | --- |
| What it is | YAML in the repo | A machine that runs the step |
| Syntax | `name: tests` | A live job log |
| When to use | You are reading the shape on this page | When a runner really exists |
| Speed or memory | Text, no process | The step's time and exit code |
| Common pitfall | Calling the file a green job | Writing non-zero as pass |

Pick the workflow file on this page, because no runner starts and the YAML is what you review.

`on push`, `job test`, and `pass` are lesson words. They are not the status of a company's pipeline.

## Example

The first program prints push, the job, and pass. What will the third line be?

```java PushJob.java run
public class PushJob {
    public static void main(String[] args) {
        // a push starts the test job in this lesson text
        System.out.println("on push");
        System.out.println("job test");
        System.out.println("pass");
    }
}
```

**Expected output**

```output
on push
job test
pass
```

The first line is the trigger, push. The second is the job name, test. The third is the lesson word pass. No runner started. `pass` is not a live status. This is a reading of the file's shape.

The second program looks at exit code 1. What will the word be?

```java StepExit.java run
public class StepExit {
    public static void main(String[] args) {
        // a non-zero exit code is a fail
        int code = 1;
        if (code != 0) {
            System.out.println("fail");
        } else {
            System.out.println("pass");
        }
    }
}
```

**Expected output**

```output
fail
```

Code 1 is not zero, so the line is `fail`. Zero would be `pass`. Do not write a non-zero code as pass. This is not a GitHub icon. It is the lesson rule, and no runner ran.

Try it yourself. If the exit code is 0, what does the second program print?

:::answer
0 is equal to zero, so the condition does not take the fail branch. The word is `pass`. This is still a lesson word. No runner starts, and the YAML stays example text.
:::

## Common mistakes

- Calling the YAML file a green job. No runner started.
- Writing a non-zero exit as pass. Anything other than zero is fail.
- Treating `runs-on` as a live machine on this page. It is a label.
- Calling the Jenkins stage an Actions log. Both are example text, in different files.
- Dropping the workflow name `tests`. The name is how you find the file.

## Summary

- **Workflow.** The text that runs the suite on a push is YAML, in the repo. The name is `tests`.
- **Job.** The job `test` runs steps. The step `java DeskSuite` is the same suite.
- **Exit code.** Zero is pass. Non-zero is `fail`. The program prints fail for code 1.
- **No runner.** No runner starts on this page. `pass` is a lesson word.
- **Same suite.** The previous stage and this job keep one suite name. The tool is different.

The next chapter is Reading a Test Report. There pass, fail, and skip are separate counts, and a skip will not be called a pass.

## Practice

1. Why is `on: push` not a live trigger on this page?

:::answer
The YAML is example text. No push happens here, and no runner starts. `on push` is the shape of the file. The program prints the same three lesson lines: on push, job test, and pass. Pass is not a live status.
:::

2. What does the program print for exit code 1, and how is that different from zero?

:::answer
The program prints `fail`, because 1 is not zero. Zero is pass in the lesson. If you write non-zero as pass, the job can look green when the suite failed. This is not a GitHub icon. A runner does not start.
:::

## Interview Q&A

:::qa
When does a GitHub Actions workflow run the suite?
---
When code is pushed, the workflow text considers the job test. The job's step is java DeskSuite, the same suite the Jenkins stage called. No runner starts on this page. The YAML lives in the repo and is example text. on push, job test, and pass are lesson words, not a live status.
:::

:::qa
Why is a non-zero exit from a step a fail?
---
A runner, when one exists, reads the process exit code. Zero is pass. A code such as 1 is fail. It looked fine is not enough, because the tool reads the number. The program prints fail for code 1. This is not a screenshot of a red cross. No runner ran here.
:::

:::qa
What is the difference between the workflow file and a started runner?
---
The file is YAML in the repo. You review it without a run. A started runner is a machine that runs the step and returns an exit code. There is no runner on this page, so you pick the file. runs-on is a label, not a live machine. Do not call pass a job status.
:::

:::qa
Why do you not call the Jenkins stage and the Actions job one log?
---
Both are example text, in different files. Both keep the name java DeskSuite, so the suite is the same. Jenkins was not running there, and no runner runs here. Do not turn one file's word pass into the other file's log. Each file shows its own shape, not its own result.
:::
