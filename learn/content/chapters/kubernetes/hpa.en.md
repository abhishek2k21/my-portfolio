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

A fixed `replicas` count can be too small during evening traffic peaks and leave pods sitting idle overnight. The Horizontal Pod Autoscaler adjusts your replica count automatically based on a metric. Without a CPU request defined, there is no baseline for calculating CPU percentage, so the HPA cannot compute it. Interviewers frequently ask about CPU request versus limit. In a real job, you will see `<unknown>` under `TARGETS` when `metrics-server` is missing, and you treat `minReplicas` and `maxReplicas` as guardrails in the file rather than a company capacity plan.

## Definition

The **Horizontal Pod Autoscaler** (**HPA**) automatically scales a Deployment's replica count up or down based on an observed metric. CPU utilization is measured as the percentage of a pod's CPU **request** that it is currently using—never its limit, and if the request is missing, the percentage cannot be calculated. `minReplicas` and `maxReplicas` set the lower and upper bounds for how far the HPA can scale.

As a small example, a CPU request of `100m` (`0.1` CPU) with `averageUtilization: 70` sets a target of roughly `70m` per pod, bounded by `minReplicas: 2` and `maxReplicas: 6`. These are sample numbers rather than a real company capacity plan.

## How it works

### The percent is built from the request

Define `resources.requests.cpu: 100m` on your pod template so the HPA has a baseline to compare against average CPU usage. When average usage sits near `70m`, the desired replica count stays steady; when usage climbs to `140m`, the HPA increases replicas so the average drops back toward the target. Even if you set `limits.cpu: 500m`, the percentage is still calculated against the request—a classic interview point to state clearly: CPU percent is based on the request, not the limit.

Without a CPU request, the HPA skips the CPU metric altogether, even though a Deployment can run fine without requests on its own. Keep your request realistic: an overly large request can leave new pods `Pending` on smaller nodes, while a tiny request makes normal usage look artificially close to `100` percent.

### min, max, and metrics-server

`minReplicas: 2` and `maxReplicas: 6` act as hard bounds that the HPA will not cross. Only set `minReplicas: 0` when using a custom or event-driven metric that still fires at zero pods, because CPU metrics require at least one running pod to measure. Our sample keeps a minimum of `2` so one pod remains available if another dies.

A metrics provider such as `metrics-server` must supply usage numbers to the HPA. Without it, the HPA reports that it failed to get CPU utilization and `kubectl get hpa` shows `<unknown>` under `TARGETS`—which means no metric arrived, not that the pods are healthy. Check `metrics-server` first, then verify your pod's CPU request (`kubectl` is not running in this sample, so the output is an example).

`scaleTargetRef` points the HPA to the target Deployment (`apiVersion: apps/v1`, `kind: Deployment`, `name: demo-web`). A typo in the name leaves the count unchanged because the HPA cannot find the target. Remember that the HPA never creates pods directly—it updates `replicas` on the Deployment, and the Deployment controller creates or removes the pods.

### Up quickly, down slowly

By default, the HPA scales up quickly so new pods handle traffic spikes, and scales down slowly so the replica count does not flap up and down. You can tune those delays with a `behavior` block, though our sample uses the cluster defaults (which vary slightly across Kubernetes versions). For interviews, remember the core idea: scale up fast, scale down slow to prevent flapping.

If your Deployment YAML specifies `replicas: 2` while the HPA has scaled it to `4`, running `kubectl apply` on that file again can reset the count back to `2`. When autoscaling is enabled, keep ownership clear so your YAML file does not fight the HPA.

The HPA averages metrics across all pods in the Deployment over a short window rather than reacting to a one-second spike. If one pod sits at `100` percent and another at `40`, the average stays near `70` percent, so a single noisy pod will not double the Deployment unless the overall average stays above target. (Rolling out a new image version is covered in the next chapter; this chapter focuses purely on scaling the count.)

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

Guess what TARGETS shows when metrics are missing before you read the output.

```output
NAME       REFERENCE             TARGETS         MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   <unknown>/70%   2         6         2
```

`<unknown>` means no CPU number arrived. `70%` is the target from the file. REPLICAS sits at the min, `2`. This is not a company live load.

When the metric arrives and use matches the request target, the line looks like this.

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
