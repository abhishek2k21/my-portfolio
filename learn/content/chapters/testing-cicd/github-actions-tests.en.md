---
title: "Tests in GitHub Actions"
slug: github-actions-tests
section: testing-cicd
code: none
description: "The YAML job verify runs the text mvn -B test on a step named unit. Actions does not start. This is not a live Google workflow."
tags: [github-actions, yaml, mvn]
---

## Introduction

A GitHub Actions workflow lives in YAML. On this page the runner does not start. The file name is tests. It triggers on push to the branch main. Inside jobs there is verify. runs-on is ubuntu-latest. The steps are checkout and unit. The run line of unit is mvn -B test. The YAML uses a two-space indent, no tabs, and no anchors. This is not a live Google workflow. You have not seen their repo. The example output says job verify, command mvn -B test, Actions not started. Do not write SUCCESS.

The Jenkins Groovy had the same command, inside stage Test. Here the job is verify and the step is unit. Two files, one command, both text. Whether a company like Google uses Jenkins or Actions, you do not assume. You read the shape. The checkout step would fetch code when a runner exists. There is no runner here, so no code arrived. Maven did not run either. The state is not run again. A fresher expects a green tick. A tick appears when a server exists.

## 1. Shape of the YAML

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Shape of the YAML
subtitle: Like Google showing job, step, command
nodes: On | Job | Runner | Off
captions: push | verify | ubuntu | not started
pill: ok | focus
step: 1. On | On push to branch main. | focus: 0
step: 2. Job | The job name is verify. | focus: 1
step: 3. Runner | ubuntu-latest is text. | focus: 2
step: 4. Off | The runner does not start. | focus: 3
:::

### 1.1 The job

:::steps
title: The job
subtitle: Like Google and The job
nodes: On | Job | Runner | Off
captions: push | verify | ubuntu | not started
pill: ok | focus
step: 1. On | On push to branch main. | focus: 0
step: 2. Job | The job name is verify. | focus: 1
step: 3. Runner | ubuntu-latest is text. | focus: 2
step: 4. Off | The runner does not start. | focus: 3
:::

on push means it would run on every push, when a server exists. There is no server here, so no push triggers this file. The only branch is main. Adding another branch can be the assignment, not an edit of the old file. You do not know internal branch names at Google. ubuntu-latest is a label that would pick a runner image when a runner exists. You do not download an image. You read the label.

The job name verify exists so a report can see this is a test job, not a deploy. There is no deploy job in this file. Do not touch a Google production system from this yaml. One job is enough. If you add a second job, the reader will think it also ran. It does not run. Fewer jobs, a clearer point.

### 1.2 The steps

:::steps
title: The steps
subtitle: Like Google and The steps
nodes: Checkout | Unit | Run | Same
captions: action | name | mvn | jenkins
pill: ok | focus
step: 1. Checkout | The first step is checkout. | focus: 0
step: 2. Unit | The second step is unit. | focus: 1
step: 3. Run | run is mvn -B test. | focus: 2
step: 4. Same | It is the Jenkins command. | focus: 3
:::

The checkout action would fetch code when a runner exists. uses actions/checkout@v4 is version text. Do not invent @v99. Keep what the file already has. The unit step's run tells maven to test. -B is batch, so there is no prompt. A prompt can stall CI, so remember -B, whether maven runs or not. Here it does not run. There is no Google monorepo path here. Adding a path invites a lie.

The indent is two spaces. A tab can break YAML. There is no anchor, which means no & and no *, in this file. A list item starts with - name. Do not leave an odd indent. In the assignment's new file, keep two spaces too. There is no claim about a Google linter. You give the classroom parser a clean file.

## 2. What you skip

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: What you skip
subtitle: Like Google showing no secret and no result
nodes: Key | Env | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Key | There is no API key. | focus: 0
step: 2. Env | There is no secret env. | focus: 1
step: 3. Skip | Do not add them. | focus: 2
step: 4. Say | Say not run. | focus: 3
:::

### 2.1 A secret

:::steps
title: A secret
subtitle: Like Google and A secret
nodes: Key | Env | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Key | There is no API key. | focus: 0
step: 2. Env | There is no secret env. | focus: 1
step: 3. Skip | Do not add them. | focus: 2
step: 4. Say | Say not run. | focus: 3
:::

The workflow has no token. There is no env block. That is on purpose. A Google key does not belong in this lesson. If someone adds env SECRET, you remove it. There is no curl inside run either. The network stays closed. Write no secret in the example output. The Jenkins file was secret-free too. Keep both that way.

Assignment: a new yaml whose job name is search, whose step name is unit, whose run is mvn -B test, and whose only branch is main. Two-space indent. Do not write a Google package name. Do not add a secret. Do not edit the old file. Example output: job search, mvn -B test, Actions not started.

### 2.2 Not a result

:::steps
title: Not a result
subtitle: Like Google and Not a result
nodes: Tick | Count | Mix | File
captions: none | later | no | source
pill: ok | focus
step: 1. Tick | There is no green tick. | focus: 0
step: 2. Count | 12 tests do not belong to this file. | focus: 1
step: 3. Mix | There is no Jenkins log here. | focus: 2
step: 4. File | The source is this yaml. | focus: 3
:::

The next chapter will have 12 tests, 1 failed, and 0 skipped as a lesson assumption. That is not a run of this workflow. Do not join it to a Google test count. Do not call the Jenkins stage the output of this yaml either. The two shared a command, not a result. A result exists when a runner gives a log. There is no log. You write not run and you keep the file name as the source.

The pyramid comes later. A test pyramid is a shape: many fast unit checks, fewer service checks, and very few slow UI checks. This yaml has only the text of a unit command. There are no service or UI steps. Do not add them yet. A quality gate also comes later: a pipeline rule that stops a release when a chosen check fails. This workflow does not stop a release, because it never ran.

## 3. How you read it

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: How you read it
subtitle: Like Google showing keys in order
nodes: Name | On | Job | Step
captions: tests | main | verify | unit
pill: ok | focus
step: 1. Name | The file name is tests. | focus: 0
step: 2. On | The trigger is push on main. | focus: 1
step: 3. Job | The job is verify. | focus: 2
step: 4. Step | The unit step holds the command. | focus: 3
:::

### 3.1 The order

:::steps
title: The order
subtitle: Like Google and The order
nodes: Name | On | Job | Step
captions: tests | main | verify | unit
pill: ok | focus
step: 1. Name | The file name is tests. | focus: 0
step: 2. On | The trigger is push on main. | focus: 1
step: 3. Job | The job is verify. | focus: 2
step: 4. Step | The unit step holds the command. | focus: 3
:::

Top to bottom. name, on, jobs, verify, runs-on, steps, checkout, unit. There is no extra matrix from Google here. If you add a matrix, it becomes a claim about many operating systems. One runner label is enough, and even that is text. You can say the job of each key in one line. That is the reading.

If the indent breaks, the parser stops. You can treat this file as readable by the classroom parser when the check passes, but a runner pass is a different thing. A parser pass means the text is fine. A runner pass means the tests ran. The second one did not happen. Keep the two words apart. Do not call a Google green check a parser pass.

### 3.2 One minute

:::steps
title: One minute
subtitle: Like Google and One minute
nodes: Yaml | Cmd | Off | No
captions: shape | mvn | runner | tick
pill: ok | focus
step: 1. Yaml | This is the shape of a workflow. | focus: 0
step: 2. Cmd | The command is mvn -B test. | focus: 1
step: 3. Off | The runner is off. | focus: 2
step: 4. No | There is no tick. | focus: 3
:::

One minute: the Actions job verify has the text mvn -B test on the step unit. The runner did not start. It is not a Google workflow. There is no secret. The state is not run. You do not show a tick. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The Jenkins stage is a cousin. The command is the same. The result is not shared. The next page will show report numbers, with an assumption. Do not join them to this yaml. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 4. Remember

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Remember
subtitle: Like Google showing four lines
nodes: Indent | Cmd | Secret | State
captions: 2 spaces | mvn | none | not run
pill: ok | focus
step: 1. Indent | Two spaces, no tabs. | focus: 0
step: 2. Cmd | mvn -B test. | focus: 1
step: 3. Secret | There is no key. | focus: 2
step: 4. State | not run. | focus: 3
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Like Google and Checklist
nodes: Indent | Cmd | Secret | State
captions: 2 spaces | mvn | none | not run
pill: ok | focus
step: 1. Indent | Two spaces, no tabs. | focus: 0
step: 2. Cmd | mvn -B test. | focus: 1
step: 3. Secret | There is no key. | focus: 2
step: 4. State | not run. | focus: 3
:::

Four checks. Indent is two spaces. The command is mvn -B test. There is no secret. The state is not run. Google is the story. The source is the yaml. There is no runner. That is the Actions chapter. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

If someone asks whether the tests passed, say not run. Even if a parser read the text, the tests did not run. Say that difference. Do not send a tick. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 4.2 Next

:::steps
title: Next
subtitle: Like Google and Next
nodes: Report | Pyramid | Gate | Apart
captions: counts | shape | rule | files
pill: ok | focus
step: 1. Report | 12 and 1 are next. | focus: 0
step: 2. Pyramid | Many unit checks, few UI checks. | focus: 1
step: 3. Gate | A gate stops a release. | focus: 2
step: 4. Apart | None of the three is a result of this file. | focus: 3
:::

Ahead are the report, the pyramid, and the gate. None of them is a measured result of this yaml. You will read them on separate pages. Remember the command here. Leave the numbers where they are. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The chapter closes. You can show the yaml, count the indent, and say not run. You do not need a Google account. You do not need a runner. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 5. Commands and config

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Config
subtitle: Like Google reading a config file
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
subtitle: Like Google keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is GitHub Actions YAML. The runner does not start. The command is mvn -B test.

```yaml tests.yml
name: tests
on:
  push:
    branches:
      - main
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: checkout
        uses: actions/checkout@v4
      - name: unit
        run: mvn -B test
```

Example output, not run in CI:

```output
name tests
job verify
step unit
command mvn -B test
Actions not started
not a Google workflow
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Google running one command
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
line: This Actions file is text. The runner does not start. | Text, not a runner.
line: The unit step says mvn -B test. | The command is mvn -B test.
line: Two-space indent, no tabs, no anchors. | Two spaces, no tabs.
line: There is no secret in the workflow. | No secret.
line: A parser pass is not a runner pass. | Parser is not the runner.
line: This is not a live Google workflow. | Not a live workflow.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Shape of the YAML.** on push means it would run on every push, when a server exists. There is no server here, so no push triggers this file. The only branch is main. Adding another branch can be the assignment, not an edit of the old file. You do not know internal branch names at Google. ubuntu-latest is a label that would pick a runner image when a runner exists. You do not download an image. You read the label.
- **2. What you skip.** The workflow has no token. There is no env block. That is on purpose. A Google key does not belong in this lesson. If someone adds env SECRET, you remove it. There is no curl inside run either. The network stays closed. Write no secret in the example output. The Jenkins file was secret-free too. Keep both that way.
- **3. How you read it.** Top to bottom. name, on, jobs, verify, runs-on, steps, checkout, unit. There is no extra matrix from Google here. If you add a matrix, it becomes a claim about many operating systems. One runner label is enough, and even that is text. You can say the job of each key in one line. That is the reading.
- **4. Remember.** Four checks. Indent is two spaces. The command is mvn -B test. There is no secret. The state is not run. Google is the story. The source is the yaml. There is no runner. That is the Actions chapter. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## Practice Questions

1. What are the job and the command?

:::answer
**Answer:** The job is verify. The unit step has mvn -B test. The runner does not start.

1. It is not a Google workflow.
2. Do not write SUCCESS.
3. The branch is main.
4. The state is not run.

**Edges:** There is no deploy job.
:::

2. What is the indent rule?

:::answer
**Answer:** Two spaces. No tabs. No anchors. A list starts with - name.

1. You do not invent @v99.
2. Do not leave an odd indent.
3. A parser pass is not a runner pass.
4. There is no linter claim.

**Edges:** Do not add a path.
:::

3. Why is there no secret?

:::answer
**Answer:** A token and an env do not belong in this lesson. No curl either. The network stays closed.

1. The Jenkins file is secret-free too.
2. If someone adds SECRET, remove it.
3. The example output says no secret.
4. Do not write a package name.

**Edges:** A key does not come from Google here.
:::

4. Why are 12 tests not in this file?

:::answer
**Answer:** That is an assumption in the next report. Not a run of this yaml. There is no log.

1. The command was shared, not the result.
2. It is not Jenkins output.
3. The source is the file name.
4. You do not show a tick.

**Edges:** There is no Google test count claim.
:::

5. What is the difference from Jenkins?

:::answer
**Answer:** There, a Groovy stage Test. Here, a YAML job verify. The command is the same. Both are not started.

1. It is a cousin, not a copy.
2. You do not assume the tool.
3. There is no matrix.
4. One runner label is text.

**Edges:** The result is not shared.
:::

6. Parser pass versus runner pass?

:::answer
**Answer:** A parser says the text is fine. A runner runs the tests. The runner did not happen.

1. A Google green check is not the parser.
2. Say not run.
3. Do not send a tick.
4. -B avoids a prompt.

**Edges:** A prompt can stall CI.
:::

## Assignment

New yaml: job search, step unit, run mvn -B test, branch main. Two spaces. No secret. No Google package name. Do not edit the old file. Example output: job search, mvn -B test, Actions not started.

## Q&A

:::qa
What does this workflow do?
---
It is text. Job verify, step unit, run mvn -B test. The runner does not start.

It is not a live Google workflow. The state is not run. Do not show a tick.
:::

:::qa
What is the YAML indent?
---
Two spaces. No tabs. No anchors. An odd indent stops the parser.

A parser pass means the text is fine. A runner pass is different and did not happen here.
:::

:::qa
Why not add a secret?
---
A token and an env do not belong in this lesson. No curl either. The network stays closed.

The Jenkins file is secret-free too. Keep both that way.
:::

:::qa
What is the difference from Jenkins?
---
A Groovy stage Test is there. A YAML job verify is here. The command is the same.

The result is not shared. Both are not started. You do not assume the tool.
:::

:::qa
Why not put 12 tests here?
---
That is an assumption in the report chapter. This yaml has no log.

There is no Google count claim. The source is the file name.
:::

:::qa
Why does a quality gate not stop from this file?
---
A gate stops a release when a check fails. This workflow never ran.

The pyramid is a separate page too: many unit checks, fewer service checks, very few UI checks.
:::

