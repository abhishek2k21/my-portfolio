---
title: "Stages and when"
slug: stages
section: cicd
code: none
description: "A stage is a named phase, and when decides which branch runs that phase."
tags: [jenkins, stage, when, branch]
---

## Introduction

A stage is a named phase of the pipeline, such as Test or Deploy. That name shows up in the log, so the name should say the work. A when block inside the stage decides whether this phase runs or is skipped. In the sample, Deploy runs only when the branch is main. When you retell this to a friend, use the demo order service and do not invent a private company story.

The Test stage comes first and has no when, so it runs on every branch. Deploy comes after it, so this file cannot deploy without that test. This page does not start Jenkins. The syntax for when and stage is written on [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/). The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## 1. Named phases

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Named phases
subtitle: Like Paytm showing two phases
nodes: Test | When | Deploy
captions: test | when | deploy
pill: ok | focus
step: 1. Test | Test runs first. | focus: 0
step: 2. When | When checks the branch. | focus: 1
step: 3. Deploy | Deploy runs only on main. | focus: 2
:::

### 1.1 Test then Deploy

:::steps
title: Test then Deploy
subtitle: Like Paytm and Test then Deploy
nodes: Test | When | Deploy
captions: test | when | deploy
pill: ok | focus
step: 1. Test | Test runs first. | focus: 0
step: 2. When | When checks the branch. | focus: 1
step: 3. Deploy | Deploy runs only on main. | focus: 2
:::

The order in the file is the order of the run: Test first, then Deploy. If you move Deploy above Test, a deploy can happen before the test, which is the opposite of this lesson. In a demo order service, unit tests come first, then sending it anywhere. Point at one line in the file and say what job that line has, then do the same for the next line.

The stage name is the title in the log. Test and Deploy are short and clear. Do not give the second stage the name Test as well, or the log shows two identical titles and you cannot tell which one failed. One phase, one name. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

### 1.2 Skip is not delete

:::steps
title: Skip is not delete
subtitle: Like Paytm and Skip is not delete
nodes: Run | Skip | Log
captions: run | skip | log
pill: ok | focus
step: 1. Run | Run means the stage executed. | focus: 0
step: 2. Skip | Skip means the condition was false. | focus: 1
step: 3. Log | The log shows the skip. | focus: 2
:::

When the branch is not main, the Deploy stage is skipped. Skip does not mean the stage left the file. It means it did not run this time. Seeing skipped in the log is correct, not an error. A feature branch should not deploy, according to this sample. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

Test is not skipped, because it has no when. That is on purpose. Tests should run on every pull request, even when there is no deploy. If tests also run only on main, a bug hides on the feature branch and bursts on merge day. If a step can fail, write down that the next step does nothing until that failure is fixed.

## 2. when branch main

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: when branch main
subtitle: Like Paytm showing only the main branch
nodes: Branch | Main | Other
captions: branch | main | other
pill: ok | focus
step: 1. Branch | The branch name arrives. | focus: 0
step: 2. Main | Deploy runs on main. | focus: 1
step: 3. Other | Deploy is skipped on other branches. | focus: 2
:::

### 2.1 The condition

:::steps
title: The condition
subtitle: Like Paytm and The condition
nodes: Branch | Main | Other
captions: branch | main | other
pill: ok | focus
step: 1. Branch | The branch name arrives. | focus: 0
step: 2. Main | Deploy runs on main. | focus: 1
step: 3. Other | Deploy is skipped on other branches. | focus: 2
:::

when { branch 'main' } is declarative syntax. Jenkins compares the branch of this run with main. If it matches, the steps run. If it does not match, the stage is skipped and the rest of the pipeline can continue when another stage remains. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

The string 'main' has to match your default branch. Some repos still use master. If the name in the file differs from the git default branch, deploy never runs and you may think Jenkins is broken. Check the branch name first. A green line with a skipped check is not a success, so name the check that must actually run.

### 2.2 Not a full lock

:::steps
title: Not a full lock
subtitle: Like Paytm and Not a full lock
nodes: When | Git | People
captions: when | git | people
pill: ok | focus
step: 1. When | When is a rule in the file. | focus: 0
step: 2. Git | Git protects the branch. | focus: 1
step: 3. People | People can still force push if it is unlocked. | focus: 2
:::

when branch main is a pipeline rule, not a git lock. A person can still merge to main locally and start a run if the repo allows it. The real stop is branch protection: review, and no direct push. Those are two different things. When you retell this to a friend, use the demo order service and do not invent a private company story.

Do not treat the file as the whole security answer. It says that in this pipeline the deploy stage runs only on main. Who may put code on main is what the git settings say. In an interview, mention both layers. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## 3. Order is the safety

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Order is the safety
subtitle: Like Paytm showing no deploy before test
nodes: Fail | Stop | Deploy
captions: fail | stop | deploy
pill: ok | focus
step: 1. Fail | The failure happens in the test stage. | focus: 0
step: 2. Stop | The stop halts the pipeline. | focus: 1
step: 3. Deploy | Deploy does not start. | focus: 2
:::

### 3.1 Fail closes deploy

:::steps
title: Fail closes deploy
subtitle: Like Paytm and Fail closes deploy
nodes: Fail | Stop | Deploy
captions: fail | stop | deploy
pill: ok | focus
step: 1. Fail | The failure happens in the test stage. | focus: 0
step: 2. Stop | The stop halts the pipeline. | focus: 1
step: 3. Deploy | Deploy does not start. | focus: 2
:::

If the Test stage fails, Deploy should not start, even on main. That is the pipeline default when you do not ignore failures. That is why deploy sits after test. Main should not ship with a broken test either. Point at one line in the file and say what job that line has, then do the same for the next line.

Some people use catchError or change currentBuild.result and move on. Do not write those shortcuts at the start. Learn a straight fail-stop first. When you truly want an optional check, make that a separate skippable stage, not the deploy. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

### 3.2 Parallel comes later

:::steps
title: Parallel comes later
subtitle: Like Paytm and Parallel comes later
nodes: One | Two | Later
captions: one | two | later
pill: ok | focus
step: 1. One | One line is serial for now. | focus: 0
step: 2. Two | Two stages can run together later. | focus: 1
step: 3. Later | Learn parallel later. | focus: 2
:::

Parallel means two stages run at the same time, such as unit tests and a style check. That is useful when neither one needs the other's result. Do not put deploy in parallel with tests, because deploy needs the test result. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

This sample has no parallel block, on purpose. A serial file is easier to read. Add parallel after you can read a serial order and a when block without mistakes. First keep the two-stage file stable, including braces. If a step can fail, write down that the next step does nothing until that failure is fixed.

## 4. Read this file

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read this file
subtitle: Like Paytm showing a Jenkinsfile with when
nodes: Agent | Test | When
captions: agent | test | when
pill: ok | focus
step: 1. Agent | agent any is the start. | focus: 0
step: 2. Test | Test has no when. | focus: 1
step: 3. When | When holds deploy to main. | focus: 2
:::

### 4.1 Line by line

:::steps
title: Line by line
subtitle: Like Paytm and Line by line
nodes: Agent | Test | When
captions: agent | test | when
pill: ok | focus
step: 1. Agent | agent any is the start. | focus: 0
step: 2. Test | Test has no when. | focus: 1
step: 3. When | When holds deploy to main. | focus: 2
:::

The file has agent any, then a Test stage with no when, then a Deploy stage whose when says branch main, then echo. Echo here is not a real deploy. It shows that the step sits inside steps, not inside when. when and steps are different blocks. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

The example output shows unit tests and deploy only from main, then Finished SUCCESS. That example is the main-branch case. On a feature branch the second line should not appear, and the stage should be skipped. No live branch check happened here. A green line with a skipped check is not a success, so name the check that must actually run.

### 4.2 What you replace

:::steps
title: What you replace
subtitle: Like Paytm and What you replace
nodes: Echo | Command | Branch
captions: echo | command | branch
pill: ok | focus
step: 1. Echo | Echo is a placeholder. | focus: 0
step: 2. Command | A command comes later. | focus: 1
step: 3. Branch | Match the branch name to git. | focus: 2
:::

In your repo, replace echo with a test command and a deploy command only when the agent has the tools. Match the branch string in when to your default branch. Do not write a secret inside the deploy command. A credential id is a later chapter, and the value still must not enter the file. When you retell this to a friend, use the demo order service and do not invent a private company story.

If you place deploy before test, the lesson of this file is gone. After you copy it, read the order again. Then think of a feature branch name and say: Test runs, Deploy is skipped. That one-minute check stops a large mistake. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Jenkinsfile with when is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Test') {
            steps {
                echo 'unit tests'
            }
        }
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'deploy only from main'
            }
        }
    }
}
```

Example output, not run in CI:

```output
unit tests
deploy only from main
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Paytm running one command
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
line: Test runs on every branch. Deploy runs only on main. | Use this to summarize the file.
line: A skip is not a failure. | Use this when the log says skipped.
line: when is not branch protection. | Use this when security comes up.
line: If Test fails, Deploy does not start. | Use this for the order.
line: Do not put Deploy in parallel with Test. | Use this when someone wants speed.
line: The example output is the main branch case. | Use this before you copy the log.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Named phases.** The order in the file is the order of the run: Test first, then Deploy. If you move Deploy above Test, a deploy can happen before the test, which is the opposite of this lesson. In a demo order service, unit tests come first, then sending it anywhere. Point at one line in the file and say what job that line has, then do the same for the next line.
- **2. when branch main.** when { branch 'main' } is declarative syntax. Jenkins compares the branch of this run with main. If it matches, the steps run. If it does not match, the stage is skipped and the rest of the pipeline can continue when another stage remains. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.
- **3. Order is the safety.** If the Test stage fails, Deploy should not start, even on main. That is the pipeline default when you do not ignore failures. That is why deploy sits after test. Main should not ship with a broken test either. Point at one line in the file and say what job that line has, then do the same for the next line.
- **4. Read this file.** The file has agent any, then a Test stage with no when, then a Deploy stage whose when says branch main, then echo. Echo here is not a real deploy. It shows that the step sits inside steps, not inside when. when and steps are different blocks. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## Practice Questions

1. Why does Test run on every branch in this file?

:::answer
**Answer:** Because the Test stage has no when block.

1. With no when, the stage runs.
2. A pull request needs tests.
3. Deploy is in a separate stage.

**Edges:** If tests also run only on main, a bug hides on the feature branch.
:::

2. What happens when when { branch 'main' } is false?

:::answer
**Answer:** The Deploy stage is skipped. It does not vanish from the file.

1. Do not call a skip an error.
2. Seeing skipped in the log is correct.
3. Test still runs.

**Edges:** If the branch is named master and the file says main, deploy never runs.
:::

3. Why is when not a substitute for branch protection?

:::answer
**Answer:** when is a pipeline rule. Git decides who can push to main.

1. The file limits deploy to main.
2. Git adds review and blocks a direct push.
3. Mention both layers in an interview.

**Edges:** A run can still start after a local merge when the repo allows it.
:::

4. Why do you not put Deploy in parallel with Test?

:::answer
**Answer:** Deploy needs the test result.

1. Use parallel when the results are independent.
2. A style check can run with tests.
3. This sample has no parallel block.

**Edges:** Keep the serial file stable first, then think about parallel.
:::

5. Why does Deploy stop when Test fails, even on main?

:::answer
**Answer:** If you do not ignore the failure, the next stage does not start.

1. The order is test, then deploy.
2. Main does not ship a broken test either.
3. Do not write catchError at the start.

**Edges:** Make an optional check its own stage. Do not make deploy the skippable one.
:::

6. Which branch case is the example output?

:::answer
**Answer:** The main branch case, where both echo lines appear.

1. On a feature branch the deploy line should not appear.
2. No live check happened here.
3. Echo is not a real deploy.

**Edges:** when and steps are different blocks.
:::

## Assignment

On paper, write the same two stages: Test with no when, and Deploy with when branch main. For a feature branch named release/demo, make a small table that says which stage runs and which stage is skipped. Then write one line about why branch protection is still separate. Do not replace echo with a real command in this assignment. Write down the brace count.

## Q&A

:::qa
What is the relation between a stage and when?
---
A stage is a named phase. when is the decision inside that stage about whether the phase runs or is skipped in this run. You do not write when inside steps. It sits beside steps.

In the sample, Test has no when and Deploy has branch main. Tests stay on every branch, and deploy narrows to one branch. The name becomes the title in the log, so do not give two stages the same name.
:::

:::qa
What is the difference between a skip and a failure?
---
A skip means the condition was false, such as the branch not being main. That can be expected. A failure means the step ran and went wrong, such as a broken test assertion.

If Deploy shows skipped on a feature branch, the file is doing the right thing. If Test is red, fix the code or the command. Do not remove when. Do not treat the two messages as the same.
:::

:::qa
What do you see when the branch string is wrong?
---
If the git branch is master and the file says main, Deploy is always skipped. The log shows a skip instead of an error, so the log can look fine even though a deploy never happened.

The first check is the branch name, not a Jenkins restart. Write the file string and the default branch on one line and compare them. Without a match, when never becomes true.
:::

:::qa
Why are a pipeline rule and git protection different?
---
when says which branch runs the deploy stage in this job. It does not decide who may commit on that branch. That is git branch protection: review, and blocking a direct push.

In an interview, only saying when is incomplete. Say that the file limits the stage and git protects the branch. Without one, the other is a hole.
:::

:::qa
Why is parallel not shown in this chapter?
---
A serial order and when should be stable first. Parallel is for two independent stages, such as tests and a style check. Deploy needs the test result, so it does not sit in parallel with tests.

The sample is serial on purpose so you can read braces and when together. Add parallel after this file makes sense without mistakes. Learn fail-stop first.
:::

:::qa
Why would the example output be wrong for a feature branch?
---
The example shows both echo lines, which is the main branch case. On a feature branch, deploy only from main should not print, because when is false and the stage is skipped.

No live Jenkins checked a branch here. The output is a reading sample. On your own run, check whether the second line is present for that branch.
:::

