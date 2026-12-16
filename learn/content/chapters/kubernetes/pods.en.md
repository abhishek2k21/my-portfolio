---
title: "Pods"
slug: pods
section: kubernetes
description: "A pod is the smallest unit Kubernetes runs. A node is the machine where the scheduler places that pod."
tags: ["kubernetes", "pod", "node"]
code: none
template: concept
---

## Why it matters

You cannot start an app process on a cluster without a pod. A node is the machine that runs pods, and a pod is the unit the scheduler places on that machine. Miss the split and you will SSH to a node, start a container, and lose it on the next restart. An interviewer asks about the shared IP, labels, and `kubectl apply`. Where you'll see this in a real job is a short manifest you hand over, a node the scheduler picks, and a pod IP you never put in client config.

## Definition

A pod is the smallest thing Kubernetes runs. The English term is Pod. One pod is a group of one or more containers. Those containers share one network namespace, so they have one IP, and they can share the same volumes. A pod is not another name for a Docker container. Most pods hold one container, but the boundary is still the pod. The container is the process. The pod is the unit of scheduling.

A tiny example: `kind` Pod, name `demo-web`, image `nginx:1.27`. `containerPort: 80` is only a note. It does not publish traffic by itself. `demo-web` is a sample name. It is not a company cluster.

## How it works

### One IP and a shared port table

Two containers in the same pod talk on `localhost` because the network namespace is one. In separate Docker containers, `localhost` does not reach the other container. The port table is also one, so two processes cannot bind the same port. The YAML can be valid and the start can still crash. Add a second container only when it needs the same IP and the same files. The everyday app is one container per pod. The pod is the scheduling unit. The container is the process inside it.

A pod is ephemeral. It can die, and a new pod gets a new IP. After a node reboot the pod can land on another machine. The manifest stays the same. Desired state lives in the file. Actual state lives in the cluster. `kubectl apply` brings the two together. Put the pod IP in client config and the next crash breaks the client. A stable name is the job of a Service. You will learn that in a later chapter. The IP belongs to the life of the pod, not to the file.

### The manifest

`apiVersion` is the schema. A Pod is in the core group, so the value is `v1`. `kind` here is `Pod`. `metadata.name` is unique inside the namespace. The default namespace is named `default`. The name is a lowercase DNS subdomain. Do not use a space or an underscore. `demo-web` is fine. `Demo_Web` can be rejected.

`spec.containers` is a list. `name` belongs to the container, not to the pod. Pin `image`, such as `nginx:1.27`. Do not write `latest`, because the registry can serve a different digest tomorrow. `containerPort` is a note, like Docker `EXPOSE`. It does not open a port and it does not create a Service.

A label is for selection, such as `app: demo-web`. An annotation is a note, such as a build id, and it is not part of a query. The name is identity. The label is a group. Two pods can carry the same label. `kubectl get pods -l app=demo-web` is a filter. A wrong label returns an empty list, not an error. Keep YAML at two spaces. Do not use a tab or an anchor. A bad indent stops the parser, and the file never reaches the cluster.

### apply, get, and describe

`kubectl apply -f pod.yaml` sends desired state and, on the second run, updates the object to match the file. `kubectl create` can return AlreadyExists the second time, because the name is already there. Use `apply` daily. The command fails when no cluster is reachable. kubectl is not running in this sample.

`get pods` shows READY and STATUS. `1/1` means the one requested container is ready. Pending means no node was found, or the pull is unfinished. ImagePullBackOff means the image was missing. CrashLoopBackOff means the process started and died. The status word is not the reason. The first warning in `describe` often is.

`-o wide` shows the IP. Do not bookmark it. `-o yaml` is a long live file, with fields the cluster filled in. Do not commit it back. Copy status fields into `spec` and the next `apply` can conflict. Your file should stay a short desired state.

`kubectl delete -f pod.yaml` removes the object. A bare pod does not come back, because no controller restores the count. The object that brings the count back is a Deployment. That is the next chapter. A naked Pod is fine for learning because there are no extra objects.

### The node and the context

`kubectl get nodes` shows machines, not apps. Ready means the node can take new pods. NotReady means the kubelet or the network has a problem. The daily deploy does not use SSH. `worker-1` is a sample shape, not your cluster and not a company node name.

`spec.nodeName` bypasses the scheduler. Skip it unless you must pin the pod to one machine. You ask for a pod, and the cluster picks the node. If no node is Ready, the pod stays Pending. `kubectl config current-context` prints the cluster you are talking to. A wrong context creates the object in the wrong place. Do not experiment on a company cluster. Use your local cluster, or your own namespace.

| | Pod | Node |
| --- | --- | --- |
| What it is | A group of containers, one IP, the scheduling unit | The worker machine that runs pods |
| Syntax | `kind: Pod` and `spec.containers` | `kubectl get nodes` |
| When to use | Run an app process from a manifest | See whether a machine is Ready |
| Speed or memory | Requests and limits sit on the container | The node's CPU and memory capacity |
| Common pitfall | Writing the pod IP into client config | Setting `nodeName` and skipping the scheduler |

Write a Pod for the app and let the scheduler pick the node, because the IP changes when the pod dies and a reboot can place the pod on another machine.

## Example

This is a single Pod. `containerPort` does not publish traffic. The image tag is pinned. Do not apply it to a company cluster. kubectl is not running here.

```yaml pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: demo-web
  labels:
    app: demo-web
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports:
        - containerPort: 80
```

Guess the READY column before you read the output. The text below is example output, not a live cluster.

```output
NAME       READY   STATUS    RESTARTS   AGE
demo-web   1/1     Running   0          12s
```

`1/1` means the one requested container is ready. AGE is a sample number.

`describe` shows the reason past the status word. The text below is example output. kubectl is not running here.

```output
Name:         demo-web
Node:         worker-1
Status:       Running
IP:           10.244.0.8
Events:
  Normal  Scheduled  pod assigned to worker-1
  Normal  Pulled     nginx:1.27
  Normal  Started    container web
```

`worker-1` and `10.244.0.8` are sample shapes. Do not treat them as a company node or a company IP. Read the events in order: schedule, then pull, then start.

Try it yourself. Why does `containerPort` not create a Service, and why does a bare pod stay gone after delete?

:::answer
`containerPort` is only a note. It does not install a kube-proxy rule and it does not open a port to the outside. `kubectl delete -f pod.yaml` removes the object. With no Deployment, no new pod appears. Restoring the count is the next chapter's Deployment.
:::

## Common mistakes

- Treating a pod as another name for a container, then putting two containers on the same port. The port table is one, so the second process crashes.
- Writing `nginx:latest`. Tomorrow the registry can serve a different image. Pin a tag, such as `nginx:1.27`.
- Putting the pod IP in client config. The IP changes when the pod dies, and the client keeps the old address.
- Running `kubectl create` every day, then hitting AlreadyExists the second time. `apply` updates the object to the file.
- Committing the long `-o yaml` dump, or setting `nodeName`. Keep a short desired file and let the scheduler pick the node.

## Summary

- **Unit.** A pod is the scheduling unit. Its containers share one IP, and a container is the process inside it.
- **File.** `apiVersion`, `kind`, `metadata`, and `spec` are the desired state. `kubectl apply` matches the cluster to that file.
- **Label.** A label is for selection. An annotation is a note. The name is identity, not a group.
- **Status.** `get` shows the status word. `describe` shows events. Pending and ImagePullBackOff are different reasons.
- **Node.** A node is the worker machine. The scheduler picks it. `nodeName` removes that choice.

The next chapter, Deployments, keeps this pod template alive at a count you choose.

## Practice

1. Why can two containers in one pod talk on `localhost`, and why can they not share one port?

:::answer
The network namespace is one, so `localhost` reaches the other container and the IP is one. The port space is that same table. Two processes cannot bind one port. The YAML can be valid and the start can still crash. Add a second container only when it needs the same IP and the same files.
:::

2. Why does `kubectl apply` not error the second time, while `create` can?

:::answer
`apply` treats the file as desired state and updates the object that is already there. The command does not fail just because the name exists. `create` asks for a new object. If that name exists, the API returns AlreadyExists. Use `apply` for the daily file. Do not commit the long `-o yaml` dump.
:::

## Interview Q&A

:::qa
What is the difference between a pod and a container?
---
A pod is the scheduling unit. A container is the process inside it. Containers in one pod share a network namespace, so they have one IP and `localhost` works between them. Keep one container per pod unless the second one needs that same IP and the same volumes.
:::

:::qa
Why does `containerPort` not publish traffic?
---
`containerPort` is a note, like Docker `EXPOSE`. It does not install a kube-proxy rule and it does not create an address for clients. Publishing is the job of a Service, which comes in a later chapter. If nothing listens on that port, a later connection fails, but the YAML can still be valid. In the sample, `80` is only a note.
:::

:::qa
What is the difference between ImagePullBackOff and CrashLoopBackOff?
---
ImagePullBackOff means the image was not found. Check the tag, the image name, or the registry. The process never started. CrashLoopBackOff means the process started, died, and the kubelet tried again. That case needs logs. `get` shows only the status word. In `describe`, the first warning in the events is often the real reason.
:::

:::qa
Why does a bare pod stay gone after delete?
---
A lone Pod is not the child of a controller. `kubectl delete` removes the object, and no desired count creates it again. A naked Pod is rare in production, because a restart makes the app disappear. A Deployment, in the next chapter, keeps that count alive.
:::
