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

Without a check, a crashed process keeps taking traffic, or a healthy slow start gets killed too soon. A probe is a repeated check from the kubelet. A failed liveness check restarts the container. A failed readiness check removes the pod from the Service and does not restart it. An interviewer asks for the three probes and what each one does. Where you'll see this in a real job is a liveness path that looks only at this process, not the database, so one dependency outage does not restart every pod.

## Definition

A probe is a check the kubelet runs against the container again and again. That is the English term. The three results differ. A failed liveness check means the process is stuck, so the kubelet restarts the container. A failed readiness check means do not send traffic yet, so the pod leaves the endpoints and the process stays up. A startup probe gives a slow boot time to become ready. Until startup succeeds, liveness and readiness wait.

A tiny example: `httpGet` on path `/health` and port `8080`. `200` is success. `500` or a timeout is failure. This path is a sample, not a company health URL.

## How it works

### Liveness is only for a stuck process

Use liveness when the process is deadlocked and will not exit on its own. HTTP `200` is success. `500` or a timeout is failure. `failureThreshold` is how many failures in a row cause the action. `periodSeconds` is the gap between checks. `timeoutSeconds` is how long one check may take to answer. `initialDelaySeconds` waits after start before the first check. Do not treat these numbers as a company SLO. They are kubelet timers.

Do not put a dependency on liveness. If the database is down, restarting the process does not fix the database. If every pod restarts together, the outage gets larger. `/health` should only say that this process can answer. Use readiness for a dependency. A wrong liveness check creates CrashLoopBackOff while the app is fine. Run without liveness first, then add it.

### Readiness is the gate for traffic

A failed readiness check does not restart the container. The pod leaves the Service endpoints. The READY column shows `0/1`, STATUS can stay Running, and RESTARTS do not rise. The process is fine and not ready for requests yet. A cache may still be loading, or a dependency may be down. When the check passes, the pod returns to the list.

Do not use liveness for "not ready yet." That builds a restart loop. Remove the pod from traffic and let the process live. `periodSeconds: 5` and `failureThreshold: 3` mean the pod leaves after about fifteen seconds of failure. Until then the old endpoint can still take traffic. Smaller numbers flap. Larger numbers leave a bad pod on the list for longer.

### Startup, HTTP, TCP, and a command

A startup probe protects a slow boot. Until it succeeds, liveness and readiness do not start. `failureThreshold: 30` and `periodSeconds: 2` give about one minute. That is not a company boot budget. It is a sample for a slow start. Without startup, a slow app dies on the first liveness check, because `/health` is not listening yet.

`httpGet` takes a path and a port. The port is the container port, not the Service port `80`. The sample uses `8080`. `tcpSocket` only checks that the port is open. It does not catch an HTTP `500`. `exec` runs a command in the container. Exit `0` is success, and any other code is failure. The HTTP sample exists because the paths can ask different questions: `/health` means alive, `/ready` means able to take traffic. Keep those paths apart.

`successThreshold` is how many successes in a row count as a pass. Readiness sometimes uses more than `1`, so one lucky `200` does not open traffic at once. Liveness keeps that number at `1`, because one success after a restart is enough. The sample leaves the default. `timeoutSeconds` is the time for one check. Do not make it longer than the period, or the next check overlaps. A wrong port shows a timeout, not status `500`.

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

Guess whether RESTARTS rises on a readiness failure before you read the output. The text below is example output, not a live cluster.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    0/1     Running   0          20s
```

READY is `0/1` and RESTARTS is `0`. The process is running. `/ready` did not pass, so the Service will not choose this pod. This is not CrashLoop.

A liveness failure increases restarts. The text below is example output. kubectl is not running here.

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
