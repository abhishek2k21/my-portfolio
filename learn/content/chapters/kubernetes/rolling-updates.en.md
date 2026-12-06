---
title: "Rolling Updates"
slug: rolling-updates
section: kubernetes
code: none
description: "A rolling update removes old pods as new ones become ready. If readiness never passes, the rollout sticks."
tags: [kubernetes, rollout, readiness]
---

## Introduction

A rolling update means bringing pods of the new template gradually and removing the old ones. maxSurge is how many extra pods can exist. maxUnavailable is how many old ones can be missing at once. The rollout moves forward only after a new pod is Ready. If readiness never passes, the rollout sticks and the old pods keep taking traffic. That is the safety. The Recreate strategy kills all the old ones first, then starts the new ones. That has downtime. The sample is RollingUpdate, maxUnavailable 1 and maxSurge 1. This is not a company release speed.

Changing the image tag creates a new ReplicaSet. kubectl rollout status deployment web waits until it is available. kubectl rollout undo goes back to the previous revision. History shows revision numbers. Undo is also a new rollout, bringing the old pods back. Pause lets you stop in the middle and look, like a canary. The sample does not pause. Learn status and undo first. Even without a cluster you can write what the numbers mean.

## 1. Strategy

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Strategy
subtitle: Like Myntra showing Strategy
nodes: Surge | Down | Ready
captions: extra | miss | gate
pill: ok | focus
step: 1. Surge | maxSurge is extra pods. | focus: 0
step: 2. Down | maxUnavailable is how many can be missing. | focus: 1
step: 3. Ready | Ready is the gate. | focus: 2
:::

### 1.1 Surge and unavailable

:::steps
title: Surge and unavailable
subtitle: Like Myntra and Surge and unavailable
nodes: Surge | Down | Ready
captions: extra | miss | gate
pill: ok | focus
step: 1. Surge | maxSurge is extra pods. | focus: 0
step: 2. Down | maxUnavailable is how many can be missing. | focus: 1
step: 3. Ready | Ready is the gate. | focus: 2
:::

replicas 3, maxSurge 1, maxUnavailable 1. A new pod can be a fourth, total 4, then one old one leaves. Or one old one leaves first, total 2, then a new one. The controller stays inside those bounds. Both cannot be 0, or there is no progress. You can also write a percent, such as 25 percent. The sample uses integers so the math is straight. On a small cluster, surge can go Pending from node memory. Then the rollout sticks too. Look at node capacity.

The readiness probe is part of the gate. A new pod can be Running and not Ready, so it stays in the unavailable count and another new pod does not start when the bound is full. That is why the probe chapter connects here. A bad readiness stops the whole release. That is right if the app is really broken. It is wrong if the probe path is wrong. Look at both events and rollout status. status says waiting for readiness. describe pod gives the reason.

### 1.2 Recreate

:::steps
title: Recreate
subtitle: Like Myntra and Recreate
nodes: Kill | Gap | When
captions: all | down | lock
pill: ok | focus
step: 1. Kill | Recreate removes all the old ones first. | focus: 0
step: 2. Gap | In the middle none are ready. | focus: 1
step: 3. When | Use it when two versions cannot run together. | focus: 2
:::

Some apps cannot run two versions together with a database schema. A rolling update overlaps them. Recreate does not overlap. The downtime is clear. Users should know. The sample is rolling because the menu API is stateless. If the schema changes, migrate first, then roll out, and think whether overlap is safe. That is an application decision, not the YAML default. The default is RollingUpdate if you omit strategy.

maxSurge and maxUnavailable are ignored on Recreate. Writing them and thinking a rolling update is happening is wrong when the type is Recreate. Write the type clearly in the file. A reviewer should see the type. A hidden default sometimes surprises you. The sample writes the type so nobody thinks those numbers are doing work.

## 2. Commands

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Commands
subtitle: Like Myntra showing Commands
nodes: Wait | Watch | Rs
captions: ok | pods | two
pill: ok | focus
step: 1. Wait | rollout status shows success or waiting. | focus: 0
step: 2. Watch | get pods -w shows new and old. | focus: 1
step: 3. Rs | Two ReplicaSets exist during the rollout. | focus: 2
:::

### 2.1 status

:::steps
title: status
subtitle: Like Myntra and status
nodes: Wait | Watch | Rs
captions: ok | pods | two
pill: ok | focus
step: 1. Wait | rollout status shows success or waiting. | focus: 0
step: 2. Watch | get pods -w shows new and old. | focus: 1
step: 3. Rs | Two ReplicaSets exist during the rollout. | focus: 2
:::

kubectl rollout status deployment/web exits 0 when it is available. This wait is useful in a script. You can add a timeout. Without a timeout it can sit on a stuck rollout, which is fine in debug and bad in CI. get rs shows two rows, one old toward desired 0, one new toward desired 3. The hash in the pod names differs. The old hash gets smaller. The new one grows. That is the rolling update you can see.

If the image pull is slow, status says it is waiting for pods to be ready. Events show Pulling. That is not a readiness failure. Separate the reason first. ProgressDeadlineExceeded appears when there is no progress inside the deadline. The default seconds are quite long. The sample leaves it. If you set a short deadline, a slow pull counts as failure. Set it for your registry.

### 2.2 undo

:::steps
title: undo
subtitle: Like Myntra and undo
nodes: Rev | Back | New
captions: num | prev | roll
pill: ok | focus
step: 1. Rev | History shows a revision number. | focus: 0
step: 2. Back | undo without a number is the previous revision. | focus: 1
step: 3. New | Undo is a new rollout. | focus: 2
:::

kubectl rollout history deployment/web shows CHANGE-CAUSE when you set the annotation kubernetes.io/change-cause. Without it, only numbers. Numbers are enough when you remember the image tag. undo to revision 2 goes to that revision. The wrong revision can bring an older bug back. Read history, then undo. A revision is linked to a ReplicaSet. If the old ReplicaSet was deleted, you cannot return to that revision. revisionHistoryLimit is how many old rs to keep. The default is enough. The sample does not write a limit.

After undo the readiness gate still applies. If the old image fails too, you can get stuck in the middle. So know the health of both versions. Do not treat undo as magic. It is the same rolling mechanism with the image reversed. Read the logs of the new pods during undo too. The old pods keep taking traffic until the new ones are ready, inside the bounds.

## 3. An image change

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: An image change
subtitle: Like Myntra showing An image change
nodes: Tag | Same | Pull
captions: new | no | pol
pill: ok | focus
step: 1. Tag | A new tag is a new rollout. | focus: 0
step: 2. Same | The same tag and digest do nothing. | focus: 1
step: 3. Pull | imagePullPolicy Always can pull latest every time. | focus: 2
:::

### 3.1 The template

:::steps
title: The template
subtitle: Like Myntra and The template
nodes: Tag | Same | Pull
captions: new | no | pol
pill: ok | focus
step: 1. Tag | A new tag is a new rollout. | focus: 0
step: 2. Same | The same tag and digest do nothing. | focus: 1
step: 3. Pull | imagePullPolicy Always can pull latest every time. | focus: 2
:::

kubectl set image deployment/web web=web:1.4 changes the template and starts a rollout. Change the tag in the file too, or the next apply brings the old tag back. The file is the source of truth, as it was for replicas. set image can be an emergency. Commit after it. The latest tag can be new on every apply if the pull policy is Always. Pin it. A digest is the tightest. The sample shows the idea of web:1.3 to 1.4.

Changing only an annotation can also roll out if it is inside the template. A label change outside spec does not roll out. A thing inside the template does. That is why restart is a separate command, rollout restart, which puts a changing annotation in the template without changing the image. The config chapter used that. Here an image change is the real rollout.

### 3.2 Stuck

:::steps
title: Stuck
subtitle: Like Myntra and Stuck
nodes: See | Fix | Undo
captions: stat | probe | back
pill: ok | focus
step: 1. See | status shows waiting. | focus: 0
step: 2. Fix | Fix the probe or the image. | focus: 1
step: 3. Undo | Undo when the new version is bad. | focus: 2
:::

On a stuck rollout the new pods are CrashLoop or not Ready. The old ones can stay Available when maxUnavailable allows it. Users get the old version. That is better than a silent bad replacement. You still cannot call the release finished. The fix: a corrected image with a new tag, or undo. Deleting the crashing pods in the middle is a self-heal loop. It does not finish the rolling update. Remove the cause.

kubectl rollout pause deployment/web stops in the middle. You look at one new pod and then resume. This is a manual canary. If you forget a bad pause, the rollout stays half done forever. status says paused. Forgetting resume is common. The sample does not teach pause as the main path. Know the name. A production canary is often a separate tool. Here pause is only a knob.

## 4. A safe release

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: A safe release
subtitle: Like Myntra showing A safe release
nodes: Pin | Ready | Undo
captions: tag | real | know
pill: ok | focus
step: 1. Pin | The new tag is pinned. | focus: 0
step: 2. Ready | Readiness is real. | focus: 1
step: 3. Undo | You know the previous revision. | focus: 2
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Like Myntra and Checklist
nodes: Pin | Ready | Undo
captions: tag | real | know
pill: ok | focus
step: 1. Pin | The new tag is pinned. | focus: 0
step: 2. Ready | Readiness is real. | focus: 1
step: 3. Undo | You know the previous revision. | focus: 2
:::

Before a release, look at history and write down the current revision. Then apply. Then status. If it fails, undo to that number. This is a short runbook. There is no company release calendar here. You can practice this locally with nginx or a demo image. You need two tags. With one tag the rollout will not show. A different image repo also works, such as nginx:1.27 to nginx:1.26, only for practice.

Think about a database migration before the rollout. A backward compatible migration works with rolling, because old pods can still read the new schema. An incompatible change wants Recreate or two steps. This is part of design. The YAML strategy follows that design. It does not replace it. Interviews ask about overlap. The sample is stateless, so overlap is safe.

### 4.2 What not to do

:::steps
title: What not to do
subtitle: Like Myntra and What not to do
nodes: Del | Zero | Blind
captions: rs | surge | undo
pill: ok | focus
step: 1. Del | Do not delete a ReplicaSet in the middle. | focus: 0
step: 2. Zero | Do not set both surge and unavailable to zero. | focus: 1
step: 3. Blind | Do not undo without reading history. | focus: 2
:::

Deleting a ReplicaSet can cut off rollback. Do not set revisionHistoryLimit to 0 unless you do not want undo. A limit of 3 is sometimes kept to save disk. The sample stays on the default. Force deleting pods confuses the rollout. Give a graceful delete. The controller will create a new one. Your race against it is a bad idea.

Do not run a production rollout without a local test. The same YAML, a small cluster, two tags. Then think. Learning for the first time on a company cluster is expensive. The assignment in this chapter can be local or on paper. Both are fine. Writing what the numbers mean is required even if there is no cluster.

## 5. Commands and config

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Config
subtitle: Like Myntra reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Myntra keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

maxUnavailable 1 and maxSurge 1 are examples. Readiness on /ready is the gate. Tag 1.3 is pinned.

```yaml web-deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: web:1.3
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
```

Example output, not run in CI:

```output
deployment.apps/web configured
```

status waits until the deployment is available. undo is the previous revision. The numbers are examples.

```bash rollout.sh
kubectl rollout status deployment/web
kubectl rollout history deployment/web
kubectl rollout undo deployment/web
```

Example output, not run in CI:

```output
Waiting for deployment "web" rollout to finish: 1 out of 3 new replicas have been updated...
deployment "web" successfully rolled out
REVISION  CHANGE-CAUSE
1         <none>
2         <none>
deployment.apps/web rolled back
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Myntra running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A rolling update waits until the new pod is Ready before it drops an old one. | Use this as the definition.
line: If readiness never passes, the rollout sticks and the old version keeps serving. | Use this when a release looks frozen.
line: Recreate has downtime. I use it when two versions cannot overlap. | Use this for schema changes.
line: Undo is another rollout back to an old ReplicaSet. | Use this so undo is not magic.
line: I change the file too, or the next apply brings the old tag back. | Use this after set image.
line: I write down the current revision before I roll out. | Use this as the runbook.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Strategy.** replicas 3, maxSurge 1, maxUnavailable 1. A new pod can be a fourth, total 4, then one old one leaves. Or one old one leaves first, total 2, then a new one. The controller stays inside those bounds. Both cannot be 0, or there is no progress. You can also write a percent, such as 25 percent. The sample uses integers so the math is straight. On a small cluster, surge can go Pending from node memory. Then the rollout sticks too. Look at node capacity.
- **2. Commands.** kubectl rollout status deployment/web exits 0 when it is available. This wait is useful in a script. You can add a timeout. Without a timeout it can sit on a stuck rollout, which is fine in debug and bad in CI. get rs shows two rows, one old toward desired 0, one new toward desired 3. The hash in the pod names differs. The old hash gets smaller. The new one grows. That is the rolling update you can see.
- **3. An image change.** kubectl set image deployment/web web=web:1.4 changes the template and starts a rollout. Change the tag in the file too, or the next apply brings the old tag back. The file is the source of truth, as it was for replicas. set image can be an emergency. Commit after it. The latest tag can be new on every apply if the pull policy is Always. Pin it. A digest is the tightest. The sample shows the idea of web:1.3 to 1.4.
- **4. A safe release.** Before a release, look at history and write down the current revision. Then apply. Then status. If it fails, undo to that number. This is a short runbook. There is no company release calendar here. You can practice this locally with nginx or a demo image. You need two tags. With one tag the rollout will not show. A different image repo also works, such as nginx:1.27 to nginx:1.26, only for practice.

## Practice Questions

1. What do maxSurge 1 and maxUnavailable 1 mean?

:::answer
**Answer:** One extra pod can exist and one old one can be missing. The Ready gate moves things forward.

1. With replicas 3 the total can reach 4.
2. Both zero stops progress.
3. You can also write a percent.
4. On a small node, surge can be Pending.

**Edges:** A readiness failure can stop the whole release. That is safety when the app is bad.
:::

2. When is Recreate different from rolling?

:::answer
**Answer:** Recreate does not overlap. There is downtime in the middle.

1. Use Recreate when two versions cannot run with the schema.
2. Rolling is fine for a stateless API.
3. Surge numbers are ignored on Recreate.
4. The default is RollingUpdate.

**Edges:** Write the type in the file so a reviewer sees it.
:::

3. What does rollout status wait for?

:::answer
**Answer:** The Deployment to be available. Ready pods inside the bounds.

1. A timeout is useful for CI.
2. Two ReplicaSets show up.
3. Pulling is not a readiness failure.
4. ProgressDeadlineExceeded can fail a slow pull.

**Edges:** If you forget pause, the rollout stays half done.
:::

4. Why is undo not magic?

:::answer
**Answer:** It is the same rolling update with the image reversed. Readiness still applies.

1. Read history first.
2. The wrong revision brings an old bug.
3. If the old ReplicaSet is gone, you cannot return.
4. The change-cause annotation is a label for humans.

**Edges:** If both versions are bad, you can get stuck in the middle.
:::

5. How does set image drift from the file?

:::answer
**Answer:** The cluster tag changes and the file stays old. The next apply brings the old tag back.

1. Commit after the emergency.
2. latest with Always pull can change every time.
3. A digest is the tightest.
4. rollout restart does not change the image.

**Edges:** A label change outside the template does not roll out.
:::

6. When is a migration unsafe with rolling?

:::answer
**Answer:** When old pods cannot read the new schema. Overlap will break them.

1. A backward compatible change can run with rolling.
2. The sample is stateless so overlap is safe.
3. The strategy follows the design.
4. Try two tags locally first.

**Edges:** revisionHistoryLimit 0 cuts off undo.
:::

## Assignment

Write a Deployment YAML with RollingUpdate, maxUnavailable 1, maxSurge 1, and a readinessProbe on /ready port 8080. Write a plan for two image tags. If you have a cluster, apply the first tag, set the second, watch rollout status, then undo. If not, write why a rollout gets stuck and what undo means. Do not write a company release number.

## Q&A

:::qa
Why does a rolling update make Ready a gate?
---
An old pod leaves only after a new pod is Ready, inside the bounds. If readiness never passes, the rollout sticks and the old pods keep the traffic.

maxSurge is extra pods. maxUnavailable is how many can be missing. Both zero stops progress. A bad probe stops the release, sometimes safety and sometimes a mistake.
:::

:::qa
When do you want Recreate?
---
When two versions cannot run together, such as an incompatible schema. There is no overlap, and there is downtime. Rolling is for a stateless app.

Surge numbers are ignored on Recreate. Write the type in the file. The default is RollingUpdate. Users should know about the downtime.
:::

:::qa
What does rollout undo do?
---
It goes back to the previous revision, which is an old ReplicaSet. This is a new rollout, not a magic rewind. Readiness still applies.

Read history. The wrong number brings an old bug. If the ReplicaSet was deleted, the revision is gone. The change-cause annotation is for humans.
:::

:::qa
What do users get on a stuck rollout?
---
Often the old version, when maxUnavailable lets the old pods stay Available. That is better than a bad replacement. The release is not finished.

A delete-pod loop does not remove the cause. Fix the image or undo. status says waiting for readiness. Pulling is a different reason.
:::

:::qa
Why do set image and the file diverge?
---
set image changes the cluster. The file stays old. The next apply brings the old tag back. Commit after the emergency.

latest and Always pull can be new every time. Use a pin or a digest. A change outside the template does not roll out.
:::

:::qa
When does a migration make rolling unsafe?
---
When old pods cannot read the new schema. Overlap breaks them. A backward compatible change is safe. An incompatible change wants Recreate or two steps.

The strategy follows the design. The sample is stateless. Practice with two tags locally, not for the first time on a company cluster.
:::

