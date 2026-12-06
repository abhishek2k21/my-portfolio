---
title: "Debugging Containers"
slug: debugging
section: docker
code: none
description: "Use logs, the exit code, inspect, and exec to see why a container stopped. OOMKilled is a separate signal."
tags: [docker, logs, debug]
---

## Introduction

A container stops when its main process stops. The first job is to learn whether the process exited on its own, died from a signal, or was killed by a memory limit. docker ps -a shows status and the exit code. docker logs shows stdout and stderr. docker inspect keeps Status, ExitCode, OOMKilled, and Error in the State object. docker exec works only while the container is running. Exec does not work in a stopped container. The order in this chapter is: ps, logs, inspect, then exec if it is alive. Fixing from the inside and then updating the image is a separate step.

Exit 0 means the process finished without an error code. That can still be a bug when you wanted the server to keep running. Exit 1 is an application error. Exit 137 is often 128 plus 9, which means SIGKILL. If OOMKilled is true, the cgroup killed it on the memory limit. A Restarting status means Docker is starting it again and it is dying again. Without logs, a restart policy is a loop in the dark. The sample numbers are a tutorial. A dump of a company production crash is not here.

## 1. Status first

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Status first
subtitle: Like PhonePe showing Status first
nodes: List | Code | Name
captions: all | exit | which
pill: ok | focus
step: 1. List | ps -a shows stopped containers. | focus: 0
step: 2. Code | The exit code is the process status. | focus: 1
step: 3. Name | Pick the right container by name. | focus: 2
:::

### 1.1 ps -a

:::steps
title: ps -a
subtitle: Like PhonePe and ps -a
nodes: List | Code | Name
captions: all | exit | which
pill: ok | focus
step: 1. List | ps -a shows stopped containers. | focus: 0
step: 2. Code | The exit code is the process status. | focus: 1
step: 3. Name | Pick the right container by name. | focus: 2
:::

docker ps shows only Up. Something that already crashed looks missing. ps -a shows Exited (1) or Exited (0). Confirm the name web or api. A project prefix may have come from Compose. Reading the logs of the wrong container is common when many old Exited rows are sitting there. --filter name=web shortens the list. Status Created means it never started. The command may be wrong. Dead or Removal are rare. Everyday crashes are Exited.

Connect the exit code to the shell chapter. 0 is success, 1 is a generic fail. 137 is SIGKILL. 143 is often 128 plus 15, SIGTERM, when stop shut it down and the app accepted it. 143 is not always a bug. You may have run docker stop. 137 without a stop can be OOM or kill -9. Do not build a story from the number alone. Read it with the OOMKilled flag. Read it with the logs. Decide from the three together.

### 1.2 A restart loop

:::steps
title: A restart loop
subtitle: Like PhonePe and A restart loop
nodes: Policy | See | Stop
captions: again | status | look
pill: ok | focus
step: 1. Policy | unless-stopped starts again after a crash. | focus: 0
step: 2. See | ps shows Restarting. | focus: 1
step: 3. Stop | Look at logs first, then remove the policy. | focus: 2
:::

--restart unless-stopped is useful when a process dies sometimes and you want it back. It is not useful when the config is wrong and the process dies every second. Then the logs show the same error again and again and can fill the disk too. docker update --restart no web can remove the policy so you see one failure. Or docker stop. Then logs --tail 100. Fix it in the image or in env. An edit inside the old container disappears on the next deploy.

A word like CrashLoop is famous in Kubernetes. In Docker the same idea is Restarting. In both, the first question is the same: why is the process exiting. Compose ps can show Restarting. docker inspect State.RestartingCount says how many times. If the count is rising, it is a loop. If the count is one, maybe you restarted it yourself. Read the number as a trend, not as one screenshot. The count in the sample is an example.

## 2. Logs

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Logs
subtitle: Like PhonePe showing Logs
nodes: Out | File | Tail
captions: logs | miss | end
pill: ok | focus
step: 1. Out | What the app writes to stdout is in the logs. | focus: 0
step: 2. File | A log written to a file does not appear here. | focus: 1
step: 3. Tail | --tail shows the last part. | focus: 2
:::

### 2.1 stdout is the log

:::steps
title: stdout is the log
subtitle: Like PhonePe and stdout is the log
nodes: Out | File | Tail
captions: logs | miss | end
pill: ok | focus
step: 1. Out | What the app writes to stdout is in the logs. | focus: 0
step: 2. File | A log written to a file does not appear here. | focus: 1
step: 3. Tail | --tail shows the last part. | focus: 2
:::

docker logs --tail 100 web is the last 100 lines. -f follows. --timestamps puts a time on each line. The json-file driver is the default and keeps files on the host. Too many logs fill the disk. max-size and max-file options give rotation. Without rotation, one busy container fills the host disk. This is a small production setting. In a demo, --tail is enough. Do not make the app write to a file path if you want to see docker logs. Write to stdout.

Stderr also arrives in logs. Many apps write errors there. docker logs shows both. Seeing them apart depends on the driver. At the start, read both. If the logs are empty and the container is Exited, the process exited without printing. In Java the exception should reach stdout. If the logging framework uses a file appender, you will see empty logs. Give the framework a console appender. This bug is in the image, not in Docker.

### 2.2 The previous container

:::steps
title: The previous container
subtitle: Like PhonePe and The previous container
nodes: Name | Old | New
captions: same | id | up
pill: ok | focus
step: 1. Name | Only one container can have a given name. | focus: 0
step: 2. Old | The old id is Exited in ps -a. | focus: 1
step: 3. New | A new run is a new id. | focus: 2
:::

You start a new container and look for the old logs. The new name has new logs. The crash is on the old id. Copy the Exited id from ps -a and run docker logs on that id. After the name is reused, the old name is gone. That is why the id is useful until you rm it. rm deletes the logs too. Do not rm immediately after a crash. Save or read the logs first. Keep the stopped container for a short time while you debug.

Compose logs by service name shows the latest container. The old crash may not be in it if a recreate happened. Then still take the id from ps -a. This is a bit messy, and that is why log aggregation is a later topic. Locally the id is enough. Centralized company logs are not here. Work from docker logs on your laptop. Remember the pattern: current first, and if it is empty, the previous id.

## 3. Inspect

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Inspect
subtitle: Like PhonePe showing Inspect
nodes: Status | Code | Oom
captions: word | num | flag
pill: ok | focus
step: 1. Status | Status is running or exited. | focus: 0
step: 2. Code | ExitCode is the process integer. | focus: 1
step: 3. Oom | OOMKilled true is a memory kill. | focus: 2
:::

### 3.1 The State object

:::steps
title: The State object
subtitle: Like PhonePe and The State object
nodes: Status | Code | Oom
captions: word | num | flag
pill: ok | focus
step: 1. Status | Status is running or exited. | focus: 0
step: 2. Code | ExitCode is the process integer. | focus: 1
step: 3. Oom | OOMKilled true is a memory kill. | focus: 2
:::

docker inspect web is long JSON. Use format to pull only State. Status, ExitCode, OOMKilled, Error. Error is filled when the failure is before start, such as a port that cannot bind. ExitCode 137 and OOMKilled false means someone else sent SIGKILL, maybe kill -9 or a timeout. OOMKilled true means the memory limit. Raising the limit and finding a leak are two different decisions. Look at the heap log first. Only raising the limit hides the leak.

StartedAt and FinishedAt say how long it lived. A one-second life is a signal of a bad start command, not of OOM. OOM often comes later, when traffic arrives. An immediate exit is often a bad ENTRYPOINT, a missing jar, or a config file. The logs will show No such file or an Exception. Match the inspect time to the first lines of the logs. If FinishedAt is immediately after start, look at the command or the classpath. Memory comes later.

### 3.2 Exec while it is alive

:::steps
title: Exec while it is alive
subtitle: Like PhonePe and Exec while it is alive
nodes: Run | It | No
captions: only | tty | distro
pill: ok | focus
step: 1. Run | exec requires a running container. | focus: 0
step: 2. It | Use -it for a shell when you are debugging. | focus: 1
step: 3. No | If the image has no sh, exec sh fails. | focus: 2
:::

docker exec -it web sh is a shell inside the container. There you can run ls, env, and ss. This is for debug. A change made in this shell is in the writable layer and does not travel to the next new image. Make a permanent fix in the Dockerfile or in env. Drop -it when you run one command from a script, such as docker exec web printenv APP_MODE. Without a TTY the output comes straight. Distroless has no sh. There the paths are logs and inspect, or a debug image that has a shell.

For processes, exec ps or cat /proc/1/cmdline shows PID 1. If PID 1 is sh and java is a child, it was not exec form. The signal will not reach java. This connects to the Dockerfile chapter. In debug you see what the file promised. cmdline should contain java -jar. If you see /bin/sh -c, it is shell form. You catch that bug from the process list, not from inspect alone.

## 4. Stats and limits

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Stats and limits
subtitle: Like PhonePe showing Stats and limits
nodes: Cpu | Mem | One
captions: now | limit | shot
pill: ok | focus
step: 1. Cpu | CPU is a percent for one moment. | focus: 0
step: 2. Mem | MEM USAGE and LIMIT show together. | focus: 1
step: 3. One | One reading is not a trend. | focus: 2
:::

### 4.1 docker stats

:::steps
title: docker stats
subtitle: Like PhonePe and docker stats
nodes: Cpu | Mem | One
captions: now | limit | shot
pill: ok | focus
step: 1. Cpu | CPU is a percent for one moment. | focus: 0
step: 2. Mem | MEM USAGE and LIMIT show together. | focus: 1
step: 3. One | One reading is not a trend. | focus: 2
:::

docker stats --no-stream is one snapshot, like top. If MEM USAGE is near the limit and OOMKilled is true, it is the limit or a leak. One reading does not prove a leak. Look twice, with traffic in between. Network I/O shows too. Do not call it a company dashboard. It is a local counter. In production, metrics are a different system. Here, stats makes the inspect number visible while the container is running. A stopped container does not appear in stats.

CPU at 100 percent can be about one core, depending on the limit. Java spikes CPU at start, then goes quiet. Do not call it slow from an immediate stats look. Wait a little. Memory also rises at start when the heap is reserved. If the limit is below that, OOM happens at start. 256m can be low for a small Java app. Choose the number from your demo. Do not write a company heap size here.

### 4.2 Where you write the fix

:::steps
title: Where you write the fix
subtitle: Like PhonePe and Where you write the fix
nodes: Image | Env | Layer
captions: build | run | temp
pill: ok | focus
step: 1. Image | A code fix belongs in the Dockerfile and the build. | focus: 0
step: 2. Env | A config fix belongs in run or Compose. | focus: 1
step: 3. Layer | An edit from exec is temporary. | focus: 2
:::

The debug output tells you what is wrong. Do not leave the fix in that container's layer. Build a new image, or fix env and do a new run. You can keep the old container as a reference until you have read the logs. Then rm. Telling the team the exit code, the OOM flag, and the last useful log line is enough. Do not paste the whole JSON. It can contain env secrets. The sample inspect has only three fields.

If you are not sure, keep the reproduction small. The same image, the same env, locally. Do not experiment on a company host. If the local exit code matches, the bug is in the image. If it does not happen locally and only happens on their host, the env or the limit is different. That difference shortens debug. Docker in this course ends here. The next course is Kubernetes, where a pod is a group of one or more containers and a node is the machine that runs pods.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe container logs aur inspect se dekh sakti hai ki process kyun ruka. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use logs and inspect to see why a container process stopped. This is not a private incident from PhonePe. It is the debug idea.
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

ps -a first, then logs, then three State fields. Read 137 together with OOMKilled. The numbers are examples.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

Example output, not run in CI:

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

This works when the container is running. cmdline should show java. If you see sh -c, the ENTRYPOINT is shell form.

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

Example output, not run in CI:

```output
java -jar app.jar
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
line: A container stops because its main process stopped. | Use this before you look at the network.
line: Exit 137 is SIGKILL. OOMKilled tells me if memory did it. | Use this so the number is not the whole story.
line: I read logs before I remove the container. | Use this so the evidence is not deleted.
line: Empty logs often mean the app wrote to a file, not to stdout. | Use this when docker logs shows nothing.
line: exec is for a running container, and the edit is temporary. | Use this before you patch a live container.
line: I report the exit code, the OOM flag, and one log line, not the whole inspect. | Use this in a team note.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Status first.** docker ps shows only Up. Something that already crashed looks missing. ps -a shows Exited (1) or Exited (0). Confirm the name web or api. A project prefix may have come from Compose. Reading the logs of the wrong container is common when many old Exited rows are sitting there. --filter name=web shortens the list. Status Created means it never started. The command may be wrong. Dead or Removal are rare. Everyday crashes are Exited.
- **2. Logs.** docker logs --tail 100 web is the last 100 lines. -f follows. --timestamps puts a time on each line. The json-file driver is the default and keeps files on the host. Too many logs fill the disk. max-size and max-file options give rotation. Without rotation, one busy container fills the host disk. This is a small production setting. In a demo, --tail is enough. Do not make the app write to a file path if you want to see docker logs. Write to stdout.
- **3. Inspect.** docker inspect web is long JSON. Use format to pull only State. Status, ExitCode, OOMKilled, Error. Error is filled when the failure is before start, such as a port that cannot bind. ExitCode 137 and OOMKilled false means someone else sent SIGKILL, maybe kill -9 or a timeout. OOMKilled true means the memory limit. Raising the limit and finding a leak are two different decisions. Look at the heap log first. Only raising the limit hides the leak.
- **4. Stats and limits.** docker stats --no-stream is one snapshot, like top. If MEM USAGE is near the limit and OOMKilled is true, it is the limit or a leak. One reading does not prove a leak. Look twice, with traffic in between. Network I/O shows too. Do not call it a company dashboard. It is a local counter. In production, metrics are a different system. Here, stats makes the inspect number visible while the container is running. A stopped container does not appear in stats.

## Practice Questions

1. Why can exit 0 still be a bug?

:::answer
**Answer:** The server was supposed to keep running and the process finished, without an error code.

1. ps -a shows Exited (0).
2. The last line in the logs can be a startup print.
3. The foreground process should stay alive.
4. nginx does this without daemon off.

**Edges:** Exit 143 can be normal after stop. Do not call it a bug when you stopped it.
:::

2. How do you read 137 and OOMKilled?

:::answer
**Answer:** 137 is SIGKILL. If OOMKilled is true, the memory limit killed it.

1. If OOMKilled is false, some other SIGKILL happened.
2. Only raising the limit can hide a leak.
3. An immediate exit is often not OOM.
4. Look at logs and time together.

**Edges:** Java memory rises at start. A very small limit can kill it at start.
:::

3. What do empty logs mean?

:::answer
**Answer:** The process wrote nothing to stdout or stderr, or logging went to a file.

1. docker logs shows both streams.
2. A file appender does not reach the console.
3. Without rotation the disk can fill.
4. --tail is the last part.

**Edges:** rm deletes logs too. Read them first after a crash.
:::

4. Why does exec fail on a stopped container?

:::answer
**Answer:** exec needs a running process. A shell does not run inside a stopped container.

1. First confirm Up with ps.
2. -it is for interactive debug.
3. Distroless has no sh.
4. An exec edit does not enter the next image.

**Edges:** If PID 1 is sh, the ENTRYPOINT was shell form.
:::

5. What is the first step on a Restarting status?

:::answer
**Answer:** Read the logs. Remove the policy and look at one failure.

1. unless-stopped makes a loop on a bad config.
2. RestartingCount is a trend.
3. Running up again is noise.
4. The fix is in the image or in env.

**Edges:** A Kubernetes CrashLoop is the same question: why the process is exiting.
:::

6. How do you tell the team the debug result?

:::answer
**Answer:** The exit code, the OOM flag, and the last useful log line. Not the whole inspect JSON.

1. JSON can contain an env secret.
2. Reproduce locally with the same image.
3. If it happens only on their host, the env or the limit differs.
4. Do not paste a company crash dump.

**Edges:** The permanent fix is a new image or a new run, not the inside layer.
:::

## Assignment

Make a container exit on purpose, such as echo hello. Write the exit code from ps -a. Write the logs. Then use an inspect format to pull Status, ExitCode, and OOMKilled. Separately, on a running container, use exec to see PID 1 cmdline. If Docker is not present, write the meaning of three exit codes: 0, 1, and 137, and when OOMKilled is true. Do not put a company crash log in the file.

## Q&A

:::qa
What is the order of container debug?
---
Name and exit code from ps -a. Then logs --tail. Then inspect State: Status, ExitCode, OOMKilled, Error. Exec only when the status is running.

Exec fails on a stopped container. Do not read the logs of the wrong container. Shorten the name with a filter. Read the logs before rm, because rm deletes them.
:::

:::qa
Why does exit 137 not always mean OOM?
---
137 is SIGKILL, 128 plus 9. If OOMKilled is true, the memory cgroup killed it. If false, some other kill happened, such as kill -9 or a timeout. docker stop often shows 143, SIGTERM.

An immediate exit is rarely OOM. It is a missing file or a bad command. Separate them with time and logs. Raising the limit can hide a leak.
:::

:::qa
What do you check when the logs are empty?
---
Whether the app wrote to stdout, or used a file appender. docker logs shows both streams, not a file inside the container. You want a console appender.

An old crash is not in the new container's logs. Take the old id from ps -a. Use --tail and timestamps. Without rotation the disk can fill.
:::

:::qa
Why is exec not a permanent fix?
---
An exec change is in the writable layer. A new container starts from the new image and does not bring that change. Write the fix in the Dockerfile, the build, or env.

exec works only while running. Distroless has no sh. PID 1 cmdline says whether it was exec form or shell form. Shell form does not bring the signal to the app.
:::

:::qa
How does a restart policy get in the way of debug?
---
unless-stopped starts the container again and again on a bad config. Logs repeat. RestartingCount rises. You cannot see one clean failure.

Remove the policy or stop, read the logs once, then fix the image or env. A Kubernetes CrashLoop is the same question. A policy is not a replacement for health.
:::

:::qa
Why do you not send the team the inspect JSON?
---
It can contain env variables, including secrets. Enough is: the exit code, OOMKilled, and the last useful log line.

Reproduce locally with the same image. If it happens only on their host, the limit or env differs. A company crash dump does not belong in the assignment. The permanent fix is a new image.
:::

