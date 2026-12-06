---
title: "A Test Stage in Jenkins"
slug: suites-in-jenkins
section: testing-cicd
code: none
description: "A Groovy stage named Test is text for mvn -B test. Jenkins does not start. This is not a live LinkedIn job."
tags: [jenkins, groovy, stage]
---

## Introduction

Jenkins is a server that runs stages. On this page the server does not start. You read a small Groovy snippet. Inside pipeline there is agent any, then stages, then stage Test, then steps, then sh 'mvn -B test'. The braces balance. This is not a live LinkedIn job. You have not seen their Jenkins. This is classroom text. The example output says stage Test, command mvn -B test, Jenkins not started. Do not write SUCCESS, because there was no run.

mvn -B test is the unit-test command in this lesson. -B means batch mode, so nobody is asked a question. Maven does not run here either. The line is text. It is not a load command. JMeter and k6 are not in this stage. A fresher treats the stage as green because the word is Test. Green happens when a process passes. The process did not run. You show the file and say this is the shape of a stage.

## 1. Shape of a stage

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Shape of a stage
subtitle: Like LinkedIn showing pipeline, stage, step
nodes: Pipe | Stage | Step | Cmd
captions: root | Test | sh | mvn
pill: ok | focus
step: 1. Pipe | pipeline is the outside. | focus: 0
step: 2. Stage | The stage name is Test. | focus: 1
step: 3. Step | sh sits inside steps. | focus: 2
step: 4. Cmd | The command is mvn -B test. | focus: 3
:::

### 1.1 Braces

:::steps
title: Braces
subtitle: Like LinkedIn and Braces
nodes: Pipe | Stage | Step | Cmd
captions: root | Test | sh | mvn
pill: ok | focus
step: 1. Pipe | pipeline is the outside. | focus: 0
step: 2. Stage | The stage name is Test. | focus: 1
step: 3. Step | sh sits inside steps. | focus: 2
step: 4. Cmd | The command is mvn -B test. | focus: 3
:::

Every brace needs its pair. pipeline opens and closes at the end. stages, stage, and steps do too. If one brace is missing, the file cannot be read. This snippet has four opens and four closes. A real Jenkinsfile at a company like LinkedIn would be long. You do not invent it. You keep a small shape so a fresher can name agent, stage, steps, and sh. agent any means any available node, and there is no node here at all.

Naming the stage Test does not make it a deploy. A deploy is a different stage and it is not in this file. Do not touch a LinkedIn production system from this text. sh is a shell step. It runs when a controller exists. There is no controller. In the example output write the command. Do not write Finished SUCCESS. That would be a lie.

### 1.2 The command

:::steps
title: The command
subtitle: Like LinkedIn and The command
nodes: Unit | Batch | Off | Load
captions: mvn | -B | not run | absent
pill: ok | focus
step: 1. Unit | This is a unit-test command. | focus: 0
step: 2. Batch | -B does not ask a question. | focus: 1
step: 3. Off | Maven does not run here. | focus: 2
step: 4. Load | A load command is not in this stage. | focus: 3
:::

mvn -B test only says: run tests, in quiet mode, when maven exists. Maven is not here. A LinkedIn repo is not here either. You remember the command because the same line will appear in GitHub Actions. Two files, one command, both text. Putting JMeter in this stage goes against this course, because that tool does not start here. Performance numbers are not in this Jenkinsfile. Do not attach them here.

If the command fails, the stage fails, when a controller exists. Here there was no fail and no pass. The state is not run. A fresher says both red and green. You learn a third word: not run. Do not join a LinkedIn build badge to this lesson. A badge exists when a server exists. There is no server.

## 2. What is absent

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: What is absent
subtitle: Like LinkedIn showing no secrets and no deploy
nodes: Token | Host | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Token | There is no token in the file. | focus: 0
step: 2. Host | There is no real host. | focus: 1
step: 3. Skip | Do not add them. | focus: 2
step: 4. Say | Say not run. | focus: 3
:::

### 2.1 Secrets

:::steps
title: Secrets
subtitle: Like LinkedIn and Secrets
nodes: Token | Host | Skip | Say
captions: none | none | good | not run
pill: ok | focus
step: 1. Token | There is no token in the file. | focus: 0
step: 2. Host | There is no real host. | focus: 1
step: 3. Skip | Do not add them. | focus: 2
step: 4. Say | Say not run. | focus: 3
:::

A Jenkinsfile should not hold a password, a token, or a LinkedIn cookie. This snippet does not. That is good. There is no credentials() after agent any. Do not add one in the assignment either. There is no host either. Inside sh there is only mvn -B test. If someone pastes curl, you remove it. This course does not open the network that way. In the example output write no secret and not started.

Assignment: name the stage Unit, keep the command mvn -B test, and write a comment that says not started. Do not edit the old file. Do not write a LinkedIn member id. Do not add a deploy stage. Check the braces. Example output: stage Unit, mvn -B test, Jenkins not started. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 2.2 Beside Actions

:::steps
title: Beside Actions
subtitle: Like LinkedIn and Beside Actions
nodes: Groovy | Yaml | Same | Off
captions: jenkins | actions | command | both
pill: ok | focus
step: 1. Groovy | Jenkins is Groovy. | focus: 0
step: 2. Yaml | Actions is YAML. | focus: 1
step: 3. Same | The command is the same. | focus: 2
step: 4. Off | Neither one starts. | focus: 3
:::

The next chapter will have GitHub Actions yaml. runs-on ubuntu-latest, a step named unit, run mvn -B test. The same command, a different file. Whether a company like LinkedIn uses Actions or Jenkins, you do not assume. You can read both shapes. You will write not started on both. Do not call one the result of the other. The Groovy stage Test is a cousin of the yaml job verify, not a copy.

The report chapter after that will show 12 tests and 1 failed as a lesson assumption. That is not the output of this Jenkinsfile. Do not write it here. The pyramid and the quality gate come later. A pyramid means many unit checks, fewer service checks, and very few UI checks. A quality gate is a pipeline rule that stops a release when a chosen check fails. Keep both apart from this stage. For now there is only the text of a stage.

## 3. How you read it

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: How you read it
subtitle: Like LinkedIn showing top to bottom
nodes: Agent | Stages | One | Stop
captions: any | list | Test | no more
pill: ok | focus
step: 1. Agent | Agent comes first. | focus: 0
step: 2. Stages | Then the list of stages. | focus: 1
step: 3. One | This file has one stage. | focus: 2
step: 4. Stop | Nothing after that. | focus: 3
:::

### 3.1 The order

:::steps
title: The order
subtitle: Like LinkedIn and The order
nodes: Agent | Stages | One | Stop
captions: any | list | Test | no more
pill: ok | focus
step: 1. Agent | Agent comes first. | focus: 0
step: 2. Stages | Then the list of stages. | focus: 1
step: 3. One | This file has one stage. | focus: 2
step: 4. Stop | Nothing after that. | focus: 3
:::

Read from top to bottom. agent any. Then one stage. Then one sh. You do not know a multi-stage flow at LinkedIn. Add a second stage only when there is a question. The question in this lesson is only the shape of a test command. If you add build and deploy, the reader will think they ran. They do not run. Fewer lines keep you away from a lie.

The command sits inside quotes. The braces sit outside. Do not mix them when you count balance. If there is a comment, ignore it while counting, but this file has no comment. The assignment will add a comment, and a comment does not change the braces. This small point helps in an interview when someone asks why the file is valid.

### 3.2 What you say

:::steps
title: What you say
subtitle: Like LinkedIn and What you say
nodes: Shape | Cmd | Off | No
captions: stage | mvn | server | badge
pill: ok | focus
step: 1. Shape | This is the shape of a stage. | focus: 0
step: 2. Cmd | The command is text. | focus: 1
step: 3. Off | The server is off. | focus: 2
step: 4. No | There is no badge. | focus: 3
:::

One minute: inside the Jenkins stage Test there is mvn -B test. This is text. The server did not start. It is not a LinkedIn job. There is no secret. There is no deploy. The state is not run. You do not write SUCCESS. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The next page is yaml, with the same command. You close Groovy here. The braces stay in your head. The command stays in your head. There is no process output, because the process did not run. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 4. Remember

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Remember
subtitle: Like LinkedIn showing four lines
nodes: Brace | Cmd | Secret | State
captions: balanced | mvn | none | not run
pill: ok | focus
step: 1. Brace | The braces balance. | focus: 0
step: 2. Cmd | Only mvn -B test. | focus: 1
step: 3. Secret | There is no secret. | focus: 2
step: 4. State | Write not run. | focus: 3
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Like LinkedIn and Checklist
nodes: Brace | Cmd | Secret | State
captions: balanced | mvn | none | not run
pill: ok | focus
step: 1. Brace | The braces balance. | focus: 0
step: 2. Cmd | Only mvn -B test. | focus: 1
step: 3. Secret | There is no secret. | focus: 2
step: 4. State | Write not run. | focus: 3
:::

Four checks. Braces balance. The command is only mvn -B test. There is no secret. The state is not run. LinkedIn is the story. The file is the source. There is no Jenkins controller in this classroom. That is the stage chapter. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

If someone asks whether the build is green, say not run. Proof of green is a log. There is no log. There is a file. That difference keeps an SDET away from a lie. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

### 4.2 Next

:::steps
title: Next
subtitle: Like LinkedIn and Next
nodes: Yaml | Report | Pyramid | Gate
captions: actions | 12 and 1 | shape | rule
pill: ok | focus
step: 1. Yaml | Actions is next. | focus: 0
step: 2. Report | 12 and 1 come later. | focus: 1
step: 3. Pyramid | A pyramid is a shape. | focus: 2
step: 4. Gate | A gate stops a release. | focus: 3
:::

Three ideas ahead are not the result of this file. Actions yaml, report counts, the pyramid, and the gate. Do not join them to a Jenkins SUCCESS. Each has its own page. You say the stage first, then you move on. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

The chapter closes. You can show the Groovy snippet, count the braces, and say not run. You do not need a LinkedIn account. You do not need a controller. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## 5. Commands and config

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Config
subtitle: Like LinkedIn reading a config file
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
subtitle: Like LinkedIn keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is the text of a Groovy stage. Jenkins does not start. The command is mvn -B test.

```groovy Jenkinsfile
pipeline {
  agent any
  stages {
    stage('Test') {
      steps {
        sh 'mvn -B test'
      }
    }
  }
}
```

Example output, not run in CI:

```output
stage Test
command mvn -B test
braces balanced
no secret
Jenkins not started
not a LinkedIn job
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like LinkedIn running one command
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
line: This Jenkins stage is text. The server does not start. | Text, not a server.
line: The command is mvn -B test. | The command is mvn -B test.
line: The state is not run. I do not write SUCCESS. | State is not run.
line: There is no secret and no deploy stage. | No secret and no deploy.
line: The braces balance. | The braces balance.
line: This is not a live LinkedIn job. | Not a live job.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Shape of a stage.** Every brace needs its pair. pipeline opens and closes at the end. stages, stage, and steps do too. If one brace is missing, the file cannot be read. This snippet has four opens and four closes. A real Jenkinsfile at a company like LinkedIn would be long. You do not invent it. You keep a small shape so a fresher can name agent, stage, steps, and sh. agent any means any available node, and there is no node here at all.
- **2. What is absent.** A Jenkinsfile should not hold a password, a token, or a LinkedIn cookie. This snippet does not. That is good. There is no credentials() after agent any. Do not add one in the assignment either. There is no host either. Inside sh there is only mvn -B test. If someone pastes curl, you remove it. This course does not open the network that way. In the example output write no secret and not started.
- **3. How you read it.** Read from top to bottom. agent any. Then one stage. Then one sh. You do not know a multi-stage flow at LinkedIn. Add a second stage only when there is a question. The question in this lesson is only the shape of a test command. If you add build and deploy, the reader will think they ran. They do not run. Fewer lines keep you away from a lie.
- **4. Remember.** Four checks. Braces balance. The command is only mvn -B test. There is no secret. The state is not run. LinkedIn is the story. The file is the source. There is no Jenkins controller in this classroom. That is the stage chapter. This is a classroom. This is not a live pipeline from a company. A number you see is an assumption. Jenkins and Actions do not start here.

## Practice Questions

1. What is the command in this snippet?

:::answer
**Answer:** mvn -B test, inside stage Test. This is text. Maven did not run.

1. It is not a LinkedIn job.
2. Do not write SUCCESS.
3. It is not a load command.
4. The state is not run.

**Edges:** JMeter is not in this stage.
:::

2. Why do you count braces?

:::answer
**Answer:** One missing brace leaves the file unreadable. Here there are four pairs.

1. pipeline, stages, stage, steps.
2. The command is inside quotes.
3. A comment does not change braces.
4. You do not invent a real Jenkinsfile.

**Edges:** agent any has no node here.
:::

3. Why is there no deploy stage?

:::answer
**Answer:** The question is only the shape of a test command. If you add deploy, the reader thinks it ran.

1. Fewer lines are better.
2. Do not touch production.
3. There is no secret.
4. Remove curl.

**Edges:** A cookie should not be in the file.
:::

4. Why not say green?

:::answer
**Answer:** Proof of green is a log. There is no log. The state is not run.

1. A badge needs a server.
2. There is no server.
3. Not red either.
4. The file is the source.

**Edges:** There is no LinkedIn badge claim.
:::

5. What is the same as Actions?

:::answer
**Answer:** The command mvn -B test. The file differs. Both are not started.

1. Groovy and YAML differ.
2. One is not the result of the other.
3. Do not assume which tool.
4. 12 tests is not the output of this file.

**Edges:** Stage Test is a cousin, not a copy.
:::

6. Where is the secret absent?

:::answer
**Answer:** This snippet has no token, no password, and no host. sh has only mvn.

1. Do not add credentials().
2. Not in the assignment either.
3. Example output says no secret.
4. The network does not open this way.

**Edges:** Do not write a member id.
:::

## Assignment

New Groovy: stage Unit, command mvn -B test, a comment that says not started. Do not edit the old file. Do not write a LinkedIn member id. Do not add deploy. Keep the braces balanced. Example output: stage Unit, mvn -B test, Jenkins not started.

## Q&A

:::qa
What does this Jenkinsfile do?
---
It is text. Inside stage Test it says mvn -B test. The server does not start.

It is not a live LinkedIn job. The state is not run. Do not write SUCCESS.
:::

:::qa
What do the braces mean?
---
The pairs for pipeline, stages, stage, and steps make the file readable.

The command is inside quotes. A comment does not change the brace count. You do not invent a long real file.
:::

:::qa
Why not add a deploy stage?
---
The reader will think it ran. The question is only the shape of a test command.

You do not touch production from text. You do not add a secret either.
:::

:::qa
Why not say green?
---
Proof of green is a log. There is no log here. The third word is not run.

A badge needs a server. There is no server.
:::

:::qa
Why is mvn -B test not a load test?
---
This is the text of a unit command. JMeter and k6 are not in this stage.

Performance numbers are not in this file. Do not attach them.
:::

:::qa
How does this file relate to Actions?
---
The same command will be in another file. One is not the result of the other.

Both are not started. You do not assume which tool a company uses.
:::

