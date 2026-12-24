---
title: "Jenkins agents"
slug: jenkins-agents
section: cicd
description: "The controller schedules work, the agent runs the steps, and a label picks the machine."
tags: ["jenkins", "agent", "label"]
code: none
template: concept
---

## Why it matters

A heavy compile on the controller stalls the UI under the same load, and one bad test can stop all of Jenkins. That mixes scheduling and heavy build work in one process. Where you'll see this in a real job: the build runs on an agent, and the controller only shows the job and manages the queue. An interviewer often asks how a controller, an agent, and a label differ. This chapter teaches those two roles and that tag.

## Definition

The Jenkins controller is the process that shows the UI, keeps the logs, and schedules jobs. An agent is a separate machine that actually runs the steps. A label is a tag applied when the agent is registered, and the scheduler picks one free agent among the machines that carry that tag.

A small example is `agent { label 'linux' }`, so only agents that carry the `linux` tag take the work. Jenkins does not scan the operating system to create that name; someone assigned that string to the agent. The sample echo prints `run on a linux agent`, and this page does not start an agent.

## How it works

### Why the two roles stay apart

The controller holds the job definition, the build history, and the UI. The agent holds the workspace where the code is checked out and the command runs. The split exists so a heavy test does not kill the controller. The UI stays separate, so people are not stuck waiting on a slow pipeline button. On a demo order service the compile runs on the agent. The controller only says which job is next.

Older docs used another name for the controller, but the word today is controller, and the machine that does the work is the agent. Use those words in an interview: one schedules jobs, and the other runs the steps. Do not treat them as one machine, even when a practice setup puts both on one laptop. Even then, the two roles stay separate.

### Do not build on the controller

`agent any` can still place work on the controller when no agent is registered. That habit is a bad one. Keep compile, tests, and package on an agent. Let the controller only orchestrate. On a busy controller the page itself opens slowly, because the CPU fight is between the build and the UI in one process. Echo is a small load, so the sample is safe. As soon as `sh` runs a test, the CPU belongs on the agent.

The fix for a busy agent is another agent, not a build on the controller. Writing a label in the file prepares for that. Gradle does not start here, and if a real run sticks on waiting for an agent, no agent with that label is free. Check the queue instead of moving the command onto the controller.

### A label is a tag, not a scan

`label 'linux'` means only the agents registered with the `linux` label. Jenkins does not scan the disk and invent this name from the operating system. A wrong label can send the job to a machine that has no JDK. More than one agent can share the same label. The scheduler picks one free agent among them. One broken machine does not stop the whole team when the pool has another machine.

Write a hostname in the file only when one specific machine is truly required. For daily tests, a label gives you a pool. A label is a routing tag, not a secret; security comes from credentials and branch protection. Here the label only says that the test runs on a linux agent, and there is no password in the file.

### any is fine only when the tools match

`agent any` is fine when every agent has the same tools. As soon as one agent has JDK 21 and another has nothing, `any` can pick the wrong machine. A label closes that maze. For a demo order service, `linux` is a clear filter. The same string must appear in both places: the agent registration and the Jenkinsfile. A new name only in the file is not enough when the agent still has the old label.

The agent needs git so the repo can be checked out, a JDK so Java can compile, and a build tool so tests can run. The sample file does not install those tools. That is machine preparation. If your laptop has everything and the agent does not, a local green run is false comfort. The pipeline trusts the machine the label selected.

| | `agent any` | `label 'linux'` |
| --- | --- | --- |
| What it is | Any free agent | Only machines with that tag |
| Syntax | `agent any` | `agent { label 'linux' }` |
| When to use | When every agent has the same tools | When the tool lives on one pool |
| Speed or memory | Fast to schedule, risk of the wrong machine | Choice inside the pool, controller stays free |
| Common pitfall | A missing JDK turns the stage red | The label string does not match the agent |

When the tools differ, pick a label, because `any` can also choose the agent that does not have the test command.

### The sample does not start an agent

The example output is only the echo line. This page did not provision a node and did not register a label. Read the file and see that the agent block sits outside stages, not inside a stage: the machine is chosen first, then the work starts. Reverse that and the shape breaks. Notice the nesting levels: `pipeline`, `agent`, `stage`, and `steps`. The label is a string in single quotes, not a brace.

If your team's label is not `linux`, change the name, such as `jdk21`, but first learn that a label is an agreement. Later, replace echo with a real test command. On that day, check that the agent has a JDK and a build tool. This file has no account id and no real secret.

## Example

The file below shows the agent block. `label 'linux'` sits inside the pipeline, before stages. The Test stage runs one echo. The agent section of [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/) is the reference. `when` is the topic of the next chapter. Here the only choice is the machine.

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

Guess which label appears in the message.

```output
run on a linux agent
Finished: SUCCESS
```

The echo line shows the step that would run on the agent. `Finished: SUCCESS` is the end of the sample. A live run adds a node name and timestamps. Waiting for an agent means no free agent carried that label. This page did not perform that wait.

Try it yourself. When one agent has a JDK and another does not, do you choose `agent any` or `label 'linux'`?

:::answer
Choose the label. `any` may give the work to any free agent, so the machine without a JDK can still run the test. `linux` takes only the agents that registered that tag. The tag is not a scan of the operating system. The same string must appear in both places.
:::

## Common mistakes

- Running a heavy compile on the controller. The UI stalls on that same CPU.
- Treating a label as an automatic scan of the operating system. It is only a registered tag.
- Leaving `agent any` when the agents do not share tools. The wrong machine turns the stage red.
- Writing a new label in the file and leaving the old one on the agent. The job keeps waiting.
- Moving a busy agent's work onto the controller. You need another agent, not the controller.

## Summary

- **Controller.** The UI, the history, and the schedule stay here. A heavy build does not.
- **Agent.** The workspace and the commands run on this machine.
- **Label.** It is a registered tag, not a disk scan. One free agent comes from the pool.
- **any.** It is safe only when every agent has the same tools.
- **Tools.** Git, a JDK, and the test command must be on the agent. A green laptop is not enough.

In the next chapter, Stages and when, you will read stage order and `when` on a branch.

## Practice

1. Why is the work of a controller different from the work of an agent?

:::answer
The controller shows the UI and schedules jobs. The agent checks out the repo and runs commands in the workspace. A heavy test on the controller stalls the UI in the same load, and one bad test can stop the whole process. That is why compile, test, and package stay on the agent. The controller only orchestrates.
:::

2. How does `label 'linux'` match?

:::answer
The scheduler looks at agents that were given the string `linux` at registration. This is not a magic scan of the operating system. A wrong string can send the job to a machine with no JDK, or leave it waiting. The agent and the Jenkinsfile must carry the same string. More than one agent can share the same label.
:::

## Interview Q&A

:::qa
How would you explain a controller and an agent in an interview?
---
The controller schedules jobs, shows the UI, and keeps the logs. The agent is the machine that runs the steps, from checkout through the test. A heavy compile does not belong on the controller, because the UI stalls on that same CPU. The fix for a busy agent is another agent, not a build shifted onto the controller. The sample echo does not load the controller.
:::

:::qa
Why is a label not a scan of the operating system?
---
`label 'linux'` is a string applied when the agent is registered. Jenkins does not read the disk and invent this name. A wrong tag sends the job to a machine that does not have the JDK it needs. Several agents can share one label, and the scheduler picks one free agent among them. Write a hostname only when one specific machine is truly required.
:::

:::qa
When does agent any go wrong?
---
any is fine when every agent has the same git, JDK, and test command. As soon as the tools differ, any can pick the machine without a JDK and the stage goes red. A label closes that choice. The string in the file and the tag registered on the agent must match. A new name only in the Jenkinsfile is not enough.
:::

:::qa
Did the sample start an agent?
---
No. The example output shows only the echo line and Finished SUCCESS. This page did not provision a node and did not register a label. A live run adds a node name and timestamps. Waiting for an agent means no free agent carried that label. The echo can still be correct. The queue belongs to the agent, not to the message in the file.
:::
