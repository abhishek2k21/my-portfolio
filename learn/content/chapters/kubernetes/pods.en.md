---
title: Pods
slug: pods
section: kubernetes
code: none
description: "A pod is the smallest thing Kubernetes runs. A node is the machine that runs pods."
tags: [kubernetes, pod, node]
---

## Introduction

A pod is the smallest thing Kubernetes runs. A pod is a group of one or more containers that share one network namespace, so they share one IP, and they can share volumes. A pod is not another name for a Docker container. It often holds one container, but the boundary is the pod. A node is a worker machine, a VM or a physical computer, that runs pods. The control plane decides which pod goes to which node. You do not SSH to a node to start the app. You give a manifest, and the scheduler places the pod on a node. This course does not start a cluster. The YAML and the kubectl lines are examples.

A manifest is a YAML file. It has apiVersion, kind, metadata, and spec. A pod's kind is Pod. metadata.name is its name. spec.containers says the image and the port. kubectl apply -f gives the cluster that desired state. kubectl get pods shows status. Pending means it does not have a node yet, or the image has not been pulled. Running means the container has started. This status is not a company uptime number. The demo pod is named demo-web and the image is nginx:1.27. A company cluster IP is not here.

## 1. Pod and node

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Pod and node
subtitle: Like Google showing Pod and node
nodes: Pod | Ip | Vol
captions: group | one | share
pill: ok | focus
step: 1. Pod | A pod is a group of containers. | focus: 0
step: 2. Ip | They have one IP. | focus: 1
step: 3. Vol | They can share volumes. | focus: 2
:::

### 1.1 One IP, one or more containers

:::steps
title: One IP, one or more containers
subtitle: Like Google and One IP, one or more containers
nodes: Pod | Ip | Vol
captions: group | one | share
pill: ok | focus
step: 1. Pod | A pod is a group of containers. | focus: 0
step: 2. Ip | They have one IP. | focus: 1
step: 3. Vol | They can share volumes. | focus: 2
:::

Two containers in the same pod talk over localhost, because the network namespace is one. This is not like separate Docker containers, where localhost does not reach the other. Ports can also clash, because the port space is one. So add an extra container only when it needs the same IP and the same volumes, such as a log sidecar. An everyday app is one container per pod. A second container is a design, not the default. In an interview, say: the pod is the unit of scheduling, and the container is the process.

A pod is ephemeral. It can die, and the next pod can take a new IP. So you do not write a pod IP into client config. A stable address is the job of a Service, in a later chapter. For now, remember the pod IP belongs to that life. On a node reboot the pod can land somewhere else. Your manifest stays the same. Desired state is in the file. Actual state is in the cluster. kubectl apply brings them together.

### 1.2 A node is a worker

:::steps
title: A node is a worker
subtitle: Like Google and A node is a worker
nodes: Node | Sched | Ssh
captions: machine | place | no
pill: ok | focus
step: 1. Node | A node is the machine that runs pods. | focus: 0
step: 2. Sched | The scheduler places the pod on a node. | focus: 1
step: 3. Ssh | You do not SSH to start the app. | focus: 2
:::

kubectl get nodes shows machines, not apps. Ready means the node can take pods. NotReady means a problem in the kubelet or the network. You might SSH to update a node OS, but the everyday deploy is kubectl. The control plane can have its own machines. Keeping user pods off them is common. In the sample the node name is worker-1. That is not your cluster. On a laptop with kind or minikube the node name will differ.

You can write nodeName in the pod spec, but that bypasses the scheduler. Do not write nodeName unless you must pin it. The scheduler looks at resources, taints, and affinity. You do not need those details yet. It is enough that you ask for a pod and the cluster picks a node. If no node is Ready, the pod stays Pending. describe shows the reason in events. Events get deeper in the debug chapter. Here, read Pending as the error message.

## 2. The manifest

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: The manifest
subtitle: Like Google showing The manifest
nodes: Api | Kind | Spec
captions: v1 | pod | run
pill: ok | focus
step: 1. Api | apiVersion v1 is for a core Pod. | focus: 0
step: 2. Kind | kind is Pod. | focus: 1
step: 3. Spec | spec holds containers and the image. | focus: 2
:::

### 2.1 Four fields

:::steps
title: Four fields
subtitle: Like Google and Four fields
nodes: Api | Kind | Spec
captions: v1 | pod | run
pill: ok | focus
step: 1. Api | apiVersion v1 is for a core Pod. | focus: 0
step: 2. Kind | kind is Pod. | focus: 1
step: 3. Spec | spec holds containers and the image. | focus: 2
:::

apiVersion says the object schema. A Pod is in the core group, so v1. A Deployment will be apps/v1 later. kind is the object type. metadata.name is unique inside the namespace. The default namespace is default. Labels are key values that a Service will select later. spec.containers is a list. name is the container's, not the pod's. The image nginx:1.27 is pinned, not latest. containerPort is a document, not a Service publish. Like Docker EXPOSE, it does not open traffic by itself.

The YAML uses a two-space indent. No tabs. A list item starts with a dash. There is no anchor. The parser on this site accepts that shape. Keep the same style in your editor so the diff stays clean. kubectl apply is idempotent. Run it again and it updates the object to match the file. kubectl create makes it the first time and can error the second time. Use apply in the everyday workflow. Delete is a separate command, not automatically the reverse of apply.

### 2.2 Labels

:::steps
title: Labels
subtitle: Like Google and Labels
nodes: Key | Sel | Ann
captions: app | later | note
pill: ok | focus
step: 1. Key | app: demo-web is a label. | focus: 0
step: 2. Sel | A Service will select with this later. | focus: 1
step: 3. Ann | An annotation is not a label. | focus: 2
:::

A label exists so something can select it. An annotation is a note, such as a build id or an owner email, and it is not part of the query. The sample has one label, app. The name and the label can differ. The name is identity. The label is a group. Two pods can carry the same label. In the Deployment chapter, template labels and the selector will match. If they do not match, the API rejects the object. The pod is alone for now, but put the label on now so the habit forms.

kubectl get pods -l app=demo-web shows only those pods. A wrong label gives an empty list. That is not an error. It is a filter. Without -l you get every pod, inside the namespace. A namespace is a separate room for a separate team. In default, everyone can read when RBAC is loose. Keep the demo namespace as default. Creating a new namespace is not this chapter's job. Do not invent a company's namespace names.

## 3. kubectl

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: kubectl
subtitle: Like Google showing kubectl
nodes: Apply | Get | Wide
captions: file | now | node
pill: ok | focus
step: 1. Apply | apply treats the file as desired state. | focus: 0
step: 2. Get | get shows the status right now. | focus: 1
step: 3. Wide | -o wide shows the node name. | focus: 2
:::

### 3.1 apply and get

:::steps
title: apply and get
subtitle: Like Google and apply and get
nodes: Apply | Get | Wide
captions: file | now | node
pill: ok | focus
step: 1. Apply | apply treats the file as desired state. | focus: 0
step: 2. Get | get shows the status right now. | focus: 1
step: 3. Wide | -o wide shows the node name. | focus: 2
:::

kubectl apply -f pod.yaml talks to a cluster. Without a cluster the command fails. The sample output is an example. It does not run in CI. get pods shows NAME, READY, STATUS, RESTARTS, AGE. READY 1/1 means one container is ready, and one was requested. 0/1 means not ready yet. STATUS ContainerCreating is image pull or start. ImagePullBackOff means the image was not found. Check the tag or the registry. CrashLoopBackOff means the process starts and dies. Logs are in the later debug chapter.

kubectl get pod demo-web -o wide shows a NODE column. That is the node where the scheduler placed it. The IP column is the pod's ephemeral IP. Do not bookmark it. -o yaml shows the actual object, with more fields than the file, filled by the cluster. Do not commit that whole yaml back. Your file should stay the short desired state. Server-side fields live in status. Copying them into spec makes a conflict on the next apply.

### 3.2 describe

:::steps
title: describe
subtitle: Like Google and describe
nodes: Events | Pull | Sched
captions: why | image | node
pill: ok | focus
step: 1. Events | Events say what happened. | focus: 0
step: 2. Pull | A pull failure shows in an event. | focus: 1
step: 3. Sched | A schedule failure is an event too. | focus: 2
:::

kubectl describe pod demo-web gives the event list, at the bottom. FailedScheduling, Pulled, Started. Read the order. The first warning is often the real reason. Under ImagePullBackOff there is a registry error. Insufficient cpu means the request did not fit on a node. A request is an optional detail for now. If you wrote a CPU request and the cluster is small, the pod stays Pending. describe says that. get only says Pending. That is why describe is the second command.

kubectl delete -f pod.yaml removes the object. The pod ends. If there is no Deployment, it does not come back. This matters. A bare pod is not replaced. The Deployment in the next chapter creates it again. That is why production uses a bare Pod less often. A Pod is right for learning, because there are no extra objects. When the demo ends, delete it so the cluster stays clean. Do not remove a pod in someone else's namespace.

## 4. What goes wrong

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: What goes wrong
subtitle: Like Google showing What goes wrong
nodes: Tag | Name | Ns
captions: pin | dns | room
pill: ok | focus
step: 1. Tag | latest can move. | focus: 0
step: 2. Name | The name should be a DNS label. | focus: 1
step: 3. Ns | The wrong namespace puts the object somewhere else. | focus: 2
:::

### 4.1 Image and name

:::steps
title: Image and name
subtitle: Like Google and Image and name
nodes: Tag | Name | Ns
captions: pin | dns | room
pill: ok | focus
step: 1. Tag | latest can move. | focus: 0
step: 2. Name | The name should be a DNS label. | focus: 1
step: 3. Ns | The wrong namespace puts the object somewhere else. | focus: 2
:::

nginx:latest can differ today and tomorrow. 1.27 is a pin, and a registry can still move that tag. A digest is tighter in production. The sample tag is fine. The name demo-web is lowercase. An underscore is sometimes rejected. Metadata name rules are a DNS subdomain. No space. Avoid capitals. The namespace changes with -n. Without -n it is default. If get does not show it, check the namespace first, then the name. This is like the wrong room in a Docker network.

Two containers cannot bind the same port in the same pod. The YAML can be valid and the start can crash. A describe event will say it. A small cluster may still take a pod without resources, but in production writing a request is good so the scheduler finds a fit. A request is a guarantee. A limit is a ceiling. Know both by name for now. The HPA chapter will use the request. A wrong unit, such as CPU where memory belongs, fails scheduling.

### 4.2 Do not treat the pod as the service

:::steps
title: Do not treat the pod as the service
subtitle: Like Google and Do not treat the pod as the service
nodes: Die | Svc | One
captions: ip | next | learn
pill: ok | focus
step: 1. Die | When the pod dies, the IP goes away. | focus: 0
step: 2. Svc | A Service will give a stable name. | focus: 1
step: 3. One | For now, learn the commands on one pod. | focus: 2
:::

Giving a client the pod IP breaks the client on the next death. That is why the next chapter is a Service. The goal of the pod chapter is the object, the node, and kubectl. Service, Ingress, and probes come later. Do not add them to this file. A short file makes debug easier. When apply fails, check the YAML indent. A tab error comes from the parser. A cluster error comes from kubectl. They are different. This site only checks YAML syntax, not a cluster.

kind or minikube is a local cluster. A cloud cluster is different. The commands are the same when the context is right. kubectl config current-context shows which cluster you are talking to. apply on the wrong context creates the object in the wrong place. Look at the context before a demo. Do not experiment on a company cluster. Use your local cluster or a namespace made for you. The sample output has that local shape.

## 5. Commands and config

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Config
subtitle: Like Google reading a config file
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
subtitle: Like Google keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a bare Pod. containerPort does not publish traffic. The image tag is pinned. Do not apply it to a company cluster.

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

Example output, not run in CI:

```output
pod/demo-web created
```

READY 1/1 means one container is ready. The NODE column comes from -o wide. The name worker-1 is an example.

```bash get-pod.sh
kubectl apply -f pod.yaml
kubectl get pods -o wide
```

Example output, not run in CI:

```output
pod/demo-web created
NAME       READY   STATUS    RESTARTS   AGE   IP            NODE
demo-web   1/1     Running   0          10s   10.0.0.12     worker-1
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Google running one command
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
line: A pod is the smallest thing Kubernetes runs. It shares one IP across its containers. | Use this as the definition.
line: A node is the worker machine. The scheduler places the pod there. | Use this so nobody SSHes to start the app.
line: I do not put a pod IP in client config. The IP dies with the pod. | Use this before the Service chapter.
line: apply is desired state. I can run it again. | Use this instead of create for everyday updates.
line: ImagePullBackOff is a missing image. CrashLoopBackOff is a dying process. | Use this when the status word is vague.
line: A label is for selection. The name is identity. | Use this when someone uses only the pod name.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Pod and node.** Two containers in the same pod talk over localhost, because the network namespace is one. This is not like separate Docker containers, where localhost does not reach the other. Ports can also clash, because the port space is one. So add an extra container only when it needs the same IP and the same volumes, such as a log sidecar. An everyday app is one container per pod. A second container is a design, not the default. In an interview, say: the pod is the unit of scheduling, and the container is the process.
- **2. The manifest.** apiVersion says the object schema. A Pod is in the core group, so v1. A Deployment will be apps/v1 later. kind is the object type. metadata.name is unique inside the namespace. The default namespace is default. Labels are key values that a Service will select later. spec.containers is a list. name is the container's, not the pod's. The image nginx:1.27 is pinned, not latest. containerPort is a document, not a Service publish. Like Docker EXPOSE, it does not open traffic by itself.
- **3. kubectl.** kubectl apply -f pod.yaml talks to a cluster. Without a cluster the command fails. The sample output is an example. It does not run in CI. get pods shows NAME, READY, STATUS, RESTARTS, AGE. READY 1/1 means one container is ready, and one was requested. 0/1 means not ready yet. STATUS ContainerCreating is image pull or start. ImagePullBackOff means the image was not found. Check the tag or the registry. CrashLoopBackOff means the process starts and dies. Logs are in the later debug chapter.
- **4. What goes wrong.** nginx:latest can differ today and tomorrow. 1.27 is a pin, and a registry can still move that tag. A digest is tighter in production. The sample tag is fine. The name demo-web is lowercase. An underscore is sometimes rejected. Metadata name rules are a DNS subdomain. No space. Avoid capitals. The namespace changes with -n. Without -n it is default. If get does not show it, check the namespace first, then the name. This is like the wrong room in a Docker network.

## Practice Questions

1. What is the difference between a pod and a container?

:::answer
**Answer:** A pod is the unit of scheduling. A container is the process inside it. One IP belongs to the pod.

1. There is often one container.
2. Two containers share localhost.
3. The port space is also one.
4. A sidecar only when you need the same IP.

**Edges:** The pod IP is ephemeral. Do not write it in client config.
:::

2. What is a node?

:::answer
**Answer:** It is the worker machine that runs pods. The scheduler places the pod on a node.

1. get nodes shows machines.
2. Ready means it can take pods.
3. You do not SSH to start the app.
4. nodeName bypasses the scheduler.

**Edges:** If no node is Ready, the pod stays Pending.
:::

3. Why does containerPort not open traffic?

:::answer
**Answer:** It is a document, like Docker EXPOSE. A Service or an Ingress is separate.

1. apply creates the object.
2. get shows status.
3. 1/1 ready means the container is ready.
4. ImagePullBackOff means the image was not found.

**Edges:** Do not commit the full -o yaml. Keep the desired file short.
:::

4. What is the difference between a label and an annotation?

:::answer
**Answer:** A label is selected. An annotation is a note.

1. app: demo-web is a label.
2. get -l filters.
3. An empty list is not an error. It is a filter.
4. A namespace is a separate room.

**Edges:** In the wrong namespace the object does not show without -n.
:::

5. Why does a bare pod not come back after delete?

:::answer
**Answer:** No controller creates it again. A Deployment will do that job.

1. delete -f removes the object.
2. Desired state stays in the file, not in the cluster.
3. Production uses a bare Pod less often.
4. A Pod is fine for learning.

**Edges:** Do not remove a pod in someone else's namespace.
:::

6. If apply fails, what is the difference between the parser and the cluster?

:::answer
**Answer:** A tab or indent is a YAML error. ImagePull is a cluster error.

1. Keep a two-space indent.
2. describe events show the reason.
3. current-context can be the wrong cluster.
4. Do not experiment on a company cluster.

**Edges:** This site checks YAML syntax. It does not start a cluster.
:::

## Assignment

Write pod.yaml: kind Pod, name demo-web, label app demo-web, image nginx:1.27, containerPort 80. Use a two-space indent. Run kubectl apply only if you have a local cluster. Write one reason from get pods and from describe events in your own words. Then delete -f. If there is no cluster, write the difference between Pending and ImagePullBackOff, and define a node. Do not use a company cluster context.

## Q&A

:::qa
Define a pod.
---
A pod is the smallest thing Kubernetes schedules. One or more containers share a network namespace, so one IP, and they can share volumes. There is often a single container. A second container is a sidecar when you need the same IP.

A pod is ephemeral. The IP can change when it dies. Do not give that IP to a client. A Service will give a stable address. A bare pod does not come back after delete.
:::

:::qa
Define a node.
---
A node is a worker machine, a VM or a physical computer, that runs pods. The scheduler decides which pod goes to which node. get nodes shows machines. Ready means it can accept pods.

You do not SSH to a node for the everyday deploy. nodeName bypasses the scheduler. If no node is Ready, the pod stays Pending. A describe event shows the reason.
:::

:::qa
What is the difference between kubectl apply and create?
---
apply treats the file as desired state and updates it if you run it again. create makes it the first time and can error the second time. Use apply every day.

get is the status right now. -o yaml contains server fields. Do not copy them into your short file. delete removes the object. With a bare pod there is no replacement.
:::

:::qa
Why are ImagePullBackOff and CrashLoopBackOff different?
---
ImagePullBackOff means the image was not found. The tag or the registry is wrong. CrashLoopBackOff means the container starts and the process dies. The first is the image. The second is the command or the app.

describe events show the first warning. get shows only the status word. Logs help in the crash case. In the pull case the registry message is in the event.
:::

:::qa
Why add a label when the name already exists?
---
The name is the identity of one object. A label is a group. Two pods can share a label and a Service selects them. An annotation is a note, not a selector.

get -l is a filter. A wrong label is an empty list, not an error. In a Deployment the selector and the template labels must match. Put the label on from now.
:::

:::qa
What is the harm of the wrong kubectl context?
---
current-context says which cluster you are talking to. apply on the wrong context creates the object where you did not want it. Look at the context before a demo.

Do not practice on a company cluster. Use local kind or minikube. A namespace is a room too. Without -n it is default. This site does not start a cluster. The YAML shape is what gets checked.
:::

