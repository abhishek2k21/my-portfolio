---
title: "Helm Basics"
slug: helm-basics
section: kubernetes
description: "A Helm chart is a package of templates and default values. A release is one installed name of that chart."
tags: ["kubernetes", "helm", "values"]
code: none
template: concept
---

## Why it matters

Copy the same Deployment and Service into three environments and every file needs its own tag and count edits. Helm keeps templates in one chart and fills them from values. Miss the split and you will mix a release name with a chart version. An interviewer asks about the chart, the release, and upgrade. Where you'll see this in a real job is `helm template` showing local text first, with no cluster, and you reading the rendered YAML before you apply.

## Definition

Helm is the package tool that generates Kubernetes objects. A chart is the bundle of templates and default values. That bundle's English name is chart. A release is one installed name of that chart, such as `demo`. Two releases of the same chart can use different values. Helm does not replace Kubernetes. It builds YAML. The cluster still runs a Deployment and a Service.

A tiny example: `helm install demo ./demo-web` creates the release `demo`. `replicaCount: 2` comes from values. This is a sample chart. It is not a company's private chart.

## How it works

### The parts of a chart

`Chart.yaml` holds the name and the version. `version` is the chart version. `appVersion` is a note of the app tag. Helm does not change the image from that field unless a template reads it. The `templates/` folder holds the Deployment and the Service, with placeholders. `values.yaml` fills those placeholders with defaults. Before render, a template is not always valid YAML. This site's parser wants plain YAML, so the sample is `values.yaml`, not a full `{{ }}` template.

`helm template ./demo-web` renders locally. It does not need a cluster. The output is text. Read it: name, image tag, replica count, Service port. A bad indent shows up here, before apply. `helm install` creates the objects the first time. The second time the same release name can error, because the release already exists.

### Release and values

The release name often lands in object names, so two installs do not overwrite each other. `demo` and `demo-test` are two releases of one chart. Their values can differ: `replicaCount: 2` on one and `1` on the other. The namespace can differ too. The sample namespace is `default`. Do not invent a company namespace.

`-f values-dev.yaml` overrides default values. A key in that file wins. A key that is absent keeps the chart default. `--set image.tag=1.27` on the command line is also an override. `--set` is for a small change. Keep a larger file with `-f` so git shows the diff. Do not put more than the sample word in a secret values file. Do not commit a real token in the chart.

### Upgrade, rollback, and public charts

`helm upgrade demo ./demo-web` updates that same release from new values or new templates. `helm upgrade --install demo ./demo-web` does both jobs: install when the release is missing, upgrade when it exists. Keep that as the daily command so the first and second runs are not two different plans. Upgrade changes objects in the cluster. `helm template` only shows text.

`helm rollback demo 1` returns to revision `1`. Helm's revision list is separate from a Deployment rollout revision. Rollback moves objects back to the older rendered YAML. Read the history, then pick the number. The wrong revision can bring an old bug back.

Do not install a public chart without a review. Read the templates, read the default values, then read the `helm template` output. A chart does not replace Kubernetes. Cluster permissions stay the same. A bad chart can create cluster-wide objects. The sample is the local folder `./demo-web`, not a chart from the internet.

Values have three layers. The chart folder name is not the release name. You write the release name in the command. The chart `values.yaml` is the bottom. `-f` wins above it. `--set` wins above both. That is why `--set` is only a small emergency and a change you want to keep belongs in a file. `helm status demo` shows the revision and notes. `helm list` shows every release. Both talk to a cluster. Helm is not running in this sample.

| | Chart | Release |
| --- | --- | --- |
| What it is | A package of templates and default values | One installed name of that chart |
| Syntax | `Chart.yaml`, `values.yaml`, `templates/` | `helm install demo ./demo-web` |
| When to use | Repeat one app in many places | Each environment gets its own name |
| Speed or memory | Render is local text | Upgrade changes live objects |
| Common pitfall | A template is not valid YAML before render | A second install of the same release name errors |

Keep one chart and many releases, because you write the template once and values change the count and the tag in each place.

## Example

`Chart.yaml` holds the name and the version. `values.yaml` holds the count, the image, and the port. Both are plain YAML. A `{{ }}` line in a template is text, not YAML for this parser. Helm is not running here. Do not install this on a company cluster.

```yaml Chart.yaml
apiVersion: v2
name: demo-web
description: Sample chart for one web Deployment
type: application
version: 0.1.0
appVersion: "1.27"
```

```yaml values.yaml
replicaCount: 2
image:
  repository: nginx
  tag: "1.27"
service:
  port: 80
```

A template writes the count like this. This fence is not valid YAML until render.

```text
replicas: {{ .Values.replicaCount }}
```

After render, the number comes from values. The text below is example output, not a live cluster.

```output
replicas: 2
image: nginx:1.27
servicePort: 80
```

`2`, `nginx:1.27`, and `80` come from the values keys. A release list looks like this. The text below is also example output. Helm is not running here.

```output
NAME  NAMESPACE  REVISION  STATUS    CHART
demo  default    1         deployed  demo-web-0.1.0
```

`demo` is the release. `demo-web-0.1.0` is the chart name and the chart version. REVISION `1` is the first install. This is not a company release list.

Try it yourself. Why can `helm install demo` error the second time, while `upgrade --install` does not?

:::answer
Install asks for a new release. If the name `demo` already exists, the command fails. `helm upgrade --install` installs when the release is missing and upgrades when it exists. Keep that as the daily command. Use two release names for two environments, and do not install one name twice.
:::

## Common mistakes

- Passing a `{{ }}` template straight to `kubectl apply`. It is not always valid YAML before render.
- Running `install` a second time with the same release name. That errors. Upgrade uses that same name.
- Treating the chart version and the app image tag as one thing. `version` belongs to the chart. `appVersion` is a note unless a template reads it.
- Committing a real token in `values.yaml`. The sample has only the image and the count.
- Installing a public chart without reading `helm template`. The output can contain extra objects.

## Summary

- **Chart.** A package of templates and default values. `Chart.yaml` holds the name and the version.
- **Values.** `values.yaml` and `-f` override defaults. `--set` is a small change.
- **Release.** One installed name, such as `demo`. A second release of the same chart uses another name.
- **Render.** `helm template` shows text with no cluster. Read the output before apply.
- **Upgrade.** `upgrade --install` creates a missing release and updates one that exists. Rollback returns to an older revision.

The next chapter, kubectl Debugging, finds the pod's reason with events, previous logs, port-forward, and RBAC.

## Practice

1. `replicaCount` is `2` in values and the template shows `{{ .Values.replicaCount }}`. Why not apply before render?

:::answer
That line is not valid YAML until Helm fills the values. `helm template` builds local text, with no cluster. When the output shows `replicas: 2`, the file's meaning is clear. Applying the template directly fails at the parser or the API. Read the rendered text first.
:::

2. How do two environments run the same chart without overwriting each other?

:::answer
Use two release names, such as `demo` and `demo-test`. Each release takes its count and image tag from its own values file. The release name lands in object names, so the objects stay apart. A second `install` of the same name errors. `upgrade` is what you run on that name.
:::

## Interview Q&A

:::qa
What is the difference between a chart and a release?
---
A chart is the package of templates and default values. `Chart.yaml`, `values.yaml`, and `templates/` are its parts. A release is one installed name of that chart, such as `demo`. Two releases of the same chart can use different values. Helm does not replace Kubernetes. It generates YAML. The cluster still runs the Deployment and the Service.
:::

:::qa
What is the difference between `helm template` and `helm upgrade`?
---
`helm template` shows local text and does not touch the cluster. A bad indent and a bad image show up there. `helm upgrade` changes the live objects of that release. `upgrade --install` creates the release first when it is missing. A second install of the same name can error. Keep upgrade --install as the daily command, after you read the render.
:::

:::qa
Why are `version` and `appVersion` not the same?
---
`version` is the chart version, such as `0.1.0`. `appVersion` is a note of the app, such as `1.27`. Helm changes the image only when a template reads `appVersion` or the values key `image.tag`. Changing only `appVersion` does not change the container. Pin the tag in values. Bump the chart version when the templates change.
:::

:::qa
Why keep a Secret out of values?
---
The values file goes into git, and `helm template` shows the value in plain output. The sample has only `replicaCount`, the image, and the port. Do not commit a real token there. This chapter has no sensitive value beyond the sample. Read a public chart's template and values before install too. Extra cluster-wide objects show up in that output.
:::
