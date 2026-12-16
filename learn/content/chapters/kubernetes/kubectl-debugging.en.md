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

If the pod is Pending and you jump to `exec`, the command fails, because the container does not exist yet. The debug order is short: context, `get`, `describe`, logs, then previous logs. Skip the order and you read an empty current log and miss the crash line from the last instance. An interviewer asks about events, `--previous`, and RBAC. Where you'll see this in a real job is Forbidden meaning a missing permission, not the wrong cluster by itself, and a Secret YAML that never goes into chat.

## Definition

kubectl debugging is a fixed order that shows why a pod is not serving. These commands are the English name of that debug. First `current-context` and the namespace. Then the status word from `get pods`. Then events from `describe`. Then `logs`, and `logs --previous` on CrashLoop. `exec` only when the pod is Running. `port-forward` is a local tunnel. `auth can-i` when the API says Forbidden.

A tiny example: the first warning in `kubectl describe pod demo-web` events is the reason. The sample pod is `demo-web`. This is not a company incident dump.

## How it works

### Context, then the status word

`kubectl config current-context` prints the cluster in one line. On the wrong cluster you think the pod is missing, and it is somewhere else. `kubectl config set-context --current --namespace=default` sets the room so you do not pass `-n` on every command. A wrong default namespace also hides pods. `get ns` shows the list. Do not guess a company namespace. The sample is `default`.

`kubectl get pods` gives the status word. Pending means scheduling or resources. ContainerCreating means pull or start. ImagePullBackOff means the image was not found. CrashLoopBackOff means the process starts and dies. Running with READY `0/1` is a probe. Running `1/1` with a failing client means look next at the Service or the Ingress. The next command depends on the status. Do not run `exec` on all of them.

### Events, logs, and previous

`describe` writes events at the bottom: FailedScheduling, Failed, Pulled, Started. Read them in time order. The first warning is often the real reason, not always the last line. `insufficient cpu` means the request did not fit on a node. Under ImagePullBackOff you see the registry or the tag. `get` only says the status word. The reason is in the events.

`kubectl logs deploy/demo-web` is the current container stdout. The Deployment name can pick the latest pod. In CrashLoop the current log can be short or empty, because the new container just started and the old one already died. `kubectl logs POD --previous` is the stdout of the previous container instance. That is where the crash line is. `--previous` fails when there has been no restart. Read the RESTARTS column first.

`exec` works when the container is Running. During CrashLoop, exec often fails. `kubectl exec -it POD -- sh` asks for a shell. If the image has no `sh`, the command is missing. One command is enough for debug. A full shell is not required. Do not print Secret env from `exec`.

### port-forward and RBAC

`kubectl port-forward svc/demo-web 8080:80` joins laptop port `8080` to the Service port `80`. This is not an Ingress. It is your local tunnel. When you stop it, the URL dies. A production client does not arrive on this path. The tunnel is useful when cluster DNS is not on the laptop and you want to see `/ready`.

`kubectl auth can-i get pods` returns `yes` or `no`. When the API says Forbidden, run this first. `no` means the role does not have that verb. The wrong context can feel like Forbidden too, so read the context first. The sample Role `pod-reader` allows only `get` and `list`, on pods and `pods/log`. `delete` is not in this role. This is not a company policy.

Do not run `get secret -o yaml` while debugging. `describe` can hide the data, and `get -o yaml` returns the base64 value. Do not hunt for a token in logs or send it to chat. kubectl is not running in this sample. The output is an example.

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

Guess what the first event says for a Pending pod before you read the output. The text below is example output, not a live cluster.

```output
Events:
  Warning  FailedScheduling  0/1 nodes are available: insufficient cpu
```

`insufficient cpu` means the request did not fit. The image pull is not in this event. There is no node name in the sample, because scheduling never happened. Do not assume `worker-1` here.

After a crash, the previous log is different. The text below is example output. kubectl is not running here.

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
