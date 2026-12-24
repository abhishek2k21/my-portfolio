---
title: "Deployments"
slug: deployments
section: kubernetes
description: "A Deployment keeps a fixed count alive from one pod template. If a pod dies, the controller creates a new one."
tags: ["kubernetes", "deployment", "replica"]
code: none
template: concept
---

## Why it matters

Managing three separate Pod files falls apart as soon as a single deletion drops your running count. A Deployment keeps one pod template and one target number, and it maintains that count automatically so you do not have to recreate pods by hand after every crash. Interviewers frequently ask about replicas, how selectors work, and the role of the ReplicaSet. Where you'll see this in a real job is a single replica count in your manifest, a cluster that keeps that count alive, and generated pod names that you never write yourself.

## Definition

A Deployment (the English term is **Deployment**) is the Kubernetes object that keeps a fixed number of pods alive from a single pod template. Setting `replicas: 3` gives you three pods from one template with the same image and labels, instead of maintaining three separate Pod files. Whenever one pod dies, the controller creates a replacement to restore the count—this is self-healing for availability, though it does not fix a bug inside your container image.

As a small example, a Deployment named `demo-web` with `replicas: 3`, label `app: demo-web`, and image `nginx:1.27` lets the cluster generate pod names like `demo-web-7d9f8b6c4-aaaaa`. That naming pattern is just a sample shape, not a real company cluster.

## How it works

### Template and count

While you name a bare pod yourself, a Deployment generates names for its pods automatically so you never write individual pod names in the manifest. The template's labels are applied to every replica, which allows a Service (covered in the next chapter) to select all of them together. Always keep the image tag pinned, because `latest` can resolve to a different digest tomorrow.

`replicas: 1` is enough while learning, whereas our sample uses `3` so two pods remain available if one dies—this is simply a number in the file, not a company traffic capacity. The controller continuously compares the desired count against the running pods, creating pods when the count is short and removing extras when the count is too high, without you writing any loop.

Inside `spec.template`, you define the same container fields as in a bare pod: `name`, `image`, and `ports`. You can also set CPU and memory requests (how much room the scheduler reserves) and limits (the ceiling where a container gets throttled). Our sample omits resources to keep the YAML short, though it helps to recognize units like `100m` (`0.1` CPU) and `Mi` (mebibytes) when you work with an autoscaler later.

### The selector must match

`selector.matchLabels` tells the controller which pods it owns, so it must match `template.metadata.labels`. If they differ, the API server rejects the object with an error saying the selector does not match the template labels—this guard prevents a Deployment from accidentally counting another app's pods.

In `apps/v1`, the selector is immutable, meaning you cannot patch `app: demo-web` into `app: other` later. Changing a selector requires creating a new Deployment, and deleting the old one first can cause a brief gap in availability, so set your labels carefully on day one.

Keep labels specific: `app: demo-web` is safe, whereas a generic `app: web` is risky when multiple web apps share a namespace and could get picked up by the wrong selector. Selectors are scoped to a single namespace, so two namespaces can reuse the same label without colliding; if `kubectl get` looks empty, double-check both your active context and your namespace.

### ReplicaSet and self-heal

A Deployment does not manage pods directly: it creates a ReplicaSet, and that ReplicaSet creates and manages the pods. You never create a ReplicaSet by hand. Running `kubectl get rs` shows `DESIRED` and `CURRENT` counts, with a name built from the Deployment name plus a hash of the pod template. That hash acts as a fingerprint—changing the template creates a new ReplicaSet with a new hash and scales the old one down, which is the foundation for rolling updates in a later chapter.

If you run `kubectl delete pod demo-web-7d9f8b6c4-aaaaa`, one replica is removed and a new pod soon appears with a new name and IP, keeping `replicas` at `3`. This self-healing restores the desired count, not the application code: if the pod is stuck in `CrashLoopBackOff`, the replacement pod will crash from the same broken image. Deleting pods in a loop will not fix it—read the logs, fix the image, and update the template.

Never delete the ReplicaSet manually, because the Deployment will either recreate it or you risk orphaning the pods. Rollbacks work by scaling an older ReplicaSet back up (covered in the rolling updates chapter). For now, remember the hierarchy: one Deployment owns one active ReplicaSet, which owns N pods.

### The file is the source of truth

Running `kubectl scale deployment demo-web --replicas=4` changes the live count in the cluster without touching your YAML file. If the file still says `replicas: 3`, the next `kubectl apply` will bring the count right back down to `3`. Treat your YAML file in git as the source of truth, and update it whenever you scale so the cluster and your repository never drift apart.

`kubectl get deploy` shows the `READY` column, such as `3/3`; seeing `2/3` means one pod is not ready yet, and `kubectl describe` events will tell you whether it is an image pull, a crash, or insufficient node capacity. Remember that these commands fail when no cluster is reachable, and `kubectl` is not running in this sample.

| | Deployment | ReplicaSet |
| --- | --- | --- |
| What it is | Owner of the template and the desired count | The pod count for one template hash |
| Syntax | `kind: Deployment`, `apps/v1` | `kind: ReplicaSet`, `apps/v1` |
| When to use | The daily app file | Not by hand, the Deployment creates it |
| Speed or memory | A template change starts a new set | Scales only the current pods |
| Common pitfall | Selector and template labels differ | Deleting the ReplicaSet yourself |

Write a Deployment for daily work and do not create the ReplicaSet by hand, because the Deployment keeps the count, the selector, and the template together.

## Example

This Deployment asks for three pods. The selector and the template label match. The image is pinned. Do not apply it to a company cluster. kubectl is not running here.

```yaml deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 3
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
            - containerPort: 80
```

Guess why the READY column shows three of three before you read the output.

```output
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
demo-web   3/3     3            3           20s
```

`3/3` means three replicas are ready. UP-TO-DATE `3` means three pods use the current template. AVAILABLE `3` means three can take traffic once a probe is ready. The sample has no probe, so a started pod can count as available.

You did not write the pod names in the file.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    1/1     Running   0          18s
demo-web-7d9f8b6c4-bbbbb    1/1     Running   0          18s
demo-web-7d9f8b6c4-ccccc    1/1     Running   0          18s
```

`7d9f8b6c4` is a sample of the template hash. The last part is the pod id. Do not bookmark these names. After a delete, a new id appears and the count stays `3`.

Try it yourself. Why does create fail when the selector is `app: other` and the template label is `app: demo-web`?

:::answer
The controller must know which pods it owns. If the selector and the template labels differ, it could count another app's pods, so the API rejects the object. Put `app: demo-web` in both places. Changing the selector later is hard, because it is immutable.
:::

## Common mistakes

- Writing selector `app: other` and template `app: demo-web`. The API rejects the create, and the cluster never starts the pods.
- Trying to change the selector later. In apps/v1 the selector is immutable. A new label is a new Deployment.
- Applying the old file after `kubectl scale`. The old count in the file comes back.
- Deleting the ReplicaSet by hand. The Deployment owns it. You break the link to the pods.
- Deleting pods in a loop during CrashLoop. The new pod crashes from the same image. Fix the image.

## Summary

- **Count.** `replicas` is how many pods you want. The controller creates when short and removes when high.
- **Template.** Image, labels, and ports live in the template. The cluster names the pods, not you.
- **Selector.** `matchLabels` must match the template labels. The selector stays immutable later.
- **ReplicaSet.** The Deployment creates the ReplicaSet, and the ReplicaSet creates pods. Do not delete the RS by hand.
- **Self-heal.** A deleted pod is replaced. A bad image is not fixed by that replacement.

The next chapter, Services, gives these labeled pods one stable name.

## Practice

1. After `replicas: 3`, why does deleting one pod bring the count back to `3`, and why does CrashLoop continue?

:::answer
The Deployment keeps the desired count at `3`. When one pod disappears, the ReplicaSet creates a new pod from the template. The new pod has a new name and a new IP. The image stays the same. If the process starts and dies, the new pod crashes too. Restoring the count is not a bug fix. Fix the image or the command, then change the template.
:::

2. Why can the count return to `3` after `kubectl scale --replicas=4` when you apply the old file?

:::answer
`scale` changes the number in the cluster, not the file. If the file still says `replicas: 3`, the next `apply` treats `3` as desired state. Keep the file as the source of truth. If you scale, update the file too, or the next apply surprises you. That is what happens when git and the cluster drift.
:::

## Interview Q&A

:::qa
What is the difference between a Deployment and a bare Pod?
---
You name a bare Pod, and it does not come back after delete. A Deployment keeps a template and `replicas`. The controller creates a new pod when the count is short. The cluster generates the pod name. A naked Pod is rare in production, because a restart drops the count. A Pod was fine for learning. The daily app is a Deployment.
:::

:::qa
Why must the selector match the template labels?
---
The selector says which pods belong to this Deployment. Template labels land on new pods. If the two differ, the controller could count the wrong pods, so the API rejects the object. Write `app: demo-web` in both places. `app: web` alone is a risk when several apps share the namespace. The selector works inside that namespace.
:::

:::qa
Why do you not create a ReplicaSet by hand?
---
The Deployment creates the ReplicaSet, and the ReplicaSet creates the pods. You apply the Deployment. `kubectl get rs` shows the current set, and the hash is a fingerprint of the template. Delete the RS and you can lose the owner of the pods. A template change creates a new ReplicaSet. Rollback scales an older set back up. That rolling detail is a later chapter.
:::

:::qa
Why does self-heal not fix a bad image?
---
Self-heal only restores the desired count. The new pod comes from the same template. If the image crashes, the new pod enters CrashLoop too. Deleting pods in a loop does not help. Read `describe` events and logs, fix the pinned image, then update the template. READY `2/3` means one pod is not ready yet, not that the count in the file is wrong.
:::
