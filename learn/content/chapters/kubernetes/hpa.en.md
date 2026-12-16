---
title: "Horizontal Pod Autoscaler"
slug: hpa
section: kubernetes
description: "The HPA changes replica count from a metric. The CPU percent is against the request, not the limit."
tags: ["kubernetes", "hpa", "autoscaling"]
code: none
template: concept
---

## Why it matters

A fixed `replicas` can be too small in the evening and leave pods idle at night. The Horizontal Pod Autoscaler changes the count from a metric. Without a request there is no base for a CPU percent, and the HPA cannot compute it. An interviewer asks about request versus limit. Where you'll see this in a real job is unknown TARGETS when metrics-server is missing, and min and max as bounds in the file, not a company traffic capacity.

## Definition

The Horizontal Pod Autoscaler changes a Deployment replica count from a metric. The short English name is HPA. CPU utilization is the percent of its CPU request that a pod is using. The limit is not the base of that percent. If the request is missing, the percent cannot be calculated. `minReplicas` and `maxReplicas` are the lower and upper walls.

A tiny example: request `100m`, `averageUtilization: 70`. `100m` means `0.1` CPU, so `70` percent is about `70m`. min `2` and max `6` are sample numbers. They are not a company capacity plan.

## How it works

### The percent is built from the request

Write `resources.requests.cpu: 100m` on the pod template. The HPA compares average use with that request. When average use sits near `70m`, desired replicas stay near the current count. When use is `140m`, the HPA raises the count so the average can fall back near the target. A limit of `500m` does not change the percent. People treat the limit as the base and compute the wrong target. Say this sentence in an interview: the CPU percent is of the request, not of the limit.

With no request, the HPA skips the CPU metric. A Deployment could run earlier without a request. If you want autoscaling, the request is required. The request also tells the scheduler how to fit the pod. A huge request makes Pending pods on a small node, and the HPA can ask for a pod that will not schedule. A tiny request makes the percent look falsely high, because a little use already sits near `100` percent.

### min, max, and metrics-server

`minReplicas: 2` and `maxReplicas: 6` are bounds. The HPA does not go outside them. min `0` is only for a metric that can signal when zero pods exist. CPU alone needs at least one pod to measure. The sample keeps min `2` so one pod remains if another dies. That is a small sample of availability, not a company SLO.

A metrics-server, or some metrics source, has to supply the number. Without it, the status says it failed to get cpu utilization. `kubectl get hpa` shows `<unknown>` under TARGETS. Unknown means the HPA did not see a number, not that the pods are fine. Check metrics-server first, then the request. No cluster is running in this sample. The output is an example.

`scaleTargetRef` says which Deployment will scale. `apiVersion: apps/v1`, `kind: Deployment`, `name: demo-web`. A wrong name makes the HPA look for another object, and the count does not change. The HPA does not create pods itself. It writes `replicas` on the Deployment, and the Deployment controller creates the pods.

### Up quickly, down slowly

Scale up is quick so pods join under load. Scale down is slow so the count does not flap. A `behavior` block sets those delays. The sample leaves the defaults. Defaults do not mean the same seconds on every cluster version. For an interview this is enough: up fast, down slow, to stop flap.

If the file says `replicas: 2` and the HPA has set `4`, the next `kubectl apply` can bring back the file's `2`. Keep the source of truth clear. When autoscale is on, do not let the file fight the HPA. The next chapter changes the image with a rolling update. This chapter is only the count. Splitting traffic across two versions is not this file's topic.

The HPA uses the average across pods. One pod at `100` percent and another at `40` can leave the average near `70`. One noisy pod does not double the whole Deployment until that average stays above the target. The metric covers a short window, not a one-second spike. The sample leaves `behavior` at the default, so scale down is not instant. This is not a company traffic graph.

| | CPU request | CPU limit |
| --- | --- | --- |
| What it is | The base of the percent, and the scheduler booking | The ceiling for the container |
| Syntax | `resources.requests.cpu` | `resources.limits.cpu` |
| When to use | Always, when HPA uses CPU | When you must cap a noisy pod |
| Speed or memory | `70%` of `100m` is about `70m` | Throttle near the limit, the percent ignores it |
| Common pitfall | No request, so the HPA cannot compute | Reading `70%` as a share of the limit |

For CPU autoscale, set a request and put `averageUtilization` on that request, because the limit is only a ceiling and the percent is not built from it.

## Example

The Deployment keeps a request of `100m` and a limit of `500m`. The HPA targets `70` percent, with min `2` and max `6`. The numbers are samples. Do not apply this to a company cluster. kubectl is not running here.

```yaml hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: demo-web
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: demo-web
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

Guess what TARGETS shows when metrics are missing before you read the output. The text below is example output, not a live cluster.

```output
NAME       REFERENCE             TARGETS         MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   <unknown>/70%   2         6         2
```

`<unknown>` means no CPU number arrived. `70%` is the target from the file. REPLICAS sits at the min, `2`. This is not a company live load.

When the metric arrives and use matches the request target, the line looks like this. The text below is also example output. kubectl is not running here.

```output
NAME       REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   70%/70%   2         6         2
```

`70%/70%` means the current average equals the target. The count rises when the current percent stays above the target, up to max `6`. The limit `500m` does not change this column.

Try it yourself. Why does `70` percent lose its meaning when the request is not `100m`?

:::answer
The request is the base of the percent. `70` percent of `100m` is about `70m`. With no request there is no base, and the HPA cannot compute the CPU metric. The limit `500m` is not the base. Write the request first, then the target.
:::

## Common mistakes

- Computing the CPU percent from the limit. `70` percent of `500m` is the wrong base. The base is the request.
- Adding an HPA with no request. TARGETS stay unknown, or the CPU metric is skipped.
- Reading unknown, with no metrics-server, as an app bug. Check the metric source first.
- Setting min `0` for CPU alone. You need at least one pod to measure.
- Letting the file's `replicas` wipe the HPA number on the next apply. Do not give both ownership of one count.

## Summary

- **HPA.** It changes a Deployment replica count from a metric. The Deployment creates pods, not the HPA.
- **Request.** The CPU percent is a share of the request. `70` percent of `100m` is about `70m`.
- **Limit.** The limit is a ceiling. The percent is not calculated from it. Throttle is a separate fact.
- **Bounds.** min and max are walls. The sample `2` and `6` are not a capacity plan.
- **Metrics.** Without metrics-server, TARGETS stay `<unknown>`. Check the source first, then the request.

The next chapter, Rolling Updates, brings new pods in only when they are Ready.

## Practice

1. The request is `100m`, the limit is `500m`, and CPU use is `70m`. About what percent does the HPA see?

:::answer
The percent is built from the request. `70m` divided by `100m` is about `70` percent. The limit `500m` is not in that division. Dividing `70m` by `500m` to get `14` percent uses the wrong base. If the target is `70`, the count can stay steady at this sample point.
:::

2. TARGETS shows `<unknown>/70%` on `get hpa`. What do you check first?

:::answer
Check metrics-server, or the metrics source, first. Unknown means the number never arrived. Then see whether the pod has a CPU request. With no request the percent cannot be computed. Also match the Deployment name to `scaleTargetRef`. Do not read unknown as zero traffic.
:::

## Interview Q&A

:::qa
Which number does the HPA use for the CPU percent?
---
The percent is a share of the CPU request, not of the limit. A request of `100m` and a target of `70` means about `70m` of average use. A limit of `500m` is the ceiling. Use near that ceiling can throttle the container, but the percent is still built from the request. If the request is missing, the HPA cannot compute the CPU metric. Say that split in the interview.
:::

:::qa
What do min and max stop?
---
`minReplicas` stops the count from falling lower. `maxReplicas` stops it from going higher. The sample is `2` and `6`, not a company capacity. Do not set min `0` for a CPU-only metric, because you need at least one pod to measure. min `2` leaves a second pod if one dies. The HPA does not write the Deployment outside those bounds.
:::

:::qa
Why do TARGETS show unknown?
---
The HPA needs a CPU number. With no metrics-server, or no metrics source, the status says it failed to get cpu utilization and TARGETS stays `<unknown>`. Unknown does not mean the pods are fine. Check the metric source first, then the request. If the name in `scaleTargetRef` is wrong, the HPA is not even looking at the right Deployment.
:::

:::qa
Why do the HPA and the file's `replicas` fight?
---
The HPA writes the Deployment replica field. If the file says `replicas: 2` and the HPA has set `4`, the next `apply` can treat the file as desired state and put `2` back. When autoscale is on, do not give the file and the HPA ownership of the same count. The HPA does not create pods itself. The Deployment controller creates them.
:::
