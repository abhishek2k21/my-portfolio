---
title: "ConfigMaps and Secrets"
slug: configmaps-secrets
section: kubernetes
code: none
description: "A ConfigMap is plain config. A Secret is sensitive bytes. Base64 is not encryption."
tags: [kubernetes, configmap, secret]
---

## Introduction

A ConfigMap is key value config that lives outside the image. Values such as LOG_LEVEL info and APP_MODE demo. A Secret is for sensitive bytes, such as a token. Both can become env vars in a pod or be mounted as files. An env var is set when the pod starts and does not change by itself when the ConfigMap changes. A mounted file can update later through the kubelet sync, but the app does not have to read it again. So a config change often needs a new pod. The sample token in base64 is ZGVtbw==, which is the word demo. It is not a token from Razorpay or from any company.

Base64 is encoding, not encryption. Anyone who can get the Secret can decode it. etcd encryption at rest is a cluster feature. It is not on for every cluster. So do not treat a Secret as a safe box. Stopping get with RBAC is the real control. Do not put a data: field in git when the value is real. The sample is demo so you can see the shape. stringData lets you write plain text and the API stores it as base64. get -o yaml shows data, not stringData. That is not a surprise. It is the design.

## 1. ConfigMap

### 1.1 Keys

The ConfigMap name is app-config. In the pod spec, envFrom configMapRef turns every key into an env var. For one key, env valueFrom configMapKeyRef. A wrong key means the pod does not start, CreateContainerConfigError. describe shows key not found in the event. So keep the name exact. Optional true lets the start succeed on a missing key, but the app can see an empty value. The sample does not set optional. Fail loudly on missing config.

A volume mount at a place like /etc/config makes each key a file. The app reads the file. The kubelet can update the file when the ConfigMap changes, often after a short delay. If the app read the file into memory at startup, it keeps the old value. The process needs a restart. In a Deployment, kubectl rollout restart deployment menu-api creates a new pod. This is better than baking config into the image, because you do not need an image rebuild, but you do need a restart. The two costs are different.

### 1.2 What you do not keep

A ConfigMap lives in etcd. A file of megabytes makes the cluster heavy. The limit is around 1 MiB. Use object storage or an image for a large file. Config should stay small: flags, urls, feature names. Do not hide a password inside a URL. It is still plain text and it shows up in logs. APP_MODE demo is fine. A DATABASE_URL with a password belongs in a Secret, not in a ConfigMap.

Immutable true locks the ConfigMap. A change needs a new name and a pod template update. This stops an accidental edit and can remove the kubelet watch. The sample is not immutable so you can see an edit. In production, immutable is useful when you change config with a rollout. The old and new names can both exist for a while. Then delete the old one. This pattern is advanced. Understand the mutable sample first.

## 2. Secret

### 2.1 Base64

echo -n demo | base64 gives ZGVtbw==. Do not add a newline, which is why -n is there. echo without -n makes a different string. data.token is that value. kubectl get secret app-secret -o jsonpath pulls the token, then base64 -d shows demo. Anyone who can run that command knows the secret. So restrict get secrets with RBAC. The sample command is only to show this. Do not decode a production token in a chat.

stringData is plain text in the YAML. After apply, the API converts it to data. stringData in git is still a secret, even without base64. The sample uses data so you see the encoding, and the value is demo. type Opaque is generic. kubernetes.io/tls is for a cert. kubernetes.io/dockerconfigjson is for a registry login. The wrong type can fail a mount. Opaque is fine for a token.

### 2.2 Giving it to the pod

secretKeyRef takes a name and a key. The wrong key is the same CreateContainerConfigError. If a secret lands in env, a crash log can print it when the app dumps env. A volume file is better because you can tighten permissions with defaultMode and the app reads a file. The value will still be in process memory. There is no perfect hiding. At least keep plain text away from etcd screenshots and git. In a demo you can learn both env and file. Prefer a file in production.

kubectl describe pod does not show the env value, only the secret reference. That is good. get -o yaml of the pod also does not show the value in the env source. The Secret object itself does. So describe pod feels safe and get secret does not. Teach the team that. If a log prints it by mistake, rotate the secret. Treat the old value as leaked. Make a new token. The sample demo does not need a rotation. It is a public word.

## 3. Change

### 3.1 Restart

The safe way to change config is a new pod. rollout restart gives the Deployment a new roll without changing the image. Pods come up with the new env. Editing only the ConfigMap and thinking the live app changed is wrong when env is used. Even on a file mount the app needs reload code. Many apps do not have that code. Assume a restart. For zero downtime, the pattern from the rolling chapter will be used.

Helm or Kustomize can build config from a template. That is a later chapter. Plain YAML is enough for now. For two environments, two ConfigMaps, app-config-demo and app-config-prod, or one file with a different namespace. The same name in two namespaces is fine. Inside one namespace the name must be unique. Config from the wrong namespace fails the pod start. The key is not found. Check the namespace.

### 3.2 Git

configmap.yaml in the repo with APP_MODE demo is fine. secret.yaml with ZGVtbw== is also fine because it is a public word. Committing real base64 in the same file is a leak. Use .gitignore to keep a real secret file out. Sealed Secrets or an external secret operator can give git an encrypted form in production. Know their names. This chapter has no operator. The rule is short: only demo in git.

Do not leave kubectl get secret in CI logs. Mask it. A decode command also stays in local terminal history. Read the sample command. Do not run it on a production value. In an interview, do not call base64 encryption. Say RBAC and encryption at rest apart. Say encryption is on only when you know it is. There is no such claim about the sample cluster.

## 4. A pod snippet

### 4.1 The reference

In the pod YAML, valueFrom sits under env. secretKeyRef.name is app-secret. key is token. For a ConfigMap, configMapKeyRef. Both can exist together. These values are not in the image. This is the twelve-factor style: config outside. Like Docker -e, but here the object is shared by many pods. One ConfigMap, three replicas. One change, three restarts. That is the benefit and also why the restart is required.

Keep optional keys and default values in app code when they are safe. Do not keep a default for a missing token. The app should fail at start. A default of info for a missing LOG_LEVEL is fine. This difference shows how to use a Secret and a ConfigMap. If the Secret is missing, do not quietly run in a demo mode. If config is missing, a safe default can exist. Decide that in code. Do not hide it in the YAML.

### 4.2 Rotate

The rotation order: new value in the Secret, then a rollout, then revoke the old token. If you revoke first, the old pods fail before the new ones exist. Keeping both versions valid for a short time depends on the provider. The sample has no provider. Remember the idea. A Kubernetes Secret does not rotate itself. You or an operator does. An external operator is the name of that automation, not magic.

For an audit, see who can get secrets. A check like kubectl auth can-i get secrets --as a user. The sample user is not real. Run can-i as yourself. If the answer is yes, you can decode. In production, do not give developers get secrets if they do not need the value. A mounted file is enough. This is a small part of RBAC. Full RBAC is a separate topic. Here, only keep secret get tight.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

APP_MODE demo is plain text. This is not a Secret. Do not put a token here.

```yaml app-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: info
  APP_MODE: demo
```

Example output, not run in CI:

```output
configmap/app-config created
```

ZGVtbw== is the base64 of demo, without a newline. This is not encryption. Do not write a real token in this file.

```yaml app-secret.yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
data:
  token: ZGVtbw==
```

Example output, not run in CI:

```output
secret/app-secret created
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A ConfigMap is plain config. A Secret is sensitive bytes, and base64 is not encryption. | Use this as the definition.
line: Env is copied at pod start. I restart to pick up a change. | Use this after editing a ConfigMap.
line: The sample token decodes to the word demo. It is not a company secret. | Use this before you treat ZGVtbw== as real.
line: describe pod hides the value. get secret does not. | Use this when someone pastes a get secret.
line: I do not commit a real token. Demo in git is only the word demo. | Use this in review.
line: Rotate by writing the new value, restarting, then revoking the old one. | Use this so old pods do not fail first.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. ConfigMap.** The ConfigMap name is app-config. In the pod spec, envFrom configMapRef turns every key into an env var. For one key, env valueFrom configMapKeyRef. A wrong key means the pod does not start, CreateContainerConfigError. describe shows key not found in the event. So keep the name exact. Optional true lets the start succeed on a missing key, but the app can see an empty value. The sample does not set optional. Fail loudly on missing config.
- **2. Secret.** echo -n demo | base64 gives ZGVtbw==. Do not add a newline, which is why -n is there. echo without -n makes a different string. data.token is that value. kubectl get secret app-secret -o jsonpath pulls the token, then base64 -d shows demo. Anyone who can run that command knows the secret. So restrict get secrets with RBAC. The sample command is only to show this. Do not decode a production token in a chat.
- **3. Change.** The safe way to change config is a new pod. rollout restart gives the Deployment a new roll without changing the image. Pods come up with the new env. Editing only the ConfigMap and thinking the live app changed is wrong when env is used. Even on a file mount the app needs reload code. Many apps do not have that code. Assume a restart. For zero downtime, the pattern from the rolling chapter will be used.
- **4. A pod snippet.** In the pod YAML, valueFrom sits under env. secretKeyRef.name is app-secret. key is token. For a ConfigMap, configMapKeyRef. Both can exist together. These values are not in the image. This is the twelve-factor style: config outside. Like Docker -e, but here the object is shared by many pods. One ConfigMap, three replicas. One change, three restarts. That is the benefit and also why the restart is required.
- **5. Edge.** CreateContainerConfigError is a wrong key name.

## Practice Questions

1. Why does env stay old after a ConfigMap change?

:::answer
**Answer:** Env is copied at pod start. Changing the object does not change the process env.

1. A volume file can update later.
2. The app can keep the old value in memory.
3. rollout restart creates a new pod.
4. An image rebuild is not always required.

**Edges:** CreateContainerConfigError is a wrong key name.
:::

2. Why is base64 not encryption?

:::answer
**Answer:** Anyone can decode it. It is only a way to keep bytes in YAML.

1. ZGVtbw== is demo.
2. echo -n removes the newline.
3. Stopping get with RBAC is the real control.
4. Do not assume etcd encryption on every cluster.

**Edges:** stringData in git is still a secret.
:::

3. When is a Secret file better than env?

:::answer
**Answer:** When you want tight permissions and a crash log should not dump env.

1. describe pod does not show the value.
2. get secret shows the value.
3. defaultMode sets the file mode.
4. The value is still in process memory.

**Edges:** If it is printed in a log, rotate it.
:::

4. What does an immutable ConfigMap stop?

:::answer
**Answer:** An accidental edit. A change needs a new name.

1. The sample is mutable so you can see an edit.
2. In production, immutable is useful with a rollout.
3. Do not put a large file in a ConfigMap.
4. Do not hide a password in a URL.

**Edges:** The limit is about 1 MiB. Check the cluster docs for the exact line.
:::

5. Can two namespaces keep the same ConfigMap name?

:::answer
**Answer:** Yes. The name is unique inside the namespace.

1. The wrong namespace means key not found.
2. envFrom brings every key.
3. configMapKeyRef is for one key.
4. Optional true can fail quietly.

**Edges:** Do not keep a default for a missing token. The app should fail at start.
:::

6. What is the rotation order?

:::answer
**Answer:** New value, then rollout, then revoke the old one.

1. Revoking first makes the old pods fail.
2. The Secret does not rotate itself.
3. Do not leave get secret in a CI log.
4. The word demo is public.

**Edges:** can-i get secrets says whether you can decode.
:::

## Assignment

Write an app-config ConfigMap with APP_MODE demo and LOG_LEVEL info. Write an app-secret Secret whose token is ZGVtbw== and note that it is the base64 of demo. Show one env secretKeyRef in a pod or Deployment. If you have a cluster, see CreateContainerConfigError with a wrong key, then the right key. If not, write the difference between env and a volume. Do not write a real token.

## Q&A

:::qa
What is the difference between a ConfigMap and a Secret?
---
A ConfigMap is plain config. A Secret is sensitive bytes, stored in base64, which is not encryption. Both can become env or a file. A token does not go in a ConfigMap.

RBAC stops get secrets. Do not assume etcd encryption on every cluster. Only a demo value belongs in git. stringData is a secret too.
:::

:::qa
Why does env not update by itself?
---
The kubelet sets env at pod start. A ConfigMap edit does not touch the process environment. A volume file can sync, but whether the app reloads is separate.

rollout restart creates a new pod without an image change. CreateContainerConfigError is a wrong key. Optional true can hide missing config.
:::

:::qa
What is ZGVtbw==?
---
The base64 of demo, without a newline. It is made by echo -n demo. Whoever decodes it knows the secret. That is why this is a public sample, not a company token.

get secret shows the value. describe pod shows only the reference. Do not decode production in a chat. If it leaks, rotate.
:::

:::qa
When is a file mount safer than env?
---
When a crash log dumps env. A file can have a tight defaultMode. The value is still in memory. Not perfect, better.

Do not keep a password in a URL. It becomes a ConfigMap and shows up in logs. A large file breaks the limit around 1 MiB.
:::

:::qa
When do you use immutable config?
---
When you want an edit not to change live pods, but a new name and a rollout. An accidental change stops.

The sample is mutable. Two namespaces can share a name. The wrong namespace gives key not found. Helm will template this later.
:::

:::qa
Why not revoke first during rotation?
---
The old pods are still using the old token. Revoking first makes them fail until a rollout brings a new pod. The order is: new value, restart, then revoke.

The Secret does not rotate itself. An operator is automation. Use can-i get secrets to see who can decode.
:::

