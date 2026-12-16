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

Bake the log level and the token into the image and every change needs a new image. A ConfigMap keeps plain config outside the image. A Secret keeps sensitive bytes. Miss the split and you will leave a token in git as plain text, or treat base64 as a hidden password. An interviewer asks about env, a volume, and base64. Where you'll see this in a real job is a new pod after a config change, because the env was already set at start.

## Definition

This kind of config is data outside the image that a pod reads as env or as a file. The English term for plain keys is ConfigMap. The English term for sensitive bytes is Secret. The idea is one: do not put the value in the image. The difference is sensitivity. The Secret `data` field is base64. Base64 is encoding, not encryption. Anyone who can `get` the Secret can decode it.

A tiny example: ConfigMap key `LOG_LEVEL` with value `info`. Secret key `TOKEN` with value `demo`. `ZGVtbw==` is the base64 of that word. It is not a company token.

## How it works

### How keys reach the pod

The ConfigMap name is `app-config`. Plain keys sit under `data`. A pod with `envFrom` and `configMapRef` turns every key into an env var. One key uses `valueFrom` and `configMapKeyRef`. The name must be exact. A missing key stops the pod from starting. The status is CreateContainerConfigError. The `describe` event says the key was not found.

`optional: true` lets the start continue when the key is missing. The app can see an empty value, and the bug shows up later. The sample does not set optional. Required config should fail loudly. A Secret uses the same pattern with `secretKeyRef`. If the key `TOKEN` is missing, you get the same CreateContainerConfigError.

### Env is frozen, a file can change later

An env var is set when the container starts. Change the ConfigMap later and the running process does not pick up a new env by itself. The process sees the new env when a new container starts. That is why a config change often needs a rollout or a pod replace. Edit only the object and the old process keeps the old value.

A volume mount shows the key as a file. The kubelet can update that file on a later sync. The app still has to read the file again. An app that reads only at start needs a new pod too. An app that watches the file can take the new value without a new process. The sample uses env so the freeze is obvious. A restart from a probe is the next chapter. Here a new process is how new config gets read.

### Base64 does not hide the value

In `stringData` you write plain `TOKEN: demo`. When the API stores it, it writes base64 under `data`. `kubectl get secret app-token -o yaml` does not show `stringData`. `data.TOKEN` shows `ZGVtbw==`. That is the design, not a surprise. Decode it and you get `demo` again. Do not treat base64 as a password.

Encryption at rest in etcd is a cluster feature. It is not on for every cluster. Do not treat a Secret as a locked box. The real control is RBAC: without permission to `get` secrets, you cannot read the value. `describe` can hide the data, but `get -o yaml` returns it. Do not paste that YAML into logs or chat.

Do not commit a real `data` or `stringData` value to git. The sample word `demo` exists so you can see the shape. A production value should come from a separate secret store, not from this chapter's file. Do not invent a company token here. The namespace `default` is a sample.

You choose the volume path, such as `/etc/config`. Each key becomes a file, and the file name is the key. The sample keeps simple keys and does not use a slash as a nested path. Env names follow a different rule. `APP_MODE` is fine. A hyphenated name can be rejected as env and still work as a file. Put a large file on a volume. Put small flags in env. Both can be used together. A Secret volume is also files. Keep the file mode tight so only the container user can read it. The default mode is often `0644`. The sample does not set a mode.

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

The pod reads these objects as env. Guess that a missing key stops the start before you read the output. The text below is example output, not a live cluster.

```output
Warning  Failed  CreateContainerConfigError  secret "app-token" not found
```

If the Secret object is missing, the container does not start. A wrong key says the key was not found. `optional: true` hides this warning. The sample does not use it.

`get -o yaml` does not show the plain word `demo`. The text below is example output. kubectl is not running here.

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
