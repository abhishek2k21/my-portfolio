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

When a container crashes immediately and you run `docker rm`, its logs disappear along with the container and you lose the reason it failed. In interviews, you will be asked about exit code `137`, `OOMKilled`, and when `docker exec` works. Where you'll see this in a real job is following a clear debugging order: `ps -a` first, then `logs`, then `State` from `inspect`, and `docker exec` only while the container is still running. Remember that a crash loop repeats the same error endlessly and can fill up the disk. This chapter walks through that debugging sequence from status check to permanent fix.

## Definition

A container stops whenever its main process exits. The English term is container exit. `docker ps -a` shows the container's status and exit code, `docker logs` prints its stdout and stderr, and the `State` object in `docker inspect` records `Status`, `ExitCode`, `OOMKilled`, and `Error`. `docker exec` only works on a running container; it fails on a stopped one.

For example, exit code `137` with `OOMKilled: false` means `SIGKILL` killed the process rather than a memory limit, whereas `OOMKilled: true` means the cgroup killed it for exceeding memory. Never guess the cause from the exit number alone.

## How it works

### The exit code and a restart

`docker ps` lists only `Up` containers, making a crashed container look like it vanished, so run `docker ps -a` to see `Exited (1)` or `Exited (0)`. Confirm the exact container name—especially when Compose adds a project prefix or old `Exited` rows sit around—using `--filter name=web`. Status `Created` means the container never started, while `Exited` is the normal stopped state.

Exit code `0` means the process finished without an error, which is still a bug if you expected a server to stay running in the foreground. Exit `1` indicates an application error, `137` (`128 + 9`) indicates `SIGKILL`, and `143` (`128 + 15`) indicates `SIGTERM`—often normal when `docker stop` shuts down an app cleanly. If you see `137` without having stopped the container yourself, check the `OOMKilled` flag and the logs together before deciding whether it was an out-of-memory kill or an external `kill -9`.

`--restart unless-stopped` is helpful for recovering from rare crashes, but harmful when bad config kills the process every second. In a crash loop, stop it with `docker update --restart no web` so you can inspect a single failure, and check `State.RestartingCount` to distinguish a one-off restart from a continuous loop. Always put the fix in the Dockerfile or environment variables rather than editing a running container.

### Logs belong on stdout

Use `docker logs --tail 100 web` to read the last 100 lines without flooding your terminal (`-f` follows live output, and `--timestamps` adds timestamps). Always write application logs to stdout and stderr rather than a file inside the container so `docker logs` can capture them without filling container storage.

If a container is `Exited` with empty logs, the process either exited before printing anything or your logging framework is writing to a file appender instead of a console appender (which is an app configuration issue, not a Docker bug). Make sure you check the crashed container's ID from `ps -a` rather than looking at a newly started container with the same name, and never run `docker rm` immediately after a crash since `rm` deletes the logs. An immediate one-second exit usually points to a wrong `ENTRYPOINT`, missing jar, or missing config file shown in the exception.

### Inspect, exec, and where the fix is written

`docker inspect web` outputs a large JSON document, so use `--format` to extract only `State`. Read the logs before raising a memory limit, or you risk masking a memory leak. When a container is running, `docker exec -it web sh` opens a shell inside it for inspection (such as running `ls`, `env`, or `cat /proc/1/cmdline` to verify PID 1 is `java -jar` rather than `/bin/sh -c`).

Remember that any edit made inside `docker exec` lives only in that container's writable layer and disappears on the next image build or deploy. Treat `exec` strictly as a diagnostic tool, apply the permanent fix in your Dockerfile or environment configuration, and share only the exit code, `OOMKilled` flag, and relevant log line with teammates—never paste the full `inspect` JSON, which may contain secret environment variables.

| | `docker logs` | `docker inspect` |
| --- | --- | --- |
| What it is | The lines from stdout and stderr | The `State` object: status, exit, OOM |
| Syntax | `docker logs --tail 100 web` | `docker inspect web --format` on the State fields |
| When to use | What the app printed | Whether code `137` was memory or `SIGKILL` |
| Speed or memory | `--tail` does not open the whole file on disk | One JSON read, and it does not start a process |
| Common pitfall | Calling empty logs a Docker bug | Reading the exit code alone and calling it OOM |

Read the logs first, then `OOMKilled` from `inspect`, because code `137` alone does not prove memory.

## Example

First `ps -a`, then logs, then the three `State` fields. Read `137` together with `OOMKilled`. The numbers are examples.

```bash why-stopped.sh
docker ps -a --filter name=web
docker logs --tail 20 web
docker inspect web --format 'status={{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}'
```

```output
NAMES   STATUS
web     Exited (137) 8 seconds ago
Exception in thread "main" java.lang.IllegalStateException: demo
status=exited exit=137 oom=false
```

This runs when the container is running. `cmdline` should show `java`. If you see `sh -c`, the `ENTRYPOINT` is shell form. 

```bash pid-one.sh
docker exec web cat /proc/1/cmdline
```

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
