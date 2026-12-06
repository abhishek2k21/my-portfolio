---
title: "GitHub Actions"
slug: github-actions
section: cicd
code: none
description: "In workflow YAML a job runs on a runner, and the steps are checkout, a JDK, and a test."
tags: [github-actions, yaml, ci, runner]
---

## Introduction

In GitHub Actions a workflow is a YAML file that lives in the repo under .github/workflows. A trigger says when it runs, a job is the group of steps, and a runner is the machine that runs the steps. Think of the runner as a Jenkins agent: GitHub does the scheduling, and the work happens on the runner. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

The file in this chapter runs on both push and pull_request for the main branch. Permissions stay limited to contents read. The steps are checkout, JDK 21, and an echo test. Echo is a placeholder. This site does not start Actions. The syntax is on [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) and the intro is on [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions). Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## 1. Workflow, job, step

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Workflow, job, step
subtitle: Like Razorpay showing three layers
nodes: Workflow | Job | Step
captions: workflow | job | step
pill: ok | focus
step: 1. Workflow | The workflow is the whole file. | focus: 0
step: 2. Job | A job runs on one runner. | focus: 1
step: 3. Step | A step is one action or command. | focus: 2
:::

### 1.1 Three names

:::steps
title: Three names
subtitle: Like Razorpay and Three names
nodes: Workflow | Job | Step
captions: workflow | job | step
pill: ok | focus
step: 1. Workflow | The workflow is the whole file. | focus: 0
step: 2. Job | A job runs on one runner. | focus: 1
step: 3. Step | A step is one action or command. | focus: 2
:::

The workflow file is named order-service-ci. Inside it there is one job, build. The job has a list of steps. Do not mix those three layers. In Jenkins you had pipeline, stage, and step. Here you have workflow, job, and step. The names differ. The idea is close. If a step can fail, write down that the next step does nothing until that failure is fixed.

One job runs on one runner. A second job can run in parallel, but this sample has only one so the list stays straight. A step either calls an action with uses, or runs a command with run. The sample has both kinds of steps. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

### 1.2 The runner

:::steps
title: The runner
subtitle: Like Razorpay and The runner
nodes: GitHub | Runner | Tool
captions: github | runner | tool
pill: ok | focus
step: 1. GitHub | GitHub schedules. | focus: 0
step: 2. Runner | The runner is the machine. | focus: 1
step: 3. Tool | The tool must exist on the runner. | focus: 2
:::

runs-on ubuntu-latest asks for a GitHub-hosted runner. That is not your laptop. The command here runs on that fresh machine, not on the tools you installed at home. That is why the JDK step is separate. Java on a laptop is not enough. A green line with a skipped check is not a success, so name the check that must actually run.

ubuntu-latest is a moving label. GitHub ties it to a current Ubuntu image, and the image changes over time. That is fine at the start. Later you can think about a pinned image if an update breaks the build. Reading the label is enough for now. When you retell this to a friend, use the demo order service and do not invent a private company story.

## 2. Triggers

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Triggers
subtitle: Like Razorpay showing push and pull request
nodes: Push | PR | Main
captions: push | pr | main
pill: ok | focus
step: 1. Push | Push is a branch update. | focus: 0
step: 2. PR | A pull request is the review event. | focus: 1
step: 3. Main | Main is the filter. | focus: 2
:::

### 2.1 push and pull_request

:::steps
title: push and pull_request
subtitle: Like Razorpay and push and pull_request
nodes: Push | PR | Main
captions: push | pr | main
pill: ok | focus
step: 1. Push | Push is a branch update. | focus: 0
step: 2. PR | A pull request is the review event. | focus: 1
step: 3. Main | Main is the filter. | focus: 2
:::

Under on, both push and pull_request are present, and both branch lists contain only main. Push means a branch update. A pull request means the review event. Tests should run on both. If you test only on push, a bug hides on the pull request. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

A feature-branch pull request that targets main is caught by this filter. It is not a full substitute for Jenkins when. Here the trigger itself decides that the workflow starts. Deploy is not in this sample, so a pull request does not ship. Point at one line in the file and say what job that line has, then do the same for the next line.

### 2.2 permissions

:::steps
title: permissions
subtitle: Like Razorpay and permissions
nodes: Token | Read | Write
captions: token | read | write
pill: ok | focus
step: 1. Token | The job receives a token. | focus: 0
step: 2. Read | Read is enough for contents. | focus: 1
step: 3. Write | Grant write only when you truly need it. | focus: 2
:::

permissions contents read means the default token can read the repo and cannot write it. Read is enough for checkout and tests. Grant extra write only when you truly need to create a release. A small permission does less damage at the start. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

Do not print the token in the log. The rule is the same as a Jenkins secret. There is no password in the YAML. If a step needs a secret, use the GitHub secret store. Do not write the value in the file. The sample has no such step. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## 3. The three steps

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: The three steps
subtitle: Like Razorpay showing checkout, JDK, and test
nodes: Checkout | JDK | Pin
captions: checkout | jdk | pin
pill: ok | focus
step: 1. Checkout | Checkout fetches the repo. | focus: 0
step: 2. JDK | JDK 21 is set up. | focus: 1
step: 3. Pin | The pin is a major version. | focus: 2
:::

### 3.1 checkout and setup-java

:::steps
title: checkout and setup-java
subtitle: Like Razorpay and checkout and setup-java
nodes: Checkout | JDK | Pin
captions: checkout | jdk | pin
pill: ok | focus
step: 1. Checkout | Checkout fetches the repo. | focus: 0
step: 2. JDK | JDK 21 is set up. | focus: 1
step: 3. Pin | The pin is a major version. | focus: 2
:::

actions/checkout@v4 fetches the repo onto the runner. Without that step, later commands will not see the code. actions/setup-java@v4 installs Java 21 from the Temurin distribution. java-version 21 matches the JDK used on this site. It is not an account id. If a step can fail, write down that the next step does nothing until that failure is fixed.

@v4 is a major-version pin. It is a moving tag, not a commit SHA. v4 is fine at the start. Later, teams sometimes pin a SHA so an action update does not change quietly. For now it is enough to know that uses calls an action. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

### 3.2 The test placeholder

:::steps
title: The test placeholder
subtitle: Like Razorpay and The test placeholder
nodes: Echo | Command | Fail
captions: echo | command | fail
pill: ok | focus
step: 1. Echo | Echo is only a message for now. | focus: 0
step: 2. Command | A command comes later. | focus: 1
step: 3. Fail | The job should go red on failure. | focus: 2
:::

The last step is run echo unit tests passed. That is not a real test. It shows where a command step sits. In your repo, write the command that exits non-zero on failure, such as gradle test. A zero exit is green. A non-zero exit turns the job red. A green line with a skipped check is not a success, so name the check that must actually run.

Echo always exits zero, so this step cannot become a gate. Read it as a placeholder. When you change the command, first watch a known failing test go red. Do not decide the suite passed because an echo stayed green. When you retell this to a friend, use the demo order service and do not invent a private company story.

## 4. What this page does not run

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: What this page does not run
subtitle: Like Razorpay showing an example log
nodes: File | Log | Order
captions: file | log | order
pill: ok | focus
step: 1. File | The file is YAML. | focus: 0
step: 2. Log | The log is an example. | focus: 1
step: 3. Order | The order matches the steps. | focus: 2
:::

### 4.1 Example lines

:::steps
title: Example lines
subtitle: Like Razorpay and Example lines
nodes: File | Log | Order
captions: file | log | order
pill: ok | focus
step: 1. File | The file is YAML. | focus: 0
step: 2. Log | The log is an example. | focus: 1
step: 3. Order | The order matches the steps. | focus: 2
:::

The example output shows three lines: checkout, JDK 21, and unit tests passed. That is the order of the steps. This site did not call GitHub. A live log will include the action's own timestamps and download lines. Match the order, not every extra line. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

The YAML should contain no tabs, the indent is two spaces, and there is no anchor. The site parser checks that subset. If you add a tab while copying, the file can fail while being read, before it ever reaches a runner. Point at one line in the file and say what job that line has, then do the same for the next line.

### 4.2 Jenkins beside Actions

:::steps
title: Jenkins beside Actions
subtitle: Like Razorpay and Jenkins beside Actions
nodes: Jenkins | Actions | Same
captions: jenkins | actions | same
pill: ok | focus
step: 1. Jenkins | The Jenkins file is Groovy. | focus: 0
step: 2. Actions | The Actions file is YAML. | focus: 1
step: 3. Same | The same idea is the gate. | focus: 2
:::

The idea of both tools is the same: a fixed order, a stop on failure, a secret kept out of the file, and the same tests on every change. Jenkins has an agent. Actions has a runner. Jenkins has a stage. Actions has a job and a step. In an interview, change the tool name and keep the gate the same. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

This course did not start Jenkins or Actions. You read files. When you have the tool, run the hello workflow on a small repo, then replace echo with a real test. Before that, do not put a password in the YAML. Leave the demo names in place while you are only learning. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## 5. Commands and config

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Config
subtitle: Like Razorpay reading a config file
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
subtitle: Like Razorpay keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This GitHub Actions workflow is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```yaml ci.yml
name: order-service-ci
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
permissions:
  contents: read
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
      - name: Run tests
        run: echo "unit tests passed"
```

Example output, not run in CI:

```output
checkout
JDK 21
unit tests passed
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Razorpay running one command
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
line: A workflow has a trigger, a job, and steps. | Use this as the map.
line: The runner is not my laptop. | Use this before you skip setup-java.
line: Tests should run on the pull request too. | Use this when the trigger is only push.
line: contents read is enough for checkout and tests. | Use this before you grant write.
line: Echo is not a test gate. | Use this when the sample stays green.
line: This page did not call GitHub. | Use this about the example log.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Workflow, job, step.** The workflow file is named order-service-ci. Inside it there is one job, build. The job has a list of steps. Do not mix those three layers. In Jenkins you had pipeline, stage, and step. Here you have workflow, job, and step. The names differ. The idea is close. If a step can fail, write down that the next step does nothing until that failure is fixed.
- **2. Triggers.** Under on, both push and pull_request are present, and both branch lists contain only main. Push means a branch update. A pull request means the review event. Tests should run on both. If you test only on push, a bug hides on the pull request. The sample output under the file is an example for reading, and this site does not start the tool while it builds.
- **3. The three steps.** actions/checkout@v4 fetches the repo onto the runner. Without that step, later commands will not see the code. actions/setup-java@v4 installs Java 21 from the Temurin distribution. java-version 21 matches the JDK used on this site. It is not an account id. If a step can fail, write down that the next step does nothing until that failure is fixed.
- **4. What this page does not run.** The example output shows three lines: checkout, JDK 21, and unit tests passed. That is the order of the steps. This site did not call GitHub. A live log will include the action's own timestamps and download lines. Match the order, not every extra line. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## Practice Questions

1. What is the difference between a workflow, a job, and a step?

:::answer
**Answer:** The workflow is the file, the job runs on a runner, and a step is one action or command.

1. Do not give all three one name.
2. The sample has one job.
3. uses and run are two kinds of steps.

**Edges:** The Jenkins stage name differs. The idea is close.
:::

2. Why is the runner not your laptop?

:::answer
**Answer:** runs-on ubuntu-latest asks for a fresh GitHub machine.

1. That is why the JDK step is separate.
2. Java on a laptop is not enough.
3. ubuntu-latest is a moving label.

**Edges:** A local green run does not make the runner green.
:::

3. Why are both push and pull_request present?

:::answer
**Answer:** So the same tests also run on the review event.

1. A bug can hide if you only use push.
2. The filter is main.
3. Deploy is not in this file.

**Edges:** The trigger is not a full substitute for Jenkins when.
:::

4. Why is contents read enough?

:::answer
**Answer:** Checkout and tests do not need write.

1. Grant write when you need a release.
2. Do not print the token.
3. There is no password in the YAML.

**Edges:** Extra permission does more damage.
:::

5. What does @v4 mean?

:::answer
**Answer:** The major version tag of the action, not a commit SHA.

1. uses calls an action.
2. A SHA pin is a later decision.
3. Without checkout the code is not there.

**Edges:** java-version 21 is not an account id.
:::

6. Why is the echo step not a gate?

:::answer
**Answer:** Echo always exits zero.

1. Watch a failing test go red.
2. Change the command.
3. The example log is not live.

**Edges:** An always-green echo does not mean the suite passed.
:::

## Assignment

On paper, write a short workflow: triggers push and pull_request on main, permissions contents read, one job, and three steps for checkout, setup-java 21, and the name of a test command that exits non-zero on failure. Do not write echo as the gate. Under it, write one line that the runner is not your laptop. Do not write a token value. Think in two-space indents, not tabs.

## Q&A

:::qa
How would you map GitHub Actions onto Jenkins?
---
Call the runner an agent, and call GitHub's scheduling the controller side. The workflow file is the pipeline file. A job and a step are close to stages and steps. The names are not the same.

The gate should stay the same: stop on failure, keep the secret out of the file, and run the same tests on every change. Changing the tool does not change those rules.
:::

:::qa
Why do you not treat ubuntu-latest as a pinned image at the start?
---
It is a moving label tied to a current Ubuntu image. That is fine at the start because you are learning the shape. Think about a pin when an image update breaks the build.

The runner is not your laptop. That is why the JDK step is separate. Local Java does not make this job green. The sample did not start a runner.
:::

:::qa
Why do you want tests on the pull request?
---
Because the bug should show during review, not after the merge. A push-only trigger can miss the pull request event. The sample keeps both triggers, with a main branch filter.

Deploy is not in this file. Shipping on every pull request is not part of this lesson. Do not treat the trigger as the whole security lock that Jenkins when also is not.
:::

:::qa
What can you not do with contents read?
---
The default token cannot write the repo. Read is enough for checkout and tests. If you need to create a release, grant write separately, not on every job.

Do not put the token in the log. There is no password in the YAML. If you need a secret, use the store. The sample has no secret step.
:::

:::qa
Why do you not treat echo as a test gate?
---
Echo always exits zero, even when the code is broken. The gate is the command that exits non-zero on failure. The sample echo only shows where the step sits.

When you change the command, confirm red with a known failing test. Do not call the suite passed because a line stayed green. The example output is not a live run.
:::

:::qa
What does the YAML parser check here?
---
It checks two-space indent, no tabs, and no anchors. That is the subset the site build reads. It does not mean GitHub ran the workflow.

Tabs make the file fail while it is being read, before a runner. The example lines show the order. A live log will add extra download lines.
:::

