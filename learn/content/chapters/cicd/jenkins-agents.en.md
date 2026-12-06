---
title: "Jenkins agents"
slug: jenkins-agents
section: cicd
code: none
description: "The controller schedules work, the agent runs steps, and a label picks the machine."
tags: [jenkins, agent, controller, label]
---

## Introduction

The Jenkins controller is the process that shows the UI and schedules jobs. An agent is a separate machine that actually runs the steps. Do not treat them as the same thing. If you put a heavy compile on the controller, the UI stalls under that same load, so the build belongs on an agent. A green line with a skipped check is not a success, so name the check that must actually run.

The file in this chapter shows agent { label 'linux' }. A label is a tag the agent gets when it registers. The scheduler may give the work to one of the agents that carry the linux tag. No agent starts here. For the docs, read the agent section of [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/). When you retell this to a friend, use the demo order service and do not invent a private company story.

## 1. Controller and agent

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Controller and agent
subtitle: Like Flipkart showing a separate build machine
nodes: Controller | Agent | Step
captions: controller | agent | step
pill: ok | focus
step: 1. Controller | The controller schedules. | focus: 0
step: 2. Agent | The agent is the machine. | focus: 1
step: 3. Step | The step runs on the agent. | focus: 2
:::

### 1.1 Two roles

:::steps
title: Two roles
subtitle: Like Flipkart and Two roles
nodes: Controller | Agent | Step
captions: controller | agent | step
pill: ok | focus
step: 1. Controller | The controller schedules. | focus: 0
step: 2. Agent | The agent is the machine. | focus: 1
step: 3. Step | The step runs on the agent. | focus: 2
:::

The controller holds the job definition, the log, and the UI. The agent holds the workspace where the code is checked out and the command runs. The split exists so a bad test does not take down the controller. Picture the demo order service compile on the agent, and leave the UI alone. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

Older docs used another name for the controller. The word today is controller, and the machine that does the work is the agent. Use those words in an interview. Remember the roles: one schedules, the other runs the steps. Point at one line in the file and say what job that line has, then do the same for the next line.

### 1.2 Do not build on the controller

:::steps
title: Do not build on the controller
subtitle: Like Flipkart and Do not build on the controller
nodes: UI | Load | Agent
captions: ui | load | agent
pill: ok | focus
step: 1. UI | The UI stays on the controller. | focus: 0
step: 2. Load | Load comes from the compile. | focus: 1
step: 3. Agent | The agent takes that load. | focus: 2
:::

The controller can also act as an agent if nothing else is registered, but that habit ages badly. Keep compile, tests, and package on an agent. Let the controller orchestrate. On a busy controller, even the pipeline button opens slowly. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

If the file only runs echo, the load is small, so the sample stays safe. The moment you add sh './gradlew test', the CPU belongs on an agent. Writing a label in the file is preparation for that future. Gradle does not start here. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## 2. Labels

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Labels
subtitle: Like Flipkart showing a linux tag
nodes: Tag | Pool | Pick
captions: tag | pool | pick
pill: ok | focus
step: 1. Tag | The tag sits on the agent. | focus: 0
step: 2. Pool | The pool is that group of agents. | focus: 1
step: 3. Pick | The scheduler picks one. | focus: 2
:::

### 2.1 What a label matches

:::steps
title: What a label matches
subtitle: Like Flipkart and What a label matches
nodes: Tag | Pool | Pick
captions: tag | pool | pick
pill: ok | focus
step: 1. Tag | The tag sits on the agent. | focus: 0
step: 2. Pool | The pool is that group of agents. | focus: 1
step: 3. Pick | The scheduler picks one. | focus: 2
:::

label 'linux' means only the agents that registered with the linux label. It is not a magic scan of the operating system. Somebody gave the agent that label. If the label is wrong, the job can land on a machine that has no JDK. If a step can fail, write down that the next step does nothing until that failure is fixed.

More than one agent can carry the same label. The scheduler picks a free one from that pool. Do not write a hostname in the file unless one machine is truly required. A label gives you a pool, and a pool means one broken machine does not stop the whole team. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

### 2.2 any versus a label

:::steps
title: any versus a label
subtitle: Like Flipkart and any versus a label
nodes: Any | Label | Tool
captions: any | label | tool
pill: ok | focus
step: 1. Any | Any means any free agent. | focus: 0
step: 2. Label | A label applies a filter. | focus: 1
step: 3. Tool | The tool must exist on the agent. | focus: 2
:::

agent any is fine when every agent has the same tools. The moment one agent has JDK 21 and another has nothing, any can pick the wrong machine. A label closes that maze. For a demo order service, a linux label is a clear filter. A green line with a skipped check is not a success, so name the check that must actually run.

Do not treat a label as a secret. It is only a routing tag. Security still needs separate credentials and branch protection. Here the label only says the test should run on a linux agent. There is no password in the file. When you retell this to a friend, use the demo order service and do not invent a private company story.

## 3. What the agent must have

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What the agent must have
subtitle: Like Flipkart showing a machine with a JDK
nodes: Git | JDK | Build
captions: git | jdk | build
pill: ok | focus
step: 1. Git | Git is there for checkout. | focus: 0
step: 2. JDK | The JDK is there to compile. | focus: 1
step: 3. Build | The build tool runs the tests. | focus: 2
:::

### 3.1 Tools live on the agent

:::steps
title: Tools live on the agent
subtitle: Like Flipkart and Tools live on the agent
nodes: Git | JDK | Build
captions: git | jdk | build
pill: ok | focus
step: 1. Git | Git is there for checkout. | focus: 0
step: 2. JDK | The JDK is there to compile. | focus: 1
step: 3. Build | The build tool runs the tests. | focus: 2
:::

The agent needs git so the repo can be checked out, a JDK so Java can compile, and a build tool so tests can run. This sample Jenkinsfile does not install those tools. That preparation belongs to the person who builds the agent image. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

If your laptop has everything and the agent does not, a local green run is false comfort. The pipeline trusts the machine the label selected. Write the tool list next to the agent: git, JDK 21, and the test command you use. Point at one line in the file and say what job that line has, then do the same for the next line.

### 3.2 The sample does not start one

:::steps
title: The sample does not start one
subtitle: Like Flipkart and The sample does not start one
nodes: File | Label | Later
captions: file | label | later
pill: ok | focus
step: 1. File | The file contains the label. | focus: 0
step: 2. Label | Nothing matches the label here. | focus: 1
step: 3. Later | You attach your own agent later. | focus: 2
:::

The example output is only the echo line: run on a linux agent. This page did not provision a node, and no label was registered. Read the file and notice that the agent block sits outside stages, not inside a stage. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

When you run your own Jenkins, connect an agent and give it the linux label. Until then, keep the file as text. If a live run sits on waiting for an agent, it means no agent with that label is free. The echo in the file is not wrong. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

## 4. Read the agent block

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Read the agent block
subtitle: Like Flipkart showing a file with a label
nodes: Outer | Label | Stage
captions: outer | label | stage
pill: ok | focus
step: 1. Outer | The outer block is pipeline. | focus: 0
step: 2. Label | The label sits inside agent. | focus: 1
step: 3. Stage | The stage comes after that. | focus: 2
:::

### 4.1 Where the block sits

:::steps
title: Where the block sits
subtitle: Like Flipkart and Where the block sits
nodes: Outer | Label | Stage
captions: outer | label | stage
pill: ok | focus
step: 1. Outer | The outer block is pipeline. | focus: 0
step: 2. Label | The label sits inside agent. | focus: 1
step: 3. Stage | The stage comes after that. | focus: 2
:::

Read the file from top to bottom. Inside pipeline, agent comes first, label 'linux' sits inside it, then stages, then one Test stage, then echo. That order exists so the machine is chosen before the work starts. If you reverse it, the shape breaks. If a step can fail, write down that the next step does nothing until that failure is fixed.

The braces sit in layers: pipeline, agent, stage, and steps. Count them and see that every open closes. The label is in single quotes, so it is a string, not a brace. If a quote stays open, the file fails on syntax. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

### 4.2 What you change later

:::steps
title: What you change later
subtitle: Like Flipkart and What you change later
nodes: Label | Tool | Keep
captions: label | tool | keep
pill: ok | focus
step: 1. Label | Change the label to match your pool. | focus: 0
step: 2. Tool | The tool list must exist on the agent. | focus: 1
step: 3. Keep | Keep the controller light. | focus: 2
:::

If your team label is not linux, change the name, such as jdk21, but first understand that a label is an agreement between the agent and the file. The same string has to be in both places. Writing a new name only in the file is not enough when the agent still has the old label. A green line with a skipped check is not a success, so name the check that must actually run.

Replace echo with a real test command later. On that day, check that the agent has a JDK and a build tool. Do not run that command on the controller just because the agent is busy. The fix for a busy agent is another agent, not a build on the controller. When you retell this to a friend, use the demo order service and do not invent a private company story.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Like Flipkart reading a config file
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
subtitle: Like Flipkart keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Jenkins agent block is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent {
        label 'linux'
    }
    stages {
        stage('Test') {
            steps {
                echo 'run on a linux agent'
            }
        }
    }
}
```

Example output, not run in CI:

```output
run on a linux agent
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Flipkart running one command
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
line: The controller schedules. The agent runs the steps. | Use this to separate the two roles.
line: Do not compile on the controller. | Use this when someone builds on the UI machine.
line: A label is a tag, not a scan of the operating system. | Use this when you explain label linux.
line: agent any is safe only when every agent has the same tools. | Use this before you remove a label.
line: The sample does not start an agent. | Use this about the example output.
line: A busy agent needs another agent, not the controller. | Use this when the pool is full.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Controller and agent.** The controller holds the job definition, the log, and the UI. The agent holds the workspace where the code is checked out and the command runs. The split exists so a bad test does not take down the controller. Picture the demo order service compile on the agent, and leave the UI alone. The sample output under the file is an example for reading, and this site does not start the tool while it builds.
- **2. Labels.** label 'linux' means only the agents that registered with the linux label. It is not a magic scan of the operating system. Somebody gave the agent that label. If the label is wrong, the job can land on a machine that has no JDK. If a step can fail, write down that the next step does nothing until that failure is fixed.
- **3. What the agent must have.** The agent needs git so the repo can be checked out, a JDK so Java can compile, and a build tool so tests can run. This sample Jenkinsfile does not install those tools. That preparation belongs to the person who builds the agent image. The sample output under the file is an example for reading, and this site does not start the tool while it builds.
- **4. Read the agent block.** Read the file from top to bottom. Inside pipeline, agent comes first, label 'linux' sits inside it, then stages, then one Test stage, then echo. That order exists so the machine is chosen before the work starts. If you reverse it, the shape breaks. If a step can fail, write down that the next step does nothing until that failure is fixed.

## Practice Questions

1. How do you describe the different jobs of the controller and the agent?

:::answer
**Answer:** The controller keeps the schedule and the UI. The agent runs the steps.

1. Leave the UI on the controller.
2. Keep the compile on the agent.
3. Do not call them one process.

**Edges:** A controller can also act as an agent, but that habit is a bad one for a heavy build.
:::

2. What does label 'linux' actually match?

:::answer
**Answer:** The agents that were given the linux label when they registered.

1. It is not an operating system scan.
2. A wrong label can pick the wrong machine.
3. The same label forms a pool.

**Edges:** Write a hostname only when you truly need one machine.
:::

3. When does agent any go wrong?

:::answer
**Answer:** When the agents do not have the same tools.

1. Separate a JDK machine from an empty one.
2. Filter with a label.
3. Do not treat the label as a password.

**Edges:** If every agent is the same, any is fine at the start.
:::

4. Which tools should exist on the agent?

:::answer
**Answer:** Git, a JDK, and the build tool that runs the test command.

1. Git for checkout.
2. A JDK for compile.
3. The sample file does not install the tools.

**Edges:** A tool installed on a laptop does not appear on the agent by itself.
:::

5. What does waiting for an agent mean?

:::answer
**Answer:** No free agent with that label was found.

1. The echo in the file is not wrong.
2. Give the agent that same label.
3. Do not dump the build on the controller.

**Edges:** This page did not register an agent, so you will not see that wait here.
:::

6. Where does the agent block sit in the file?

:::answer
**Answer:** Inside pipeline, before stages.

1. Choose the machine first.
2. Then write the stage.
3. Close both the quotes and the braces.

**Edges:** The label is a string, not a brace.
:::

## Assignment

On paper, write a short Jenkinsfile whose agent label is jdk21 and whose Test stage only echoes. Under it, write three lines: what the controller does, what the agent does, and which three tools the agent should have. Then write one line that says the fix for a busy agent is not a compile on the controller. Do not write a hostname, a password, or a live node name. Count the braces.

## Q&A

:::qa
Why do people say not to build on the controller?
---
The controller handles both the UI and the schedule. If you also put a heavy compile there, the UI stalls, and a bad test can press down on all of Jenkins. An agent is a separate machine so that load stays separate.

The sample only echoes, so the load is small. As soon as a real test command appears, run it on an agent. The fix for a busy agent is another agent, not an sh step on the controller.
:::

:::qa
What is the difference between a label and a scan of the operating system?
---
A label is the string an agent receives when it registers. Jenkins matches the label in the file to that string. It does not detect the operating system on disk and write linux for you.

That is why a wrong label can hand you the wrong machine. A pool works only when the tools match and the label tells the truth. A label is more useful than a hostname in most cases.
:::

:::qa
When should you replace agent any with a label?
---
When the agents are not alike. If one has JDK 21 and another does not, any will sometimes pick the empty machine and the stage goes red without a bug in your code.

A label is a filter, not a secret. Security comes from credentials and branch protection. For a demo, linux is a clear name until you attach your own pool.
:::

:::qa
Why does this sample Jenkinsfile not install the tools?
---
Installing tools is preparation of the machine, not work for every pipeline run. The agent image should already have git, a JDK, and a build tool. The file only uses them.

Green on a laptop does not make the agent green. Keep a written tool list. When a test command replaces echo, use that list to check that the agent is ready.
:::

:::qa
How do you avoid blaming the file for waiting for an agent?
---
That message appears when no free agent matches the label. The echo line runs only after an agent is found. This page registered no agent, so that wait is not here.

The fix is to give an agent the same label the file asks for. Dumping the build on the controller is not the fix. Repair the pool first, then change the command.
:::

:::qa
Why do you not put the agent block inside the stage at the start?
---
At the start, one machine is enough for the whole pipeline. If you keep the agent outside, the shape reads straight: machine first, then stages. It stays easy to read.

Later you can give a different stage a different label, such as a deploy on another machine. Do that after the first file is clear, including braces. In the sample, agent comes before stages.
:::

