---
title: "Build artifacts"
slug: artifacts
section: cicd
code: none
description: "An artifact is the saved file a later step or a person uses without building again."
tags: [artifact, jenkins, archive, fingerprint]
---

## Introduction

An artifact is a file the pipeline creates and saves so a later step, or a person, can download those same bytes. A jar, a zip, or a test report can be an artifact. It is not the source code. Source stays in git. The artifact is the product of that build. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

In the sample, sh creates a small text file build/app.txt, then archiveArtifacts saves that path and sets fingerprint to true. A fingerprint is a checksum Jenkins records so you can tell which build produced the file. Jenkins does not start here. The path is a placeholder, not a real payment file. Point at one line in the file and say what job that line has, then do the same for the next line.

## 1. What you save

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: What you save
subtitle: Like PhonePe showing one saved file
nodes: Build | File | Save
captions: build | file | save
pill: ok | focus
step: 1. Build | The build creates the file. | focus: 0
step: 2. File | The file is bytes. | focus: 1
step: 3. Save | Save means archive. | focus: 2
:::

### 1.1 Bytes, not a folder story

:::steps
title: Bytes, not a folder story
subtitle: Like PhonePe and Bytes, not a folder story
nodes: Build | File | Save
captions: build | file | save
pill: ok | focus
step: 1. Build | The build creates the file. | focus: 0
step: 2. File | The file is bytes. | focus: 1
step: 3. Save | Save means archive. | focus: 2
:::

The log does not prove you finished the work. The saved file does. If the pipeline ends with no jar, zip, or report archived, the next stage has nothing to keep. In a demo order service, think of app.txt as the receipt that will go forward. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

Do not call the source code an artifact. Source keeps changing, and git is its home. An artifact is tied to a build number. Two builds can produce two different files even with the same git sha, if a tool version changed in between. Tie the file to the build. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

### 1.2 Build once

:::steps
title: Build once
subtitle: Like PhonePe and Build once
nodes: Once | Same | Deploy
captions: once | same | deploy
pill: ok | focus
step: 1. Once | Once means you do not compile again. | focus: 0
step: 2. Same | The same bytes get deployed. | focus: 1
step: 3. Deploy | Deploy can happen on another machine. | focus: 2
:::

The right habit is: build once, save the artifact, and let deploy use that same file. Do not compile again on the production machine. A second compile can make the tested file and the shipped file differ, and you will believe the tests saw this file. If a step can fail, write down that the next step does nothing until that failure is fixed.

The text file in the sample is not a real jar. It shows the pattern: create the file, then archive it. In your repo the path might look like build/libs/*.jar. Until the pattern matches at least one file, the archive step should fail, not succeed in silence. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## 2. archiveArtifacts

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: archiveArtifacts
subtitle: Like PhonePe showing an archive step
nodes: Path | Match | Fail
captions: path | match | fail
pill: ok | focus
step: 1. Path | The path is a pattern. | focus: 0
step: 2. Match | Match looks for a file. | focus: 1
step: 3. Fail | Fail when nothing is found. | focus: 2
:::

### 2.1 The path pattern

:::steps
title: The path pattern
subtitle: Like PhonePe and The path pattern
nodes: Path | Match | Fail
captions: path | match | fail
pill: ok | focus
step: 1. Path | The path is a pattern. | focus: 0
step: 2. Match | Match looks for a file. | focus: 1
step: 3. Fail | Fail when nothing is found. | focus: 2
:::

archiveArtifacts artifacts: 'build/app.txt' tells Jenkins to archive that relative path. The path has to be inside the workspace. If you write the wrong folder, the step finds no file. The default is that no match fails the build, which is a useful gate. A green line with a skipped check is not a success, so name the check that must actually run.

sh 'mkdir -p build && echo demo > build/app.txt' creates the directory first and then writes one line. Those are demo bytes, not customer data. Archive comes after echo so the file exists. The reverse order would leave archive with nothing. When you retell this to a friend, use the demo order service and do not invent a private company story.

### 2.2 fingerprint

:::steps
title: fingerprint
subtitle: Like PhonePe and fingerprint
nodes: File | Hash | Build
captions: file | hash | build
pill: ok | focus
step: 1. File | The file is saved. | focus: 0
step: 2. Hash | The hash is the checksum. | focus: 1
step: 3. Build | It links to the build number. | focus: 2
:::

fingerprint: true tells Jenkins to record a checksum of the file. Later you can see which build those bytes came from. It is not a magic deploy. It is identity. You can archive without a fingerprint, but tracking gets harder. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

Do not treat the checksum as a secret. It is a hash of the file contents, not a password. The sample file contains only the word demo. The hash of your real jar can also show up in a public build log. Do not hide a secret in that hash. A secret should not be in the file at all. Point at one line in the file and say what job that line has, then do the same for the next line.

## 3. What not to archive

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: What not to archive
subtitle: Like PhonePe showing the wrong file
nodes: Jar | Secret | Log
captions: jar | secret | log
pill: ok | focus
step: 1. Jar | A jar can be archived. | focus: 0
step: 2. Secret | Do not archive a secret. | focus: 1
step: 3. Log | A log is a different thing. | focus: 2
:::

### 3.1 Secrets and junk

:::steps
title: Secrets and junk
subtitle: Like PhonePe and Secrets and junk
nodes: Jar | Secret | Log
captions: jar | secret | log
pill: ok | focus
step: 1. Jar | A jar can be archived. | focus: 0
step: 2. Secret | Do not archive a secret. | focus: 1
step: 3. Log | A log is a different thing. | focus: 2
:::

Do not put a password file, a key, or a customer export in the artifact. A team can often download the archive. Whatever the pattern matches gets saved. Keep the pattern small: one jar or one report. Do not archive an entire home directory. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.

Keeping a test report as an artifact is useful because detail gets lost in a scrolling log. A report can still contain sensitive data if a test printed it. First stop tests from printing secrets, then archive the report. Say the step names out loud once, from the first step to the last, before you look at the sample file again.

### 3.2 Do not rebuild to deploy

:::steps
title: Do not rebuild to deploy
subtitle: Like PhonePe and Do not rebuild to deploy
nodes: Tested | Saved | Shipped
captions: tested | saved | shipped
pill: ok | focus
step: 1. Tested | Tested means that build. | focus: 0
step: 2. Saved | Saved means the artifact file. | focus: 1
step: 3. Shipped | Shipped means those same bytes. | focus: 2
:::

The deploy stage should not run sh './gradlew build' again. It should take the archived file from the earlier stage. Otherwise you ship a file the tests never saw. The rule is simple, and it stops a lot of release bugs. If a step can fail, write down that the next step does nothing until that failure is fixed.

If the artifact is huge, storage is a separate question. Do not ignore it, but choose the right file first. The sample app.txt is small so the idea shows. A real jar will be larger. The pattern should bring only the file you mean to deploy, not the sources. Keep this picture free of real passwords, real bucket names, and any number copied from a live account.

## 4. Read the sample

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Read the sample
subtitle: Like PhonePe showing a file that archives
nodes: Make | Archive | Mark
captions: make | archive | mark
pill: ok | focus
step: 1. Make | Make creates the file. | focus: 0
step: 2. Archive | Archive saves the path. | focus: 1
step: 3. Mark | Mark is the fingerprint. | focus: 2
:::

### 4.1 Two lines inside steps

:::steps
title: Two lines inside steps
subtitle: Like PhonePe and Two lines inside steps
nodes: Make | Archive | Mark
captions: make | archive | mark
pill: ok | focus
step: 1. Make | Make creates the file. | focus: 0
step: 2. Archive | Archive saves the path. | focus: 1
step: 3. Mark | Mark is the fingerprint. | focus: 2
:::

The stage name is Package. In steps, the first line creates the file and the second archives it. Both sit in one stage so another stage does not delete the file in between. While you read, find the path build/app.txt in both lines. They should match. A green line with a skipped check is not a success, so name the check that must actually run.

The example output shows Archived build/app.txt and a fingerprint line, then Finished SUCCESS. That is a reading sample. This page did not run the shell command on an agent. When you run it yourself, the workspace path will show up in the log with more detail. When you retell this to a friend, use the demo order service and do not invent a private company story.

### 4.2 Replace the placeholder

:::steps
title: Replace the placeholder
subtitle: Like PhonePe and Replace the placeholder
nodes: Demo | Jar | Check
captions: demo | jar | check
pill: ok | focus
step: 1. Demo | Demo is a text file. | focus: 0
step: 2. Jar | A jar can be the real product. | focus: 1
step: 3. Check | Check that the pattern matches. | focus: 2
:::

When you copy this, replace echo demo with your build command, and change the path to the file that command creates. Do not make the pattern so wide that logs and keys come along. Look at the file name in a local workspace once, then write the pattern. The sample output under the file is an example for reading, and this site does not start the tool while it builds.

If archive fails, check the path first, not Jenkins as a whole. Whether the file was created shows up in the sh exit. Then check the pattern. Think about the fingerprint after archive is green. The file has to exist first. Point at one line in the file and say what job that line has, then do the same for the next line.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Like PhonePe reading a config file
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
subtitle: Like PhonePe keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Jenkins archiveArtifacts step is real config syntax. The output under it is an example, because this site does not start Jenkins or GitHub Actions while it builds. Replace demo names with your own, and do not paste a secret into the file.

```groovy Jenkinsfile
pipeline {
    agent any
    stages {
        stage('Package') {
            steps {
                sh 'mkdir -p build && echo demo > build/app.txt'
                archiveArtifacts artifacts: 'build/app.txt', fingerprint: true
            }
        }
    }
}
```

Example output, not run in CI:

```output
Archived build/app.txt
fingerprint recorded
Finished: SUCCESS
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like PhonePe running one command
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
line: An artifact is the file a build saves, not the source code. | Use this as the definition.
line: Build once, and deploy those same bytes. | Use this for the release rule.
line: If the archive path matches nothing, the build should fail. | Use this when archive is green but empty.
line: A fingerprint is a checksum, not a password. | Use this if someone treats the hash as secret.
line: Do not archive keys or a customer export. | Use this when the pattern is too wide.
line: The sample app.txt is a placeholder, not a real jar. | Use this before someone copies the path.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What you save.** The log does not prove you finished the work. The saved file does. If the pipeline ends with no jar, zip, or report archived, the next stage has nothing to keep. In a demo order service, think of app.txt as the receipt that will go forward. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.
- **2. archiveArtifacts.** archiveArtifacts artifacts: 'build/app.txt' tells Jenkins to archive that relative path. The path has to be inside the workspace. If you write the wrong folder, the step finds no file. The default is that no match fails the build, which is a useful gate. A green line with a skipped check is not a success, so name the check that must actually run.
- **3. What not to archive.** Do not put a password file, a key, or a customer export in the artifact. A team can often download the archive. Whatever the pattern matches gets saved. Keep the pattern small: one jar or one report. Do not archive an entire home directory. Stop when you can explain the failure path without looking, because that is the part beginners usually skip.
- **4. Read the sample.** The stage name is Package. In steps, the first line creates the file and the second archives it. Both sit in one stage so another stage does not delete the file in between. While you read, find the path build/app.txt in both lines. They should match. A green line with a skipped check is not a success, so name the check that must actually run.

## Practice Questions

1. How do you tell an artifact apart from source code?

:::answer
**Answer:** Source stays in git. An artifact is the saved product of one build.

1. Call a jar or a report the product.
2. Do not call source an artifact.
3. Tie the file to a build number.

**Edges:** The same git sha can still yield two different files if a tool version changed.
:::

2. Why do you not compile again on production?

:::answer
**Answer:** Because the tested file and the shipped file can differ.

1. Build once.
2. Archive it.
3. Let deploy take those same bytes.

**Edges:** Do not write another gradle build in the deploy stage.
:::

3. What should happen when archiveArtifacts finds no file?

:::answer
**Answer:** The build should fail, not succeed in silence.

1. The path is relative to the workspace.
2. Create the file first.
3. Then match the pattern.

**Edges:** The reverse order leaves archive empty.
:::

4. What does fingerprint true record?

:::answer
**Answer:** A checksum of the file, so you can tell which build produced the bytes.

1. It is not a deploy.
2. It is identity.
3. The hash is not a password.

**Edges:** You can archive without a fingerprint.
:::

5. Why do you not keep the archive pattern wide?

:::answer
**Answer:** Keys, logs, and a customer export can match and get saved too.

1. Keep one jar or one report.
2. Do not archive a home directory.
3. Stop tests from printing secrets.

**Edges:** Whatever the pattern matches, the team can often download.
:::

6. Why is the sample app.txt not a real jar?

:::answer
**Answer:** Those are placeholder bytes so the archive order is visible.

1. echo demo is not customer data.
2. The path is the same in both lines.
3. Put your jar path in later.

**Edges:** The example output is not a log from a live agent.
:::

## Assignment

On paper, write a Package stage that first creates a file and then archiveArtifacts saves that same path with fingerprint true. Use the path demo-order.txt. Do not invent a jar name that looks real. Under it, write three rules: source is not the artifact, deploy will not compile again, and the pattern will not include a secret file. Do not treat example output as a live log. Only match the order.

## Q&A

:::qa
How would you define an artifact in an interview?
---
I would say an artifact is the file one build creates and the pipeline saves, so a later step or a person can use those same bytes. Source code is not the artifact. It stays in git.

Then I would say the build-once rule. Compiling again on production can split the tested file from the shipped file. A fingerprint is a checksum that ties the file to the build. It is not a replacement for deploy.
:::

:::qa
When should archiveArtifacts fail?
---
It should fail when the pattern matches no file. A silent success means the next stage receives nothing, and people still move ahead because they saw green. The default failure is a gate.

Create the file with sh first, then archive. The path should be relative to the workspace. The wrong folder is the most common mistake, not a full Jenkins crash.
:::

:::qa
Why is a fingerprint not a password?
---
It is a checksum of the file contents that says which build produced those bytes. Do not treat it as a secret, and do not hide a secret inside the file either.

The sample contains only the word demo. The hash of a real jar can show up in the log. Do not put a key or a customer export in something people can download. Keep the pattern small.
:::

:::qa
Why should the deploy stage not build again?
---
Because a second compile can create different bytes. The tests saw the first file. You can ship the second file and believe the tests passed, even though they never saw these bytes.

The right flow is to take the file from the archive. The sample has no deploy stage, only package, so the idea of a saved file stays clear on its own. In a later deploy chapter, that same file should go forward.
:::

:::qa
When is it fine to make a test report an artifact?
---
When you want the detail of a failed test outside a scrolling log. A report is easier to read. First check that the report is not printing a secret.

Do not archive the whole workspace or a home directory. One report path is enough. Remove a sensitive print from the test code. Do not try to hide it only in the archive.
:::

:::qa
How live is the example Archived line?
---
It is an example that shows the order: the file was created, it was archived, and a fingerprint was recorded. This page did not run a shell on an agent. A live log will show a longer workspace path.

On your own run, look for that same order. The path may differ. If the archive line appears before the file exists, the copy of the file has the order wrong.
:::

