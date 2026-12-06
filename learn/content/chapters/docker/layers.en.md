---
title: "Layers and Cache"
slug: layers
section: docker
code: none
description: "Each Dockerfile instruction can make a layer, when the cache is reused, and why a delete does not erase an older layer."
tags: [docker, layers, cache]
---

## Introduction

An image is a stack of layers. Each layer is the result of an instruction, often RUN, COPY, or ADD. Lower layers are read-only. A thin writable layer sits on top for the container. When a process changes a file, the change is written in that writable layer, not in the base image. That is why two containers can share one image and not see each other's writes. docker history shows the image layers, with sizes. The size is the extra of that layer, not the whole image total on every line. In an interview, name the union filesystem, then say this simple picture.

The cache is the benefit of the stack. If the instruction and its inputs are the same, Docker reuses the old layer and prints CACHED. The input of COPY is the file bytes. One changed byte rebuilds that layer and every layer after it. So write what changes least first: the base, the dependencies, then the source. Deleting a file in a later RUN does not shrink the earlier layer. The old data stays in the image. That was the reason for the secret rule. This site does not run the history command. The output is an example.

## 1. The stack

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: The stack
subtitle: Like Amazon showing The stack
nodes: Lower | Upper | Copy
captions: share | write | up
pill: ok | focus
step: 1. Lower | Lower layers are shared by many containers. | focus: 0
step: 2. Upper | The upper writable layer belongs only to that container. | focus: 1
step: 3. Copy | A change comes up by copy-on-write. | focus: 2
:::

### 1.1 Read-only below

:::steps
title: Read-only below
subtitle: Like Amazon and Read-only below
nodes: Lower | Upper | Copy
captions: share | write | up
pill: ok | focus
step: 1. Lower | Lower layers are shared by many containers. | focus: 0
step: 2. Upper | The upper writable layer belongs only to that container. | focus: 1
step: 3. Copy | A change comes up by copy-on-write. | focus: 2
:::

When a container writes a file that lived in a lower layer for the first time, Docker makes a copy of that file in the writable layer. This is called copy-on-write. The base file stays as it was. A second container makes its own copy. That is why the image stays an immutable template. docker diff on a container can show the files that changed in the writable layer. A lot of writing can make the setup slow and large, because each container keeps its own copy. Do not leave a database in this layer. A volume is the answer in the next chapter.

A layer id comes from the content, similar to a Git blob, but here it is the result of an instruction. The same Dockerfile and the same context can produce the same ids. A small difference, such as RUN date that prints the clock, can break the cache because the output changes every time. Avoid that kind of RUN. Metadata instructions, such as ENV and LABEL, can also be part of the cache key. The detail depends on the builder. BuildKit is the modern builder. The older builder shows layers too. The builder name is optional in an interview. Order and invalidation are required.

### 1.2 Reading history

:::steps
title: Reading history
subtitle: Like Amazon and Reading history
nodes: Hist | Size | Missing
captions: list | extra | gone
pill: ok | focus
step: 1. Hist | docker history lists layers from the top. | focus: 0
step: 2. Size | Size is the extra data of that step. | focus: 1
step: 3. Missing | 0B is often a metadata step. | focus: 2
:::

docker history demo-api:1 shows the created command of each layer, shortened. A long RUN can be cut. --no-trunc shows it all. A size of 0B means that step added no files, such as ENV or USER. Look at a RUN with a large size. If apt-get update and the install are separate layers, and cleanup comes later, the middle layer is holding the package cache. Join them into one RUN. You can see this from history without starting a container. It is an image review tool.

History can also show a company secret if someone put it in ENV. That is why the demo history has only APP_MODE=demo. A real token should not be there. If you see a password in history, treat the image as a leak, rotate the secret, and fix the Dockerfile. Deleting a layer does not automatically erase an old push from the registry. The registry digest can still exist. This is a bit operational. In an interview, say this much: history is a read-only audit, and a bad ENV shows up in it.

## 2. When the cache breaks

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: When the cache breaks
subtitle: Like Amazon showing When the cache breaks
nodes: Deps | Src | After
captions: first | later | rebuild
pill: ok | focus
step: 1. Deps | Copy dependencies first. | focus: 0
step: 2. Src | Copy source later. | focus: 1
step: 3. After | Everything after a changed line rebuilds. | focus: 2
:::

### 2.1 Instruction order

:::steps
title: Instruction order
subtitle: Like Amazon and Instruction order
nodes: Deps | Src | After
captions: first | later | rebuild
pill: ok | focus
step: 1. Deps | Copy dependencies first. | focus: 0
step: 2. Src | Copy source later. | focus: 1
step: 3. After | Everything after a changed line rebuilds. | focus: 2
:::

In a Java project, copy the dependency file first, such as pom.xml, then the RUN that downloads dependencies, then COPY the source. When you change only one .java file, the dependency layer stays CACHED. If you copy the whole source first, every edit runs the dependency download again. That is slow and expensive. This order rule is not only for Java. In Node, package.json first, then npm ci, then the rest of the source. In Python, requirements first. The idea is the same: stable input first, changing input later.

The cache belongs to the local builder. The first build on another machine will be slow. A CI cache is configured separately. Do not treat a build without cache as wrong. It only means reuse was not available. --no-cache rebuilds everything. Run it when you suspect an old layer is wrong, not every day. Daily --no-cache increases CI time. A team should understand the cache key, not bust it at random. In the sample output one step is CACHED and the step after COPY is new.

### 2.2 A delete does not erase a layer

:::steps
title: A delete does not erase a layer
subtitle: Like Amazon and A delete does not erase a layer
nodes: Add | Del | Sum
captions: keep | hide | big
pill: ok | focus
step: 1. Add | The first RUN adds the file. | focus: 0
step: 2. Del | A later RUN hides it. | focus: 1
step: 3. Sum | The total size is the sum of both layers. | focus: 2
:::

RUN echo secret > /tmp/x and a later RUN rm /tmp/x. The file is not visible in the final container. In docker history the size of the first layer is still there. Anyone who extracts the image layers can read the file. So do not write a secret in RUN. The same is true for a package cache: rm inside the same RUN as the install, so a separate layer is not created. Multi-stage is the other fix. The final stage copies only the files you need. The old stage's layers do not enter the final image.

A whiteout is an implementation detail: an upper layer hides a file from below. You do not need to memorize the binary format of a whiteout. You need the result. The delete is visible, and the storage does not go away, unless the delete happens inside the same layer creation. Squash or multi-stage makes the final image smaller. docker build --squash is not the default on every builder. Do not depend on it. A clean RUN and multi-stage are portable. A whiteout is optional in an interview. Same-layer cleanup is required.

## 3. A Java order

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: A Java order
subtitle: Like Amazon showing A Java order
nodes: Pom | Go | Src
captions: deps | offline | last
pill: ok | focus
step: 1. Pom | pom.xml describes dependencies. | focus: 0
step: 2. Go | The dependency download can happen after that. | focus: 1
step: 3. Src | Source is copied last. | focus: 2
:::

### 3.1 pom first

:::steps
title: pom first
subtitle: Like Amazon and pom first
nodes: Pom | Go | Src
captions: deps | offline | last
pill: ok | focus
step: 1. Pom | pom.xml describes dependencies. | focus: 0
step: 2. Go | The dependency download can happen after that. | focus: 1
step: 3. Src | Source is copied last. | focus: 2
:::

In a Maven project, pom.xml changes when a dependency changes. Source can change every commit. If COPY pom.xml comes first and RUN mvn dependency:go-offline comes after it, a source edit does not break the dependency layer. Then COPY src src breaks the cache and only the compile runs again. This works inside multi-stage too. You do not need to memorize the exact Maven goal. Remember the order. In Gradle, the build file first, then dependencies, then source. The same picture.

If you COPY . . in one line, the benefit of order ends. That line breaks on every file change, even after dockerignore. Ignore .git or every commit changes the context and the COPY cache breaks every time. This is a common reason for slow CI. Look at the context size in the log. Then look at history to see which layer is new every time. If a layer is new on every build and it only downloads dependencies, the order is wrong.

### 3.2 Debug the cache

:::steps
title: Debug the cache
subtitle: Like Amazon and Debug the cache
nodes: Log | Bust | No
captions: cached | why | flag
pill: ok | focus
step: 1. Log | A CACHED line shows reuse. | focus: 0
step: 2. Bust | The first non-cached line is the reason. | focus: 1
step: 3. No | --no-cache breaks the whole chain. | focus: 2
:::

Read the build log from the top. While it says CACHED, the inputs were the same. The first line that is not CACHED is the invalidation. Everything after it is new, even if its text did not change. Do not jump to the last error when the problem is a slow build. A slow build is not an error. Its reason is order. Run --no-cache once and compare where the time went. Then turn the cache back on and fix the order. Leaving --no-cache on every commit is not an optimization.

A registry cache and a local cache can differ. A new CI agent has an empty local cache. Some teams push cache layers to a registry. That is an advanced setup. Local history and order are enough for this chapter. If two developers have very different build times, first see whether one has a cache and the other does not. Both Dockerfiles can be the same. The difference is the machine. Do not invent a company's exact CI minutes here.

## 4. Review

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Review
subtitle: Like Amazon showing Review
nodes: Order | Run | Hist
captions: stable | one | size
pill: ok | focus
step: 1. Order | Stable files come first. | focus: 0
step: 2. Run | Install and cleanup are one RUN. | focus: 1
step: 3. Hist | History has no oddly large layer. | focus: 2
:::

### 4.1 What to look at

:::steps
title: What to look at
subtitle: Like Amazon and What to look at
nodes: Order | Run | Hist
captions: stable | one | size
pill: ok | focus
step: 1. Order | Stable files come first. | focus: 0
step: 2. Run | Install and cleanup are one RUN. | focus: 1
step: 3. Hist | History has no oddly large layer. | focus: 2
:::

In a pull request review, read the Dockerfile from top to bottom the way the cache will. What is the first COPY? If it is the whole source and the dependency download comes after it, comment. Is rm in the RUN, in the same block? Does ENV look like a secret? Run history locally and look at size when the image feels large. This review language connects to the commands in the chapter. You are looking at a Git diff and at image layers. They are different artifacts.

The layer count itself is not a trophy. Putting the whole world in one RUN wastes the cache, because any change reruns the whole RUN. Too many tiny layers are metadata overhead too. The middle path: dependencies as one layer, source as one layer, cleanup in the same layer as the install. Remember that rule. An exact count is not company policy. Do not invent a number.

### 4.2 A wrong expectation

:::steps
title: A wrong expectation
subtitle: Like Amazon and A wrong expectation
nodes: Edit | Build | Run
captions: live | new | new
pill: ok | focus
step: 1. Edit | A source edit does not enter the old container. | focus: 0
step: 2. Build | A new image needs a new build. | focus: 1
step: 3. Run | Start a new container from the new image. | focus: 2
:::

People think the container updates as soon as they save a file. It does not. The build cache helps make a new image. The old container is on the old layers. You need a new build, with a new tag or the same tag, then a new run. A bind mount can show source live in dev. That is the volume chapter, not the layer cache. Do not mix them. Cache is build time. A mount is run time.

Building the same tag again can orphan the old image id, like an old commit in Git. docker images can show it as dangling. docker image prune removes those when no container uses them. Look at the list before prune. Disk fills because of layers, not only because of containers. docker system df gives a summary. Look at it sometimes. Do not prune every day without thinking, because you also delete the cache and the next build becomes slow.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon image layers ko cache se dobara use kar sakti hai. Yeh Amazon ka private registry number nahi hai, sirf layer cache ka idea hai.
en: A team like Amazon can reuse image layers from the cache. This is not a private registry number from Amazon. It is the layer cache idea.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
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
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

The sizes are examples. A 0B step is often ENV or USER. There is no secret in this output.

```bash image-history.sh
docker history demo-api:1
```

Example output, not run in CI:

```output
IMAGE          CREATED        CREATED BY                                      SIZE
abc123def456   2 minutes ago  ENTRYPOINT ["java" "-jar" "app.jar"]            0B
789abc012def   2 minutes ago  USER appuser                                     0B
456789abcdef   2 minutes ago  RUN useradd --uid 10001 appuser                  4.2kB
0123456789ab   2 minutes ago  COPY app.jar app.jar                             18MB
```

On a second build the dependency step can stay CACHED and the step after the source COPY is new. This log is an example.

```bash build-cache.sh
docker build -t demo-api:1 .
```

Example output, not run in CI:

```output
=> CACHED [deps 1/1] RUN mvn -q dependency:go-offline
=> [build 2/2] COPY src src
=> exporting to image
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Amazon running one command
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
line: Lower layers are read-only and shared. The writable layer is per container. | Use this as the layer picture.
line: One changed file rebuilds that layer and everything after it. | Use this to explain cache invalidation.
line: I copy dependencies before source so the slow layer stays cached. | Use this in a Java or Node Dockerfile review.
line: Deleting a file in a later layer does not erase the earlier bytes. | Use this when someone rm a secret and thinks it is gone.
line: CACHED means reuse. The first line without it is the reason. | Use this while reading a build log.
line: A new image does not update the old container. I need a new run. | Use this when a save does not show up in the app.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The stack.** When a container writes a file that lived in a lower layer for the first time, Docker makes a copy of that file in the writable layer. This is called copy-on-write. The base file stays as it was. A second container makes its own copy. That is why the image stays an immutable template. docker diff on a container can show the files that changed in the writable layer. A lot of writing can make the setup slow and large, because each container keeps its own copy. Do not leave a database in this layer. A volume is the answer in the next chapter.
- **2. When the cache breaks.** In a Java project, copy the dependency file first, such as pom.xml, then the RUN that downloads dependencies, then COPY the source. When you change only one .java file, the dependency layer stays CACHED. If you copy the whole source first, every edit runs the dependency download again. That is slow and expensive. This order rule is not only for Java. In Node, package.json first, then npm ci, then the rest of the source. In Python, requirements first. The idea is the same: stable input first, changing input later.
- **3. A Java order.** In a Maven project, pom.xml changes when a dependency changes. Source can change every commit. If COPY pom.xml comes first and RUN mvn dependency:go-offline comes after it, a source edit does not break the dependency layer. Then COPY src src breaks the cache and only the compile runs again. This works inside multi-stage too. You do not need to memorize the exact Maven goal. Remember the order. In Gradle, the build file first, then dependencies, then source. The same picture.
- **4. Review.** In a pull request review, read the Dockerfile from top to bottom the way the cache will. What is the first COPY? If it is the whole source and the dependency download comes after it, comment. Is rm in the RUN, in the same block? Does ENV look like a secret? Run history locally and look at size when the image feels large. This review language connects to the commands in the chapter. You are looking at a Git diff and at image layers. They are different artifacts.

## Practice Questions

1. How do two containers share one image?

:::answer
**Answer:** They share the lower read-only layers. Each container has its own writable layer.

1. A write comes up by copy-on-write.
2. The base file does not change.
3. docker diff shows container changes.
4. Do not keep a database in this layer.

**Edges:** A lot of writing can fill the disk by making a copy for each container.
:::

2. When does the cache rebuild?

:::answer
**Answer:** When the instruction or its input changes. For COPY, the file bytes are the input.

1. Layers after that line are new too.
2. CACHED means reuse.
3. Put the stable file first.
4. --no-cache breaks the whole chain.

**Edges:** A changing output such as RUN date breaks the cache every time.
:::

3. Why does a later rm not shrink the older layer?

:::answer
**Answer:** The delete hides the file in an upper layer. The data of the first layer stays in the image.

1. The file looks gone in the final container.
2. history still shows the size.
3. Do the cleanup in the same RUN.
4. A secret leaks this way.

**Edges:** Multi-stage does not copy the old stage's layers into the final image.
:::

4. What should the COPY order be in a Java Dockerfile?

:::answer
**Answer:** First the pom or build file, then the dependency download, then the source.

1. Source can change every commit.
2. The dependency file changes less often.
3. COPY . . removes the benefit of order.
4. If .git is not ignored, the cache breaks every commit.

**Edges:** In Gradle too, the build file first and the source later.
:::

5. What does 0B mean in docker history?

:::answer
**Answer:** That step added no files. ENV, USER, or EXPOSE are often like that.

1. Look carefully at a large RUN.
2. --no-trunc shows the full command.
3. An ENV secret shows up in history.
4. Size is the extra of that layer.

**Edges:** History is an audit. If a password shows, rotate the secret.
:::

6. When does an old container pick up a new layer?

:::answer
**Answer:** Never by itself. You need a new build and a new run.

1. The cache only speeds the build.
2. A bind mount in dev is a different thing.
3. Building the same tag again can leave the old id behind.
4. Look at the list before prune.

**Edges:** A daily --no-cache removes the benefit of the cache.
:::

## Assignment

Write a small Dockerfile that copies a stable file first, then a RUN, then a source COPY. Build twice: the first time everything is new, the second time change only the source. Write which line stayed CACHED in the log. Then on purpose write a file in one RUN and delete it in the next RUN, and look at the size with docker history. Write the word demo instead of a secret. Do not paste the history of a company image. If Docker is not installed, write the reason for the order in your own words.

## Q&A

:::qa
What is the difference between an image layer and the container writable layer?
---
Image layers are read-only and many containers share them. The writable layer belongs only to that container. The first write makes an upper copy by copy-on-write. The base file does not change.

That is why two containers do not see each other's data. A lot of writing can fill the disk. Keep a database in a volume, not in this layer. docker diff shows the changes.
:::

:::qa
What is the rule of cache invalidation?
---
If the instruction and the input are the same, the layer stays CACHED. The input of COPY is the file bytes. One changed byte rebuilds that layer and every layer after it. Write the stable input first and the source later.

--no-cache breaks the whole chain. Run it when you are suspicious, not on every commit. The first build on another machine can be slow because the cache is local. Do not call a slow build a wrong build.
:::

:::qa
Why does the image stay large after you delete a file?
---
A later layer hides the file. The bytes of the first layer stay in the image. The file is not visible in the final container, and the size is visible in history. Someone who extracts the layers can read the data.

Keep install and rm in one RUN. Do not write a secret in its own layer. Multi-stage copies only the needed files into the final stage, not the old layers. Do not depend on squash.
:::

:::qa
How do you keep the dependency layer apart from source?
---
Copy pom.xml or package.json first, run the dependency command, then copy the source. A source edit does not touch the dependency download. COPY . . removes this benefit.

Keep .git in dockerignore, or every commit changes the context. Look at the context size in the log. The idea is the same for Java, Node, and Python. Order matters more than the exact tool goal.
:::

:::qa
What does docker history tell you in a review?
---
The command and extra size of each layer. 0B is often metadata. A large RUN can be a package cache or a secret. --no-trunc shows the full line.

If ENV holds a password, the image is a leak. Rotate it. History can be read without starting a container. This is not a Git diff. It is an audit of the image.
:::

:::qa
Why is it wrong to think a cache means the container updated?
---
The cache builds a new image faster. The old container stays on the old layers. You need a new run to see new code. A bind mount can show source live in dev. That is a different mechanism.

Building the same tag again can leave the old image id behind. Prune can remove those and also a useful cache. Look at docker system df or the images list first.
:::

