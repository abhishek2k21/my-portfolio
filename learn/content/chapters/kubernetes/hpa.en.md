---
title: "Horizontal Pod Autoscaler"
slug: hpa
section: kubernetes
code: none
description: "The HPA changes replica count from a metric. CPU percent is against the request, not the limit."
tags: [kubernetes, hpa, autoscaling]
---

## Introduction

The Horizontal Pod Autoscaler changes a Deployment's replicas from a metric. CPU utilization means the percent of the pod's CPU request that it is using, not the limit. 70 percent means 70 percent of the request. If the request is missing, there is no base for the percent and the HPA cannot compute. You need metrics-server or another metrics source. Without it, the status says failed to get cpu utilization. minReplicas and maxReplicas are the bounds. The sample is 2 and 6. This is not a company traffic capacity. It is the shape of the file.

A CPU metric comes from a running pod. minReplicas 0 is only for when some other metric can signal even with zero pods. On CPU alone, keep min at 1 or more, or there is no pod to measure. The sample keeps min at 2 so one pod remains if another dies. Scale up is quick and scale down is slower, so it does not flap. A behavior block sets that detail. The sample leaves the default. kubectl get hpa shows TARGETS and REPLICAS. An unknown target means the metrics were not found.

## 1. The request is the base

### 1.1 CPU percent

Write resources.requests.cpu 100m in the pod spec. 100m is 0.1 CPU. HPA averageUtilization 70 means desired replicas adjust when average use is around 70m. Even if the limit is 500m, the percent is from the request. People treat the limit as the base and get surprised. Say this sentence in an interview. Without a request, the HPA skips the CPU metric. The Deployment chapter left the request optional. If you want autoscaling, the request is required.

A memory metric is possible too, but memory scales up easily and scales down poorly, because a process does not give memory back. CPU is the metric in this chapter. When two metrics exist, the HPA picks the one that wants more replicas. The sample keeps only CPU. A custom metric, such as queue length, is advanced. Use it when you think CPU is the wrong signal. High CPU is not always more users. A loop also eats CPU. Choose the metric with understanding.

### 1.2 metrics-server

kubectl top pods shows CPU and memory when metrics-server is present. The error metrics not available means the HPA will not work either. On local kind, metrics-server is installed separately. Without it the YAML is valid and the scaler is quiet. get hpa shows TARGETS as unknown. Fix top first, then the HPA. That is the debug order. A company cluster may have metrics. The sample does not assume that.

Because of the metrics scrape interval, the HPA does not react at once. A lag of a minute can be normal. A one-second spike in a load test does not raise replicas. A long load does. This reduces flap. If you want a faster scale, shorten the behavior.scaleUp window, on purpose. Start from the default. The sample does not include a behavior block.

## 2. Bounds

### 2.1 min and max

After the HPA is in place, if you kubectl scale, the HPA writes its number back after a short time. Do not make two owners. Either leave replicas to the HPA, or stay manual. The Deployment YAML can still contain replicas, but the HPA will overwrite it. Keep min and max as the source of truth in git. Write in a comment that the HPA owns replicas, so a reviewer does not scale. The sample HPA file is separate.

If max is huge, the cluster can run out, nodes full. Tie max to cluster capacity, not to infinity. min 2 in the sample keeps capacity if one pod fails. min 1 is a single replica. Self-heal exists, but there is a short gap when that one pod dies. Do not set min 0 for a CPU percent. Nothing will be measured. Scale to zero wants a queue metric. That is not in this file.

### 2.2 Targets

Desired replicas is roughly current times use divided by target. The exact formula depends on the version. In an interview, say the direction. Do not recite the formula. If use is above target, scale up. If it is below, scale down, slowly. When a new pod's metrics are missing, the HPA counts it carefully. It does not scale again at once. This reduces oscillation. get hpa REPLICAS shows desired, and the Deployment matches it once the scale has happened.

Pods that fail readiness take no traffic but can still use CPU. The HPA can include them in its math. A bad readiness makes you keep scaling while traffic does not grow. Fix probes first, then the HPA. The two chapters connect. One broken probe fools the autoscaler. The debug order is: top, then pod ready, then hpa describe.

## 3. The file

### 3.1 scaleTargetRef

On a wrong name the HPA scales nobody and the condition shows a failure. Read describe hpa events. AbleToScale can be false. The first check is that the target exists. Then metrics. Then bounds. Three checks. The sample matches the menu-api Deployment. Without the other file the HPA does nothing alone. Apply both.

autoscaling/v2 is the current API. v1 is older, CPU only. v2 has the shape for memory and custom metrics. The sample is v2 even though the metric is CPU. If an old manifest is v1, understand it was CPU only. When you convert, do not forget to add the request. v2 does not create the request automatically.

### 3.2 Describe

kubectl describe hpa menu-api has conditions: AbleToScale, ScalingActive, ScalingLimited. ScalingLimited true means you hit min or max. There is more load and max is stopping you. That is a capacity signal, not always a bug. Events show New size: 4 old size: 2. That is history. get hpa is one line. describe is the reason. As with pods, describe is the second command here too.

After you delete the hpa, the Deployment stays at the last replicas. It does not jump back to the file's number by itself. The next apply of the Deployment file writes that number if you apply it. So before you remove the HPA, think about the current count. A surprise scale down can happen. Do this operation carefully in the sample. In production, use a change window.

## 4. What not to expect

### 4.1 Not magic

The HPA adds capacity. It does not fix a bug. If a leak eats CPU, you scale to max and then ScalingLimited. The bill grows and the bug remains. Profile first, then the HPA. Say this in an interview. Do not make the autoscaler a substitute for an architect. It is a controller that watches one metric. If the metric is wrong, the controller does the wrong job correctly.

The Vertical Pod Autoscaler is a different thing. It changes the request, not the count. The names are similar and the jobs are not. The H in this chapter is horizontal, the count. V is vertical, the size. Using both together is advanced. The sample is only H. In an interview, say the difference so the acronyms do not mix.

### 4.2 A local test

In a local test it is hard to burn CPU if the request is not small. On 100m a small loop can cross 70 percent quickly. A large request makes the test hard. Set the request for your demo. Do not copy a company QPS. Watch TARGETS with get hpa -w. After it goes up, remove the load and see that down is slow. That is the default behavior, not a bug.

If the cluster is small, max pods will not schedule. Pending pods can confuse the HPA further. Look at node capacity first, then max. On kind, one node can leave 6 replicas Pending because of memory. Lower the sample number then. The idea of the YAML stays the same. This is a practical limit, not the formula.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

min 2 and max 6 are example bounds, not a capacity number. CPU 70 percent is against the request. The Deployment must set requests.cpu.

```yaml hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: menu-api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: menu-api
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

Example output, not run in CI:

```output
horizontalpodautoscaler.autoscaling/menu-api created
```

If TARGETS is unknown, metrics-server is missing. 40 percent is an example. This is not company traffic.

```bash get-hpa.sh
kubectl apply -f hpa.yaml
kubectl get hpa menu-api
```

Example output, not run in CI:

```output
horizontalpodautoscaler.autoscaling/menu-api created
NAME       REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
menu-api   Deployment/menu-api   40%/70%   2         6         2          30s
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The HPA percent is of the CPU request, not the limit. | Use this as the definition.
line: Without metrics-server the target stays unknown. | Use this when get hpa looks empty.
line: I keep min at least one for CPU, because a pod must exist to measure. | Use this when someone sets min to zero.
line: The HPA adds capacity. It does not fix a leak. | Use this before raising max.
line: I do not fight the HPA with kubectl scale. | Use this when two owners show up.
line: Horizontal changes the count. Vertical changes the size. | Use this so the acronyms stay apart.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The request is the base.** Write resources.requests.cpu 100m in the pod spec. 100m is 0.1 CPU. HPA averageUtilization 70 means desired replicas adjust when average use is around 70m. Even if the limit is 500m, the percent is from the request. People treat the limit as the base and get surprised. Say this sentence in an interview. Without a request, the HPA skips the CPU metric. The Deployment chapter left the request optional. If you want autoscaling, the request is required.
- **2. Bounds.** After the HPA is in place, if you kubectl scale, the HPA writes its number back after a short time. Do not make two owners. Either leave replicas to the HPA, or stay manual. The Deployment YAML can still contain replicas, but the HPA will overwrite it. Keep min and max as the source of truth in git. Write in a comment that the HPA owns replicas, so a reviewer does not scale. The sample HPA file is separate.
- **3. The file.** On a wrong name the HPA scales nobody and the condition shows a failure. Read describe hpa events. AbleToScale can be false. The first check is that the target exists. Then metrics. Then bounds. Three checks. The sample matches the menu-api Deployment. Without the other file the HPA does nothing alone. Apply both.
- **4. What not to expect.** The HPA adds capacity. It does not fix a bug. If a leak eats CPU, you scale to max and then ScalingLimited. The bill grows and the bug remains. Profile first, then the HPA. Say this in an interview. Do not make the autoscaler a substitute for an architect. It is a controller that watches one metric. If the metric is wrong, the controller does the wrong job correctly.
- **5. Edge.** Memory scale down is hard because a process does not give memory back.

## Practice Questions

1. Which number does the HPA CPU percent use?

:::answer
**Answer:** From the CPU request, not from the limit.

1. 100m is 0.1 CPU.
2. 70 percent is about 70m on that request.
3. Without a request the metric is not computed.
4. The limit is a ceiling, not the denominator.

**Edges:** Memory scale down is hard because a process does not give memory back.
:::

2. What shows when metrics-server is missing?

:::answer
**Answer:** kubectl top fails and hpa TARGETS is unknown.

1. The YAML is still valid.
2. Fix top first.
3. On kind, metrics-server is installed separately.
4. Do not assume a company cluster.

**Edges:** Because of scrape lag, a one-second spike does not scale.
:::

3. Why not minReplicas 0 on CPU?

:::answer
**Answer:** You need a running pod to measure CPU.

1. Scale to zero wants a queue metric.
2. The sample min is 2.
3. Tie max to capacity.
4. The HPA overwrites a scale command.

**Edges:** Do not make two owners. Keep min and max in git.
:::

4. What does ScalingLimited mean?

:::answer
**Answer:** You hit min or max. There can be more load.

1. This is not always a bug.
2. describe shows the conditions.
3. Events show new size and old size.
4. Pending pods on a small cluster never reach max.

**Edges:** The HPA does not fix a bug. A leak will scale to max.
:::

5. How does readiness confuse the HPA?

:::answer
**Answer:** A NotReady pod takes no traffic but can use CPU. The average goes wrong.

1. Fix probes first.
2. Then hpa describe.
3. New pods report metrics late.
4. A second scale does not happen at once.

**Edges:** The vertical autoscaler changes the request, not the count.
:::

6. Where do replicas stay after you delete the HPA?

:::answer
**Answer:** At the last count. The file's number arrives when you apply the Deployment.

1. A surprise scale down can happen.
2. Write down the current count first.
3. The v2 API also has the memory shape.
4. v2 does not create the request automatically.

**Edges:** The default behavior scales down slowly.
:::

## Assignment

Write hpa.yaml that targets the menu-api Deployment, min 2, max 4, CPU averageUtilization 70. Write a note that the Deployment needs requests.cpu 100m. If you have a cluster and metrics-server, run kubectl top and get hpa. If not, write three lines: why the request is the base, what shows when metrics are missing, and why min 0 is wrong for CPU. Do not write a company QPS.

## Q&A

:::qa
How does the HPA treat CPU as a percent?
---
Against the request, not the limit. A 100m request and 70 percent means about 70m of use. Without a request there is no computation.

The limit is only a ceiling. That sentence is enough in an interview. A memory metric makes scale down hard. The sample is CPU only.
:::

:::qa
Why is metrics-server required?
---
HPA usage comes from the same pipeline as kubectl top. If top fails, TARGETS is unknown. The YAML can stay valid.

On kind it is a separate install. Do not assume it exists on a company cluster. top first, then the HPA. Scrape lag can be a minute.
:::

:::qa
What do min and max stop?
---
Not below min and not above max. Do not set min 0 on CPU. You need a pod to measure. Tie max to cluster capacity.

The HPA overwrites a manual scale. Keep min and max in git. ScalingLimited means you are on a bound. Not always a bug.
:::

:::qa
How does the HPA make a leak worse?
---
A leak eats CPU, the HPA adds pods, and it stops at max. The bill grows and the bug remains. Profile first.

A readiness failure can use CPU without traffic. Fix probes first. The autoscaler is not an architect.
:::

:::qa
What is the difference between v1 and v2 HPA?
---
v1 was CPU only. v2 has the shape for memory and custom metrics. The sample is v2. v2 does not create the request itself.

The Vertical Pod Autoscaler does not change the count. It changes the request. H is horizontal. Do not mix the names.
:::

:::qa
Why do replicas not fall when you remove the HPA?
---
The Deployment stays at the last desired count. The file's number is written when you apply the Deployment. An apply without thinking is a surprise scale down.

Note the current replicas first. The default behavior scales down slowly. Keep the delete inside a change window.
:::

