---
title: "Debugging Containers"
slug: debugging
section: docker
description: "Logs, the exit code, and inspect show why a container stopped. OOMKilled is a separate sign that memory did it."
tags: ["docker", "logs", "debug"]
code: none
template: concept
---

## Why it matters

A container stops at once and if you `docker rm` it, the logs go with it, and the reason disappears. An interviewer asks about exit `137`, `OOMKilled`, and when `docker exec` works. Where you'll see this in a real job is `ps -a` first, then logs, then `State` from `inspect`, and exec only while the process is still alive. A restart loop writes the same error again and again and can fill the disk. This chapter is that debug order, from status through the fix.

## Definition

A container stops when its main process stops. The English term is container exit. `docker ps -a` shows the status and the exit code. `docker logs` shows stdout and stderr. `State` from `docker inspect` holds `Status`, `ExitCode`, `OOMKilled`, and `Error`. `docker exec` runs only while the container is running. Exec does not work on a stopped container.

A tiny example: exit `137` with `OOMKilled` false means `SIGKILL`, not the memory limit. `OOMKilled` true means the cgroup killed it for memory. Do not build the story from the number alone.

## How it works

### The exit code and a restart

`docker ps` shows only `Up`. A crash looks missing. `ps -a` shows `Exited (1)` or `Exited (0)`. Confirm the name. Compose can add a project prefix. Reading the wrong container's logs is common when several old `Exited` rows are sitting there. `--filter name=web` shortens the list. Status `Created` means it never started. The everyday crash is `Exited`.

Exit code `0` means the process finished without an error code. That can still be a bug when you wanted a server to keep running. Exit `1` is an application error. Exit `137` is often `128` plus `9`, which is `SIGKILL`. Exit `143` is often `128` plus `15`, which is `SIGTERM`, when `docker stop` shut it down and the app accepted the signal. `143` is not always a bug. You may have stopped it yourself. `137` without a stop can be OOM or `kill -9`. Read it with the `OOMKilled` flag. Decide from three things together: the code, the flag, and the logs.

`--restart unless-stopped` is useful when a process dies sometimes and you want it back. It is not useful when the config is wrong and the process dies every second. `docker update --restart no web` can drop the policy so you see one failure. Fix it in the image or in the env. `State.RestartingCount` tells you how many times. A rising count is a loop. A count of one may be a restart you did yourself.

### Logs belong on stdout

`docker logs --tail 100 web` is the last 100 lines. `-f` follows. `--timestamps` adds the time. A lot of logs fill the host disk, so `--tail` is enough for a demo. Do not make the app write to a file path if you want to see `docker logs`. Write to stdout. Stderr arrives in the logs too. Many apps write errors there.

If the logs are empty and the container is `Exited`, the process exited without printing. A Java exception should reach stdout. If the logging framework uses a file appender, you will see empty logs. Give the framework a console appender. That bug is in the image, not in Docker. You start a new container and then look for the old logs. The new name has new logs. The crash is on the old id. Copy the id from `ps -a`. After the name is reused, the old name is gone. `rm` deletes the logs too. Do not `rm` right after a crash. Read the logs first.

An immediate exit is often a wrong `ENTRYPOINT`, a missing jar, or a missing config file. The logs show an exception.

### Inspect, exec, and where the fix is written

`docker inspect web` is a long JSON document. Pull only `State` with a format string. Read the log before you raise a memory limit, or you hide a leak. `docker exec -it web sh` is a shell inside. There you can run `ls` and `env`. That is for debug. A change made in that shell lives in the writable layer and does not enter the next image. The permanent fix goes in the Dockerfile or in the env. `cat /proc/1/cmdline` shows PID 1. It should be `java -jar`. If you see `/bin/sh -c`, the form was shell form. The signal will not reach java.

The debug output tells you what is wrong. Do not leave the fix in that container's layer. Build a new image, or fix the env and run again. The exit code, `OOMKilled`, and the last useful log line are enough for a teammate. Do not paste the whole JSON. It can hold env secrets. If the local exit code matches, the bug is in the image. If it happens on only one host, the env or the limit differs.

| | `docker logs` | `docker inspect` |
| --- | --- | --- |
| What it is | The lines from stdout and stderr | The `State` object: status, exit, OOM |
| Syntax | `docker logs --tail 100 web` | `docker inspect web --format` on the State fields |
| When to use | What the app printed | Whether code `137` was memory or `SIGKILL` |
| Speed or memory | `--tail` does not open the whole file on disk | One JSON read, and it does not start a process |
| Common pitfall | Calling empty logs a Docker bug | Reading the exit code alone and calling it OOM |

Read the logs first, then `OOMKilled` from `inspect`, because code `137` alone does not prove memory.

## Example

First `ps -a`, then logs, then the three `State` fields. Read `137` together with `OOMKilled`. The numbers are examples. The text below is example output, not a live server.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

The text below is example output, not a live server.

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

This runs when the container is running. `cmdline` should show `java`. If you see `sh -c`, the `ENTRYPOINT` is shell form. The text below is example output, not a live server.

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

The text below is example output, not a live server.

```output
java -jar app.jar
```

The first block shows an exited status, one exception, and `oom=false`. The second shows PID 1. This page is not running a container.

Try it yourself. What does exit `137` with `OOMKilled` false mean, and why does `exec` fail on a stopped container?

:::answer
`137` is `SIGKILL`. `OOMKilled` false means the memory limit did not do it. Something else may have killed it, or a stop timed out. `docker exec` runs only on a running container. On a stopped one, read logs and `inspect`. Save the logs before `rm`.
:::

## Common mistakes

- Running `docker rm` right after a crash. The logs disappear with the container. Read `--tail` first.
- Always calling exit `137` OOM. If `OOMKilled` is false, the memory limit did not do it. Read the flag with the code.
- Calling exit `143` a bug. It is often the `SIGTERM` from `docker stop` when the app accepted it.
- Calling empty `docker logs` a Docker bug. The app never wrote to stdout, or it used a file appender.
- Fixing inside `docker exec` and leaving it there. That is the writable layer. It does not enter the next image. Fix the Dockerfile or the env.

## Summary

- **Order.** `ps -a`, then logs, then `State`. Exec only while the container is still `Up`.
- **Codes.** `0` is a clean finish. `1` is an app error. `137` is `SIGKILL`. `143` is often a stop.
- **OOM.** `OOMKilled` true is the memory limit. `137` with false is some other kill. The number alone is not enough.
- **Logs.** Stdout and stderr land here. `rm` deletes them. A file appender leaves `docker logs` empty.
- **Fix.** A change from exec stays in the layer. A new image or a new env needs a new run.

The next course is Kubernetes, where a pod is a group of containers and a node is the machine that runs the pods.

## Practice

1. The container is `Exited (0)` and you wanted the server to keep running. Why is that not success?

:::answer
Exit `0` means the main process finished without an error code. A server should have stayed in the foreground. A command that prints and exits can also return `0`. Look at `docker logs` for what was printed. `ps` hides it. `ps -a` shows the status. A new image is needed when the start command is wrong. `docker start` is the old container, not a new command.
:::

2. The restart count is rising every second. What do you stop first?

:::answer
The policy is bringing the process back, and it dies again. Stop the loop with `docker update --restart no` or `docker stop`. Then read `docker logs --tail 100`. The same error repeating is a bad config or a bad command. Do not leave an edit from an inside shell. Fix the image or the env and run again. A count of one may be a restart you did yourself. A rising count is a loop.
:::

## Interview Q&A

:::qa
Why does a container stop, and what is the first command?
---
A container stays alive only while its main process stays alive. When the process ends, the status becomes `Exited`. `docker ps` hides it. The first command is `docker ps -a`, with the exit code.

Then read `docker logs --tail`. Then take `ExitCode` and `OOMKilled` from `inspect`. `docker exec` works only while the status is `Up`. Exec fails on a stopped container. Read the logs before `rm`.
:::

:::qa
What is the difference between exit `137` and `OOMKilled`?
---
Exit `137` is `128` plus `9`, which is `SIGKILL`. `OOMKilled` true means the cgroup killed it at the memory limit. `OOMKilled` false means something else sent the kill, such as `kill -9` or the timeout after stop.

Do not call it OOM from the number alone. Raising the limit and finding a leak are different decisions. Read the log first. An immediate exit is often a missing jar or a wrong command, not memory.
:::

:::qa
Why are the logs empty?
---
`docker logs` shows stdout and stderr. If the process exited without printing, there are no lines. If the logging framework writes to a file, the logs look empty too. Give it a console appender.

The new container's name does not hold the old crash. Take the old id from `ps -a`. `rm` deletes the logs. `--tail 100` does not open the whole file. A lot of logs fill the host disk.
:::

:::qa
Why is `docker exec` not a permanent fix?
---
Exec is an extra process, not the main process. A file change made in the shell stays in the writable layer. The next image does not pick up that change. The next deploy leaves the old layer behind.

PID 1 should be `java -jar`. `/bin/sh -c` shows the shell form. Write the permanent fix in the Dockerfile or in the env, then run again. Distroless has no `sh`. There, logs and `inspect` are enough. Do not share the whole JSON. It can hold a secret.
:::
