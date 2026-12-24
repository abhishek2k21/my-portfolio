---
title: "The Jenkinsfile"
slug: jenkinsfile
section: cicd
description: "A declarative Jenkinsfile keeps the pipeline in the repo: agent, stages, steps, and post."
tags: ["jenkins", "jenkinsfile", "pipeline"]
code: none
template: concept
---

## Why it matters

If the job config lives only in the Jenkins UI, a pull request does not show the command, and two weeks later nobody can say which step ran. You end up changing the pipeline without a review. Where you'll see this in a real job: what runs is the Jenkinsfile in the repo, travelling with the change. An interviewer often asks about the declarative pipeline block, what a stage does, and why `post always` is used. This chapter teaches you how to read that file.

## Definition

A Jenkinsfile is the text file that keeps the pipeline in the repo as code. In the declarative form, the outer block is `pipeline`, and inside it the places for `agent`, `stages`, and `post` are fixed. A stage is a named phase, and a step is a single action inside that phase.

In a small example, the Build stage prints one message with `echo`, the Test stage prints a second message, and `post always` prints a finished line after every run. The `echo` step does not compile anything; it just shows where a step sits. Scripted Groovy is a more advanced shape for later, so your first file should stay declarative.

## How it works

### Why the file lives in the repo

A job config hidden in the UI does not show a diff in a pull request. People forget which command is running, because a click history is not git history. The Jenkinsfile is reviewed with the same commit. The line that changed is the line you see. This works because the pipeline is code, not a note in a private notebook.

On a demo order service the file sits at the repo root with the name `Jenkinsfile`. Jenkins looks for that name when the job uses pipeline from SCM. If you rename it, the job needs the new path. Keep the standard name at first so the shape stays clear. This page did not start a controller.

A secret does not belong in this file. A credential id is a topic for the later deploy chapter. Here there is only echo and no token, and there is no account id, real bucket, or live number. Still, the braces have to balance, or Jenkins cannot read the file.

### Declarative keeps the places fixed

In a declarative pipeline you know where `agent` is written, where a `stage` goes, and where `post` goes. That fixed map lets a beginner read the file at once. A scripted pipeline is full Groovy. It is powerful, but you choose the places yourself, so a review has to hunt for a hidden agent.

`agent any` means the scheduler may give the work to any free agent. That is fine at the start because the machine choice does not weigh the file down. The limit is that the agent must have the tool the step needs. A linux label is the topic of the next chapter. For now, do not hide `any` inside a stage. The agent block stays directly inside `pipeline`.

Keep your first file declarative until Build and Test look straightforward. Save the scripted form for later, when the fixed structure actually gets in the way of a step.

### A stage is a name, a step is the work

`stage('Build')` and `stage('Test')` matter because the log and the UI show the phase by that name. Two weeks later `step1` or `mystery` tells nobody what the phase did. Keep the name short and tie it to the work. Do not give two stages the same name, or the log will not show which phase failed.

Inside every stage there is a `steps` block. One step is one action. In the sample, `echo` prints a message. `sh` runs a shell command on the agent, but that command is not here, because this page does not start Gradle. When `sh` arrives, the command runs on the agent, not as a comment on your laptop. Green on a laptop does not make the agent green.

Read `echo` as a placeholder. In your repo, replace it with a test command that exits non-zero on failure. Until the braces and the order are clear, do not add a large command. The file has to be structurally sound first.

### post always runs after every run

The `post` block comes after `stages`. A step inside `always` still runs when Build or Test fails. That is why a finished message sits here. The idea of cleanup sits here too, because a middle step can be skipped on failure. If the workspace leaves old files behind, the next run can treat them as fresh tests. The sample has no delete command, only a finished echo.

`success` runs only on a green run, and `failure` runs only on a red run. If you put a victory message in `always`, a failed build looks like a win too. When the message should differ based on the outcome, use `success` or `failure` instead of `always`. Start by writing the message form of `always`, and add a delete step only when leftover workspace files start causing false test results.

| | Declarative | Scripted |
| --- | --- | --- |
| What it is | Fixed places for agent, stages, and post | Full Groovy, you choose the shape |
| Syntax | `pipeline { agent any stages post }` | `node` and free Groovy |
| When to use | The first file, when review should be direct | When the fixed shape blocks one step |
| Speed or memory | The same agent, faster to read | The same run, a longer review |
| Common pitfall | One missing brace breaks the whole file | A beginner gets lost in the script |

Choose declarative for the first file, because the places are fixed and the pull request diff is easy to read.

### Count braces without starting Jenkins

In the Groovy file every `{` needs a `}`, and parentheses need to match too. This site does not start a Jenkins controller. It can read the file as text and check that the braces balance. You can count them too: `pipeline`, `stages`, two `stage` blocks, two `steps` blocks, `post`, and `always`. Text inside single quotes is not part of the brace count, such as `echo 'compile the demo app'`. The quote still has to close.

Balanced braces do not mean the tools are installed on the agent. The file has to be structurally sound first, because one missing brace breaks the whole file even when the logic is right. When you copy it, make sure every opening brace has its closing partner.

## Example

The file below is a small declarative pipeline. The outer block is `pipeline`, then `agent any`, then two stages, then `post always`. The syntax page is [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/). A label comes in the next chapter. Here any free machine may run the work.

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

Guess whether the finished line comes after the stages or before them.

```output
compile the demo app
run unit tests
pipeline finished
Finished: SUCCESS
```

The first line is Build, the second is Test, and the third is `always`. `Finished: SUCCESS` is an end marker for the sample, not the full log of a live controller. A live log adds timestamps and a node name. Match the order. If Test appears first, the file is wrong. This page did not provision an agent.

Try it yourself. Why does `post always` run on a red run, and why does `success` not?

:::answer
`always` runs after every run, whether a stage passed or failed, so cleanup or a finished message stays here. `success` runs only on a green run. A victory message in `always` makes a failed build look like a win.
:::

## Common mistakes

- Keeping the pipeline only in UI clicks. A pull request does not show the diff of that command.
- Naming a stage `step1`. Two weeks later the log does not say what the work was.
- Treating `echo` as a real compile. The sample only prints a message.
- Putting a victory mail in `always`. A red run looks like a win too.
- Leaving one brace open. The idea can be right and the file still cannot be read.

## Summary

- **Repo.** The Jenkinsfile puts the pipeline in review with the same change.
- **Declarative.** The places for `agent`, `stages`, and `post` are fixed.
- **Stage.** The name shows the phase. A step is one action inside it, such as `echo`.
- **Post.** `always` runs after both green and red. `success` runs only on green.
- **Braces.** Every open needs a close. Balance does not mean the tools are installed.

In the next chapter, Jenkins agents, you will read the controller, the agent, and a label.

## Practice

1. What are the three blocks inside a declarative Jenkinsfile?

:::answer
Inside `pipeline` you have `agent`, `stages`, and `post`. `agent any` may give the work to any free agent. Inside `stages`, each stage has a name and `steps`. `post` comes at the end. A scripted pipeline does not keep these places fixed, so the first file stays declarative.
:::

2. Why are `post always` and `post success` different?

:::answer
`always` runs after every run, red or green. `success` runs only on green. If you put a victory message in `always`, a failed build looks like a win too. Work such as cleanup belongs in `always`, because a middle step can be skipped on failure. The sample has only a finished echo.
:::

## Interview Q&A

:::qa
Why do you keep a Jenkinsfile in the repo?
---
The pipeline is reviewed with the change. A job config hidden in the UI does not show up in a pull request, so people forget which command is running. In a declarative file the places for agent, stages, and post are fixed. A beginner can read that shape. Scripted Groovy comes when the fixed shape is no longer enough.
:::

:::qa
What is the difference between a stage and a step?
---
A stage is a named phase that shows up in the log, such as Build or Test. A step is one action inside that phase, such as echo or, later, sh. If the name is step1, nobody recognizes the phase two weeks later. The name should say the work. Echo in the sample does not compile. It is only a message, so you can see where a step sits.
:::

:::qa
What does agent any mean, and what is the limit?
---
agent any means the scheduler may give the work to any free agent. The shape stays clear at the start, so any is fine. The limit is that the agent must have the tool the step needs. Green on a laptop does not make the agent green. A linux label is the topic of the next chapter. For now, do not hide any inside a stage.
:::

:::qa
How can braces be checked without starting Jenkins?
---
This site does not start a controller. It reads the file as text and checks the balance of `{` `}` `(` `)` and `[` `]`. Text inside quotes stays out of that count. Balanced braces do not mean a JDK or a build tool is installed on the agent. The file has to be structurally sound first. The tools are a later question.
:::
