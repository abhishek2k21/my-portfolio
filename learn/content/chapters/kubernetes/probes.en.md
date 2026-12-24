---
title: "Probes"
slug: probes
section: kubernetes
description: "Liveness restarts the container. Readiness removes the pod from the Service. A startup probe gives a slow boot time."
tags: ["kubernetes", "probe", "readiness"]
code: none
template: concept
---

## Why it matters

Without health checks, a crashed or deadlocked process keeps receiving traffic, while a healthy but slow-starting app gets killed too early. A probe is a periodic check run by the kubelet: a failed liveness check restarts the container, whereas a failed readiness check removes the pod from the Service without restarting it. Interviewers ask about all three probes and how each one behaves. In a real job, your liveness path checks only the process itself—never the database—so a single dependency outage does not restart every pod at once.

## Definition

A **probe** is a repeated health check that the kubelet runs against a container. Each of the three probe types leads to a different action: a failed **liveness** probe means the process is stuck, so the kubelet restarts the container; a failed **readiness** probe means the pod should not take traffic yet, so it is removed from Service endpoints while the process stays running; and a **startup** probe gives a slow-booting container time to initialize by holding off liveness and readiness until startup succeeds.

As a small example, an `httpGet` probe on path `/health` and port `8080` treats HTTP `200` as success and `500` or a timeout as failure. This path is just a sample, not a real company health URL.

## How it works

### Liveness is only for a stuck process

Use a liveness probe to catch a process that is deadlocked and will not exit on its own. An HTTP `200` counts as success, while `500` or a timeout counts as failure. Several timers control how the kubelet runs it: `initialDelaySeconds` waits after container start before the first check, `periodSeconds` sets the interval between checks, `timeoutSeconds` limits how long each check can wait, and `failureThreshold` sets how many consecutive failures trigger a restart. Treat these numbers as kubelet timers rather than company SLOs.

Never check an external dependency inside your liveness probe. If the database goes down, restarting your app container will not fix the database—and restarting every pod together will only make the outage worse. Keep `/health` focused strictly on whether the process itself can respond, and use readiness for dependencies. A misconfigured liveness probe can trigger `CrashLoopBackOff` even when the app is fine, so run without liveness first and add it carefully.

### Readiness is the gate for traffic

When a readiness probe fails, the kubelet does not restart the container; instead, it removes the pod from the Service's endpoints. In `kubectl get pods`, `READY` shows `0/1` while `STATUS` stays `Running` and `RESTARTS` does not increase. This signals that the process is healthy but not ready for requests—perhaps a cache is still warming up or a dependency is temporarily down—and once the check passes again, the pod rejoins the endpoints.

Never use liveness for a "not ready yet" condition, because that creates an endless restart loop. With `periodSeconds: 5` and `failureThreshold: 3`, the pod is removed from traffic after roughly fifteen seconds of failures (until then, the endpoint can still receive requests). Smaller numbers risk flapping, while larger numbers keep an unready pod in rotation longer.

### Startup, HTTP, TCP, and a command

A startup probe protects slow-booting apps by pausing liveness and readiness checks until startup succeeds. For instance, `failureThreshold: 30` with `periodSeconds: 2` gives the container about one minute to boot (a sample budget for slow startup, not a company rule). Without a startup probe, a slow app gets killed by its first liveness check before `/health` even starts listening.

`httpGet` checks an HTTP path on the container port (such as `8080` in our sample, not the Service port `80`). `tcpSocket` only verifies that a TCP port is open, so it cannot catch an HTTP `500` error, while `exec` runs a command inside the container and treats exit code `0` as success. Using HTTP lets `/health` and `/ready` answer two separate questions cleanly.

`successThreshold` defines how many consecutive successes are needed to pass: readiness sometimes uses more than `1` so a single lucky `200` does not immediately open traffic, while liveness always stays at `1`. Also keep `timeoutSeconds` shorter than `periodSeconds` so checks never overlap, and remember that pointing a probe at the wrong port produces a timeout rather than an HTTP `500`.

| | Liveness | Readiness |
| --- | --- | --- |
| What it is | Whether the process is stuck | Whether it can take traffic |
| Syntax | `livenessProbe` | `readinessProbe` |
| When to use | Deadlock, the process will not exit | Not ready yet, the process is fine |
| Speed or memory | A restart is a new container | No restart, only off the endpoints |
| Common pitfall | Checking the database and restarting everyone | Using liveness here and building a loop |

Choose readiness for "not ready yet," and keep liveness for a stuck process, because readiness does not restart and liveness can kill every pod together.

## Example

This Deployment uses `/health` for liveness and `/ready` for readiness. Port `8080` is the container port. Startup is not in this sample. Do not apply it to a company cluster. kubectl is not running here.

```yaml probes.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: demo-web
  template:
    metadata:
      labels:
        app: demo-web
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
            periodSeconds: 5
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /health
              port: 8080
            periodSeconds: 10
            failureThreshold: 3
```

Guess whether RESTARTS rises on a readiness failure before you read the output.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    0/1     Running   0          20s
```

READY is `0/1` and RESTARTS is `0`. The process is running. `/ready` did not pass, so the Service will not choose this pod. This is not CrashLoop.

A liveness failure increases restarts.

```output
NAME                        READY   STATUS             RESTARTS   AGE
demo-web-7d9f8b6c4-bbbbb    0/1     CrashLoopBackOff   4          3m
```

`4` restarts means the kubelet killed the container again and again. If `/health` is stuck on a dependency, this is the loop you get. Keep the path on the health of the process only.

Try it yourself. How does a startup probe protect a slow app from the first liveness check?

:::answer
Until startup succeeds, liveness and readiness wait. The slow process gets time to listen on `/health`. The window is `failureThreshold` times `periodSeconds`. Without startup, the first liveness failure restarts the container while the app is still booting.
:::

## Common mistakes

- Putting a database call on `/health`. When the database is down, every pod restarts, and the database stays down.
- Restarting with liveness for "not ready yet." Readiness shows `0/1` and lets the process live.
- Writing the Service port `80` as the probe port. The kubelet checks the container port, `8080` in the sample.
- Setting `failureThreshold: 1` and a tiny `periodSeconds`. One slow answer becomes CrashLoop.
- Expecting a TCP probe to catch HTTP `500`. TCP only sees that the port is open.

## Summary

- **Check.** A probe is a repeated kubelet check. `200` is success. A timeout or `500` is failure.
- **Liveness.** Failure restarts the container. Use it only for a stuck process, not for a dependency.
- **Readiness.** Failure removes the pod from endpoints. RESTARTS do not rise. The process stays up.
- **Startup.** Liveness waits during a slow boot. The window is `failureThreshold` times the period.
- **Path.** `/health` and `/ready` are different questions. The port is the container port, not the Service port.

The next chapter, Horizontal Pod Autoscaler, changes the replica count from the CPU request.

## Practice

1. READY is `0/1`, STATUS is Running, and RESTARTS is `0`. Which probe is failing, and where does traffic go?

:::answer
This is a readiness failure. The process is running, so liveness did not restart it. The pod is off the Service endpoints. Another ready pod takes the traffic. If none are ready, the connection fails. Do not delete the pod to "fix" liveness. Look at why `/ready` fails.
:::

2. There is no startup probe, and the app listens on `/health` only after a minute. What happens?

:::answer
Liveness can fail first, because the path is not listening yet. When `failureThreshold` is used up, the kubelet restarts the container. The app dies before boot finishes. A startup probe holds liveness during that window. After success, liveness and readiness start.
:::

## Interview Q&A

:::qa
What is the difference between liveness and readiness?
---
Liveness asks whether the process is stuck. On failure the kubelet restarts the container. Readiness asks whether it is ok to send traffic now. On failure the pod leaves the endpoints and the process stays up. READY `0/1` with RESTARTS `0` shows a readiness failure. CrashLoop and rising restarts show a liveness failure. Do not put both questions on one path.
:::

:::qa
Why should liveness not check the database?
---
If the database is down, a restart does not fix it. If every pod restarts together, the outage grows. `/health` should only say that this process can answer. If a dependency is down, fail readiness so traffic moves to another ready pod or stops. Liveness is right when the process is deadlocked and will not exit on its own.
:::

:::qa
How does a startup probe protect a slow app?
---
Until startup succeeds, liveness and readiness wait. `failureThreshold: 30` and `periodSeconds: 2` give about one minute. That is not a company SLO. It is a sample for a slow boot. Without startup, the first liveness check fails on `/health` and restarts the container before the app is listening. After success, the normal probes run.
:::

:::qa
What is the difference between `httpGet`, TCP, and exec?
---
`httpGet` reads the HTTP status on a path and port. `200` is success and `500` is failure. `tcpSocket` only checks that the port is open, so it misses `500`. `exec` runs a command in the container. Exit code `0` is success. The port must be the container port, not the Service's published port. The sample uses HTTP because `/health` and `/ready` can ask different questions.
:::
