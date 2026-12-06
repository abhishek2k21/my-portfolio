---
title: Deployments
slug: deployments
section: cicd
code: none
description: "Deploy sends the artifact that already passed tests, only from main, and the secret stays out of the file."
tags: [deploy, jenkins, credentials, input]
---

## Introduction

Deploy is the step that places a tested artifact where a user can reach it. In this file that step runs only on the main branch, and input asks a person to say yes. The artifact should already exist. The deploy stage does not compile again. Point at one line in the file and say what job that line has, then do the same for the next line.

The environment block binds DEMO_TOKEN from credentials('demo-token-id'). demo-token-id is a placeholder id, not a real secret. The value stays in the Jenkins credential store and is not written in the file. This page did not pause for input and did not deploy anything. The syntax sits under environment and input on [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/). Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## 1. Ship the file you tested

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Ship the file you tested
subtitle: Like Ola showing the same artifact
nodes: Tested | Saved | Ship
captions: tested | saved | ship
pill: ok | focus
step: 1. Tested | The tested build already happened. | focus: 0
step: 2. Saved | The saved artifact is that file. | focus: 1
step: 3. Ship | Ship sends that same file. | focus: 2
:::

### 1.1 No second compile

:::steps
title: No second compile
subtitle: Like Ola and No second compile
nodes: Tested | Saved | Ship
captions: tested | saved | ship
pill: ok | focus
step: 1. Tested | The tested build already happened. | focus: 0
step: 2. Saved | The saved artifact is that file. | focus: 1
step: 3. Ship | Ship sends that same file. | focus: 2
:::

The deploy command should pick up the file from the earlier stage, not build again. The echo in the sample stops at saying the artifact from the earlier stage will be deployed. A real download step is not here, because Jenkins does not start. The rule is still the same. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

If a new compile runs on the deploy machine, the bytes the tests saw are not the bytes you ship. In a demo order service, one app file should serve both the test and the ship. The moment you build a second file, you are hiding a different release. If a step can fail, write down that the next step does nothing until that failure is fixed.

### 1.2 Only main

:::steps
title: Only main
subtitle: Like Ola and Only main
nodes: Branch | When | Stage
captions: branch | when | stage
pill: ok | focus
step: 1. Branch | The branch name arrives. | focus: 0
step: 2. When | When matches main. | focus: 1
step: 3. Stage | Only then does the stage run steps. | focus: 2
:::

when { branch 'main' } keeps the deploy stage off a feature branch. That is a pipeline rule. Git branch protection is still separate, or someone can push straight to main if the repo allows it. Mention both layers. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

If the branch string is wrong, the stage is always skipped and it looks like deploy is broken. Match the name first. The sample assumes main. If your default branch differs, change the string. That is not a secret. A green line with a skipped check is not a success, so name the check that must actually run.

## 2. A person says yes

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: A person says yes
subtitle: Like Ola showing one input step
nodes: Ask | Wait | Go
captions: ask | wait | go
pill: ok | focus
step: 1. Ask | Ask is the question to a person. | focus: 0
step: 2. Wait | Wait means the pipeline pauses. | focus: 1
step: 3. Go | Go comes after yes. | focus: 2
:::

### 2.1 input pauses

:::steps
title: input pauses
subtitle: Like Ola and input pauses
nodes: Ask | Wait | Go
captions: ask | wait | go
pill: ok | focus
step: 1. Ask | Ask is the question to a person. | focus: 0
step: 2. Wait | Wait means the pipeline pauses. | focus: 1
step: 3. Go | Go comes after yes. | focus: 2
:::

input message pauses the pipeline until a person proceeds. That is the Continuous Delivery click: the artifact is ready, but the deploy is not automatic. The sample message is about a demo environment, not a live city. When you retell this to a friend, use the demo order service and do not invent a private company story.

This page did not wait. The example output shows the input as an example line. On live Jenkins the pipeline would show paused. Without a timeout that wait can last a long time, so think about a timeout later. The idea is enough for now. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

### 2.2 Who may click

:::steps
title: Who may click
subtitle: Like Ola and Who may click
nodes: Person | Role | Log
captions: person | role | log
pill: ok | focus
step: 1. Person | A person presses the button. | focus: 0
step: 2. Role | The role is a Jenkins permission. | focus: 1
step: 3. Log | The decision stays in the log. | focus: 2
:::

Whoever answers the input should have their name in the log so you know who said yes. The sample does not set a submitter. In your team, give permission only to a deploy role, not to every login. That is Jenkins security. One line in the file does not finish it. Point at one line in the file and say what job that line has, then do the same for the next line.

Do not put input on a pull request. That wait blocks authors, and deploy-like work should not happen on a pull request anyway. Input sits only in the deploy stage on main. A feature branch never reaches that stage in this file. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## 3. The token stays outside

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: The token stays outside
subtitle: Like Ola showing a credential id
nodes: Id | Store | Env
captions: id | store | env
pill: ok | focus
step: 1. Id | The id is in the file. | focus: 0
step: 2. Store | The store holds the value. | focus: 1
step: 3. Env | The env var appears at run time. | focus: 2
:::

### 3.1 Id versus value

:::steps
title: Id versus value
subtitle: Like Ola and Id versus value
nodes: Id | Store | Env
captions: id | store | env
pill: ok | focus
step: 1. Id | The id is in the file. | focus: 0
step: 2. Store | The store holds the value. | focus: 1
step: 3. Env | The env var appears at run time. | focus: 2
:::

credentials('demo-token-id') looks up a secret text or a username and password in the store and binds it to DEMO_TOKEN. Only the id is in the file. If you write a real token in place of the id, it enters git history. When you replace the placeholder, write a new id, not the value. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

Do not echo DEMO_TOKEN. The log is visible to the team. Masking sometimes misses a case. Let the command use the env var. Do not let it print the env var. The echo in the sample does not touch the token. If a step can fail, write down that the next step does nothing until that failure is fixed.

### 3.2 Placeholder only

:::steps
title: Placeholder only
subtitle: Like Ola and Placeholder only
nodes: Demo | Real | Never
captions: demo | real | never
pill: ok | focus
step: 1. Demo | The demo id is fake. | focus: 0
step: 2. Real | You create the real id. | focus: 1
step: 3. Never | Never commit the value. | focus: 2
:::

demo-token-id is not a real id from an account. It is a name for learning. The id you create in your own Jenkins will be different. This chapter has no cloud account, no city, and no live trip. It is only the shape of the file. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

If you copy the sample and run it at once, you will see credential not found, because that id is not in the store. That error is expected. Create the id in the store first, then write that same id in the file. Do not reverse the order, and do not send the value in chat. A green line with a skipped check is not a success, so name the check that must actually run.

## 4. Read the deploy file

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the deploy file
subtitle: Like Ola showing a deploy stage
nodes: Env | When | Input
captions: env | when | input
pill: ok | focus
step: 1. Env | Env binds the token id. | focus: 0
step: 2. When | When requires branch main. | focus: 1
step: 3. Input | Input asks for yes. | focus: 2
:::

### 4.1 Top to bottom

:::steps
title: Top to bottom
subtitle: Like Ola and Top to bottom
nodes: Env | When | Input
captions: env | when | input
pill: ok | focus
step: 1. Env | Env binds the token id. | focus: 0
step: 2. When | When requires branch main. | focus: 1
step: 3. Input | Input asks for yes. | focus: 2
:::

Read the file: agent any, environment with credentials, then the Deploy stage, when branch main, the input message, then echo. Echo is the deploy placeholder. Input sits inside steps, not inside when. Those are different blocks. Count the braces. When you retell this to a friend, use the demo order service and do not invent a private company story.

The example output shows the input line and the deploy line, then Finished SUCCESS. That is a reading sample of the main branch after yes. This page showed no button and injected no token. A live run shows a pause until someone proceeds. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

### 4.2 Later changes

:::steps
title: Later changes
subtitle: Like Ola and Later changes
nodes: Id | Command | Timeout
captions: id | command | timeout
pill: ok | focus
step: 1. Id | The id becomes your store id. | focus: 0
step: 2. Command | The command becomes a real deploy. | focus: 1
step: 3. Timeout | Think about a timeout later. | focus: 2
:::

Later, replace echo with the command that takes the archived file to a demo environment. Let the command read DEMO_TOKEN from the environment. Do not add a new compile to the file. Remove when and input for an automatic deploy only after rollback is clear. Point at one line in the file and say what job that line has, then do the same for the next line.

A timeout is useful because input without a limit can hold a pipeline for days. At the start, keep the message clear. First understand who will say yes and which file will go. Then choose a timeout number. That number will be your decision, not a live metric. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

## 5. Commands and config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Like Ola reading a config file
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
subtitle: Like Ola keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Jenkins deploy stage is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent any
    environment {
        DEMO_TOKEN = credentials('demo-token-id')
    }
    stages {
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                input message: 'Deploy the tested artifact to the demo environment?'
                echo 'deploy the artifact from the earlier stage'
            }
        }
    }
}
```

Example output, not run in CI:

```output
Deploy the tested artifact to the demo environment?
deploy the artifact from the earlier stage
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Ola running one command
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
line: Deploy the artifact the tests already saw. | Use this as the release rule.
line: The deploy stage runs only on main. | Use this for the when block.
line: Input pauses until a person says yes. | Use this for the click.
line: demo-token-id is a placeholder, not a secret value. | Use this before someone pastes a token.
line: Do not echo the token. | Use this when the log comes up.
line: This page did not deploy anything. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Ship the file you tested.** The deploy command should pick up the file from the earlier stage, not build again. The echo in the sample stops at saying the artifact from the earlier stage will be deployed. A real download step is not here, because Jenkins does not start. The rule is still the same. Say the step names out loud once, from the first step to the last, before you look at the sample file again.
- **2. A person says yes.** input message pauses the pipeline until a person proceeds. That is the Continuous Delivery click: the artifact is ready, but the deploy is not automatic. The sample message is about a demo environment, not a live city. When you retell this to a friend, use the demo order service and do not invent a private company story.
- **3. The token stays outside.** credentials('demo-token-id') looks up a secret text or a username and password in the store and binds it to DEMO_TOKEN. Only the id is in the file. If you write a real token in place of the id, it enters git history. When you replace the placeholder, write a new id, not the value. Say the step names out loud once, from the first step to the last, before you look at the sample file again.
- **4. Read the deploy file.** Read the file: agent any, environment with credentials, then the Deploy stage, when branch main, the input message, then echo. Echo is the deploy placeholder. Input sits inside steps, not inside when. Those are different blocks. Count the braces. When you retell this to a friend, use the demo order service and do not invent a private company story.

## Practice Questions

1. Why does the deploy stage not compile again?

:::answer
**Answer:** Because the shipped bytes should be the tested bytes.

1. Use the earlier artifact.
2. A second file is a different release.
3. Echo here is a placeholder.

**Edges:** A gradle build on the production machine is not a deploy.
:::

2. What does the input step do?

:::answer
**Answer:** It pauses the pipeline until a person says yes.

1. This is the delivery click.
2. This page did not wait.
3. Do not put input on a pull request.

**Edges:** Without a timeout the wait can be long.
:::

3. What is demo-token-id not?

:::answer
**Answer:** It is not a real secret or a real account id.

1. Only the id is in the file.
2. The value stays in the store.
3. Do not echo the token.

**Edges:** Credential not found is expected until you create the id in the store.
:::

4. Why is when branch main not a git lock?

:::answer
**Answer:** It only tells the pipeline when the stage runs.

1. Git protection is separate.
2. Blocking a direct push is git's job.
3. Mention both layers.

**Edges:** A wrong branch string makes the stage always skip.
:::

5. Why do you not look for DEMO_TOKEN in the log?

:::answer
**Answer:** Because printing it is a leak, and masking is not perfect.

1. Let the command use the env.
2. The sample echo does not touch the token.
3. Do not send the value in chat.

**Edges:** Do not print a secret and trust masking.
:::

6. Which moment is the example output?

:::answer
**Answer:** A reading sample of main after yes.

1. There is no live pause here.
2. No token was injected.
3. Finished SUCCESS is an example.

**Edges:** On a feature branch this stage should be skipped.
:::

## Assignment

On paper, write a deploy stage: when branch main, one input message, and an echo that says the earlier artifact will go. In environment, write credentials with a placeholder id, not a value. Under it, write who will say yes and why the file will not compile again. Do not choose a live number for a timeout. Only write that a limit should be added later.

## Q&A

:::qa
Why do you keep deploy after the test?
---
Because the file that ships should be the file the tests saw. If the deploy stage compiles again, the bytes can change and you will treat the wrong release as tested.

The sample echo states that rule and does not download anything. Jenkins does not start here. The rule comes from the order in the file, not from a live trip at a company.
:::

:::qa
What is the difference between input and an automatic deploy?
---
input pauses the pipeline and takes a yes from a person. That is the Continuous Delivery click. An automatic deploy removes that click, which is closer to Continuous Deployment, and it is fine only when rollback is clear.

This page did not pause. The example line is for reading. A live run shows a button. Do not put input on a pull request, or authors get stuck.
:::

:::qa
Why are a credential id and a value different?
---
An id can stay in the file because it is a name. The value stays in the store and becomes an env var at run time. Writing the value in the Jenkinsfile puts a secret in git history.

demo-token-id is a placeholder. You will create the real id in the store. Do not echo DEMO_TOKEN. Credential not found appears when the id is not in the store, and that is expected.
:::

:::qa
Why do you still need branch protection besides this file?
---
when only says the deploy stage runs on main. It does not stop who may commit on main. That is a git setting: review, and no direct push.

A wrong branch name keeps the stage skipped. Match the string first. The sample assumes main. One when block is not the whole security answer.
:::

:::qa
Why is there no timeout number yet?
---
Because no live queue time is measured here. A timeout will be your decision once you know how long a wait is acceptable. For now it is enough to know that input without a limit can wait for days.

First make the message, the file, and the role clear. Then choose a limit. Do not treat a sample number as a production SLO. Nothing here measured an SLO.
:::

:::qa
What does the example Finished SUCCESS not mean?
---
It does not mean a deploy reached an environment. It means the order was written for reading: the input line, then the echo line. No token was injected and no button was shown.

A live run on main will show a pause. On a feature branch the stage will skip. Do not match both of those to this example. The example is only the main case after yes.
:::

