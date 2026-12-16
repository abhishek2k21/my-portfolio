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

Three separate Pod files fall apart as soon as one delete drops the count. A Deployment keeps one template and one number, and it fills that number itself. Without this object you recreate pods by hand after every crash. An interviewer asks about replicas, the selector, and the ReplicaSet. Where you'll see this in a real job is a count in the file, a cluster that keeps that count alive, and generated pod names you never write in the manifest.

## Definition

A Deployment is the object that keeps a fixed count alive from one pod template. That is the English term. `replicas: 3` means three pods, not three separate Pod files. Every pod comes from the same template: the same image and the same labels. If one pod dies, the controller creates a new pod. This self-heal restores the count. It does not fix a bug in the image.

A tiny example: name `demo-web`, replicas `3`, label `app: demo-web`, image `nginx:1.27`. The cluster creates the pod name, such as `demo-web-7d9f8b6c4-aaaaa`. That shape is a sample. It is not a company cluster.

## How it works

### Template and count

You name a bare pod yourself. A Deployment names its pods. You do not write those names in the manifest. The template labels land on every replica. A Service can later select all three together. You will learn the Service in the next chapter. Keep the image pinned. `latest` can mean a different digest tomorrow.

`replicas: 1` is enough while you learn. The sample uses `3` so two pods remain if one dies. That number is not a company traffic capacity. It is a number in the file. The controller compares the desired count with the running pods. It creates a pod when the count is short. It removes a pod when the count is high. You do not write that loop.

The pod template holds the same container fields as a bare pod: `name`, `image`, and `ports`. A CPU request tells the scheduler how much room the pod needs. A limit is a ceiling, and past it the container can be throttled. The sample omits resources so the file stays short. `100m` means `0.1` CPU, and `Mi` is the memory unit. An autoscaler uses these units later. For now, remember the names.

### The selector must match

`selector.matchLabels` is how the controller recognizes its pods. `template.metadata.labels` must be the same. If they differ, the API rejects the object. The error says the selector does not match the template labels. The guard stops you from counting another app's pods. A renamed label with a forgotten selector fails the create.

The selector is immutable in apps/v1. You cannot patch `app: demo-web` into `app: other` later. A new label means a new Deployment. Deleting the old one and creating the new one can leave a gap. Set the label correctly on day one. Keep the name stable.

Make the label specific. `app: demo-web` is right. `app: web` is risky when several web apps share the namespace, because the selector can pick extra pods. The selector works inside one namespace. Two namespaces can use the same label without a clash. `get` in the wrong namespace looks empty. Check both context and namespace.

### ReplicaSet and self-heal

A Deployment does not own pods directly. It creates a ReplicaSet, and the ReplicaSet creates pods. You do not create the ReplicaSet by hand. `kubectl get rs` shows DESIRED and CURRENT. The name starts with the Deployment and ends with a hash of the template. That hash is a fingerprint. A template change makes a new hash and a new ReplicaSet. The old ReplicaSet scales down. The slow image rollout is a later chapter. This chapter is the count and the self-heal.

`kubectl delete pod demo-web-7d9f8b6c4-aaaaa` removes one replica. A new pod appears soon, with a new name and a new IP. `replicas` is still `3`. That is self-heal. You did not fix a bug. You restored the count. If the pod is in CrashLoop, the new pod crashes from the same image. Deleting pods in a loop does not help. Read the logs, fix the image, then change the template.

Do not delete the ReplicaSet yourself. The Deployment may create another, or you lose the owner of the pods. A rollback scales an older ReplicaSet back up. That detail belongs to the rolling chapter. Remember the link: one Deployment, one current ReplicaSet, N pods.

### The file is the source of truth

`kubectl scale deployment demo-web --replicas=4` changes the count without the file. The next `apply` brings back `3` if the file still says `3`. Keep the file as the source of truth. Update the file after a scale, or treat scale as an emergency only. The file is in git. The actual count is in the cluster. When they drift, the next apply surprises you.

`kubectl get deploy` shows READY, such as `3/3`. `2/3` means one pod is not ready yet. Read `describe` events for the reason: image pull, crash, or no room on a node. These commands fail without a cluster. kubectl is not running in this sample. The output is an example.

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

Guess why the READY column shows three of three before you read the output. The text below is example output, not a live cluster.

```output
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
demo-web   3/3     3            3           20s
```

`3/3` means three replicas are ready. UP-TO-DATE `3` means three pods use the current template. AVAILABLE `3` means three can take traffic once a probe is ready. The sample has no probe, so a started pod can count as available.

You did not write the pod names in the file. The text below is example output. kubectl is not running here.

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
