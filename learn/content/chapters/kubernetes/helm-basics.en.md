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

Copying the same Deployment and Service manifests across three environments forces you to edit image tags and replica counts in every file by hand. Helm keeps your templates in a single chart and fills in environment-specific values automatically. Without understanding this split, it is easy to confuse a release name with a chart version. Interviewers ask about charts, releases, and `helm upgrade`. In a real job, you run `helm template` locally without touching a cluster first so you can inspect the rendered YAML before applying anything.

## Definition

**Helm** is a package manager that generates Kubernetes manifests from reusable templates. A **chart** is the bundle of templates and default values, while a **release** is one installed instance of that chart (such as `demo`), allowing multiple releases of the same chart to run with different configurations. Helm does not replace Kubernetes—it simply builds YAML so the cluster can run standard Deployments and Services.

As a small example, running `helm install demo ./demo-web` creates a release named `demo` with `replicaCount: 2` read from its values file. This is a sample chart rather than a company's private chart.

## How it works

### The parts of a chart

A chart directory contains `Chart.yaml` (storing the chart name and `version`), `values.yaml` (holding default values), and a `templates/` folder containing parameterized Deployment and Service files. Notice that `appVersion` in `Chart.yaml` is only metadata about the application version—Helm will not change the container image from it unless a template explicitly reads it. Because raw templates with `{{ }}` placeholders are not always valid YAML before rendering, our example focuses on `values.yaml` so the parser stays happy.

Running `helm template ./demo-web` renders the manifests locally without needing a cluster, outputting plain text where you can verify names, image tags, replica counts, and Service ports—catching indentation errors before you ever touch a cluster. `helm install` creates the release the first time, whereas running `install` a second time with the same release name errors out because that release already exists.

### Release and values

Helm typically includes the release name in generated object names so two installs never overwrite each other. For example, `demo` and `demo-test` can be two separate releases of the same chart running with `replicaCount: 2` and `1` respectively, even in different namespaces (our sample uses `default`).

Passing `-f values-dev.yaml` overrides the chart's default values—any key present in that file wins, while omitted keys fall back to `values.yaml`. You can also pass `--set image.tag=1.27` on the command line for quick one-off overrides, though keeping changes in `-f` files is better because git tracks the diff. Never commit real secrets in a values file; our sample uses no real tokens.

### Upgrade, rollback, and public charts

`helm upgrade demo ./demo-web` updates an existing release with new values or template changes, while `helm upgrade --install demo ./demo-web` installs the release if it is missing or upgrades it if it already exists—making it the best daily command so your first and second runs use the exact same workflow. Unlike `helm template`, `upgrade` modifies live objects in the cluster.

If a change breaks, `helm rollback demo 1` reverts the release to revision `1`. Helm maintains its own revision history separate from a Deployment's rollout history, and rolling back reapplies the older rendered YAML—so always inspect the history first to avoid reintroducing an old bug.

Never install a public chart without reviewing its templates, default values, and `helm template` output first, because a chart runs with your cluster permissions and could create unexpected cluster-wide resources. Remember the three layers of values precedence: the chart's `values.yaml` is the base, `-f` overrides it, and `--set` overrides both. Commands like `helm status demo` and `helm list` talk directly to the cluster (Helm is not running live in this sample).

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

After render, the number comes from values.

```output
replicas: 2
image: nginx:1.27
servicePort: 80
```

`2`, `nginx:1.27`, and `80` come from the values keys. A release list looks like this.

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
