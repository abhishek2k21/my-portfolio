---
title: "Stages and when"
slug: stages
section: cicd
description: "A stage is a named phase. when decides that Deploy runs only on the main branch."
tags: ["jenkins", "stage", "when"]
code: none
template: concept
---

## Why it matters

Without stages, the log shows one long step, and a feature branch ends up running deploy too. That mixes testing and shipping in one phase. Where you'll see this in a real job: Test runs on every branch, and Deploy runs only on main, because `when` checks the branch. An interviewer often asks how a skip differs from a failure. This chapter teaches that order and that condition; Jenkins does not start an actual run here.

## Definition

A stage is a named phase of a pipeline, such as Test or Deploy, and the log and UI show the phase by that name. A `when` block inside the stage decides whether this phase runs or is skipped. A skip does not remove the stage from the file; it only means the phase did not run this time.

In a small example, the Test stage has no `when`, so unit tests run on every branch. The Deploy stage has `when { branch 'main' }`, so a feature branch skips that phase. The `echo` step is not a real deploy; it just shows where the step sits, and `when` and `steps` are separate blocks.

## How it works

### Test first, then Deploy

The order in the file is the order of the run: Test, then Deploy. Put Deploy first and the ship can happen before the test, which is the opposite of this lesson. On a demo order service the unit tests come first, then anything is sent. The stage name is the title in the log. Test and Deploy are short and clear. Do not name a second stage Test as well, or two titles look the same and you cannot tell which one failed.

Test has no `when` so tests run on every pull request, even when there is no deploy. If you bind the test to main as well, a bug hides on the feature branch until merge day. Test every branch, and ship only from main. Those two rules work together, so do not swap one for the other.

### A skip is not a failure

When the branch is not main, the Deploy stage is skipped. Skipped in the log is expected, not an error, because a feature branch should not deploy in this sample. The stage stays in the file; this run simply skipped it, and the next run on main will execute that same stage. Do not treat a skip as a delete, and do not call a skip a green pass, because the phase never ran.

`when { branch 'main' }` is declarative syntax. Jenkins compares this run's branch with `main`. On a match, `steps` run. Without a match, the stage is skipped and the rest of the pipeline can continue. The string `main` must match your default branch. Some repos use `master`. If the name differs, deploy never runs and you will think Jenkins is broken. Check the branch name first.

### when is not a git lock

`when` is a pipeline rule, not a git lock. A person can still merge to main locally and run the job if the repo allows it. The real stop is branch protection: review, and no direct push. The two layers are different. The file says that in this pipeline the deploy stage runs only on main. Who may put code on main is what git settings decide. In an interview, name both layers. Do not treat the file as the whole security answer.

If the Test stage fails, Deploy should not start, even on main. That is the pipeline default when you do not ignore a failure. That is why deploy sits after the test. Main should not ship with a broken test either. Do not write `catchError` at the start to change the result and move on. Learn the plain fail-stop first.

### Parallel comes later

Parallel means two stages run at the same time, such as unit tests and a style check. That is useful when neither one needs the other's result. Do not put Deploy in parallel with the tests, because deploy needs the test result. This sample omits parallel blocks on purpose, because a serial file is easier to read. Once you can read serial order and `when` without a mistake, you can look at parallel. That code is not shown here.

Echo is not a real deploy. It shows that the step sits in `steps`, not inside `when`. The two blocks are separate. On a feature branch the second line should not appear. No live branch check happened here. The example output is the case where the branch is main.

| | No `when` | `when { branch 'main' }` |
| --- | --- | --- |
| What it is | The phase runs on every run | The phase runs only on main |
| Syntax | Only `stage` and `steps` | `when`, then `steps` |
| When to use | Test, which every branch needs | Deploy, which a feature branch does not |
| Speed or memory | Check time on every pull request | A skip saves the deploy time |
| Common pitfall | Forgetting `when` on deploy | The wrong branch string instead of `main` |

Keep Test without `when` and put `when branch main` on Deploy, because every branch needs the check and the ship stays on main.

### The branch string and the order

After you copy the file, replace echo with a test command and a deploy command only when the agent has the tools. Match the `when` string to your default branch, and do not write a secret in the deploy command (a credential id is a topic for another chapter). If you put Deploy before Test, you lose the whole point of this file. After copying, read the order again, pick a feature branch name, and trace it: Test runs, Deploy is skipped.

A green line where Deploy was skipped can still mean the tests passed, but nothing was deployed. The log shows skipped on its own. Do not call that a pass. This file has no account id and no real token.

## Example

The file below keeps `agent any`, then Test with no `when`, then Deploy that requires branch `main`. Stage and when are under [pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/). Saving an artifact is the next chapter. Here you only have the phase and the condition.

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

Guess whether the second line appears on main.

```output
unit tests
deploy only from main
Finished: SUCCESS
```

The first line is Test. The second line is Deploy, and this example is for a run whose branch is main. On a feature branch the second line does not appear, and the stage is skipped. `Finished: SUCCESS` is the end of the sample. This page did not check a branch. A live log adds timestamps.

Try it yourself. On a feature branch, which stage runs, and which stage is skipped?

:::answer
Test runs, because it has no `when`. Deploy is skipped, because `when { branch 'main' }` does not match. A skip is not a failure. The stage stays in the file and simply does not run in this run. If Test fails, Deploy does not start even on main.
:::

## Common mistakes

- Putting Deploy before Test. The ship happens on code the tests never saw.
- Adding `when branch main` on Test as well. A bug on the feature branch breaks on merge day.
- Calling a skip a failure or a green pass. The phase never ran.
- Leaving the string `main` when the default branch is `master`. Deploy stays skipped forever.
- Treating `when` as git branch protection. It is a pipeline rule, not a lock on push.

## Summary

- **Order.** Test first, then Deploy. A failed test does not let deploy start.
- **Test.** This stage has no `when`, so it runs on every branch.
- **when.** `branch 'main'` skips Deploy on a feature branch.
- **Skip.** The stage is not removed from the file. It did not run in this run, and that is not an error.
- **Lock.** Branch protection is a separate layer. `when` is only a rule of this pipeline.

In the next chapter, Build artifacts, you will read the saved file, archive, and a fingerprint.

## Practice

1. Why is the Deploy stage skipped on a feature branch?

:::answer
Deploy has `when { branch 'main' }`. The feature branch name does not match main, so the steps do not run. The stage stays in the file. The log shows skipped, not an error. Test still runs, because it has no `when`. That is why a bug can be caught on the feature branch itself.
:::

2. If the test fails and the branch is main, why does Deploy stay closed?

:::answer
The pipeline does not move forward after a failure when you do not ignore the result. Main should not ship with a broken test either. That is why Deploy sits after Test. `when` only looks at the branch. The failure gate is separate. Both must be true: the branch is main, and Test passed.
:::

## Interview Q&A

:::qa
How do you write Test on every branch and Deploy only on main?
---
The Test stage has no when, so it runs on every branch and every pull request. The Deploy stage has when { branch 'main' }, so a feature branch skips that phase. A skip is not a failure. The stage stays in the file. If Test fails, Deploy does not start even on main, because the pipeline stops on failure.
:::

:::qa
Why are a skip and a failure different?
---
A skip means the condition did not match, so the phase did not run in this run. A failure means the phase ran and a step returned a non-zero result. Skipped in the log is not an error. Do not call it a green pass either, because nothing was deployed. A skip of Deploy on a feature branch is expected. A skip of Test is not, because that stage has no when.
:::

:::qa
Why does when branch main not lock git?
---
This is a pipeline rule. It says when the deploy stage runs. Who may push straight to main is what branch protection decides: review, and no direct push. The two layers are different. Writing when alone does not make the repo safe. In an interview, name both the pipeline rule and the git setting.
:::

:::qa
What happens with the wrong branch string?
---
If the file says main and the repo's default branch is master, Deploy is skipped every time. You will think Jenkins is broken. Check the git branch name first, then match the when string to it. Test still runs, because it has no when. The deploy echo does not appear until the names match.
:::
