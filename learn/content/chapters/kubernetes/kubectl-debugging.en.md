---
title: "kubectl Debugging"
slug: kubectl-debugging
section: kubernetes
description: "Start with context and status, then events, logs, previous logs, and can-i on Forbidden. Do not print a Secret value."
tags: ["kubernetes", "kubectl", "debug"]
code: none
template: concept
---

## Why it matters

If a pod is stuck in `Pending` and you jump straight to `kubectl exec`, the command fails because the container does not even exist yet. Effective debugging follows a short, fixed order: context, `get`, `describe`, `logs`, and then `logs --previous`. Skipping that order often leaves you staring at an empty current log while missing the crash line from the previous container instance. Interviewers ask about `describe` events, `--previous`, and RBAC. In a real job, `Forbidden` points to a missing permission rather than just the wrong cluster, and you never paste Secret YAML into chat.

## Definition

**`kubectl` debugging** is a step-by-step workflow for finding out why a pod is not serving traffic. First verify `current-context` and the namespace, then check the status in `get pods`, inspect events in `describe`, and read `logs` (or `logs --previous` for a crash loop). Only use `exec` when the pod is `Running`, use `port-forward` as a temporary local tunnel, and run `auth can-i` whenever the API returns `Forbidden`.

As a small example, the first warning in `kubectl describe pod demo-web` events usually reveals the root cause (`demo-web` here is just a sample pod, not a real company incident).

## How it works

### Context, then the status word

`kubectl config current-context` prints your active cluster in one line—on the wrong cluster, you might think a pod was deleted when it is simply elsewhere. Running `kubectl config set-context --current --namespace=default` sets your active namespace so you do not have to pass `-n` on every command (you can list namespaces with `get ns`, and our sample uses `default`).

`kubectl get pods` gives you the status word that decides your next step: `Pending` points to scheduling or resource room, `ContainerCreating` means image pull or startup is in progress, `ImagePullBackOff` means the image could not be fetched, and `CrashLoopBackOff` means the process starts and exits repeatedly. Seeing `Running` with `READY 0/1` points to a readiness probe failure, while `1/1` with a failing client points to the Service or Ingress. Pick your next command based on the status instead of running `exec` on everything.

### Events, logs, and previous

`kubectl describe` lists events at the bottom (`FailedScheduling`, `Failed`, `Pulled`, `Started`) in chronological order, and the first warning is often the real root cause rather than the last line. For example, `insufficient cpu` means the pod's request did not fit on any node, while under `ImagePullBackOff` you will see the exact registry or tag error that `get pods` hides.

`kubectl logs deploy/demo-web` prints the current container's stdout (targeting the Deployment picks one of its pods). During a `CrashLoopBackOff`, the current log is often empty or tiny because the new container just started while the crashed one already died—use `kubectl logs POD --previous` to read stdout from the last dead instance where the crash message lives. Always check the `RESTARTS` column first, because `--previous` fails when restarts are `0`.

`kubectl exec -it POD -- sh` only works while the container is `Running` and fails during a crash loop. If the image has no `sh`, run a single specific command instead—a full interactive shell is not required, and never print Secret environment variables via `exec`.

### port-forward and RBAC

`kubectl port-forward svc/demo-web 8080:80` forwards your laptop's port `8080` to the Service's port `80`. This is a temporary local tunnel rather than an Ingress—as soon as you stop it, the URL disappears, and production clients never use this path. It is mainly useful when cluster DNS is unreachable from your laptop and you want to test `/ready`.

When the API returns `Forbidden`, run `kubectl auth can-i get pods` first to see `yes` or `no` (`no` means your role lacks that verb, though you should still verify `current-context` first). In our sample, the `pod-reader` Role allows only `get` and `list` on `pods` and `pods/log`, so `delete` is not permitted.

Never run `kubectl get secret -o yaml` while debugging: unlike `describe`, `get -o yaml` prints the raw base64 values, which you should never hunt for in logs or paste into chat (`kubectl` is not running live in this sample, so the outputs below are examples).

| | logs | logs --previous |
| --- | --- | --- |
| What it is | Stdout of the running container | Stdout of the last dead instance |
| Syntax | `kubectl logs POD` | `kubectl logs POD --previous` |
| When to use | The pod is up and you want today's lines | CrashLoop, and the current log is empty |
| Speed or memory | Only what the process wrote | The same, from the previous instance |
| Common pitfall | Treating an empty current log as the whole story | `--previous` when RESTARTS is `0` |

On CrashLoop, read `--previous` first, because the current container's line hides the cause from before the crash and the old instance still has that reason.

## Example

The order starts at context, then events. The Role only allows reading pods. The sample namespace is `default`. kubectl is not running here. Do not run this on a company cluster.

```yaml pod-reader.yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: default
rules:
  - apiGroups:
      - ""
    resources:
      - pods
      - pods/log
    verbs:
      - get
      - list
```

Guess what the first event says for a Pending pod before you read the output.

```output
Events:
  Warning  FailedScheduling  0/1 nodes are available: insufficient cpu
```

`insufficient cpu` means the request did not fit. The image pull is not in this event. There is no node name in the sample, because scheduling never happened. Do not assume `worker-1` here.

After a crash, the previous log is different.

```output
current: 
previous: process exited on startup
```

`current` is empty. `previous` shows the reason. `auth can-i get pods` is `yes` for this sample role. `delete` would be `no`, because that verb is not in the list. Both lines are examples.

Try it yourself. The pod is Running `1/1` and the client still fails. What do you check before logs?

:::answer
If the pod is Ready, the process is answering. Look next at Service endpoints, the selector, and the Ingress backend. `port-forward svc/demo-web 8080:80` is a local tunnel, not the production path. Read logs when the process is crashing or you need an error line. Logs alone do not find a Service bug on a Ready pod.
:::

## Common mistakes

- Running `get` in the wrong context or namespace and deciding the pod was deleted. Read `current-context` first.
- Reading only current logs on CrashLoop. `--previous` shows the crash from the old instance.
- Running `exec` on a Pending pod. The container does not exist yet. Read events first.
- Treating `port-forward` as an Ingress. The URL dies when the tunnel stops.
- Printing `get secret -o yaml` during debug. You get the base64 value. Do not paste it into chat.

## Summary

- **Order.** Context and namespace first. Then the status word from `get`. Then events from `describe`.
- **Events.** The first warning is often the reason. `get` only says Pending, and the event says cpu or image.
- **Logs.** Current stdout is today's line. `--previous` is the last dead instance. There is no previous when RESTARTS is `0`.
- **Tunnel.** `port-forward` joins the laptop to the Service. It is not the production path.
- **RBAC.** On Forbidden, run `auth can-i`. The sample role allows `get` and `list`, not `delete`. Do not print Secret YAML.

The next course is the CI/CD course, where a pipeline runs these same kubectl checks on a release.

## Practice

1. RESTARTS is `4` and the current log is empty. What is the next command, and when does `--previous` fail?

:::answer
`kubectl logs POD --previous` shows the previous instance stdout. The current container just started, so its file can be empty. The crash line is in the old instance. `--previous` fails when RESTARTS is `0`, because there is no old instance. Read RESTARTS first.
:::

2. The API says Forbidden. The context is right. What does `can-i` `no` mean?

:::answer
`kubectl auth can-i get pods` checks the role. `no` means this user does not have that verb. The sample Role `pod-reader` allows `get` and `list` on `pods` and `pods/log`. `delete` is not in it, so delete is `no`. The wrong context can also produce a strange error, so confirm the context first. Getting a Secret is not a step in this debug.
:::

## Interview Q&A

:::qa
What is the debug order?
---
Read `current-context` and the namespace first. Then the status word from `get pods`. Then `describe` events, including the first warning. Then `logs`, and `logs --previous` on CrashLoop. Use `exec` only when the container is Running. `port-forward` is for a local check. On Forbidden, run `auth can-i`. Do not exec a Pending pod. kubectl is not running live in this sample.
:::

:::qa
What is the difference between `logs` and `logs --previous`?
---
`logs` is the stdout of the running container. In CrashLoop that file can be empty or short, because the new container just came up. `--previous` is the stdout of the last dead instance, where the crash line is. If RESTARTS is `0`, there is no previous. `logs deploy/demo-web` can target the latest pod of a Deployment. Do not copy a line that contains a Secret.
:::

:::qa
How do you tell FailedScheduling from ImagePullBackOff?
---
`describe` events give the reason. FailedScheduling with `insufficient cpu` means the request did not fit on a node. The image pull has not started. ImagePullBackOff means the registry or the tag did not provide the image. ContainerCreating is the start in between. Running `0/1` is a probe, not scheduling. Pick the next command from the status word, not exec every time.
:::

:::qa
What do `port-forward` and RBAC do in a debug?
---
`kubectl port-forward svc/demo-web 8080:80` joins a laptop port to the Service. It is not an Ingress. The URL dies when the tunnel stops. When cluster DNS is not on the laptop, this is the lab path to see `/ready`. `auth can-i` returns `yes` or `no`. Forbidden usually means a missing verb. The sample role can read pods and cannot delete them. Secret YAML is not part of this order.
:::
