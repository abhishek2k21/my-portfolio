---
title: "Pipeline basics"
slug: pipeline-basics
section: cicd
code: none
description: "What a pipeline is, how CI differs from CD, and why a failed step stops the next one."
tags: [pipeline, ci, cd, devops]
---

## Introduction

A pipeline is an automated path that carries one code change through compile, test, and package in a fixed order, so every change gets the same checks. The next step starts only after the previous step passes, so a failed test never produces the jar someone might ship later. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

In this chapter you learn to read a pipeline, not to install Jenkins. Continuous Integration, or CI, means you merge small changes often and let the pipeline test them. Continuous Delivery means a tested file stays ready to deploy, and Continuous Deployment means the deploy itself is automatic too. An artifact is a file the pipeline saves, such as a jar, so a later step can use that same file. If a step can fail, write down that the next step does nothing until that failure is fixed.

## 1. Fixed order

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Fixed order
subtitle: Like Swiggy showing an order ticket
nodes: Change | Build | Test
captions: change | build | test
pill: ok | focus
step: 1. Change | A new commit enters the line. | focus: 0
step: 2. Build | The build compiles that commit. | focus: 1
step: 3. Test | Tests run only after the build passes. | focus: 2
:::

### 1.1 Change, build, test

:::steps
title: Change, build, test
subtitle: Like Swiggy and Change, build, test
nodes: Change | Build | Test
captions: change | build | test
pill: ok | focus
step: 1. Change | A new commit enters the line. | focus: 0
step: 2. Build | The build compiles that commit. | focus: 1
step: 3. Test | Tests run only after the build passes. | focus: 2
:::

Read the order from top to bottom: change, then build, then test. The order stays fixed because the tests must run on the code that just compiled, not on some older folder. In a demo order service a commit arrives, the code compiles, and the unit tests run on that same output. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

If you put test before build, you check an old class file and the new bug slips through. That is why you do not reorder pipeline steps to taste. Write a short list: compile, unit test, package. Until those three names sit in a straight line, do not treat the file as ready. A green line with a skipped check is not a success, so name the check that must actually run.

### 1.2 A failed step stops the line

:::steps
title: A failed step stops the line
subtitle: Like Swiggy and A failed step stops the line
nodes: Pass | Fail | Next
captions: pass | fail | next
pill: ok | focus
step: 1. Pass | Pass means the next step may run. | focus: 0
step: 2. Fail | A failure stops the line. | focus: 1
step: 3. Next | The next step stays idle until then. | focus: 2
:::

When a unit test fails, the package step does not start. That stop is the useful part of a pipeline, because a broken jar never becomes the artifact. Picture a kitchen where the cook calls the order wrong: the packer does not pack the bag, and the ticket goes back. When you retell this to a friend, use the demo order service and do not invent a private company story.

People sometimes skip a failed step and move on, and that is the mistake that reaches a customer. Do not do that. Read the failure message, fix the code, and run the pipeline again. Until that same step is green, the next step stays closed for you. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## 2. CI and the two CD words

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: CI and the two CD words
subtitle: Like Swiggy showing a small daily change
nodes: Commit | Merge | Check
captions: commit | merge | check
pill: ok | focus
step: 1. Commit | A small commit arrives often. | focus: 0
step: 2. Merge | A merge brings the code together. | focus: 1
step: 3. Check | The pipeline checks that merge. | focus: 2
:::

### 2.1 Continuous integration

:::steps
title: Continuous integration
subtitle: Like Swiggy and Continuous integration
nodes: Commit | Merge | Check
captions: commit | merge | check
pill: ok | focus
step: 1. Commit | A small commit arrives often. | focus: 0
step: 2. Merge | A merge brings the code together. | focus: 1
step: 3. Check | The pipeline checks that merge. | focus: 2
:::

CI means you do not hide a long private branch for weeks. You merge a small change and let the pipeline test it. This works because a small diff is easy to read, and a failed test points at that same change right away. Point at one line in the file and say what job that line has, then do the same for the next line.

If five people work apart and merge on one day, conflicts and hidden bugs arrive together. CI catches them a little at a time. In a demo order service the same test command runs on every pull request, not a different command on somebody's laptop. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

### 2.2 Delivery and deployment

:::steps
title: Delivery and deployment
subtitle: Like Swiggy and Delivery and deployment
nodes: Artifact | Ready | Deploy
captions: artifact | ready | deploy
pill: ok | focus
step: 1. Artifact | The artifact is the tested file. | focus: 0
step: 2. Ready | Ready means it can be deployed. | focus: 1
step: 3. Deploy | Deploy means it goes to users. | focus: 2
:::

In Continuous Delivery the pipeline takes the artifact far enough that deploy stays a deliberate click. In Continuous Deployment the pipeline does that click too. Do not call both of them the same CD, because interviews ask for this difference directly. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

For a beginner the first target is delivery: tests pass, the artifact is saved, and the deploy button stays separate. Add an automatic deploy when you can roll a failure back quickly. Until rollback is clear, every deploy needs a person to say yes. If a step can fail, write down that the next step does nothing until that failure is fixed.

## 3. What stays out of the file

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What stays out of the file
subtitle: Like Swiggy showing an empty secret box
nodes: File | Secret | Store
captions: file | secret | store
pill: ok | focus
step: 1. File | The file lives in git. | focus: 0
step: 2. Secret | A secret is not written in the file. | focus: 1
step: 3. Store | A store keeps the credential apart. | focus: 2
:::

### 3.1 No secrets in git

:::steps
title: No secrets in git
subtitle: Like Swiggy and No secrets in git
nodes: File | Secret | Store
captions: file | secret | store
pill: ok | focus
step: 1. File | The file lives in git. | focus: 0
step: 2. Secret | A secret is not written in the file. | focus: 1
step: 3. Store | A store keeps the credential apart. | focus: 2
:::

The pipeline file goes into git, so do not write a password, a token, or a private key in it. Anything that lands in git history once is hard to erase. You may keep a credential name, such as demo-token-id, but the value stays in the Jenkins credential store. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

Printing a secret in the log is the same mistake, because a build log is often visible to the team. Do not echo a token. If a value in the sample file says demo, treat it as a placeholder, not a real key. Do not paste your key there. A green line with a skipped check is not a success, so name the check that must actually run.

### 3.2 Demo names stay obvious

:::steps
title: Demo names stay obvious
subtitle: Like Swiggy and Demo names stay obvious
nodes: Demo | Real | Replace
captions: demo | real | replace
pill: ok | focus
step: 1. Demo | A demo name should look fake. | focus: 0
step: 2. Real | A real name comes later. | focus: 1
step: 3. Replace | Replace it when the tool is installed. | focus: 2
:::

In the sample the job is named hello-pipeline and the branch is main. Those names are for learning, not an internal name from a company. When you copy this into your repo, change the names, but first learn the shape: trigger, job, then steps. When you retell this to a friend, use the demo order service and do not invent a private company story.

If a name looks so real that someone could treat it as production, the copy becomes dangerous. Leave the words demo, example, or placeholder in the file while you are only reading. Before you run a tool, check every name once. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## 4. How you read the sample

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How you read the sample
subtitle: Like Swiggy showing a small workflow file
nodes: Name | Job | Step
captions: name | job | step
pill: ok | focus
step: 1. Name | The name identifies the file. | focus: 0
step: 2. Job | A job runs on a runner. | focus: 1
step: 3. Step | A step is one command. | focus: 2
:::

### 4.1 Top to bottom

:::steps
title: Top to bottom
subtitle: Like Swiggy and Top to bottom
nodes: Name | Job | Step
captions: name | job | step
pill: ok | focus
step: 1. Name | The name identifies the file. | focus: 0
step: 2. Job | A job runs on a runner. | focus: 1
step: 3. Step | A step is one command. | focus: 2
:::

The file below is a small GitHub Actions workflow. The name comes first, then the trigger workflow_dispatch, which means a person starts it by hand. Then one job runs on an ubuntu-latest runner, and two steps use echo to say build and test. The syntax page is here: [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). Point at one line in the file and say what job that line has, then do the same for the next line.

Echo does not really compile anything. It is there so you can see the step order without a tool. When you move to your own repo, replace echo with your test command. Until the order is clear, do not bolt on a bigger tool. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

### 4.2 Example output is not a live run

:::steps
title: Example output is not a live run
subtitle: Like Swiggy and Example output is not a live run
nodes: File | Log | Compare
captions: file | log | compare
pill: ok | focus
step: 1. File | The file is text. | focus: 0
step: 2. Log | The log is an example. | focus: 1
step: 3. Compare | Compare when you have the tool. | focus: 2
:::

The lines in the output fence are an example. This site did not call GitHub, and your laptop is not running the workflow from here. Match the lines to the steps in the file: the first line is the build step, and the second line is the test step. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

When you run the workflow yourself the log will be longer, with timestamps and runner setup. Do not treat the example as a substitute for that full log. Use it only to see which step prints which message. Extra lines will appear, and the order should stay the same. If a step can fail, write down that the next step does nothing until that failure is fixed.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This GitHub Actions workflow is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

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

Example output, not run in CI:

```output
build step
test step
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: A pipeline runs the same checks on every change. | Use this line when you define a pipeline.
line: If the test fails, the next step does not start. | Use this line for the gate.
line: Continuous integration means small merges and a shared test. | Use this line for CI.
line: Continuous delivery keeps a tested artifact ready to deploy. | Use this line for delivery.
line: Continuous deployment lets the pipeline deploy on its own. | Use this line for deployment.
line: I will not put a token value in the pipeline file. | Use this line when someone asks about secrets.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Fixed order.** Read the order from top to bottom: change, then build, then test. The order stays fixed because the tests must run on the code that just compiled, not on some older folder. In a demo order service a commit arrives, the code compiles, and the unit tests run on that same output. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.
- **2. CI and the two CD words.** CI means you do not hide a long private branch for weeks. You merge a small change and let the pipeline test it. This works because a small diff is easy to read, and a failed test points at that same change right away. Point at one line in the file and say what job that line has, then do the same for the next line.
- **3. What stays out of the file.** The pipeline file goes into git, so do not write a password, a token, or a private key in it. Anything that lands in git history once is hard to erase. You may keep a credential name, such as demo-token-id, but the value stays in the Jenkins credential store. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.
- **4. How you read the sample.** The file below is a small GitHub Actions workflow. The name comes first, then the trigger workflow_dispatch, which means a person starts it by hand. Then one job runs on an ubuntu-latest runner, and two steps use echo to say build and test. The syntax page is here: [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). Point at one line in the file and say what job that line has, then do the same for the next line.

## Practice Questions

1. How would you define a pipeline in one line?

:::answer
**Answer:** A pipeline is a fixed automatic order that takes a change through build and test.

1. First say that the order is fixed.
2. Then say that a failure stops the next step.
3. Finally name an artifact as a saved file.

**Edges:** A list of scripts is not a pipeline if a later step still runs after a failure.
:::

2. What is the difference between CI and a long private branch?

:::answer
**Answer:** CI merges small changes often and tests them at once.

1. Show a small diff.
2. Keep the same test command on every pull request.
3. Do not join weeks of separate work on one day.

**Edges:** Even in a tiny repo, one shared test command is part of CI.
:::

3. Why are Continuous Delivery and Continuous Deployment different?

:::answer
**Answer:** Delivery keeps the artifact ready. Deployment sends it to users.

1. Call the artifact the tested file.
2. In delivery the deploy click stays separate.
3. In deployment the pipeline does that click itself.

**Edges:** An automatic deploy is safe only when rollback is clear.
:::

4. Why should the package step not run after a failed unit test?

:::answer
**Answer:** Because otherwise a broken jar becomes the artifact.

1. Treat the failure as a gate.
2. Keep package closed until then.
3. After the fix, run the whole pipeline again.

**Edges:** Skipping a step to look green is not a real pass.
:::

5. Why do you not write a token value in the pipeline file?

:::answer
**Answer:** The file goes into git, and a secret is hard to erase from git history.

1. Keep only a credential id.
2. Keep the value in a store.
3. Do not echo the token in the log.

**Edges:** demo-token-id is a placeholder id, not a real secret.
:::

6. How do you tell example output from a live run?

:::answer
**Answer:** An example is short, and the site did not start the tool.

1. Match the lines to the steps in the file.
2. Do not expect timestamps.
3. Your own run will add extra setup lines.

**Edges:** The order should match. Every extra log line does not have to match.
:::

## Assignment

On paper, write four stages for a demo order service: compile, unit test, package, and deploy. Under each stage write one line about the file it creates or the check it runs. Mark which stages stay closed when the unit test fails. Do not write a credential value. Write only that the token stays in a store. At the end, write CI and Continuous Delivery as two separate lines in your own words so the two CD meanings do not get mixed.

## Q&A

:::qa
How would you explain a pipeline in an interview?
---
I would say a pipeline is an automatic fixed order that takes every code change through compile, test, and package. The next step runs only when the previous step passes, so a failed test does not create the later file.

Then I would tie CI to small daily merges, and I would keep the two CD meanings apart: in delivery the artifact stays ready, and in deployment the deploy is automatic. I would also say a secret stays in a credential store, not in the file.
:::

:::qa
What happens if someone runs the package step after a failed test?
---
A broken jar can become the artifact, and a later deploy picks up that same file. The problem is that people see a green package and believe the tests passed, even though the tests were skipped.

A correct pipeline does not start package until then. You read the failure, fix the code, and run the whole line again. Moving ahead with a skip turns the pipeline into a loose list of scripts.
:::

:::qa
How does CI help through small daily merges?
---
A small diff is easy to read, and a failed test stops on that change. On a long private branch, five days of bugs arrive together, so you cannot tell which change is responsible.

A shared test command matters too. If every laptop runs a different command, you do not get the benefit of CI. The pull request should run the command the team wrote in the file.
:::

:::qa
Why should you not use one word for delivery and deployment?
---
People call both of them CD, but the work is different. Delivery keeps a tested artifact ready and can leave the deploy decision with a person. Deployment gives that decision to the pipeline.

If you do not understand rollback and still add an automatic deploy, a bad release reaches users. A beginner should learn delivery first, then deployment.
:::

:::qa
Why do you keep a secret out of the pipeline file?
---
The file is committed to git. After one push, history, forks, and logs can keep that value. Writing only a credential id in the file is enough, and the store injects the value.

Printing it is a leak too. A build log is visible to the team. Sample files keep the word demo so nobody pastes a real key there.
:::

:::qa
What mistake do people make while reading example output?
---
They believe the site ran the workflow and that this is the full log. In fact the output is a short example that matches the steps. A live run adds timestamps and setup lines.

The right habit is to join each example line to one step in the file. Match the order. When the tool is installed, run it yourself and compare. Do not expect this page to run it.
:::

