---
title: "The Jenkinsfile"
slug: jenkinsfile
section: cicd
code: none
description: "The pipeline block, stages, steps, and post in a declarative Jenkinsfile."
tags: [jenkins, jenkinsfile, groovy, pipeline]
---

## Introduction

A Jenkinsfile is the text file that keeps the pipeline in the repo as code, so review and history travel with the change. In the declarative form a pipeline block sits at the top, with agent, stages, and post inside it. That shape is easier for a beginner than scripted Groovy because the places are fixed. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

The file in this chapter is a small declarative pipeline: the Build stage echoes, the Test stage echoes, and post always prints one line. Jenkins does not start here. Open [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) when you want the full syntax. The braces have to balance, or the file is broken. A green line with a skipped check is not a success, so name the check that must actually run.

## 1. The pipeline block

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The pipeline block
subtitle: Like Zomato showing a file in the repo
nodes: Pipeline | Agent | Stages
captions: pipeline | agent | stages
pill: ok | focus
step: 1. Pipeline | Pipeline is the outer block. | focus: 0
step: 2. Agent | Agent names the machine. | focus: 1
step: 3. Stages | Stages are the phases inside. | focus: 2
:::

### 1.1 pipeline, agent, stages

:::steps
title: pipeline, agent, stages
subtitle: Like Zomato and pipeline, agent, stages
nodes: Pipeline | Agent | Stages
captions: pipeline | agent | stages
pill: ok | focus
step: 1. Pipeline | Pipeline is the outer block. | focus: 0
step: 2. Agent | Agent names the machine. | focus: 1
step: 3. Stages | Stages are the phases inside. | focus: 2
:::

The word pipeline is the outer block. Right inside it, agent any means any available agent may run the work. Inside stages, each stage has its own name and its own steps. Those three words are the map of the file. Do not mix them up. When you retell this to a friend, use the demo order service and do not invent a private company story.

Do not hide the agent inside a stage at the start. Keep agent any first so the shape stays clear. When you need a linux label, the next chapter changes the agent block. For now it is enough that you can count braces from pipeline through post. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

### 1.2 Why declarative first

:::steps
title: Why declarative first
subtitle: Like Zomato and Why declarative first
nodes: Fixed | Review | Script
captions: fixed | review | script
pill: ok | focus
step: 1. Fixed | Blocks sit in fixed places. | focus: 0
step: 2. Review | A review sees a small diff. | focus: 1
step: 3. Script | A script can wait until later. | focus: 2
:::

In a declarative pipeline you know where the agent goes and where a stage goes. A scripted pipeline is full Groovy. It is powerful, but a beginner gets lost in it. Keep the first file declarative until the steps look straight. Point at one line in the file and say what job that line has, then do the same for the next line.

Because the file is in the repo, a pull request shows the pipeline diff. A job config hidden in the Jenkins UI does not stay outside review. That is what pipeline as code means: what runs is in git, not only in somebody's clicks. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## 2. Stages and steps

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Stages and steps
subtitle: Like Zomato showing two named stages
nodes: Build | Test | Name
captions: build | test | name
pill: ok | focus
step: 1. Build | Build is the first stage. | focus: 0
step: 2. Test | Test is the second stage. | focus: 1
step: 3. Name | The name shows up in the log. | focus: 2
:::

### 2.1 Name the stage

:::steps
title: Name the stage
subtitle: Like Zomato and Name the stage
nodes: Build | Test | Name
captions: build | test | name
pill: ok | focus
step: 1. Build | Build is the first stage. | focus: 0
step: 2. Test | Test is the second stage. | focus: 1
step: 3. Name | The name shows up in the log. | focus: 2
:::

stage('Build') and stage('Test') matter because the log and the UI show the phase by that name. Keep the name short and tied to the work. A name like mystery or step1 means nobody knows what the phase did two weeks later. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

Inside every stage there is a steps block. One step is one action, such as echo or, later, sh. Echo here prints a message. It does not compile. It is a placeholder so you can see where a step sits inside a stage. If a step can fail, write down that the next step does nothing until that failure is fixed.

### 2.2 echo now, sh later

:::steps
title: echo now, sh later
subtitle: Like Zomato and echo now, sh later
nodes: Echo | Shell | Tool
captions: echo | shell | tool
pill: ok | focus
step: 1. Echo | Echo is only a message. | focus: 0
step: 2. Shell | A shell runs a command later. | focus: 1
step: 3. Tool | Run a tool only after it is installed. | focus: 2
:::

When you run Jenkins on your own machine, a step like sh './gradlew test' can replace echo. That command is not here yet, because this page does not start Gradle. First read the echo file, including the braces. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

A command inside sh runs on the agent, not as a comment on your notebook. The command needs the tool that is installed on the agent. If the test command is missing on the agent, the stage goes red even when it is green on your laptop. A green line with a skipped check is not a success, so name the check that must actually run.

## 3. The post block

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The post block
subtitle: Like Zomato showing the line at the end of a pipeline
nodes: Always | Success | Failure
captions: always | success | failure
pill: ok | focus
step: 1. Always | Always runs after every run. | focus: 0
step: 2. Success | Success runs only on green. | focus: 1
step: 3. Failure | Failure runs only on red. | focus: 2
:::

### 3.1 always runs

:::steps
title: always runs
subtitle: Like Zomato and always runs
nodes: Always | Success | Failure
captions: always | success | failure
pill: ok | focus
step: 1. Always | Always runs after every run. | focus: 0
step: 2. Success | Success runs only on green. | focus: 1
step: 3. Failure | Failure runs only on red. | focus: 2
:::

The post block comes after stages. A step inside always still runs when Build or Test fails. That is why people put cleanup, or a simple finished message, here. In the sample, echo 'pipeline finished' sits inside always. When you retell this to a friend, use the demo order service and do not invent a private company story.

success and failure are different conditions. Send a success mail only on a green run, or people will see a victory note on every red run too. Keep a failure message for the red run. Do not use always as a substitute when the message should differ. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

### 3.2 Cleanup belongs here

:::steps
title: Cleanup belongs here
subtitle: Like Zomato and Cleanup belongs here
nodes: Work | Post | Clean
captions: work | post | clean
pill: ok | focus
step: 1. Work | Work happens in stages. | focus: 0
step: 2. Post | Post happens at the end. | focus: 1
step: 3. Clean | Think about a clean workspace here. | focus: 2
:::

An agent workspace sometimes leaves old files behind. If the next run treats those files as fresh tests, the result lies. Post always is a natural place where you will think about cleanup later. This sample has no cleanup command, only the idea. Point at one line in the file and say what job that line has, then do the same for the next line.

Do not put cleanup in the middle of the test stage, because a middle step can be skipped on failure. Always is useful because it still runs after a red run. Write the message form of always first. Add a delete step only after you see a workspace problem. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## 4. What this page checks

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: What this page checks
subtitle: Like Zomato showing balanced braces
nodes: Open | Close | Match
captions: open | close | match
pill: ok | focus
step: 1. Open | An open brace starts a block. | focus: 0
step: 2. Close | A close brace ends a block. | focus: 1
step: 3. Match | A match means the file is valid. | focus: 2
:::

### 4.1 Count the braces

:::steps
title: Count the braces
subtitle: Like Zomato and Count the braces
nodes: Open | Close | Match
captions: open | close | match
pill: ok | focus
step: 1. Open | An open brace starts a block. | focus: 0
step: 2. Close | A close brace ends a block. | focus: 1
step: 3. Match | A match means the file is valid. | focus: 2
:::

In the Groovy file every { needs a }, and parentheses need to match too. The site build does not start Jenkins, but it can check that the braces balance. You can count them by eye: pipeline, stages, two stage blocks, two steps blocks, post, and always. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

One missing brace makes the whole file hard to read, even when the idea is right. When you copy it, do not leave a brace alone. Text inside single quotes is not part of the brace count, such as echo 'compile the demo app'. The quote still has to close. If a step can fail, write down that the next step does nothing until that failure is fixed.

### 4.2 Jenkins stays off

:::steps
title: Jenkins stays off
subtitle: Like Zomato and Jenkins stays off
nodes: Text | Check | Later
captions: text | check | later
pill: ok | focus
step: 1. Text | The text is only a file for now. | focus: 0
step: 2. Check | The check stops at syntax. | focus: 1
step: 3. Later | Later you run it on your Jenkins. | focus: 2
:::

The example output shows the three echo lines and Finished SUCCESS. That is an example for reading, not a log from a live controller. This page did not provision an agent. When you have Jenkins, put the file in a repo, run it yourself, and compare. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

If your live log has timestamps and a node name, do not worry. Watch the order: the compile message, the test message, then pipeline finished. Extra lines belong to setup. If Test appears before Build, the order in the file is wrong. A green line with a skipped check is not a success, so name the check that must actually run.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This declarative Jenkinsfile is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                echo 'compile the demo app'
            }
        }
        stage('Test') {
            steps {
                echo 'run unit tests'
            }
        }
    }
    post {
        always {
            echo 'pipeline finished'
        }
    }
}
```

Example output, not run in CI:

```output
compile the demo app
run unit tests
pipeline finished
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: The Jenkinsfile in the repo is the pipeline. | Use this when you explain pipeline as code.
line: Declarative means agent, stages, and post have fixed places. | Use this when you choose declarative.
line: A stage is a named phase. A step is one action inside it. | Use this when names get fuzzy.
line: Echo in the sample only prints a message. | Use this so nobody thinks it compiled.
line: Post always runs after a green run and a red run. | Use this for the post block.
line: Balanced braces do not mean Jenkins started. | Use this about the syntax check.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The pipeline block.** The word pipeline is the outer block. Right inside it, agent any means any available agent may run the work. Inside stages, each stage has its own name and its own steps. Those three words are the map of the file. Do not mix them up. When you retell this to a friend, use the demo order service and do not invent a private company story.
- **2. Stages and steps.** stage('Build') and stage('Test') matter because the log and the UI show the phase by that name. Keep the name short and tied to the work. A name like mystery or step1 means nobody knows what the phase did two weeks later. Say the step names out loud once, from the first step to the last, before you look at the sample file again.
- **3. The post block.** The post block comes after stages. A step inside always still runs when Build or Test fails. That is why people put cleanup, or a simple finished message, here. In the sample, echo 'pipeline finished' sits inside always. When you retell this to a friend, use the demo order service and do not invent a private company story.
- **4. What this page checks.** In the Groovy file every { needs a }, and parentheses need to match too. The site build does not start Jenkins, but it can check that the braces balance. You can count them by eye: pipeline, stages, two stage blocks, two steps blocks, post, and always. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## Practice Questions

1. What are the three outer pieces in this declarative Jenkinsfile?

:::answer
**Answer:** Inside pipeline you have agent, stages, and post.

1. Call pipeline the outer block.
2. Call agent any the machine choice.
3. Call post the block at the end.

**Edges:** A scripted pipeline does not keep these places fixed, so the first file should stay declarative.
:::

2. Why should a stage name be meaningful?

:::answer
**Answer:** The log and the UI show the phase by that name.

1. Use work names such as Build and Test.
2. Remove names such as step1.
3. Two weeks later the name should still say what happened.

**Edges:** Changing a name does not change the step code by itself, but it changes how you read the log.
:::

3. What is the difference between echo and sh?

:::answer
**Answer:** echo prints a message. sh runs a command on the agent.

1. In the sample, echo is a placeholder.
2. Write sh when the tool exists on the agent.
3. Green on a laptop does not make the agent green.

**Edges:** This page did not run Gradle through sh.
:::

4. When does post always run?

:::answer
**Answer:** After every run, whether a stage passed or failed.

1. Keep always at the end.
2. Think about cleanup here.
3. Give success and failure different messages.

**Edges:** A success block does not run on a red run.
:::

5. What is the problem when braces do not balance?

:::answer
**Answer:** The file is broken even when the idea is right.

1. Find a close for every open.
2. Count parentheses too.
3. Text inside quotes is separate.

**Edges:** The site does not start Jenkins. It can still look at balance.
:::

6. How do you separate example output from a live Jenkins log?

:::answer
**Answer:** The example has the echo lines and Finished SUCCESS, not timestamps.

1. Match the order.
2. Do not expect a node name.
3. Run it yourself when you have Jenkins.

**Edges:** Extra setup lines are normal when the order stays the same.
:::

## Assignment

Write a new declarative Jenkinsfile on paper with agent any, three stages named Compile, Test, and Package, and a post always block that prints a finished line. Inside each stage put only one echo step. Do not write a real command. Count the braces and make them match. Then write one line about why a success block should not run on a red run. Do not put any secret value in the file.

## Q&A

:::qa
Why do you keep a Jenkinsfile in the repo?
---
The pipeline is reviewed with the change. A job config hidden in the UI does not show up in a pull request, so people forget which command is running.

In a declarative file the places for agent, stages, and post are fixed. A beginner can read that shape. Scripted Groovy is a later topic, after the steps look straight.
:::

:::qa
What does agent any mean, and what is the limit?
---
agent any means the scheduler may give the work to any free agent. That is fine at the start because the shape of the file stays clear.

The limit is that the agent must have the tool the step needs. A linux label is the topic of the next chapter. For now, do not hide any inside a stage.
:::

:::qa
What is the difference between a stage and a step?
---
A stage is a named phase that shows up in the log, such as Build or Test. A step is one action inside that phase, such as echo or sh.

If the name is step1, nobody recognizes the phase two weeks later. The name should say the work. In the sample, echo does not compile. It is only a message.
:::

:::qa
Why are post always and post success different?
---
always runs after every run, red or green. success runs only on green. If you put a victory message in always, a failed build will look like a win too.

People think about work such as cleanup in always, because a middle step can be skipped on failure. The sample has only a finished echo, not a delete command.
:::

:::qa
How can a build check braces without Jenkins?
---
This site does not start a Jenkins controller. It reads the file as text and checks the balance of { } ( ) and [ ]. Text inside quotes stays out of that count.

Balanced braces do not mean the tools are installed on an agent. That is a separate question. The file has to be structurally sound first.
:::

:::qa
How true is the Finished SUCCESS example?
---
It is example output that shows the order of the echo lines. This page did not execute the pipeline. A live log will add timestamps and a node name.

Compare the order: compile, tests, pipeline finished. If a live log shows Test first, the file is wrong. Extra setup lines are not a reason to panic.
:::

