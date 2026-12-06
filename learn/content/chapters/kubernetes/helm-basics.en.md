---
title: "Helm Basics"
slug: helm-basics
section: kubernetes
code: none
description: "A Helm chart is a package of templates. A release is one install of that chart. Values override the defaults."
tags: [kubernetes, helm, values]
---

## Introduction

Helm is a package tool for Kubernetes. A chart is a bundle of templates and default values. A release is one installed name of that chart, such as demo. The same chart can have two releases, with different values. helm install creates objects the first time. helm upgrade updates them with new values. helm rollback goes back to an old revision. kubectl apply still works without Helm. Helm is useful when you repeat one app across many environments. It does not replace Kubernetes. It generates YAML.

Templates are Go templates. Before render they are not always valid YAML. The parser in this course accepts them only when they are straight YAML. That is why the sample is values.yaml, not a full template. helm template renders locally without a cluster. Read the output with your eyes, then think about apply. Values hold the image tag, replicaCount, and the service port. Do not put more than demo in a secret values file. A company's private chart is not here. Do not install a public chart without a review.

## 1. Chart and release

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Chart and release
subtitle: Like Uber showing Chart and release
nodes: Chart | Rel | Val
captions: box | name | over
pill: ok | focus
step: 1. Chart | A chart is a folder of templates. | focus: 0
step: 2. Rel | A release is the name of one install. | focus: 1
step: 3. Val | Values override the defaults. | focus: 2
:::

### 1.1 The package

:::steps
title: The package
subtitle: Like Uber and The package
nodes: Chart | Rel | Val
captions: box | name | over
pill: ok | focus
step: 1. Chart | A chart is a folder of templates. | focus: 0
step: 2. Rel | A release is the name of one install. | focus: 1
step: 3. Val | Values override the defaults. | focus: 2
:::

Chart.yaml holds the name and the version. The templates folder holds Deployment and Service files, with placeholders. values.yaml fills those placeholders. helm install demo ./mychart creates a release named demo. A second command helm install demo-2 ./mychart is a different release, different objects, unless the name is the same. The same release name can error the second time. Upgrade happens on that same name. Do not mix install and upgrade. helm upgrade --install does both jobs: install if it is missing, upgrade if it exists.

helm list shows releases. helm status demo shows the revision and notes. helm uninstall demo removes objects the chart created. Some resources, such as a PVC, can remain because of an annotation. Treat uninstall as delete and read status first. The namespace is separate with -n. A release in the wrong namespace does not show. helm list -A is every namespace, carefully. On a company cluster, do not uninstall another team's release after a list.

### 1.2 Values

:::steps
title: Values
subtitle: Like Uber and Values
nodes: Def | File | Set
captions: file | -f | one
pill: ok | focus
step: 1. Def | The chart values.yaml is the default. | focus: 0
step: 2. File | -f your file overrides it. | focus: 1
step: 3. Set | --set is for one key. | focus: 2
:::

helm install demo ./mychart -f values-demo.yaml can change the image tag and replicaCount from your file. --set image.tag=1.2 is for one value. Many --set flags are hard in review. A file is better. It shows in git. Nested keys join with a dot: image.tag. A wrong key can be ignored quietly and you think the tag changed. helm get values demo shows what landed on the cluster. Compare it to the file. Drift happens here too.

Do not copy all default values and commit them if you are changing only two keys. A short override file is enough. The rest comes from the chart default. On a chart upgrade your short file breaks less. A full copy freezes old defaults. This is common Helm advice. The sample values are short: replicaCount, image, service. There is no secret key in this file.

## 2. Render

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Render
subtitle: Like Uber showing Render
nodes: Local | Yaml | Read
captions: no | out | eye
pill: ok | focus
step: 1. Local | template does not talk to a cluster. | focus: 0
step: 2. Yaml | The output is rendered YAML. | focus: 1
step: 3. Read | Read it before apply. | focus: 2
:::

### 2.1 helm template

:::steps
title: helm template
subtitle: Like Uber and helm template
nodes: Local | Yaml | Read
captions: no | out | eye
pill: ok | focus
step: 1. Local | template does not talk to a cluster. | focus: 0
step: 2. Yaml | The output is rendered YAML. | focus: 1
step: 3. Read | Read it before apply. | focus: 2
:::

helm template demo ./mychart gives YAML on stdout. You can see a diff. kubectl apply --dry-run=client is also a local check, a little different. Helm template expands the chart's if and range. On bad values you will see an empty image. That is the moment to stop. In CI, tools such as helm template and kubeconform check YAML. This site does not run the Helm binary. Run it locally if helm is installed.

Rendered output gets labels such as helm.sh/chart and app.kubernetes.io/instance. Those join the release to the objects. Do not delete them by hand. Helm knows ownership from them. Two charts fight on the same object name. Keep names unique from values, or use the release name. The sample repository is demo/web, not a real registry. Tag 1.0.0 is pinned.

### 2.2 Upgrade and rollback

:::steps
title: Upgrade and rollback
subtitle: Like Uber and Upgrade and rollback
nodes: Up | Back | Hist
captions: rev | old | list
pill: ok | focus
step: 1. Up | Upgrade creates a new revision. | focus: 0
step: 2. Back | Rollback applies an old revision. | focus: 1
step: 3. Hist | helm history shows the numbers. | focus: 2
:::

helm upgrade demo ./mychart -f values-demo.yaml creates revision 2. Pods roll when the template changes, such as the image tag. If values are the same, pods may not move. helm history demo shows revisions. helm rollback demo 1 brings back the values of revision 1. This is also a roll, like an upgrade. It is a different command from kubectl rollout undo, but the idea is similar: the previous desired state. Do not treat them as one command.

A failed upgrade can leave secrets or hooks in the middle. Look at helm status. --atomic rolls back on failure. It is useful and it can be slow. The sample does not write atomic. Know the name. Hooks are pre-install jobs. A bad hook sticks the install. Until the chart is yours, do not change hooks in the dark. Read the hooks of a public chart.

## 3. When to use it

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: When to use it
subtitle: Like Uber showing When to use it
nodes: Env | One | Team
captions: many | skip | own
pill: ok | focus
step: 1. Env | Many environments, one chart. | focus: 0
step: 2. One | If there is one file, kubectl is enough. | focus: 1
step: 3. Team | A chart when the team will maintain it. | focus: 2
:::

### 3.1 Repeat

:::steps
title: Repeat
subtitle: Like Uber and Repeat
nodes: Env | One | Team
captions: many | skip | own
pill: ok | focus
step: 1. Env | Many environments, one chart. | focus: 0
step: 2. One | If there is one file, kubectl is enough. | focus: 1
step: 3. Team | A chart when the team will maintain it. | focus: 2
:::

One Deployment YAML is straight. Helm is for when you only change the tag and replicas between demo and prod. Write the template once. Values differ. That is DRY. It is also complexity: debug happens in the rendered YAML, not only in the source template. A junior should know plain YAML first, then Helm. That is the order of this course. You already learned Deployments.

The chart version and the app version can differ. The version in Chart.yaml is the package. The app version can be the image. Do not treat them as one number. A chart version upgrade means the templates changed. An app version change means the image changed. Release history keeps both in mind. Say this difference in an interview.

### 3.2 Trust

:::steps
title: Trust
subtitle: Like Uber and Trust
nodes: Pub | Repo | Pin
captions: read | add | ver
pill: ok | focus
step: 1. Pub | Read a public chart before you install it. | focus: 0
step: 2. Repo | helm repo add is a source. | focus: 1
step: 3. Pin | Pin the chart version. | focus: 2
:::

helm repo add is a name and a URL. It downloads code that will run in your cluster. Do not add a random repo. An official chart can also open a LoadBalancer instead of ClusterIP in its values. Look at the values. Read helm show values with the chart pinned. Pin the version. Do not take the latest chart. Pin the image tag too. Two pins. The sample repository is demo/web, not a repo add URL.

A chart can also come from an OCI registry. The command is a little different. The idea is the same: package, version, values. A folder chart is enough in this chapter. Know the OCI name so you recognize the error. Helm needs cluster permission, the same kind as kubectl. The wrong kubeconfig will install on a company cluster. current-context first.

## 4. Debug the render

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Debug the render
subtitle: Like Uber showing Debug the render
nodes: Key | If | Out
captions: path | hide | read
pill: ok | focus
step: 1. Key | A wrong values path becomes an empty string. | focus: 0
step: 2. If | An if in the template can hide a whole object. | focus: 1
step: 3. Out | The rendered YAML is the truth. | focus: 2
:::

### 4.1 An empty image

:::steps
title: An empty image
subtitle: Like Uber and An empty image
nodes: Key | If | Out
captions: path | hide | read
pill: ok | focus
step: 1. Key | A wrong values path becomes an empty string. | focus: 0
step: 2. If | An if in the template can hide a whole object. | focus: 1
step: 3. Out | The rendered YAML is the truth. | focus: 2
:::

A template writes a placeholder for the image tag. If tag is missing in values, it is empty. The result can be an invalid image line. helm template shows that. Catch it before apply. Quotes around the tag in values exist so YAML does not treat 1.0 as a float. That is an old YAML surprise. The sample tag is quoted. The parser treats that string as the value.

An if on replicaCount can skip the Deployment in the template. You think it installed, and the object is not there. Look for kind Deployment in the rendered file. If it is missing, the if removed it. You forgot to set the value true. This is an everyday Helm debug scene. A plain kubectl file has no if, so it is easier. Helm's power is that if, and so is its tangle.

### 4.2 Uninstall

:::steps
title: Uninstall
subtitle: Like Uber and Uninstall
nodes: Gone | Keep | Ns
captions: obj | pvc | check
pill: ok | focus
step: 1. Gone | uninstall removes the chart's objects. | focus: 0
step: 2. Keep | Some PVCs can remain. | focus: 1
step: 3. Ns | Check the namespace. | focus: 2
:::

helm uninstall demo also removes the release record. history is gone after that. Data on a PVC can remain. First look at the resource list with helm status. Then uninstall. The wrong release name removes another app. Keep the name demo while you practice. A production name is meaningful. The sample is demo.

Kubernetes in this course reaches packages here. The next chapter debugs with kubectl, whether the objects came from Helm or from straight YAML. After Helm, get, describe, and logs are the same. The package tool does not replace the debugger. Read the rendered YAML the way you read kubectl. A chart only builds YAML. It does not run the cluster.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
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
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is a values file, not a Go template. The tag is quoted so YAML does not treat it as a number. demo/web is not a real registry.

```yaml values.yaml
replicaCount: 2
image:
  repository: demo/web
  tag: "1.0.0"
service:
  type: ClusterIP
  port: 80
```

Example output, not run in CI:

```output
Release "demo" has been upgraded. Happy Helming!
```

template does not talk to a cluster. The output should contain kind Deployment. This site does not run the helm binary.

```bash helm-template.sh
helm template demo ./mychart -f values.yaml
```

Example output, not run in CI:

```output
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 2
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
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
line: A chart is the package. A release is one install of it. | Use this as the definition.
line: I render with helm template before I upgrade. | Use this so a bad if is caught early.
line: I keep a short values file instead of copying every default. | Use this in review.
line: I pin the chart version and the image tag. | Use this before helm repo add.
line: Helm rollback is not the same command as kubectl rollout undo. | Use this when the two histories get mixed.
line: After Helm, I still debug with get, describe, and logs. | Use this so the package is not a black box.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Chart and release.** Chart.yaml holds the name and the version. The templates folder holds Deployment and Service files, with placeholders. values.yaml fills those placeholders. helm install demo ./mychart creates a release named demo. A second command helm install demo-2 ./mychart is a different release, different objects, unless the name is the same. The same release name can error the second time. Upgrade happens on that same name. Do not mix install and upgrade. helm upgrade --install does both jobs: install if it is missing, upgrade if it exists.
- **2. Render.** helm template demo ./mychart gives YAML on stdout. You can see a diff. kubectl apply --dry-run=client is also a local check, a little different. Helm template expands the chart's if and range. On bad values you will see an empty image. That is the moment to stop. In CI, tools such as helm template and kubeconform check YAML. This site does not run the Helm binary. Run it locally if helm is installed.
- **3. When to use it.** One Deployment YAML is straight. Helm is for when you only change the tag and replicas between demo and prod. Write the template once. Values differ. That is DRY. It is also complexity: debug happens in the rendered YAML, not only in the source template. A junior should know plain YAML first, then Helm. That is the order of this course. You already learned Deployments.
- **4. Debug the render.** A template writes a placeholder for the image tag. If tag is missing in values, it is empty. The result can be an invalid image line. helm template shows that. Catch it before apply. Quotes around the tag in values exist so YAML does not treat 1.0 as a float. That is an old YAML surprise. The sample tag is quoted. The parser treats that string as the value.

## Practice Questions

1. What is the difference between a chart and a release?

:::answer
**Answer:** A chart is the package. A release is one install name of it.

1. The same chart can have two releases.
2. upgrade --install covers both cases.
3. uninstall removes the objects.
4. A PVC can remain.

**Edges:** helm list looks empty in the wrong namespace.
:::

2. Why not copy the full default values.yaml?

:::answer
**Answer:** A short override breaks less on upgrade. A full copy freezes old defaults.

1. A -f file shows in git.
2. Many --set flags are hard in review.
3. helm get values shows drift.
4. A wrong key can be ignored quietly.

**Edges:** Quote the tag so YAML does not make it a float.
:::

3. Why does helm template not need a cluster?

:::answer
**Answer:** It is a local render. Apply is separate.

1. A bad if can make an object disappear.
2. An empty image shows in the render.
3. The labels are for ownership.
4. Two charts fight on the same name.

**Edges:** This site does not run the Helm binary.
:::

4. Why are Helm rollback and kubectl rollout undo not the same?

:::answer
**Answer:** Helm applies old values and templates. kubectl is an old revision of one Deployment.

1. helm history belongs to the release.
2. Both are the idea of a previous desired state.
3. The command is different.
4. A failed upgrade can leave hooks.

**Edges:** --atomic rolls back on failure. The sample does not write it.
:::

5. What do you look at before installing a public chart?

:::answer
**Answer:** The values, the service type, and a pinned version.

1. A LoadBalancer might be open.
2. Pin the image tag too.
3. Do not add a random repo.
4. Look at current-context first.

**Edges:** The chart version and the app version are different numbers.
:::

6. When is plain YAML enough?

:::answer
**Answer:** When there is one environment and no repeat.

1. Helm is for many envs on the same template.
2. Debug happens in the rendered file.
3. A junior should learn kubectl first.
4. Do not put more than demo in secret values.

**Edges:** An OCI chart has the same idea and a different command.
:::

## Assignment

Write values.yaml with replicaCount 2, image repository demo/web, a quoted tag 1.0.0, and service type ClusterIP port 80. In one paragraph, write the difference between a chart, a release, and values. If you have Helm, run helm template on a local chart and find kind Deployment. If not, write what upgrade --install means. Do not install a public chart on a company cluster.

## Q&A

:::qa
How is Helm different from Kubernetes?
---
Kubernetes runs objects. Helm builds those objects from YAML templates and tracks them under a release name. Without Helm, kubectl apply is enough when the file is one.

A chart is the package. A release is the install. Values are overrides. upgrade --install installs if missing and upgrades if present. This is not a scheduler.
:::

:::qa
Why is an upgrade risky without a render?
---
A template if can hide a whole Deployment. A wrong key can make an empty image. helm template shows this locally. Debug after apply is harder.

The labels are ownership. Do not delete them. Two charts fight on the same name. The rendered YAML is the truth.
:::

:::qa
Why do you quote the tag in values?
---
YAML can turn 1.0 into a number and the tag string breaks. Quotes keep it a string. The sample 1.0.0 is quoted.

A short override file is better than a full copy of the defaults. helm get values shows drift. A wrong key can be ignored quietly.
:::

:::qa
Why is rollback different from kubectl undo?
---
Helm applies the old values and many objects of a release. kubectl rollout undo is one Deployment revision. The idea is similar. The command and the scope differ.

Read helm history before rollback. After uninstall, history is gone. --atomic rolls back on failure.
:::

:::qa
What do you check on a public chart?
---
A pinned chart version, the image tag, and the service type. If you do not want a LoadBalancer, set ClusterIP in values. Treat the repo URL as code.

The wrong current-context installs on the wrong cluster. The chart version is the package. The app version can be the image. They are different.
:::

:::qa
How does debug work after Helm?
---
Read the rendered YAML with kubectl. get, describe, and logs are the same. The package tool does not replace them. An empty image or a missing kind shows in the render.

Check the namespace. Before uninstall, look at the resource list in status. A PVC can remain. Do not uninstall a company release.
:::

