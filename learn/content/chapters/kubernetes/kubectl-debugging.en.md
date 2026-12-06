---
title: "kubectl Debugging"
slug: kubectl-debugging
section: kubernetes
code: none
description: "Use get, describe, logs, previous logs, exec, and can-i to find why a pod did not start."
tags: [kubernetes, kubectl, debug]
---

## Introduction

The kubectl debug order is short. current-context and the namespace first. Then get pods, the status word. Then describe events. Then logs, and on CrashLoop logs --previous. Exec only when the pod is Running. port-forward when you want to see the Service from the laptop. auth can-i when the command is forbidden. This is like Docker debug, but there are more objects and events. The sample is one replica of menu-api. The output is an example. A company incident dump is not here. Do not lift a Secret from describe, and do not print a value from get secret.

Pending is schedule or resources. ContainerCreating is pull. ImagePullBackOff is the name or the registry. CrashLoopBackOff is the process. Running but READY 0/1 is a probe. Running 1/1 but the client fails is the Service or the Ingress. The next command differs for each status. Do not exec on all of them. A stopped container does not take exec. Previous logs are the previous container instance. When current logs are empty, they show the crash. Sort events by time. The first warning is often the reason, not the last line.

## 1. Context

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Context
subtitle: Like PhonePe showing Context
nodes: Ctx | Ns | All
captions: cluster | room | ns
pill: ok | focus
step: 1. Ctx | current-context is the cluster. | focus: 0
step: 2. Ns | -n is the namespace. | focus: 1
step: 3. All | -A is every namespace, carefully. | focus: 2
:::

### 1.1 Where you are

:::steps
title: Where you are
subtitle: Like PhonePe and Where you are
nodes: Ctx | Ns | All
captions: cluster | room | ns
pill: ok | focus
step: 1. Ctx | current-context is the cluster. | focus: 0
step: 2. Ns | -n is the namespace. | focus: 1
step: 3. All | -A is every namespace, carefully. | focus: 2
:::

kubectl config current-context tells the cluster in one line. On the wrong cluster you think the pod is missing. It is somewhere else. kubectl config set-context --current --namespace=default sets the room so you do not type -n on every command. A wrong default namespace also shows missing pods. Look at the list with get ns. Do not guess a company namespace name. Keep your local default.

kubectl get pods -A shows every namespace. In a long list you can read another team's pod by mistake. Filter debug with your label, -l app=menu-api. Do not make -A a habit. Use it only when the name is nowhere. Wide output shows the IP and the node. Keep the IP in a ticket only when it is needed, and remember it is ephemeral.

### 1.2 can-i

:::steps
title: can-i
subtitle: Like PhonePe and can-i
nodes: Yes | No | As
captions: ok | rbac | user
pill: ok | focus
step: 1. Yes | yes means the command is allowed. | focus: 0
step: 2. No | no is RBAC, not a bug. | focus: 1
step: 3. As | --as checks as another user. | focus: 2
:::

kubectl auth can-i create deployments returns yes or no. If you get Forbidden, run can-i first. The YAML can be fine. You were not given the verb. Ask a cluster admin for the role. Do not force the object. can-i get secrets should be no in production if you do not need the value. The sample yes is an example. It will differ for your user.

The service account inside a pod is different from your kubectl user. The app's can-i checks are separate. Your kubectl can work and the app can get forbidden. That is normal. Look for an RBAC message in the app logs. Then can-i for that service account. Do not treat the two users as one.

## 2. Events and logs

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Events and logs
subtitle: Like PhonePe showing Events and logs
nodes: Bot | Warn | Sort
captions: ev | first | time
pill: ok | focus
step: 1. Bot | Events are at the bottom. | focus: 0
step: 2. Warn | The first warning is the reason. | focus: 1
step: 3. Sort | Sort by time. | focus: 2
:::

### 2.1 describe

:::steps
title: describe
subtitle: Like PhonePe and describe
nodes: Bot | Warn | Sort
captions: ev | first | time
pill: ok | focus
step: 1. Bot | Events are at the bottom. | focus: 0
step: 2. Warn | The first warning is the reason. | focus: 1
step: 3. Sort | Sort by time. | focus: 2
:::

kubectl describe pod name shows events: Scheduled, Pulling, Pulled, Created, Started, or Failed. Warning Unhealthy is a probe. FailedScheduling is resources. Back-off restarting is the crash loop. Read these lines from the top. The last line can repeat and the real reason stays above. kubectl get events --sort-by=.lastTimestamp puts namespace events on a clock. If there are many events, filter with a field-selector on involvedObject.name. The sample is short.

Events disappear after about an hour. An old crash may not be in describe. Then logs --previous or monitoring. So describe immediately, not tomorrow. Do not treat an event as a permanent record. Company event history is not here. Your local cluster keeps a short memory. Write down what you see now.

### 2.2 logs --previous

:::steps
title: logs --previous
subtitle: Like PhonePe and logs --previous
nodes: Now | Prev | Empty
captions: live | crash | why
pill: ok | focus
step: 1. Now | logs is the current container. | focus: 0
step: 2. Prev | --previous is the previous instance. | focus: 1
step: 3. Empty | If current is empty, look at previous. | focus: 2
:::

In a CrashLoop a new container starts and the old stdout is left behind. kubectl logs pod --previous is that old stdout. Without the flag you see empty logs or only the new start. A Java exception is often in previous. Add --tail 100. The container name -c is for when the pod has two containers. The wrong -c is empty logs. Take the container name from describe first.

logs follow -f is for when you want to watch live. Ctrl-C stops the follow, not the pod. In production, do not walk away from follow. Terminal history fills up. One --tail is enough. If a secret is printed, do not paste that line into a ticket. Rotate it. The sample log is a demo exception.

## 3. Exec and forward

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Exec and forward
subtitle: Like PhonePe showing Exec and forward
nodes: Run | Sh | Tmp
captions: only | image | fix
pill: ok | focus
step: 1. Run | Only a Running pod. | focus: 0
step: 2. Sh | sh must be in the image. | focus: 1
step: 3. Tmp | An inside edit is temporary. | focus: 2
:::

### 3.1 exec

:::steps
title: exec
subtitle: Like PhonePe and exec
nodes: Run | Sh | Tmp
captions: only | image | fix
pill: ok | focus
step: 1. Run | Only a Running pod. | focus: 0
step: 2. Sh | sh must be in the image. | focus: 1
step: 3. Tmp | An inside edit is temporary. | focus: 2
:::

kubectl exec -it pod -- sh is a shell. -- is required so flags are not read as the pod's. Distroless has no sh. Then logs and previous. For one command, kubectl exec pod -- printenv APP_MODE. Drop -it in a script. The output can contain a secret. Use printenv carefully. The sample expects APP_MODE demo. If it is empty, the ConfigMap was not mounted.

Editing a file with exec and thinking it is fixed is wrong. The new pod will come from the template. Change the Dockerfile or the ConfigMap and roll out. During debug, exec is fine for looking. The permanent change belongs in git. This is the same Docker rule, now on a pod.

### 3.2 port-forward

:::steps
title: port-forward
subtitle: Like PhonePe and port-forward
nodes: Tun | Svc | Not
captions: local | or | ing
pill: ok | focus
step: 1. Tun | This is a local tunnel. | focus: 0
step: 2. Svc | It can target a svc or a pod. | focus: 1
step: 3. Not | This is not an Ingress. | focus: 2
:::

kubectl port-forward svc/menu-api 8080:80 joins the laptop's 8080 to the Service's 80. curl localhost:8080 works then. When you Ctrl-C, it stops. Another user cannot use it. It is a debug path. The production path is an Ingress or a LoadBalancer. Forward to a pod IP also works, but it breaks when the pod dies. The Service is the better target.

Port already allocated means 8080 is busy on the laptop. Write another local port, 18080:80. The left of the colon is the laptop. The right is the Service. Like Docker -p. The wrong side makes curl fail. First look at get svc PORT. Then forward. Then curl. Three steps. The sample is 8080:80 because the Service port is 80 and you want 8080 locally.

## 4. One runbook

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: One runbook
subtitle: Like PhonePe showing One runbook
nodes: Pend | Crash | Ready
captions: desc | prev | probe
pill: ok | focus
step: 1. Pend | On Pending, describe scheduling. | focus: 0
step: 2. Crash | On CrashLoop, logs previous. | focus: 1
step: 3. Ready | On 0/1, probe events. | focus: 2
:::

### 4.1 From status to command

:::steps
title: From status to command
subtitle: Like PhonePe and From status to command
nodes: Pend | Crash | Ready
captions: desc | prev | probe
pill: ok | focus
step: 1. Pend | On Pending, describe scheduling. | focus: 0
step: 2. Crash | On CrashLoop, logs previous. | focus: 1
step: 3. Ready | On 0/1, probe events. | focus: 2
:::

Pending: describe, FailedScheduling, cpu or memory or a taint. ImagePullBackOff: the image name and imagePullSecrets. CrashLoopBackOff: logs --previous, the exception. READY 0/1 and stable RESTARTS: readiness. Rising RESTARTS: liveness. 1/1 and the client fails: endpoints, then the Ingress. Remember this table. The next command is different on each row. Do not run one command on everything.

kubectl diff -f file tells the gap between the cluster and the file before apply. In debug too: did what you think get applied. If there is a gap, start there. If the objects are fine and the file differs, the next apply will surprise you. If Helm is in the path, helm template first. Then these kubectl tools. After a package, the runbook is still this.

### 4.2 What to share

:::steps
title: What to share
subtitle: Like PhonePe and What to share
nodes: Line | No | No
captions: one | sec | all
pill: ok | focus
step: 1. Line | The status, one event, one log line. | focus: 0
step: 2. No | Not the secret value. | focus: 1
step: 3. No | Not the whole -o yaml. | focus: 2
:::

In a ticket: name, namespace, status, RESTARTS, one Warning event, and the last line of the exception. That is enough for someone else to start. A full describe is long and sometimes sensitive with env references. Never get secret. An IP only when the debug is network, and say it is ephemeral. The sample output shows this shape.

DevOps in this course becomes practical here. From Git to an image, from an image to a pod, from a pod to a Service, from a Service to an Ingress, from a probe to a rollout, from Helm to repeat, from kubectl to the truth. Every demo number in the chapters was fake. You can run this order on a local cluster. On a company cluster, only when you have the role and you have checked the context. That is the last habit.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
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

Context first, then get, then describe. On CrashLoop use --previous. The output is an example. There is no secret value in it.

```bash debug-pod.sh
kubectl config current-context
kubectl get pods -l app=menu-api
kubectl logs deploy/menu-api --tail=20 --previous
```

Example output, not run in CI:

```output
kind-demo
NAME                        READY   STATUS             RESTARTS   AGE
menu-api-7d9f8b6c4-abcde   0/1     CrashLoopBackOff   3          4m
Exception in thread "main" java.lang.IllegalStateException: demo
```

yes is an example. Your user can get no. That is not a bug. It is RBAC. get secrets is not run here.

```bash can-i.sh
kubectl auth can-i create deployments
```

Example output, not run in CI:

```output
yes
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
line: I check the context and the namespace before I say the pod is missing. | Use this at the start of every debug.
line: On CrashLoop I read logs previous, not only the current empty start. | Use this when logs look blank.
line: Forbidden means I lack a verb. I run can-i before I edit the YAML. | Use this on an RBAC error.
line: exec is for looking. The permanent fix is in git. | Use this after a live shell.
line: port-forward is my tunnel. It is not the Ingress. | Use this when a teammate wants a shared URL.
line: I share one event and one log line, not the secret and not the whole object. | Use this when writing a ticket.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Context.** kubectl config current-context tells the cluster in one line. On the wrong cluster you think the pod is missing. It is somewhere else. kubectl config set-context --current --namespace=default sets the room so you do not type -n on every command. A wrong default namespace also shows missing pods. Look at the list with get ns. Do not guess a company namespace name. Keep your local default.
- **2. Events and logs.** kubectl describe pod name shows events: Scheduled, Pulling, Pulled, Created, Started, or Failed. Warning Unhealthy is a probe. FailedScheduling is resources. Back-off restarting is the crash loop. Read these lines from the top. The last line can repeat and the real reason stays above. kubectl get events --sort-by=.lastTimestamp puts namespace events on a clock. If there are many events, filter with a field-selector on involvedObject.name. The sample is short.
- **3. Exec and forward.** kubectl exec -it pod -- sh is a shell. -- is required so flags are not read as the pod's. Distroless has no sh. Then logs and previous. For one command, kubectl exec pod -- printenv APP_MODE. Drop -it in a script. The output can contain a secret. Use printenv carefully. The sample expects APP_MODE demo. If it is empty, the ConfigMap was not mounted.
- **4. One runbook.** Pending: describe, FailedScheduling, cpu or memory or a taint. ImagePullBackOff: the image name and imagePullSecrets. CrashLoopBackOff: logs --previous, the exception. READY 0/1 and stable RESTARTS: readiness. Rising RESTARTS: liveness. 1/1 and the client fails: endpoints, then the Ingress. Remember this table. The next command is different on each row. Do not run one command on everything.

## Practice Questions

1. Why do you look at context before debug?

:::answer
**Answer:** On the wrong cluster the pod looks missing. It is somewhere else.

1. current-context is one line.
2. The namespace is a room too.
3. -A is not a habit.
4. Filter with a label.

**Edges:** Do not guess a company namespace.
:::

2. What is the first command on Forbidden?

:::answer
**Answer:** kubectl auth can-i with that verb.

1. The YAML can be fine.
2. The service account is a different user.
3. get secrets should not be there in production.
4. Do not force it.

**Edges:** The app logs can contain an RBAC message.
:::

3. Why do logs look empty on CrashLoop?

:::answer
**Answer:** The current container is a new start. The exception is in previous.

1. --previous is the previous instance.
2. Add --tail 100.
3. -c is the right container name.
4. Events can disappear within an hour.

**Edges:** Do not walk away from follow. One tail is enough.
:::

4. When will exec not run?

:::answer
**Answer:** When the pod is not Running, or the image has no sh.

1. -- separates the flags.
2. printenv can reveal a secret.
3. The edit is temporary.
4. The fix arrives from git with a rollout.

**Edges:** If APP_MODE is empty, the ConfigMap was not mounted.
:::

5. Why is port-forward not an Ingress?

:::answer
**Answer:** It is your tunnel. Another user does not use it. It stops on Ctrl-C.

1. The left is the local port. The right is the Service port.
2. The Service is a better target than a pod.
3. On a busy port, use another local number.
4. The production path is an Ingress.

**Edges:** First get svc PORT, then forward, then curl.
:::

6. What do you not paste into a ticket?

:::answer
**Answer:** The secret value and the whole -o yaml.

1. Status, one event, and one log line are enough.
2. The IP is ephemeral.
3. Never get secret.
4. diff says whether the file differs from the cluster.

**Edges:** If Helm is in the path, template first, then this kubectl runbook.
:::

## Assignment

Take a local pod or Deployment. Write current-context. Status from get pods. The first Warning from describe. Write the difference between logs and, if you can, logs --previous. Run can-i create deployments. If there is no cluster, write a status table: Pending, ImagePullBackOff, CrashLoopBackOff, READY 0/1, and the next command for each. Do not write a secret value.

## Q&A

:::qa
What is the kubectl debug order?
---
Context and namespace. get status. describe events from the top. logs, and --previous on CrashLoop. Exec only when Running. port-forward only for a local test. can-i when Forbidden.

The next command differs for each status. Do not exec on everything. Events disappear quickly. describe immediately.
:::

:::qa
What is the difference between logs and logs --previous?
---
logs is the current container, which can be a new start in a CrashLoop. --previous is the stdout of the previous instance, where the exception is.

Add --tail. The wrong -c is empty. Follow does not stop the pod. Do not put a secret line in a ticket.
:::

:::qa
How do Pending and CrashLoop debug differently?
---
Pending is scheduling: CPU, memory, taint. describe FailedScheduling. CrashLoop is the process: logs --previous. ImagePullBackOff in between is the registry name.

READY 0/1 is a probe when RESTARTS are stable. 1/1 and a client failure are endpoints and the Ingress. There is not one command for all.
:::

:::qa
When do you run can-i?
---
When the API says Forbidden. The YAML can be fine. The verb is not on your user. Ask for a role. Do not force it.

The pod service account is different. An app failure and a kubectl success are normal. Keep get secrets tight in production.
:::

:::qa
Why do you not call port-forward production?
---
It is a tunnel on your machine. It stops on Ctrl-C. Other users do not have it. An Ingress or a LoadBalancer is the outside path.

Left is the local port, right is the Service port. If it is busy, use another local number. get svc first. A pod target breaks when the pod dies.
:::

:::qa
How much is enough in a ticket?
---
Name, namespace, status, RESTARTS, one Warning, the last line of the exception. Not the whole yaml and not a secret value. An IP only when you say it is ephemeral.

kubectl diff says whether the file was applied. If Helm is there, template first. This runbook remains after a package too.
:::

