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

Kill every old pod the moment the image tag changes and you can be left with zero pods in the middle. A rolling update brings new pods and removes old ones only when the new ones are Ready. Without these bounds you either take downtime or place so many extra pods that scheduling goes Pending. An interviewer asks about `maxSurge`, `maxUnavailable`, and undo. Where you'll see this in a real job is a rollout that stops on a readiness failure while the old pods keep taking traffic.

## Definition

A rolling update brings pods from the new template gradually and removes the old ones. The English name of this strategy is RollingUpdate. `maxSurge` is how many extra pods may exist above the desired count. `maxUnavailable` is how many pods may be missing at once. The controller moves forward only after a new pod is Ready. If it never becomes Ready, the rollout stops. The old pods keep working during that wait.

A tiny example: `replicas: 3`, `maxUnavailable: 1`, `maxSurge: 1`. The total can rise to `4` or fall to `2`. This is not a company release speed. These are numbers in the file.

## How it works

### Surge and unavailable

`replicas` is `3`. `maxSurge: 1` allows one extra new pod, total `4`. When that pod is Ready, one old pod goes away and the total returns to `3`. `maxUnavailable: 1` allows one old pod to leave first, total `2`, then the new one arrives. The controller stays inside those bounds. Both cannot be `0`, or no extra pod can start and no old pod can leave, and progress stops.

You can also write a percent, such as `25%`. The sample uses integers so the count is direct. On a small cluster, surge with no room on a node leaves the new pod Pending. The rollout stops too. The `describe` event says the CPU or memory did not fit. If the image pull fails, the new pod never becomes Ready.

### The readiness gate

A new pod lets the controller continue only when it is Ready. If the readiness probe keeps failing, the rollout stops. The old pods stay in the endpoints and keep the traffic. That is the safety. A bad image does not go fully live. `kubectl rollout status deployment demo-web` waits until the available count is complete. The status line says how many new replicas have been updated.

`progressDeadlineSeconds` marks the Deployment progress as failed when there is no progress in that time. The sample leaves it unset. The default seconds depend on the version. A stuck rollout is not a success. Do not see `READY 2/3` and assume the release is finished. New pods have a different template hash. `kubectl get rs` can show two ReplicaSets: the old one and the new one.

### History and undo

`kubectl rollout history deployment demo-web` shows revision numbers. Each template change is a revision. `kubectl rollout undo deployment demo-web` goes back to the previous revision. Undo is itself a new rollout. It does not paste the old pods back in place. It scales the old template up and the new one down, inside the same surge and unavailable bounds.

An image tag change creates a new ReplicaSet. `nginx:1.27` to `nginx:1.28` is a sample change, not a company release. You can pause in the middle. The sample does not pause. Learn status and undo first. Undo to the wrong revision brings the old image back, and that can bring a bug back too. Read the history, then undo.

### Recreate

`strategy.type: Recreate` removes all old pods first, then starts the new ones. The count can be zero in the middle. That is downtime. Use it when two versions cannot run together, such as a process that does not allow two copies. For an everyday stateless API, keep RollingUpdate. The sample does.

If the new pod is Pending, it is holding the surge slot, and the old Ready pods stay until unavailable lets one leave. Do not delete pods by hand in the middle. An extra delete can push the available count below the bound. Let `rollout status` finish, or undo.

kubectl is not running in this sample. The output below is an example. Do not apply this file to a company cluster.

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

Guess what the status line says when the new pod is not Ready before you read the output. The text below is example output, not a live cluster.

```output
Waiting for deployment "demo-web" rollout to finish: 1 out of 3 new replicas have been updated...
```

One new replica is updated, not three. It does not say the rollout finished. The old pods are still there. After readiness passes, a later line can say success.

Undo asks for the previous revision. The text below is example output. kubectl is not running here.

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
