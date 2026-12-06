---
title: Probes
slug: probes
section: kubernetes
code: none
description: "Liveness restarts, readiness removes the pod from the Service, and startup gives a slow boot time."
tags: [kubernetes, probe, readiness]
---

## Introduction

A probe is a check the kubelet runs inside the container or against its port. There are three kinds. If liveness fails, the kubelet restarts the container. If readiness fails, the pod leaves the Service endpoints and is not restarted. Startup is for a slow boot. Until startup succeeds, liveness and readiness wait. A slow Java app is not killed early by liveness. httpGet takes a path and a port. A TCP socket or a command is also possible. The sample is HTTP. The paths /health and /ready differ because being alive and being fit for traffic are different questions.

Do not use liveness in place of readiness. If the app is not ready yet but the process is fine, you get a restart loop. Remove it from readiness and let the process live. periodSeconds is how long until the next check. failureThreshold is how many failures before the action. A startup failureThreshold of 30 and a period of 2 seconds gives about a minute. That is not a company SLO. It is an example of a slow start. A bad probe makes CrashLoopBackOff while the app would have been fine. Run without liveness first, then add it.

## 1. Three checks

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Three checks
subtitle: Like Paytm showing Three checks
nodes: Dead | Restart | Care
captions: kill | new | loop
pill: ok | focus
step: 1. Dead | A failure means the process is treated as stuck. | focus: 0
step: 2. Restart | The kubelet restarts the container. | focus: 1
step: 3. Care | A wrong check is a restart loop. | focus: 2
:::

### 1.1 Liveness

:::steps
title: Liveness
subtitle: Like Paytm and Liveness
nodes: Dead | Restart | Care
captions: kill | new | loop
pill: ok | focus
step: 1. Dead | A failure means the process is treated as stuck. | focus: 0
step: 2. Restart | The kubelet restarts the container. | focus: 1
step: 3. Care | A wrong check is a restart loop. | focus: 2
:::

Liveness is for when the process is deadlocked and will not exit on its own. You can treat HTTP 500 or a timeout as failure. Only 200 is success. Do not tie /health to dependencies if you use it for liveness. If the database is down, restarting the process does not fix the database, and every pod restarts together. That makes the outage bigger. Liveness is only the health of this process. Dependencies belong to readiness.

initialDelaySeconds is the wait before the first check. After a startup probe this is less necessary, because startup already waits. If you set both, you wait twice. The sample uses startup and keeps liveness initialDelay at 0. periodSeconds is 10. A very small period makes CPU and log noise. A very large period catches a stuck process late. Choose a middle number and test it. There is no company millisecond here.

### 1.2 Readiness

:::steps
title: Readiness
subtitle: Like Paytm and Readiness
nodes: Out | Live | Dep
captions: svc | stay | ok
pill: ok | focus
step: 1. Out | A failure removes it from the endpoints. | focus: 0
step: 2. Live | The process keeps running. | focus: 1
step: 3. Dep | A dependency can be checked here. | focus: 2
:::

When readiness fails, the Service sends no traffic. The pod can show Running and READY 0/1. This is not CrashLoop. This is the right design when the cache is not warm or the database is not reachable yet. When the probe passes later, it returns to the endpoints. Clients see fewer errors. If you put liveness here, the kubelet restarts and the warm cache is gone again. In an interview, say this difference in one sentence.

Do not make readiness always pass. Then the pod takes traffic when it cannot answer. And do not leave it always failing, or the endpoints stay empty. Make /ready a real check: listener up, required config loaded. Not every outside dependency, or one slow remote removes you and builds a cascade. Judgment is required. The sample /ready is a different path from /health.

## 2. Startup

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Startup
subtitle: Like Paytm showing Startup
nodes: Hold | Fail | Once
captions: wait | kill | done
pill: ok | focus
step: 1. Hold | The other probes wait until startup succeeds. | focus: 0
step: 2. Fail | If startup itself fails, the container restarts. | focus: 1
step: 3. Once | After success, startup steps aside. | focus: 2
:::

### 2.1 A slow boot

:::steps
title: A slow boot
subtitle: Like Paytm and A slow boot
nodes: Hold | Fail | Once
captions: wait | kill | done
pill: ok | focus
step: 1. Hold | The other probes wait until startup succeeds. | focus: 0
step: 2. Fail | If startup itself fails, the container restarts. | focus: 1
step: 3. Once | After success, startup steps aside. | focus: 2
:::

A Java app can take 40 seconds. If liveness period is 10 and failureThreshold is 3, it restarts in 30 seconds. The app never becomes ready. A startup failureThreshold of 30 and a period of 2 seconds gives 60 seconds. After that, liveness uses its normal period. The numbers are examples. Measure your app's start time, not a company's. Take the time from a local container. Then set the threshold a little above it.

A startup probe can also be a command, such as a file that exists. httpGet is for when the server listens. The server does not listen at the very start, so keep failureThreshold high. A TCP probe only sees that the port is open, not an HTTP 500. HTTP is better when you want a status code. An exec probe is a command inside the container. That binary must be in the image. If wget is missing, exec fails. The sample is httpGet because the path is clear.

### 2.2 The port

:::steps
title: The port
subtitle: Like Paytm and The port
nodes: Same | Name | Local
captions: app | ok | in
pill: ok | focus
step: 1. Same | The probe port should match containerPort. | focus: 0
step: 2. Name | A named port can work too. | focus: 1
step: 3. Local | The probe comes from inside the pod network. | focus: 2
:::

The httpGet port 8080 is the container port, not the Service's 80. The kubelet checks the pod IP. The wrong port makes the probe fail forever, then liveness becomes a restart loop. describe events show Liveness probe failed. Connection refused means the wrong port or the server is not up yet. Timeout means the process is stuck or a network policy. Match the port first. Then the path.

Host header and scheme can be set too. The sample is http. https is for when the container listens with TLS. The wrong scheme fails. Keep HTTP for now. Build path /health in the app. A 404 is a probe failure. The nginx default page returns 200 only on /. /health is 404 until you create the route. That is why the sample assumes a pay-api image that serves those routes. Probe nginx on / if that is the image.

## 3. Loops

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Loops
subtitle: Like Paytm showing Loops
nodes: Dep | Ready | See
captions: no | yes | event
pill: ok | focus
step: 1. Dep | Do not make a dependency into liveness. | focus: 0
step: 2. Ready | Make it readiness. | focus: 1
step: 3. See | Events will show probe failed. | focus: 2
:::

### 3.1 A bad liveness

:::steps
title: A bad liveness
subtitle: Like Paytm and A bad liveness
nodes: Dep | Ready | See
captions: no | yes | event
pill: ok | focus
step: 1. Dep | Do not make a dependency into liveness. | focus: 0
step: 2. Ready | Make it readiness. | focus: 1
step: 3. See | Events will show probe failed. | focus: 2
:::

A classic outage: the database blinks, liveness fails, every pod restarts, and a new storm of connections hits the database. With readiness, pods leave the endpoints and the process stays alive. When the database returns, they become ready again. Liveness is only for deadlock. If you are not sure, remove liveness. Kubernetes runs without it. A wrong liveness does more harm. This is senior advice and it sounds strong in an interview.

restartPolicy Always is the default for Deployment pods. A probe restart joins that policy. A Job uses Never or OnFailure. The sample is a Deployment-style app. A probe failure treats a Job differently. The focus of this chapter is a long-running API. Do not stick liveness on a batch job without thinking. A job should finish, not restart.

### 3.2 Debug

:::steps
title: Debug
subtitle: Like Paytm and Debug
nodes: Desc | Ready | Log
captions: ev | col | app
pill: ok | focus
step: 1. Desc | describe events show the probe line. | focus: 0
step: 2. Ready | READY 0/1 can be a readiness failure. | focus: 1
step: 3. Log | The app log says why the check failed. | focus: 2
:::

Events in kubectl describe pod pay-api show Warning Unhealthy and HTTP probe failed. The message has the path and the status code. A 404 is different from connection refused. Look at the app line in the logs. If events say probe failed and the logs are empty, the path is wrong or the server did not bind. The READY column 0/1 is readiness or startup. If RESTARTS are rising, it is liveness or startup. Read the two columns apart.

kubectl get pod -o yaml shows the probes the cluster stored. Compare them to the file. If the file has readiness and the object does not, apply did not happen. The context can be wrong. Check current-context again. Probe debug also wastes time on the wrong cluster. Start with one pod locally.

## 4. Numbers

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Numbers
subtitle: Like Paytm showing Numbers
nodes: Per | Fail | Time
captions: gap | n | prod
pill: ok | focus
step: 1. Per | periodSeconds is the gap. | focus: 0
step: 2. Fail | failureThreshold is the count. | focus: 1
step: 3. Time | Total time is the product of the two. | focus: 2
:::

### 4.1 Threshold

:::steps
title: Threshold
subtitle: Like Paytm and Threshold
nodes: Per | Fail | Time
captions: gap | n | prod
pill: ok | focus
step: 1. Per | periodSeconds is the gap. | focus: 0
step: 2. Fail | failureThreshold is the count. | focus: 1
step: 3. Time | Total time is the product of the two. | focus: 2
:::

30 failures times 2 seconds is about 60 seconds, plus a little overhead. Give startup as long as your slowest normal start, plus a margin. 3 failures times 10 seconds gives liveness 30 seconds to catch a stuck process. This mental math is enough in an interview. The kubelet can add a little jitter. Do not turn the number into a promise. Measure your app.

timeoutSeconds is how long one check waits. The default of 1 second is fine on a small local app and fails on a loaded app. The sample can leave the default. If you write it, keep it smaller than the period. A large timeout and a small period overlap. Keep it simple. successThreshold for readiness can be more than 1, meaning ready only after several passes. The sample assumes 1. Raise it when the check is flaky.

### 4.2 Review

:::steps
title: Review
subtitle: Like Paytm and Review
nodes: Split | No | Port
captions: two | dep | box
pill: ok | focus
step: 1. Split | health and ready are different paths. | focus: 0
step: 2. No | No database inside liveness. | focus: 1
step: 3. Port | The port is the container's. | focus: 2
:::

As soon as you see a probe in a pull request, three questions. Is liveness a dependency? Is there a startup probe on a slow app? Does the port match containerPort? Three yes answers, then merge. If one is no, write the restart-loop risk. These review comments are useful. Valid YAML is not enough. Valid YAML can still take production down. A probe is in that category.

The sample assumes pay-api:1.4 has those routes. If you do not have that image, change the probe to nginx on / for a local test. The concept stays the same. Do not copy a company health URL. /health and /ready are generic enough. If your app's real path differs, write that. Do not force the sample.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

Startup gives about a minute: 30 times 2 seconds. Liveness is not a dependency check. The port is the container's 8080.

```yaml probes.yaml
apiVersion: v1
kind: Pod
metadata:
  name: pay-api
  labels:
    app: pay-api
spec:
  containers:
    - name: api
      image: pay-api:1.4
      ports:
        - containerPort: 8080
      startupProbe:
        httpGet:
          path: /health
          port: 8080
        failureThreshold: 30
        periodSeconds: 2
      readinessProbe:
        httpGet:
          path: /ready
          port: 8080
        periodSeconds: 5
      livenessProbe:
        httpGet:
          path: /health
          port: 8080
        periodSeconds: 10
```

Example output, not run in CI:

```output
pod/pay-api created
```

READY 0/1 can be a readiness failure, not a restart. RESTARTS rise when liveness kills the container. The output is an example.

```bash probe-events.sh
kubectl describe pod pay-api
```

Example output, not run in CI:

```output
Name: pay-api
Status: Running
Warning  Unhealthy  Liveness probe failed: HTTP probe failed with statuscode: 404
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Paytm running one command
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
line: Liveness restarts a stuck process. Readiness only removes traffic. | Use this as the one-sentence split.
line: I do not put a database check on liveness. | Use this to avoid a restart storm.
line: Startup gives a slow app time before liveness begins. | Use this for Java boot.
line: The probe port is the container port, not the Service port. | Use this when the check always refuses.
line: READY 0/1 can be healthy design. Rising restarts are not. | Use this while reading get pods.
line: If I am not sure, I remove liveness and keep readiness. | Use this in review.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three checks.** Liveness is for when the process is deadlocked and will not exit on its own. You can treat HTTP 500 or a timeout as failure. Only 200 is success. Do not tie /health to dependencies if you use it for liveness. If the database is down, restarting the process does not fix the database, and every pod restarts together. That makes the outage bigger. Liveness is only the health of this process. Dependencies belong to readiness.
- **2. Startup.** A Java app can take 40 seconds. If liveness period is 10 and failureThreshold is 3, it restarts in 30 seconds. The app never becomes ready. A startup failureThreshold of 30 and a period of 2 seconds gives 60 seconds. After that, liveness uses its normal period. The numbers are examples. Measure your app's start time, not a company's. Take the time from a local container. Then set the threshold a little above it.
- **3. Loops.** A classic outage: the database blinks, liveness fails, every pod restarts, and a new storm of connections hits the database. With readiness, pods leave the endpoints and the process stays alive. When the database returns, they become ready again. Liveness is only for deadlock. If you are not sure, remove liveness. Kubernetes runs without it. A wrong liveness does more harm. This is senior advice and it sounds strong in an interview.
- **4. Numbers.** 30 failures times 2 seconds is about 60 seconds, plus a little overhead. Give startup as long as your slowest normal start, plus a margin. 3 failures times 10 seconds gives liveness 30 seconds to catch a stuck process. This mental math is enough in an interview. The kubelet can add a little jitter. Do not turn the number into a promise. Measure your app.

## Practice Questions

1. What is the difference between liveness and readiness?

:::answer
**Answer:** Liveness restarts. Readiness removes it from the Service and lets the process live.

1. Deadlock is the job of liveness.
2. A warm cache is the job of readiness.
3. READY 0/1 is not necessarily a crash.
4. Rising RESTARTS point at liveness.

**Edges:** Do not make the database into liveness. Every pod will restart together.
:::

2. How does a startup probe save a slow Java app?

:::answer
**Answer:** Until startup passes, liveness waits. The app gets boot time.

1. failureThreshold times period is about the total time.
2. 30 times 2 seconds is about a minute.
3. Measure your own app's start.
4. After success, startup steps aside.

**Edges:** Setting both initialDelay and startup waits twice.
:::

3. Why is the probe port not the Service port?

:::answer
**Answer:** The kubelet checks the container port on the pod IP.

1. 8080 is the sample container port.
2. The wrong port becomes a restart loop.
3. A 404 means the path is wrong.
4. Connection refused means the server is not listening.

**Edges:** nginx will 404 on /health until a route exists. Use /.
:::

4. Why is an always-pass readiness bad?

:::answer
**Answer:** The pod will take traffic when it cannot answer.

1. Always fail keeps endpoints empty.
2. /ready should check the listener and config.
3. Every dependency can build a cascade.
4. Judgment is required.

**Edges:** A TCP probe does not see an HTTP 500.
:::

5. How does a probe failure show in events?

:::answer
**Answer:** Warning Unhealthy and HTTP probe failed, with the path.

1. RESTARTS and READY are different columns.
2. If logs are empty, it is the bind or the path.
3. Compare get -o yaml with the file.
4. The wrong context wastes time.

**Edges:** Do not put liveness on a Job without thinking. A job should finish.
:::

6. What are the three review questions?

:::answer
**Answer:** Liveness is not a dependency, startup exists on a slow app, and the port matches.

1. Valid YAML can still make a loop.
2. Numbers should come from the app start time.
3. Do not invent a company SLO.
4. Run without liveness first.

**Edges:** Keep timeoutSeconds smaller than the period.
:::

## Assignment

Write a pod YAML with startup, readiness, and liveness httpGet. Put /health on liveness and startup, /ready on readiness, port 8080. Write failureThreshold and period and one line of math for the total startup time. If you have a local cluster, set a wrong port, read the events, then the right port. If not, write the difference between the three probes. Do not use a company health URL.

## Q&A

:::qa
What do the three probes do?
---
Liveness failure restarts. Readiness failure removes the pod from the endpoints and leaves the process alive. The other probes wait until startup succeeds. If startup itself fails, it restarts.

/health is this process. /ready is fit for traffic. Do not turn a dependency into liveness. One blink then restarts every pod.
:::

:::qa
How do you choose startup numbers?
---
Measure your app's slow start. failureThreshold times periodSeconds should be a little more. 30 times 2 is about one minute. It is an example, not an SLO.

Do not double the wait with initialDelay. Keep timeout smaller than the period. There can be jitter. Do not turn the number into a promise.
:::

:::qa
Why are READY 0/1 and rising RESTARTS different?
---
0/1 means readiness or startup is failing now, and the process can still be running. Rising RESTARTS means liveness or startup killed the container. describe events show the path and the code.

404 is the wrong path. Connection refused is the port or the bind. Empty logs mean the server never started. nginx will 404 on /health.
:::

:::qa
How does a bad liveness make an outage worse?
---
On a database blink every pod restarts, then a storm of connections. Readiness takes pods off traffic and lets the process stay. When the database returns, they become ready.

If you are not sure, remove liveness. Kubernetes runs without it. Valid YAML can still make this mistake. The three review questions are about this.
:::

:::qa
Why does the probe not use the Service port?
---
The kubelet checks the pod IP and the container port. Service 80 is a proxy. The probe should be on 8080 if the app listens there.

The wrong port is a restart loop. A named port can work. TCP only sees the socket, not the HTTP code. httpGet is for the status.
:::

:::qa
Why is a probe different on a Job?
---
A Job wants to finish. restartPolicy is Never or OnFailure. Liveness can restart it again and again. A long-running API is the Deployment topic.

The sample pay-api is Deployment style. Do not put a probe on a batch job without thinking. Let the process finish first.
:::

