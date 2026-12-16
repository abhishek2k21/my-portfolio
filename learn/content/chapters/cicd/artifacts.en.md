---
title: "Build artifacts"
slug: artifacts
section: cicd
description: "An artifact is the saved file. You build once, and deploy uses those same bytes."
tags: ["artifact", "jenkins", "archive"]
code: none
template: concept
---

## Why it matters

Without an archive the next stage does not have the same bytes, and the deploy machine can compile again and build a different file. You split the jar the tests saw from the jar you ship. Where you'll see this in a real job, the build happens once, and that same artifact moves forward. An interviewer asks about the archive path, an empty match, and a fingerprint. This chapter teaches that saved file.

## Definition

An artifact is the file a pipeline creates and saves, so a later step or a person can download those same bytes. A jar, a zip, or a test report can be an artifact. It is not the source code. Source stays in git. An artifact is tied to a build number.

A small example is `build/app.txt`. `sh` creates the directory and writes `demo` into it. `archiveArtifacts` saves that path, and `fingerprint: true` records a checksum of the file. This text is not a real jar. It shows the pattern. There is no customer data in the file.

## How it works

### You save bytes, not a story about a folder

The log does not say the work is done. The saved file does. If the pipeline ends with no archived jar, zip, or report, the next stage has nothing to keep. On a demo order service, `app.txt` is the receipt that moves forward. Do not call source an artifact. Source keeps changing. An artifact is the product of that build. Two builds can produce two different files even with the same git sha, if a tool version changed in between. Tie the file to the build.

The right habit is this: build once, save the artifact, and let deploy use that same file. Do not compile again on the production machine. A second compile can make the shipped file different from the tested file. You will believe the tests saw these bytes. They saw a different file. The rule is simple, and it stops a large class of release mistakes.

### archiveArtifacts wants a path

`archiveArtifacts artifacts: 'build/app.txt'` tells Jenkins to archive that relative path inside the workspace. A wrong folder means the step finds no file. The default is that the build fails when nothing matches. That is a useful gate. Do not turn an empty pattern into a quiet success. Do not make the pattern so wide that logs and keys come along. One jar or one report is enough. Do not archive an entire home directory.

`sh 'mkdir -p build && echo demo > build/app.txt'` creates the directory first, then writes one line. Those are demo bytes. Archive comes after echo so the file exists. The reverse order leaves the archive empty. Both lines sit in one Package stage, so no later stage deletes the file in between. The path `build/app.txt` must match in both places.

### A fingerprint is a checksum

`fingerprint: true` tells Jenkins to record a checksum of the file. Later you can see which build produced these bytes. This is not a deploy. It is identity. An archive can succeed without a fingerprint, but tracking becomes hard. A checksum is not a secret. It is a hash of the file contents, not a password. The sample file contains only the word `demo`. The hash of a real jar can still appear in the build log. Do not hide a secret inside that hash. A secret should not be in the file at all.

Do not put a password file, a private key, or a customer export into the artifact. The team can often download the archive. Whatever the pattern matches gets saved. Keeping a test report is useful, because detail disappears in a long log scroll. A report can still contain a sensitive line if a test printed it. Stop tests from printing secrets first, then archive the report.

| | Archive once | Build again on deploy |
| --- | --- | --- |
| What it is | Save the tested bytes, move that file | The deploy machine compiles again |
| Syntax | `archiveArtifacts` and a path | Another `sh` build in the deploy stage |
| When to use | When the ship is the file the test saw | Not for this lesson |
| Speed or memory | One file stored, no second CPU | A second compile, risk of different bytes |
| Common pitfall | The path matches nothing and looks successful | The file the tests saw is not the one you ship |

Archive the tested file and deploy those same bytes, because a second compile can build a different jar.

### What you do not archive

A pattern such as `build/libs/*.jar` can appear when your own repo builds a real jar. Until the pattern matches at least one file, the archive step should fail. The sample `app.txt` is small so the idea is visible. A real jar will be larger. Only the file you mean to deploy should match, not sources. Storage is a separate question. Do not ignore it, but choose the right file first.

If archive fails, check the path first. Whether the file was created shows up in the exit of `sh`. Then check the pattern. Think about the fingerprint after the archive is green. The file has to exist first. This page did not run a shell on an agent. The example output is for reading. This file has no account id and no real bucket name.

## Example

The Package stage below creates the file first, then archives that path. `fingerprint: true` records the checksum. The Jenkins step reference is [archiveArtifacts](https://www.jenkins.io/doc/pipeline/steps/core/#archiveartifacts-archive-the-artifacts). A test gate is the next chapter. Here you only have the saved file.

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

Guess whether the archive line comes after the file is created. The text below is example output, not a live server.

```output
Archived build/app.txt
fingerprint recorded
Finished: SUCCESS
```

The first line says the path was archived. The second line is the checksum. `Finished: SUCCESS` is the end of the sample. A live log adds more detail about the workspace path. This page did not run `sh`. If the path matches nothing, this success should not appear.

Try it yourself. Why does the deploy stage not build again with `sh`?

:::answer
A second build can produce different bytes. The tests saw the first file, and the ship would take the second file. A correct pipeline builds once, saves with `archiveArtifacts`, and the deploy downloads that same file. An empty path should fail the archive.
:::

## Common mistakes

- Calling source code an artifact. Source stays in git. An artifact is the product of a build.
- Compiling again on the deploy machine. The tested file and the shipped file become different.
- Making the path so wide that keys and logs are archived too.
- Treating a match of no files as success. An empty pattern breaks the gate.
- Treating a fingerprint as a password. It is a checksum, not a secret.

## Summary

- **Artifact.** It is a saved file, not the source. It is tied to a build number.
- **Once.** The build happens once. Deploy takes those same bytes.
- **Path.** `archiveArtifacts` saves a path relative to the workspace. An empty match should fail.
- **Fingerprint.** A checksum is recorded, so you can see which build produced the file.
- **Secret.** A password, a key, and a customer export should not match the pattern.

In the next chapter, Test gates, you will read the exit code and the junit report.

## Practice

1. Why is a second build on deploy wrong?

:::answer
The ship needs the same bytes the tests saw. A new compile on the deploy machine can build a different jar, and you will believe the tests saw this file. The right order is build, archive, then deploy that same file. A second compile breaks this rule.
:::

2. What should happen when the archive path matches no file?

:::answer
The build should fail. Do not turn an empty pattern into success, or the next stage has nothing to keep and people still move on because the log looks green. First see whether `sh` created the file. Then match the pattern to that name. Think about the fingerprint after the archive is green.
:::

## Interview Q&A

:::qa
Why is an artifact different from source code?
---
Source stays in git and keeps changing. An artifact is the file one build creates and saves, such as a jar or a test report. Two builds can produce two different files even with the same git sha, if a tool version changed. Tie the file to the build number. The log does not say the work is done. The saved file does.
:::

:::qa
What does build once mean?
---
Compile once, save the file with archiveArtifacts, and let deploy download those same bytes. Do not run a second build on the production machine. A second compile can build a jar different from the file the tests saw. In the sample, app.txt is created first, then that same path is archived. The word demo is placeholder bytes, not customer data.
:::

:::qa
What does fingerprint true record?
---
It records a checksum of the file, so later you can see which build produced these bytes. This is not a deploy, and it is not a password. An archive can succeed without a fingerprint, but tracking becomes hard. The hash can appear in the build log, so a secret should not be in that file at all. The sample file contains only the word demo.
:::

:::qa
Why is an empty archive pattern not a success?
---
If the pattern matches no file, the build should fail by default. A quiet success means the next stage has nothing, while the log still looks green. Keep the pattern small: one jar or one report. Do not let keys, a password file, or a customer export match it. The file has to exist first, then the checksum.
:::
