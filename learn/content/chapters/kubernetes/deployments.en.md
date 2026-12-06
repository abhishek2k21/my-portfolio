---
title: Deployments
slug: deployments
section: kubernetes
code: none
description: "A replica is one pod made from the same template. A Deployment keeps that count alive."
tags: [kubernetes, deployment, replica]
---

## Introduction

A replica is one pod made from the same template. If you write replicas: 3, you are asking for three such pods. A Deployment is the object that keeps that count alive. If one pod dies, the controller creates a new pod. Do not write three Pod YAML files yourself. Write one template and a count. Under the hood a Deployment creates a ReplicaSet, and the ReplicaSet creates pods. You do not create the ReplicaSet by hand in daily work. You apply a Deployment. A rolling update is a later chapter. Here the topic is the count and self-heal.

selector.matchLabels are the labels the ReplicaSet uses to recognize its pods. template.metadata.labels must be the same. If they do not match, the API rejects the object. This guard stops you from counting another app's pods. The image menu-api:1.2 is a demo. Three replicas is a small example, not a company traffic capacity number. kubectl get deploy shows a READY column, such as 3/3. 2/3 means one pod is not ready yet. Take the reason from describe. Even without a cluster, learn the shape of the YAML.

## 1. The count

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: The count
subtitle: Like Swiggy showing The count
nodes: Spec | Count | Name
captions: pod | n | gen
pill: ok | focus
step: 1. Spec | template is a pod spec. | focus: 0
step: 2. Count | replicas is the count of that spec. | focus: 1
step: 3. Name | The Deployment generates the pod name. | focus: 2
:::

### 1.1 The template

:::steps
title: The template
subtitle: Like Swiggy and The template
nodes: Spec | Count | Name
captions: pod | n | gen
pill: ok | focus
step: 1. Spec | template is a pod spec. | focus: 0
step: 2. Count | replicas is the count of that spec. | focus: 1
step: 3. Name | The Deployment generates the pod name. | focus: 2
:::

You choose the name of a bare pod. A Deployment makes pod names itself, such as menu-api-7d9f-abc. You do not write those names in the manifest. The template labels are app: menu-api. Every replica takes those labels. That is why a Service can later select all three together. Changing the image starts a new rollout. For now keep the image pinned. You can start replicas at 1 while you learn. 3 is there so the picture shows two remaining if one dies.

kubectl scale deployment menu-api --replicas=4 changes the count without the file. The next apply brings back the file's count if the file says 3. So keep the file as the source of truth and update the file after a scale, or treat scale as an emergency only. The file is in git. The actual count is in the cluster. If they drift, the next apply surprises you. Give the team this rule: what is in production is what is in the file.

### 1.2 The ReplicaSet

:::steps
title: The ReplicaSet
subtitle: Like Swiggy and The ReplicaSet
nodes: Own | Old | Hands
captions: dep | keep | no
pill: ok | focus
step: 1. Own | The Deployment owns the ReplicaSet. | focus: 0
step: 2. Old | An old ReplicaSet can remain for rollback. | focus: 1
step: 3. Hands | Do not edit it by hand. | focus: 2
:::

kubectl get rs shows ReplicaSets. The name has the deployment prefix and a hash. DESIRED and CURRENT are the counts. If you delete the rs, the Deployment may create a new one, or you lose the owner of the pods. So leave the rs alone. A rollback scales an old ReplicaSet back up. That detail belongs to the rolling chapter. For now: one Deployment, one current ReplicaSet, N pods. The hash is a fingerprint of the template. A changed template means a new hash.

Inside the pod template the container fields are the same ones a bare pod had: name, image, ports. You can write resources here. Without a request the scheduler does not know a tight fit. Without a limit one pod can fill a node. The sample has no resources so the YAML stays short. In production, write a CPU and memory request. The unit m is for CPU. Mi is for memory. 100m means 0.1 CPU. This is not company sizing. It is the meaning of the unit.

## 2. The selector

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: The selector
subtitle: Like Swiggy showing The selector
nodes: Sel | Lab | Api
captions: want | have | no
pill: ok | focus
step: 1. Sel | The selector says which pods are mine. | focus: 0
step: 2. Lab | The template labels must be the same. | focus: 1
step: 3. Api | On a mismatch the API rejects it. | focus: 2
:::

### 2.1 The match is required

:::steps
title: The match is required
subtitle: Like Swiggy and The match is required
nodes: Sel | Lab | Api
captions: want | have | no
pill: ok | focus
step: 1. Sel | The selector says which pods are mine. | focus: 0
step: 2. Lab | The template labels must be the same. | focus: 1
step: 3. Api | On a mismatch the API rejects it. | focus: 2
:::

If the selector is app: menu-api and the template label is app: other, create fails. The error looks like selector does not match template labels. This happens when someone renames a label and forgets the selector. Changing the selector of an old Deployment is hard. It is immutable in many versions. A new name is a new Deployment. Deleting the old one and creating a new one can be downtime. So get the label right on day one. Keep the app name stable.

A selector can pick up extra pods if two apps use the same label. So keep the label specific, app: menu-api, not only app: web when several webs exist. A different namespace does not collide, because the selector is inside the namespace. Two namespaces can use the same label. Confirm with get -n. A deployment in the wrong namespace looks empty. Check both context and namespace, as in the pod chapter.

### 2.2 Self-heal

:::steps
title: Self-heal
subtitle: Like Swiggy and Self-heal
nodes: Die | New | Node
captions: pod | rs | move
pill: ok | focus
step: 1. Die | When a pod is deleted, the count falls. | focus: 0
step: 2. New | The ReplicaSet creates a new pod. | focus: 1
step: 3. Node | If a node disappears, pods can land elsewhere. | focus: 2
:::

kubectl delete pod menu-api-7d9f-abc removes one replica. In a few seconds a new pod appears, with a new name and a new IP. The Deployment replicas is still 3. This is self-heal. You did not fix a bug. You restored the count. If the pod is in CrashLoop, the new pod crashes from the same image too. Self-heal does not repair a bad image. Read the logs. Fix the image. Then a new template. Only deleting pods is a loop.

When a node is NotReady, pods on it can show Unknown or Pending. The controller can create a new pod on another node once the node is considered dead. That takes time. It is not instant magic. A PodDisruptionBudget in production says how many must stay ready when you deliberately remove a node. The sample has no PDB. Remember the idea: a voluntary drain and an accidental crash are different. On a drain you remove pods politely.

## 3. Commands

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Commands
subtitle: Like Swiggy showing Commands
nodes: Ready | Up | Avail
captions: col | age | serve
pill: ok | focus
step: 1. Ready | READY is ready out of desired. | focus: 0
step: 2. Up | UP-TO-DATE is on the new template. | focus: 1
step: 3. Avail | AVAILABLE can take traffic. | focus: 2
:::

### 3.1 get deploy

:::steps
title: get deploy
subtitle: Like Swiggy and get deploy
nodes: Ready | Up | Avail
captions: col | age | serve
pill: ok | focus
step: 1. Ready | READY is ready out of desired. | focus: 0
step: 2. Up | UP-TO-DATE is on the new template. | focus: 1
step: 3. Avail | AVAILABLE can take traffic. | focus: 2
:::

kubectl get deploy menu-api can show READY 3/3. UP-TO-DATE is how many pods are on the latest template. AVAILABLE is how many have been ready for the minimum time. During a rollout, UP-TO-DATE and AVAILABLE can differ. For a static count, all three should be 3 when things are fine. 0/3 is an image pull or a crash. describe deployment shows events. ReplicaFailure is there. Use get rs to see whether CURRENT is 0.

kubectl get pods -l app=menu-api is only this app's pods. Three lines can sit on three nodes or on one. The scheduler decides. You can ask for spread later with anti-affinity. The default is fine for now. -o wide shows the node. If all three sit on one small node and that node dies, all three go together. Production wants more than one node. The sample cluster can be one node. Treat the picture as a limit.

### 3.2 Apply and diff

:::steps
title: Apply and diff
subtitle: Like Swiggy and Apply and diff
nodes: Diff | File | Del
captions: see | truth | dep
pill: ok | focus
step: 1. Diff | kubectl diff shows the change before apply. | focus: 0
step: 2. File | The file is what gets committed. | focus: 1
step: 3. Del | Deleting the Deployment removes the pods too. | focus: 2
:::

kubectl diff -f deploy.yaml shows the gap between the cluster and the file. Read it before apply. If nothing shows, there is no change. If the image line changed, only that shows. Do not put the full -o yaml into the file, as in the pod chapter. status fields make noise in the diff. You keep spec. The server keeps status. This is like Git: you commit desired state, and the cluster is the working tree. Do not stretch the analogy. The idea is only that.

kubectl delete -f deploy.yaml removes the Deployment and its pods. A Service is a separate object. It does not disappear unless it is in the file. So keep separate files: deploy.yaml and service.yaml. Both can sit in one file split by ---, but the parser in this course wants one document, no ---. Two files are safer here. Run apply on each. Think about delete separately too.

## 4. How many replicas

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: How many replicas
subtitle: Like Swiggy showing How many replicas
nodes: One | Three | Zero
captions: learn | demo | off
pill: ok | focus
step: 1. One | While learning, 1 is enough. | focus: 0
step: 2. Three | 3 is for the picture. | focus: 1
step: 3. Zero | 0 is a scale down, not a delete. | focus: 2
:::

### 4.1 Start from one

:::steps
title: Start from one
subtitle: Like Swiggy and Start from one
nodes: One | Three | Zero
captions: learn | demo | off
pill: ok | focus
step: 1. One | While learning, 1 is enough. | focus: 0
step: 2. Three | 3 is for the picture. | focus: 1
step: 3. Zero | 0 is a scale down, not a delete. | focus: 2
:::

replicas: 0 removes the pods and leaves the Deployment object. Setting it back to 3 brings the pods back. This is different from delete. Maintenance sometimes scales to zero. If you forget, the app looks gone and the object still exists in get deploy. When you see READY 0/0, you understand. The sample keeps 3. A production number comes from capacity, not from this file. There is no claim that a company uses 3.

Two replicas are fine when they are not both on one node and you can tolerate one death. Three is an odd number so you can later think about quorum, but a stateless app does not need quorum. Treat the menu API as stateless: no local disk. A StatefulSet is a different object, for a database. Do not run a database in a Deployment until you understand volumes and identity. The sample is stateless. The volume chapter was Docker. Here pod disk is ephemeral.

### 4.2 Keep the file small

:::steps
title: Keep the file small
subtitle: Like Swiggy and Keep the file small
nodes: Spec | No | Pin
captions: only | status | tag
pill: ok | focus
step: 1. Spec | Only the spec you want. | focus: 0
step: 2. No | Do not write status in the file. | focus: 1
step: 3. Pin | Pin the image tag. | focus: 2
:::

Generated fields, such as creationTimestamp, do not belong in the file. kubectl apply ignores them or conflicts. Write the file by hand, not by copying get -o yaml. The tag is 1.2. Not latest. A registry can still move a tag, and it is still better than latest. A digest comes later. For now the tag, the replica count, and the labels. Remember those three. Probes and resources will join in later chapters. You can leave them empty for now.

You can write the namespace in the file with metadata.namespace. The sample depends on default, so the field is absent. If a team uses a namespace, write the field so the right room is used even on a wrong context. That is extra safety. It is optional in the demo. Do not guess a company namespace name. Keep your local namespace as default until you have created one.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

replicas 3 is a small example, not a company capacity. The selector and the template labels are the same. The image tag is pinned.

```yaml deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: menu-api
  labels:
    app: menu-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: menu-api
  template:
    metadata:
      labels:
        app: menu-api
    spec:
      containers:
        - name: api
          image: menu-api:1.2
          ports:
            - containerPort: 8080
```

Example output, not run in CI:

```output
deployment.apps/menu-api created
```

3/3 means three replicas are ready. The controller makes the pod names. This is a local example.

```bash get-deploy.sh
kubectl apply -f deploy.yaml
kubectl get deploy menu-api
kubectl get pods -l app=menu-api
```

Example output, not run in CI:

```output
deployment.apps/menu-api created
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
menu-api   3/3     3            3           20s
NAME                        READY   STATUS    RESTARTS   AGE
menu-api-7d9f8b6c4-abcde   1/1     Running   0          20s
menu-api-7d9f8b6c4-fghij   1/1     Running   0          20s
menu-api-7d9f8b6c4-klmno   1/1     Running   0          20s
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: A replica is one pod from the template. The Deployment keeps the count. | Use this as the definition.
line: The selector and the template labels must match. | Use this when create is rejected.
line: Deleting a pod restores the count. It does not fix a bad image. | Use this when someone keeps deleting pods.
line: I do not edit the ReplicaSet by hand. | Use this when get rs looks tempting.
line: The file is the source of truth for the replica count. | Use this after an emergency scale.
line: replicas zero keeps the object. Delete removes it. | Use this when the app looks missing but the deploy remains.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The count.** You choose the name of a bare pod. A Deployment makes pod names itself, such as menu-api-7d9f-abc. You do not write those names in the manifest. The template labels are app: menu-api. Every replica takes those labels. That is why a Service can later select all three together. Changing the image starts a new rollout. For now keep the image pinned. You can start replicas at 1 while you learn. 3 is there so the picture shows two remaining if one dies.
- **2. The selector.** If the selector is app: menu-api and the template label is app: other, create fails. The error looks like selector does not match template labels. This happens when someone renames a label and forgets the selector. Changing the selector of an old Deployment is hard. It is immutable in many versions. A new name is a new Deployment. Deleting the old one and creating a new one can be downtime. So get the label right on day one. Keep the app name stable.
- **3. Commands.** kubectl get deploy menu-api can show READY 3/3. UP-TO-DATE is how many pods are on the latest template. AVAILABLE is how many have been ready for the minimum time. During a rollout, UP-TO-DATE and AVAILABLE can differ. For a static count, all three should be 3 when things are fine. 0/3 is an image pull or a crash. describe deployment shows events. ReplicaFailure is there. Use get rs to see whether CURRENT is 0.
- **4. How many replicas.** replicas: 0 removes the pods and leaves the Deployment object. Setting it back to 3 brings the pods back. This is different from delete. Maintenance sometimes scales to zero. If you forget, the app looks gone and the object still exists in get deploy. When you see READY 0/0, you understand. The sample keeps 3. A production number comes from capacity, not from this file. There is no claim that a company uses 3.

## Practice Questions

1. What is a replica?

:::answer
**Answer:** One pod made from the Deployment template. replicas: 3 means three such pods.

1. You do not write three separate Pod files.
2. The controller generates the name.
3. Labels are the same on every replica.
4. The count in the file is the source of truth.

**Edges:** The scale command can drift from the file. Update the file.
:::

2. Why must the selector match?

:::answer
**Answer:** Otherwise the ReplicaSet could count the wrong pods, so the API rejects a mismatch.

1. matchLabels must equal the template labels.
2. The selector is often immutable.
3. Keep the label specific.
4. The selector does not leave the namespace.

**Edges:** If two apps use the same label, the count can be wrong.
:::

3. What does a Deployment do when you delete a pod?

:::answer
**Answer:** The count falls, then a new pod is created. The replicas number stays the same.

1. There is a new name and a new IP.
2. This is not a bug fix.
3. An image in CrashLoop crashes the new pod too.
4. Read the logs, then change the template.

**Edges:** Self-heal does not repair a bad config.
:::

4. Why do you not change a ReplicaSet by hand?

:::answer
**Answer:** The Deployment owns it. If you edit it, the controller may write it back or the rollout breaks.

1. get rs shows the hash.
2. The hash is a fingerprint of the template.
3. A rollback scales an old rs.
4. Deleting the rs can remove the owner of the pods.

**Edges:** The everyday object is the Deployment, not the ReplicaSet.
:::

5. What does READY 2/3 mean?

:::answer
**Answer:** Three were requested, two are ready. One is still pending, pulling, or crashing.

1. Look at describe events.
2. Use get pods -l to see which pod.
3. UP-TO-DATE is the count on the latest template.
4. 0/3 is often the image or a crash.

**Edges:** All three pods on one node leave together if that node dies.
:::

6. How is replicas: 0 different from delete?

:::answer
**Answer:** 0 removes the pods and keeps the Deployment object. Delete removes the object too.

1. READY 0/0 is a scale down.
2. Setting 3 again brings the pods back.
3. The Service stays in a separate file.
4. Do not use --- in this course's YAML.

**Edges:** Do not run a database in this sample Deployment. It is stateless.
:::

## Assignment

Write deploy.yaml: a Deployment menu-api, replicas 3, selector and template label app menu-api, image menu-api:1.2, containerPort 8080. Run kubectl diff and apply only on a local cluster. Delete one pod and see whether a new name appears. If there is no cluster, define a replica and write the result of a selector mismatch. Do not guess a company replica count.

## Q&A

:::qa
Explain a replica and a Deployment together.
---
A replica is one pod made from the template. A Deployment keeps the replicas count alive. Under it a ReplicaSet creates the pods. You do not create the rs by hand.

When a pod dies, a new pod arrives, with a new IP. That is self-heal, not a bug fix. A bad image crashes the new pod too. Keep the count in the file. scale can drift.
:::

:::qa
What happens when the selector does not match?
---
The API rejects the create. So the ReplicaSet does not count the wrong pods, template labels and matchLabels must be the same. Changing the selector later is hard.

Keep the label specific. Two apps should not share it. The selector stays inside the namespace. The wrong namespace is an empty list. Keep the app name stable from day one.
:::

:::qa
What is the difference between READY, UP-TO-DATE, and AVAILABLE?
---
READY is pods ready now, against desired. UP-TO-DATE is on the latest template. AVAILABLE have been ready for the minimum time. In a static picture all three equal the count.

During a rollout they differ. 0/3 is a pull or a crash. Use describe and get pods -l to see which pod. All three on one node can leave from one failure.
:::

:::qa
When does self-heal not work?
---
When the image or the config is itself wrong. The new pod is made from the same template and crashes the same way. Deleting pods is a loop. You need logs and a template fix.

On node death a new pod can go to another node, but not instantly. A PDB is for a voluntary drain. The sample has no PDB. Treat the app as stateless. Do not put a database in the Deployment.
:::

:::qa
What is the difference between replicas 0 and delete?
---
0 removes the pods, the Deployment stays, and pods return when you scale back. delete removes both the object and the pods. A Service in another file remains.

When you see READY 0/0, recognize a scale down. Do not join two objects with --- in one file in this course. The parser wants one document. Apply two files.
:::

:::qa
What do you not write in a Deployment YAML?
---
status, creationTimestamp, and generated pod names. Only the spec: replicas, selector, template, image tag. Do not commit get -o yaml.

Do not use the latest tag. Write resources in production. The sample leaves them out so the file stays short. 100m means 0.1 CPU, not a company size. Write the namespace when the team uses one.
:::

