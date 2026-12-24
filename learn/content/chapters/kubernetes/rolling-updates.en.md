---
title: "Rolling Updates"
slug: rolling-updates
section: kubernetes
description: "A rolling update removes old pods only after the new ones are Ready. If readiness fails, the rollout stops."
tags: ["kubernetes", "rollout", "readiness"]
code: none
template: concept
---

## Why it matters

If you kill every old pod the moment an image tag changes, your application can drop to zero running pods in the middle of a release. A rolling update starts new pods gradually and removes old ones only after the new pods pass their readiness checks. Without proper bounds, you either suffer downtime or schedule so many extra pods that nodes run out of room and pods stay `Pending`. Interviewers frequently ask about `maxSurge`, `maxUnavailable`, and `rollout undo`. In a real job, you will see a rollout pause safely on a readiness failure while the old pods continue serving traffic.

## Definition

A **rolling update** (strategy `RollingUpdate`) gradually replaces pods from an old template with pods from a new template. `maxSurge` controls how many extra pods can exist above your desired `replicas` count, while `maxUnavailable` controls how many pods can be unavailable at once. The controller only moves forward after each new pod becomes `Ready`—if a new pod fails readiness, the rollout pauses and the old pods keep serving traffic.

As a small example, with `replicas: 3`, `maxUnavailable: 1`, and `maxSurge: 1`, the total pod count can rise to `4` or dip to `2` during the update. These are just sample numbers in the file, not a company release speed.

## How it works

### Surge and unavailable

With `replicas: 3`, `maxSurge: 1` allows one extra new pod to start (bringing the total to `4`), and once that new pod is `Ready`, one old pod is terminated so the count returns to `3`. Similarly, `maxUnavailable: 1` allows one old pod to leave first (dropping the total to `2`) before a new one replaces it. Never set both `maxSurge` and `maxUnavailable` to `0`, because then no new pod can start and no old pod can leave, halting all progress.

You can also use percentages such as `25%`, though our sample uses integers to keep the math direct. Keep cluster capacity in mind: on a small cluster with no room on nodes, a surge pod stays `Pending` and `kubectl describe` will report insufficient CPU or memory, stalling the rollout just like a failing image pull.

### The readiness gate

The Deployment controller advances only when a new pod reports `Ready`. If its readiness probe keeps failing, the rollout stops automatically while the old pods remain in Service endpoints and continue handling traffic—this safety net prevents a broken image from taking down your entire app. Running `kubectl rollout status deployment demo-web` waits until all replicas are updated and available.

`progressDeadlineSeconds` marks a Deployment as failed if a rollout makes no progress within that window (our sample leaves it at the cluster default). Never see `READY 2/3` and assume a release is done; `kubectl get rs` will show two ReplicaSets—the old one and the new one with a different template hash.

### History and undo

`kubectl rollout history deployment demo-web` lists revision numbers, where each pod template change creates a new revision. If something goes wrong, `kubectl rollout undo deployment demo-web` reverts to the previous revision. Keep in mind that an undo is itself a new rolling update: it does not magically paste old pods back in place, but scales the previous ReplicaSet up and the new one down within the same `maxSurge` and `maxUnavailable` bounds.

Always check the rollout history before running `undo`, because rolling back to the wrong revision can reintroduce an older bug. (In this static chapter, `nginx:1.27` to `nginx:1.28` is just an example change, and `kubectl` is not running live.)

### Recreate

Setting `strategy.type: Recreate` terminates all old pods first and only then starts the new ones, which causes downtime in the middle when zero pods are running. Only choose `Recreate` when two versions of an application genuinely cannot run side by side; for everyday stateless APIs, stick with `RollingUpdate`.

If a new pod is stuck in `Pending`, it occupies a surge slot while the old `Ready` pods stay up until `maxUnavailable` allows one to leave. Avoid deleting pods manually mid-rollout, as that can push available replicas below your bound—let `rollout status` finish or run `undo`.

(`kubectl` is not running in this sample; the output below is an example, and you should not apply this file to a company cluster.)

| | RollingUpdate | Recreate |
| --- | --- | --- |
| What it is | Replace pods inside bounds | All old pods first, then new ones |
| Syntax | `type: RollingUpdate` | `type: Recreate` |
| When to use | A stateless API, the default | Two versions cannot run together |
| Speed or memory | Extra pods up to `maxSurge` | Zero pods in the middle |
| Common pitfall | Readiness fails, rollout stuck | Downtime on every release |

Choose RollingUpdate for daily work, because old pods keep traffic until new pods are Ready, and Recreate leaves a gap in the middle.

## Example

This Deployment sets `maxUnavailable: 1` and `maxSurge: 1`. Readiness is `/ready` on port `8080`. The image is pinned. kubectl is not running here. Do not apply it to a company cluster.

```yaml rollout.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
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
```

Guess what the status line says when the new pod is not Ready before you read the output.

```output
Waiting for deployment "demo-web" rollout to finish: 1 out of 3 new replicas have been updated...
```

One new replica is updated, not three. It does not say the rollout finished. The old pods are still there. After readiness passes, a later line can say success.

Undo asks for the previous revision.

```output
deployment.apps/demo-web rolled back
```

This message means the rollback has started. Watch that new rollout with status. The revision number in history is a sample, not a company release list.

Try it yourself. Why do `maxSurge: 0` and `maxUnavailable: 0` stop progress?

:::answer
Surge `0` does not allow an extra pod. Unavailable `0` does not allow an old pod to leave. Together, the controller cannot bring a new pod or remove an old one. At least one bound must be `1` or some percent. The sample sets both to `1`.
:::

## Common mistakes

- Setting both bounds to `0`. The rollout does not move, because there is no surge and no unavailable room.
- Treating a readiness failure as success. Status stays waiting and the old pods keep the traffic.
- Treating `rollout undo` as an instant paste of the old pods. Undo is its own rollout.
- Setting `maxSurge` so high on a small node that new pods stay Pending. No room means no progress.
- Using Recreate for a stateless API. You get zero pods in the middle and downtime.

## Summary

- **Bounds.** `maxSurge` caps extra pods. `maxUnavailable` caps how many can be missing at once. Both at `0` stop progress.
- **Ready.** Move forward only when the new pod is Ready. On a readiness failure the old pods keep traffic.
- **Status.** `rollout status` waits until the update is complete. `2/3` is not finished.
- **Undo.** History shows revisions. Undo rolls the old template back out.
- **Recreate.** All old pods leave first. That is downtime. Use it when two versions cannot run together.

The next chapter, Helm Basics, repeats these objects from a chart, a release, and values.

## Practice

1. `replicas` is `3`, surge is `1`, unavailable is `1`. Why can the total show `4` pods, and why is that not a bug?

:::answer
`maxSurge: 1` allows one above the desired `3`. A new pod starts, the total is `4`, then one old pod leaves after the new one is Ready. That is inside the bound. Unavailable `1` is the other path: remove one old pod first, total `2`. The controller stays between those two walls.
:::

2. The new image's pod is Running but not Ready. Why do the old pods keep the traffic?

:::answer
A rolling update takes the next step only when the new pod is Ready. A readiness failure stops the rollout. The old pods stay in the endpoints. `rollout status` shows waiting. Fix the image or the probe. Undo can bring the old template back, and that is also a rollout.
:::

## Interview Q&A

:::qa
What do `maxSurge` and `maxUnavailable` say?
---
`maxSurge` is how many extra pods may exist above the desired count. With `replicas: 3` and surge `1`, the total can reach `4`. `maxUnavailable` is how many pods may be missing at once, down to a total of `2`. Both at `0` stop progress. A percent is also valid. The sample uses integers. On a small node, surge can leave pods Pending.
:::

:::qa
Why does a readiness failure keep the rollout safe?
---
The controller continues only after the new pod is Ready. If readiness never passes, the rollout stops. The old pods stay in the Service endpoints and keep the traffic. A bad image does not replace everything. `rollout status` shows waiting. Do not read that as success. Fix the probe or the image, or undo.
:::

:::qa
What does `rollout undo` do?
---
History shows revision numbers. Undo brings back the previous revision's template. It does not paste the old pods into place at once. It is a new rollout: scale the old ReplicaSet up, scale the new one down, inside the surge and unavailable bounds. The wrong revision can bring a bug back too. Read the history, then run the command. kubectl is not running live in this chapter.
:::

:::qa
When do you pick RollingUpdate or Recreate?
---
RollingUpdate is the default. Old pods keep traffic until new pods are Ready. Recreate removes all old pods first, then starts the new ones, so you get downtime. Pick Recreate when two versions cannot run together. Keep RollingUpdate for a stateless API. The sample is `maxUnavailable: 1` and `maxSurge: 1`, not a company release speed.
:::
