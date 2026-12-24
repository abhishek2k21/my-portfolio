---
title: "Pipeline basics"
slug: pipeline-basics
section: cicd
description: "A pipeline is a fixed order. A failed step stops the next one, and delivery is not deployment."
tags: ["pipeline", "ci", "cd"]
code: none
template: concept
---

## Why it matters

Without a pipeline, every laptop runs a different test command, and a failed test does not stop the package step. You cannot put one change through compile, test, and package in a fixed order. Where you'll see this in a real job: a pull request merges only when these checks are green. An interviewer often asks why a failed step stops the next step from running. This chapter teaches that order and that stop.

## Definition

A pipeline is an automatic path that takes one code change through build, test, and package in a fixed order. The next step starts only when the previous step passes. An artifact is the saved file, such as a jar, that a later step uses without compiling again.

Take a demo order service as a small example. A commit arrives, the code compiles, and the unit test runs on that same output. If the test fails, the package step does not start, so a broken jar is not saved. A loose list of scripts is not a pipeline if a later step still runs after a failure.

## How it works

### Why the order stays fixed

Read the order from top to bottom: change, then build, then test, then package. The order stays fixed because the test must run on the code that just compiled. A test on an old class file lets the new bug slip through. Package comes after the test so a failed test never becomes the artifact. First compile, then unit test, then package—until those three steps sit in a straight line, the file is not ready.

Build creates the bytes, the test reads those same bytes, and package saves those same bytes. Each of the three steps has its own job. If the test command is missing and package is still green, the pipeline checked nothing, because a skipped check is not a success. On a demo order service every commit follows this order. The path written in the file is the shared path, not a private sequence on one laptop.

### A failure stops the line

When the unit test fails, the package step does not start. That stop is the useful part of a pipeline. A broken jar never becomes the artifact, so a later deploy cannot pick up that file. If you skip a failed step and move on, the same mistake reaches a customer. Read the failure message, fix the code, and run the whole pipeline again. Until that same step is green, the next step stays closed.

People see a green package and believe the tests passed, even though the tests never ran. Do not call a skipped check a pass. The pipeline becomes a loose list of scripts when a later step still runs after a failure. An optional style check can stay separate, but the main test and deploy checks are not optional.

### CI works through small merges

Continuous Integration, or CI, means you do not hide a long private branch for weeks. Merge a small change and let the pipeline test it. A small diff is easy to read, and a failed test points right at that change. When five people merge on the same day, conflicts and hidden bugs arrive together, making it hard to spot which change caused the failure. CI catches them a little at a time, every day.

A shared command is part of the same idea, so the same test command runs on every pull request. A different command on a laptop is not CI, because the path and the JDK can differ on every machine. The command in the file runs on the runner. CI does not deploy your code; it only makes sure the change passed the shared checks.

### Delivery and deployment differ

In Continuous Delivery, the pipeline prepares the artifact so that deploying remains a deliberate manual click. In Continuous Deployment, the pipeline automates that final click too. People call both of them CD, but the work is different: delivery keeps a tested file ready to ship, while deployment sends that file directly to users.

For a beginner, the first target is delivery. Tests pass, the artifact is saved, and the deploy button stays under human control. Add an automatic deploy only when you can roll back a failure quickly. Rollback means putting the old tested file back, not compiling again. Until that plan is clear, every deploy needs a person to say yes; without that plan, an automatic ship leaves a bad release with users.

| | Continuous Integration | Continuous Delivery | Continuous Deployment |
| --- | --- | --- | --- |
| What it is | Small daily merges and one shared test | Tested artifact ready, deploy click separate | The pipeline does that click |
| Syntax | The same test command on every pull request | Save the artifact, keep the button separate | A deploy step with no input |
| When to use | Daily review and merge | When rollback is not clear yet | When rollback can be fast |
| Speed or memory | A small diff, feedback in minutes | One tested file, no second compile | Users get it fast, rollback takes time |
| Common pitfall | A long private branch for weeks | Calling both CD words one word | An automatic ship with no rollback |

Pick Continuous Delivery first, because the artifact is already tested and a person still chooses when to deploy.

### A secret stays out of the file

The pipeline file goes into git, so do not write a password, a token, or a private key in it. A value that lands in history once is hard to erase. An old commit, a fork, and a build log can all keep that value. You may keep a credential name, such as demo-token-id. That is a placeholder id, not a real secret. The value stays in the store. The file keeps only the id, and the store injects the value at run time.

Printing a secret in the log is the same leak, because a build log is often visible to the team. Do not echo a token. The sample name hello-pipeline is for learning. When you copy it, change the name, but first learn the shape: trigger, then job, then steps. This file has no account id, no real bucket name, and no live number.

## Example

The workflow below shows the shape of a pipeline. `workflow_dispatch` means a person starts it by hand. The job runs on an `ubuntu-latest` runner. Two steps use echo to say build and test. Echo does not compile. It is there so you can see the order. The syntax page is [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). The rest of Actions comes in a later chapter.

```yaml hello-pipeline.yml
name: hello-pipeline
on:
  workflow_dispatch:
jobs:
  demo:
    runs-on: ubuntu-latest
    steps:
      - name: Build
        run: echo "build step"
      - name: Test
        run: echo "test step"
```

Guess which line comes first.

```output
build step
test step
```

The first line is the Build step. The second line is the Test step. A live log adds timestamps and runner setup. Match the order, not every extra line. This site did not call GitHub.

Try it yourself. Why does package stay closed when the test fails, and how is delivery different from deployment?

:::answer
Package stays closed so a broken jar does not become the artifact. Delivery keeps a tested file ready and leaves the deploy click separate. Deployment gives that click to the pipeline. An automatic deploy is not the first target until rollback is clear.
:::

## Common mistakes

- Putting test before build. The check runs on an old class file and the new bug slips through.
- Skipping a failed step and still running package. A green package does not mean the tests passed.
- Treating CI and a long private branch as the same work. A week of diff breaks on one day.
- Calling delivery and deployment the same CD. In one the click belongs to a person, in the other to the pipeline.
- Writing a token value in the pipeline file. A secret is hard to erase from git history.

## Summary

- **Order.** Change, then build, then test, then package. The test runs on the output that just compiled.
- **Gate.** A failed step stops the next step. A skipped check is not a success.
- **CI.** A small merge and one shared test command run on every pull request.
- **Two CD words.** Delivery keeps the artifact ready. Deployment sends it to users on its own.
- **Secret.** The file keeps only a credential id. The value stays in the store, not in the log.

In the next chapter, The Jenkinsfile, you will read the declarative pipeline block, a stage, and post.

## Practice

1. Why should the package step not run after a failed test?

:::answer
If package runs, a broken jar can become the artifact, and a later deploy picks up that same file. People see a green package and believe the tests passed, even though the tests were skipped. A correct pipeline does not start package until the test passes. Read the failure, fix the code, and run the whole line again.
:::

2. Why are Continuous Delivery and Continuous Deployment different?

:::answer
Delivery keeps a tested artifact ready and can leave the deploy click with a person. Deployment gives that click to the pipeline, so the file goes to users on its own. People call both of them CD, but an automatic deploy before rollback is clear leaves a bad release in place. A beginner learns delivery first.
:::

## Interview Q&A

:::qa
How would you explain a pipeline in an interview?
---
A pipeline is an automatic fixed order that takes every code change through compile, test, and package. The next step runs only when the previous step passes, so a failed test does not create the later file. I tie CI to small daily merges. In delivery the artifact stays ready, and in deployment the deploy is automatic. A secret stays in a credential store, not in the file.
:::

:::qa
How is CI different from a long private branch?
---
CI merges small changes often and runs them through a shared test at once. A small diff is easy to read, and a failed test stops on that change. On a long branch, several days of bugs arrive together, so the responsible change is hard to see. A private laptop command is not CI. The pull request runs the command written in the file.
:::

:::qa
Why not use one word for delivery and deployment?
---
People call both of them CD, but the work is different. Delivery keeps a tested artifact ready and can leave the deploy decision with a person. Deployment gives that decision to the pipeline. If rollback is not clear and you still add an automatic deploy, a bad release reaches users. Learn delivery first, then deployment.
:::

:::qa
Why do you not write a token value in the pipeline file?
---
The file is committed to git. After one push, history, a fork, and logs can keep that value. Writing only a credential id is enough, such as demo-token-id, which is a placeholder. The store injects the value. Echoing the token is a leak too, because the build log is visible to the team. The word demo in the sample is not a place for a real key.
:::
