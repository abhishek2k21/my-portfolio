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

You cannot start an application process on a Kubernetes cluster without a pod. A node is the machine that runs your workloads, and a pod is the smallest unit the scheduler places onto that machine. If you miss this distinction and SSH into a node to start a container directly, Kubernetes will not track or restore it on the next restart. In interviews, you will often be asked about the shared IP inside a pod, how labels work, and how `kubectl apply` behaves. In a real job, you write a short manifest, let the scheduler pick a node, and never hardcode a pod IP into client configuration.

## Definition

A pod (the English term is **Pod**) is the smallest deployable unit that Kubernetes runs. One pod wraps one or more containers that share a single network namespace—meaning they share one IP address—and can also share the same storage volumes. A pod is not just another name for a Docker container: the container is the running process, while the pod is the scheduling unit around it. Even though most pods hold only a single container, Kubernetes still manages the pod as the boundary.

As a small example, a manifest with `kind: Pod`, `name: demo-web`, and `image: nginx:1.27` defines one web container. Setting `containerPort: 80` is only informational and does not publish traffic by itself. Here, `demo-web` is just a sample name rather than a real company cluster.

## How it works

### One IP and a shared port table

Two containers inside the same pod can talk to each other over `localhost` because they share one network namespace, whereas separate Docker containers cannot reach each other via `localhost`. Because they also share a single port table, two processes in the same pod cannot bind to the same port—the YAML can be completely valid and the second container will still crash at startup. You should only add a second container to a pod when it genuinely needs the same IP address and shared files; for everyday apps, stick to one container per pod.

A pod is ephemeral: when it dies, its replacement gets a brand-new IP address, and after a node reboot the pod can land on a different machine altogether. While the manifest stays the same as your desired state in a file, the actual state lives in the cluster, and `kubectl apply` reconciles the two. If you hardcode a pod IP into client configuration, the next crash will break the client. Giving clients a stable network name is the job of a Service, which you will learn in a later chapter, because an IP belongs only to the lifetime of a single pod.

### The manifest

The `apiVersion` field defines the API schema, and because `Pod` belongs to the core group, its value is `v1`. `kind` specifies the object type (`Pod`), and `metadata.name` must be unique within its namespace (the default namespace is `default`). Pod names must follow lowercase DNS subdomain rules without spaces or underscores, so `demo-web` is valid while `Demo_Web` will be rejected.

Inside `spec.containers`, each entry is a container definition where `name` identifies the container itself rather than the pod. Always pin a specific image tag such as `nginx:1.27` instead of using `latest`, because a registry can serve a different image digest tomorrow. `containerPort` acts like Docker's `EXPOSE`: it documents which port the app listens on, without opening a firewall port or creating a Service.

Labels such as `app: demo-web` are key-value pairs used to select and group objects, while annotations hold non-queryable metadata like a build ID. A name gives a pod its unique identity, whereas a label lets multiple pods belong to the same group. You can filter by label with `kubectl get pods -l app=demo-web`, and a mistyped label simply returns an empty list rather than an error. Keep your YAML indentation at two spaces without tabs or anchors, because a syntax error stops the parser before the file ever reaches the cluster.

### apply, get, and describe

Running `kubectl apply -f pod.yaml` sends your desired state to the cluster and updates the existing object on subsequent runs, whereas `kubectl create` returns an `AlreadyExists` error the second time you run it. Use `apply` for your daily workflow, keeping in mind that these commands fail when no cluster is reachable (and `kubectl` is not running in this static sample).

`kubectl get pods` displays the `READY` and `STATUS` columns, where `1/1` means the single requested container is ready. `Pending` means no node has been assigned yet or the image is still downloading, `ImagePullBackOff` means the image could not be fetched, and `CrashLoopBackOff` means the process started and exited repeatedly. Because the status word alone rarely tells the full story, check the first warning in `kubectl describe` to find the actual cause.

Adding `-o wide` prints the pod's IP address, which you should inspect for debugging rather than bookmarking. Running `-o yaml` outputs the full live object including cluster-populated status fields—do not commit that output back into git, because pasting status fields into your manifest can cause conflicts on the next `apply`. Keep your source file focused on the short desired state.

`kubectl delete -f pod.yaml` removes the pod permanently, and because no controller manages a bare pod, Kubernetes will not recreate it to restore the count. Maintaining a target pod count is the job of a Deployment, covered in the next chapter. A standalone pod is still great for learning because there are no extra controller objects to distract you.

### The node and the context

`kubectl get nodes` lists the worker machines in the cluster rather than your apps. A `Ready` status means the node can accept new pods, while `NotReady` points to a problem with the kubelet or node networking. In daily Kubernetes work, you deploy via manifests instead of SSHing into nodes (`worker-1` in our sample is just a placeholder name, not a real cluster or company node).

Setting `spec.nodeName` bypasses the scheduler, so avoid it unless you truly need to pin a pod to one specific machine. Normally you simply request a pod and let the cluster pick an available node; if no node is `Ready`, the pod remains `Pending`. Always check `kubectl config current-context` before applying manifests so you do not accidentally create objects in the wrong cluster, and do your experiments in a local cluster or your own dedicated namespace rather than a shared company cluster.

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

Guess the READY column before you read the output.

```output
NAME       READY   STATUS    RESTARTS   AGE
demo-web   1/1     Running   0          12s
```

`1/1` means the one requested container is ready. AGE is a sample number.

`describe` shows the reason past the status word.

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
