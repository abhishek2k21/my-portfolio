---
title: "GitHub Actions"
slug: github-actions
section: cicd
description: "A workflow YAML file has a trigger, a job, and steps. The runner is the machine that runs the steps."
tags: ["github-actions", "workflow", "runner"]
code: none
template: concept
---

## Why it matters

Without a workflow, every pull request runs a different command, and a test that is green on a laptop goes red here when the runner has no JDK, or you might forget checkout altogether. Where you'll see this in a real job: the file under `.github/workflows` runs the same steps on every push and pull request. An interviewer often asks about the trigger, permissions, and `uses` versus `run`. This chapter teaches you how to read that YAML.

## Definition

In GitHub Actions, a workflow is a YAML file that lives in the repo under `.github/workflows`. A trigger says when it runs, a job is a group of steps, and a runner is the machine that executes those steps. A runner is like a Jenkins agent: GitHub does the scheduling, and the work happens on the runner.

A small example is `order-service-ci`, which runs on `push` and `pull_request` for `main` with permissions limited to `contents: read`. The steps are checkout, JDK 21, and an echo test. Echo is just a placeholder, and this site does not start Actions.

## How it works

### Do not mix the three names

The workflow file is named `order-service-ci`. Inside it there is one job, `build`, and the job has a list of steps. Those three layers are separate: in Jenkins you had a pipeline, a stage, and a step, while here you have a workflow, a job, and a step. The names differ, though the idea is very close. One job runs on one runner; a second job can run in parallel, but this sample has only one so the list stays straight.

A step either calls an action with `uses`, or runs a shell command with `run`. The sample has both kinds. `uses` calls an action someone else wrote, with a version. `run` is your command. Do not merge the two into one line. Take an action when the work is common, such as checkout. Write a command when the test is yours.

### The runner is not your laptop

`runs-on: ubuntu-latest` asks for a GitHub-hosted runner. The command here runs on that fresh machine, not on the tools installed on your laptop. That is why the JDK step is separate. Java on a laptop is not enough. `ubuntu-latest` is a moving label. GitHub ties it to a current Ubuntu image, and the image changes over time. That is fine at the start. Think about a pinned image later, when an update breaks the build. Reading the label is enough for now.

A failed step stops the next step, as in Jenkins. Echo always exits zero, so the last step cannot be the gate. In your repo, write a command there that exits non-zero on failure. A zero exit makes the job green. A non-zero exit makes the job red. Do not treat an always-green echo as a passing suite.

### Trigger and permissions

Under `on` you have both `push` and `pull_request`, and both branch lists contain only `main`. Push means a branch update. A pull request means a review event. Tests should run on both. Keep tests only on push and a bug hides on the pull request. A feature-branch pull request that targets `main` is caught by this filter. This is not a full substitute for Jenkins `when`. Here the trigger itself decides that the workflow starts. Deploy is not in this sample, so a pull request does not ship.

`permissions: contents: read` means the default token can read the repo and cannot write it. Read access is enough for checkout and tests; grant write access only when you deliberately create a release. A small permission does less damage at the start. Do not print the token in the log, and notice there is no password in the YAML. If a step needs a secret, use the GitHub secret store rather than writing the value in the file; this sample has no such step.

### checkout and setup-java

`actions/checkout@v4` brings the repo onto the runner. Without this step the later commands never see the code. `actions/setup-java@v4` installs Java 21 from the Temurin distribution. `java-version: "21"` matches the JDK on this site, not an account id. `@v4` is a major-version pin. It is a moving tag, not a commit SHA. v4 is fine at the start. Later a team sometimes pins a SHA so an action update does not change the build quietly. For now it is enough to know that `uses` calls an action.

YAML must not contain tabs. The indent is two spaces. The site parser reads this simple subset. A tab can fail the file before it reaches a runner. This file has no account id, no real bucket, and no token value.

| | `uses` | `run` |
| --- | --- | --- |
| What it is | Calls a published action | Your shell command on the runner |
| Syntax | `uses: actions/checkout@v4` | `run: echo "unit tests passed"` |
| When to use | Common work such as checkout or a JDK | Your own test command |
| Speed or memory | Download the action, then its work | Only your process |
| Common pitfall | Treating `@v4` as a SHA | Echo is always zero, so it is not a gate |

Choose `uses` for checkout and the JDK, and `run` for the test, because the suite is your command and echo cannot be the gate.

### The idea next to Jenkins

Both tools share one idea: a fixed order, a stop on failure, a secret kept out of the file, and the same tests on every change. A Jenkins agent corresponds to the Actions runner, and a Jenkins stage corresponds to an Actions job and step. In an interview, change the tool name and keep the gate the same. This course did not start Jenkins or Actions; you have been reading the configuration files. When you have the tool, run a hello workflow on a small repo and then replace echo with a real test, without putting a password in the YAML before that.

The example output shows three lines: checkout, JDK 21, and unit tests passed. That is the order of the steps. A live log adds timestamps and download lines. Match the order, not every extra line.

## Example

The workflow below is the shape of a file under `.github/workflows`. The syntax page is [workflow syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions). AWS is the next course. Here you only have a CI workflow.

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

Guess whether the test line comes after checkout.

```output
checkout
JDK 21
unit tests passed
```

The first line is the checkout step. The second line is the JDK step. The third line is echo, not a real suite. This site did not call GitHub. A live log will be longer. The order should stay the same.

Try it yourself. Why does `contents: read` do less damage than write?

:::answer
The default token can read the repo and cannot write it. Read is enough for checkout and tests. Give write only when you deliberately create a release. A small permission stops a wrong step from changing the repo. Do not write a token value in the YAML.
:::

## Common mistakes

- Forgetting checkout. Later commands never see the repo.
- Treating Java on a laptop as enough. The runner is a fresh machine, so the JDK step is separate.
- Keeping tests only on `push`. A bug hides on the pull request.
- Setting `permissions` to write when you are only running tests. Give the token fewer rights.
- Treating echo as a passing suite. Echo always exits zero.

## Summary

- **Workflow.** The YAML holds a trigger, a job, and steps. The file lives under `.github/workflows`.
- **Runner.** `ubuntu-latest` is not your laptop. Tools are installed here.
- **Trigger.** Both `push` and `pull_request` run tests on `main`.
- **Read.** `contents: read` stops the token from writing.
- **uses and run.** Checkout and the JDK are actions. The test is your command, and echo is not a gate.

In the next course, Cloud Basics with AWS, you will start with EC2 and read the basic cloud services.

## Practice

1. Why is the runner different from a laptop?

:::answer
`runs-on: ubuntu-latest` asks for a fresh GitHub-hosted machine. The tools installed on your laptop are not on it. That is why checkout and setup-java are separate steps. Green on a laptop does not make the workflow green. The command runs on that runner, and a failure turns the job red.
:::

2. Why can echo not be the test gate?

:::answer
Echo always exits zero, even when the suite should fail. Zero makes the job green. Non-zero makes the job red. The sample echo only shows where the step sits. In your repo, replace it with a command that exits non-zero when an assertion fails. First watch a known failing test go red.
:::

## Interview Q&A

:::qa
How would you name the three parts of a GitHub Actions workflow?
---
A workflow is the YAML file under .github/workflows, and a trigger starts it. A job is the group of steps inside it, and one job runs on one runner. A step either calls an action with uses, such as checkout, or runs a shell command with run. A runner is like a Jenkins agent. A failed step stops the next step. A secret stays in the GitHub secret store, not in the file.
:::

:::qa
Why are both push and pull_request present?
---
Push runs the tests on a branch update. A pull request runs the same tests on the review event, so a bug shows up before the merge. Keep tests only on push and the bug hides on the pull request. The sample limits both to the main branch. Deploy is not in this file, so a pull request does not ship. The trigger is not a full substitute for Jenkins when.
:::

:::qa
Why does contents read do less damage than write at the start?
---
Read lets the token read the repo and does not let it write. That is enough for checkout and tests. Give write only when you deliberately create a release. A small permission limits the damage of a wrong step. Do not print the token in the log. The YAML has no password. The sample has no secret step.
:::

:::qa
Why is actions/checkout@v4 not a SHA pin?
---
@v4 is a moving tag for a major version, not one commit SHA. That is fine at the start, because checkout is common work. Later a team can pin a SHA so an action update does not quietly break the build. Without checkout, a later command never sees the code. setup-java installs Java 21 from Temurin in the same way, because the runner does not already have that JDK.
:::
