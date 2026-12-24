---
title: "ConfigMaps and Secrets"
slug: configmaps-secrets
section: kubernetes
description: "A ConfigMap holds plain config. A Secret holds sensitive bytes. Base64 is encoding, not encryption."
tags: ["kubernetes", "configmap", "secret"]
code: none
template: concept
---

## Why it matters

If you bake log levels and API tokens directly into a container image, every small config change forces you to rebuild and push a new image. A ConfigMap keeps plain configuration outside the image, while a Secret holds sensitive bytes. Missing this split leads to leaving plain-text tokens in git or mistakenly treating base64 as encryption. Interviewers regularly ask about environment variables, volume mounts, and base64 encoding. In a real job, you replace or roll out pods after changing a ConfigMap because environment variables are frozen when a container starts.

## Definition

A **ConfigMap** holds plain configuration keys outside the container image, and a **Secret** holds sensitive bytes such as tokens or passwords. Pods read both as environment variables or as mounted files so you never hardcode values into the image itself. Remember that a Secret stores its `data` in base64—which is encoding, not encryption—so anyone with permission to `get` the Secret can easily decode it.

As a small example, a ConfigMap can hold key `LOG_LEVEL` with value `info`, and a Secret can hold key `TOKEN` with value `demo` (whose base64 representation is `ZGVtbw==`). This is just a sample value, not a real company token.

## How it works

### How keys reach the pod

In our sample, the ConfigMap is named `app-config` with plain keys under `data`. A pod using `envFrom` with `configMapRef` turns every key in that ConfigMap into an environment variable, while `valueFrom` with `configMapKeyRef` pulls in a single specific key. The names must match exactly—if a referenced key is missing, the pod fails to start with `CreateContainerConfigError`, and `kubectl describe` reports that the key was not found.

Setting `optional: true` allows the container to start even when the key is missing, which can leave your app running with an empty value and surface as a bug much later. Our sample omits `optional` because required configuration should fail loudly. Secrets follow the exact same pattern using `secretKeyRef`, and a missing `TOKEN` triggers the same `CreateContainerConfigError`.

### Env is frozen, a file can change later

Environment variables are injected once when the container starts, so editing a ConfigMap afterward will not update the running process's environment. The process only sees the new values when a new container starts, which is why config updates usually require a pod restart or a rollout.

When you mount a ConfigMap or Secret as a volume, each key appears as a file inside the pod, and the kubelet updates those files on subsequent syncs. However, your application still has to re-read the file—an app that only reads config at startup still needs a new pod, whereas an app that watches the file can pick up changes live. Our sample uses environment variables to make this startup freeze clear; restarting containers automatically via probes is covered in the next chapter.

### Base64 does not hide the value

In a Secret manifest, you can write plain text like `TOKEN: demo` under `stringData`, and the API server converts it to base64 under `data` when storing it. Running `kubectl get secret app-token -o yaml` hides `stringData` and shows `data.TOKEN: ZGVtbw==`, which is by design—decoding `ZGVtbw==` gives `demo` right back, so never treat base64 as a password.

Encryption at rest in `etcd` is a cluster-level feature that is not enabled everywhere, so never treat a Secret as a locked vault on its own. The real protection is RBAC: users without permission to `get` secrets cannot read the value. While `kubectl describe` hides Secret contents, `get -o yaml` prints them, so never paste that output into logs or chat.

Never commit real `data` or `stringData` values to git; our sample uses `demo` purely to show the YAML structure, while production secrets belong in a dedicated secret store. When mounting keys as a volume (for example at `/etc/config`), each key becomes a file name—simple keys work well, and hyphenated names that might be rejected as env vars work fine as files. Use volumes for large config files and env vars for small flags, and keep Secret volume file permissions tight rather than relying on the default `0644` mode.

| | ConfigMap | Secret |
| --- | --- | --- |
| What it is | Plain config keys, outside the image | Sensitive bytes, outside the image |
| Syntax | Plain text under `data` | Plain `stringData`, stored as base64 `data` |
| When to use | Log level, mode, a non-secret URL | A token or a password |
| Speed or memory | Env freezes at start, a file can update later | Same mount, base64 does not save CPU |
| Common pitfall | Expecting env to change in place | Treating base64 as encryption |

Keep plain config in a ConfigMap and a token in a Secret, because base64 does not hide the value and RBAC is what blocks `get`.

## Example

The ConfigMap holds two plain keys. The Secret holds the word `demo` in `stringData`. Both are samples. Do not write a real token. kubectl is not running here.

```yaml app-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: info
  APP_MODE: demo
```

```yaml app-token.yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-token
type: Opaque
stringData:
  TOKEN: demo
```

The pod reads these objects as env. Guess that a missing key stops the start before you read the output.

```output
Warning  Failed  CreateContainerConfigError  secret "app-token" not found
```

If the Secret object is missing, the container does not start. A wrong key says the key was not found. `optional: true` hides this warning. The sample does not use it.

`get -o yaml` does not show the plain word `demo`.

```output
data:
  TOKEN: ZGVtbw==
```

`ZGVtbw==` is the base64 of the word `demo`. Anyone who can read this YAML can read the token. Do not send it to chat, even as a sample.

Try it yourself. Why does the old pod still show the old `LOG_LEVEL` after you edit the ConfigMap?

:::answer
Env is set when the container starts. A ConfigMap edit does not change the env of the running process. A new pod or a new rollout gives the new env. A volume file can update from the kubelet, but only if the app reads it again. The sample uses env, so you need a replace.
:::

## Common mistakes

- Putting a token in a ConfigMap. A ConfigMap is plain text. A sensitive value belongs in a Secret.
- Treating `ZGVtbw==` as encrypted. It is base64. Anyone who can `get` it can decode it.
- Committing a real token in git under `stringData`. The sample is only the word `demo`.
- Expecting env to change without a new pod. The old process keeps the old value.
- Hiding a missing key with `optional: true`. The app starts with an empty value.

## Summary

- **Outside.** Config does not live in the image. A ConfigMap holds plain keys. A Secret holds sensitive bytes.
- **Env.** `envFrom` gives every key. One key comes from `valueFrom`. A missing key stops the start.
- **Freeze.** Env is set at start. After a config change you need a new container.
- **File.** A volume can update later. The app gets the new value only if it reads again.
- **Base64.** Secret storage is encoding, not encryption. RBAC blocks `get`, base64 does not.

The next chapter, Probes, says when a container restarts and when it leaves the Service.

## Practice

1. You wrote `demo` in `stringData`, and `get -o yaml` shows `ZGVtbw==`. Why, and why is that not safe?

:::answer
The API stores plain `stringData` as base64 under `data`. `get -o yaml` shows the stored form, not `stringData`. Decode it and you get `demo` again. Anyone who can get the Secret can read the value. Encryption at rest is not on for every cluster. Do not grant get without a reason, and do not paste the YAML into chat.
:::

2. When does CreateContainerConfigError appear, and why should `optional: true` not hide it?

:::answer
The container does not start when the ConfigMap or Secret is missing, or when the key name is wrong. The event says not found. `optional: true` allows the miss, so the pod looks Running and the app sees empty env. Do not set optional on a required token. Keep the name exact.
:::

## Interview Q&A

:::qa
What is the difference between a ConfigMap and a Secret?
---
Both are data outside the image, and a pod reads them as env or as a file. A ConfigMap is for plain keys, such as a log level. A Secret is for sensitive bytes, such as a token. Secret `data` is stored as base64. Base64 is not encryption. Anyone who can get the object can decode the Secret. Do not keep a real token in git.
:::

:::qa
Why does env not update by itself?
---
The kubelet sets env when the container starts. A later ConfigMap edit does not change that process environment. A new value needs a new container, from a rollout or a pod replace. A volume file can change on a kubelet sync. If the app does not read the file again, the old value stays. The sample uses env because the freeze is easy to see.
:::

:::qa
Why does base64 not make a Secret safe?
---
Base64 is encoding so binary bytes can sit in YAML. It is not a password. Decode `ZGVtbw==` and you get `demo`. Encryption at rest in etcd is not on for every cluster. The real block is RBAC. Without `get` on secrets, you cannot read the value. If `get -o yaml` works, you already have the value. Do not write it in logs.
:::

:::qa
Why should a missing key not leave the pod Running?
---
CreateContainerConfigError means the config did not resolve. `describe` says the key or the object was not found. `optional: true` removes that error, and the app can see an empty string. Do not set optional on a required `TOKEN`. Keep the name `app-token` and the key `TOKEN` exact. In the wrong namespace the object is somewhere else, so check `-n`.
:::
