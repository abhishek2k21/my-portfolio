---
title: "kubectl Debugging"
slug: kubectl-debugging
section: kubernetes
description: "Pehle context aur status, phir events, logs, previous logs, aur Forbidden pe can-i. Secret ki value mat chapo."
tags: ["kubernetes", "kubectl", "debug"]
code: none
template: concept
---

## Why it matters

Agar pod `Pending` mein ho aur aap seedha `kubectl exec` chala do, to command fail ho jaati hai kyunki container abhi bana hi nahi hota. Debugging ka ek chhota aur fixed order hota hai: context, `get`, `describe`, `logs`, aur phir `logs --previous`. Is order ko chhodne par aap khaali current log padhte rehte ho aur pichhle crash ki asli line miss kar dete ho. Interviewer aksar events, `--previous`, aur RBAC ke baare mein poochta hai. Asli job mein `Forbidden` ka matlab aksar missing permission hota hai (sirf galat cluster nahi), aur Secret ka YAML kabhi chat mein nahi bheja jaata.

## Definition

**`kubectl` debugging** ek step-by-step tareeka hai jisse pata chalta hai ki pod traffic serve kyun nahi kar raha. Sabse pehle `current-context` aur namespace check karo, phir `get pods` ka status dekho, phir `describe` ke events padho, aur phir `logs` (ya CrashLoop hone par `logs --previous`) dekho. `exec` sirf tab chalao jab pod `Running` ho, `port-forward` ko ek local tunnel ki tarah use karo, aur API `Forbidden` bole to `auth can-i` chalao.

Ek chhota example dekho: `kubectl describe pod demo-web` ke events mein pehli warning aksar asli wajah hoti hai (`demo-web` yahan sirf ek sample pod hai, kisi company ka incident nahi).

## How it works

### Context, phir status word

`kubectl config current-context` ek line mein aapka active cluster dikhata hai—galat cluster par hone par aapko lag sakta hai ki pod delete ho gaya hai, jabki woh kahin aur chal raha hota hai. `kubectl config set-context --current --namespace=default` chalane se default namespace set ho jaata hai taaki har command mein `-n` na likhna pade (`get ns` se namespaces ki list dikhti hai, aur sample mein `default` use kiya hai).

`kubectl get pods` jo status word dikhata hai, usse agla command decide hota hai: `Pending` ka matlab hai scheduling ya resource ki kami, `ContainerCreating` ka matlab image pull ya start chal raha hai, `ImagePullBackOff` ka matlab image nahi mili, aur `CrashLoopBackOff` ka matlab process start hoke baar-baar mar raha hai. Agar `Running` ke saath `READY 0/1` dikhe to readiness probe fail ho rahi hai, aur `1/1` ke baad bhi client fail ho to Service ya Ingress check karo—har case mein `exec` mat chalao.

### Events, logs, aur previous

`kubectl describe` neeche time ke order mein events dikhata hai (`FailedScheduling`, `Failed`, `Pulled`, `Started`), aur aksar aakhri line ke bajay pehli warning hi asli wajah hoti hai. Jaise `insufficient cpu` ka matlab hai ki pod ki request kisi node pe fit nahi hui, aur `ImagePullBackOff` ke neeche registry ya tag ki asli galti dikhti hai jo `get pods` mein nahi aati.

`kubectl logs deploy/demo-web` chal rahe container ka stdout dikhata hai (Deployment naam dene se uska ek pod select ho jaata hai). CrashLoop mein current log aksar khaali ya chhota hota hai kyunki naya container abhi start hua hai jabki purana mar chuka hai—aisi haalat mein `kubectl logs POD --previous` pichhle mare hue container ka stdout aur crash line dikhata hai. Pehle `RESTARTS` column zaroor dekho, kyunki restarts `0` hone par `--previous` fail hota hai.

`kubectl exec -it POD -- sh` tabhi chalta hai jab container `Running` ho, aur CrashLoop mein fail ho jaata hai. Agar image mein `sh` na ho to seedha ek specific command chalao—poora shell zaroori nahi hai, aur `exec` se kabhi Secret env vars print mat karo.

### port-forward aur RBAC

`kubectl port-forward svc/demo-web 8080:80` aapke laptop ke port `8080` ko Service ke port `80` se jodta hai. Yeh Ingress nahi balki ek temporary local tunnel hai—band karte hi yeh local URL kaam karna band kar deta hai, aur production traffic is raste se nahi aata. Yeh tab kaam aata hai jab cluster DNS laptop par na ho aur aap `/ready` test karna chaaho.

Jab API `Forbidden` kahe, to sabse pehle `kubectl auth can-i get pods` chala kar `yes` ya `no` dekho (`no` ka matlab hai ki aapke role mein woh permission nahi hai, halanki pehle `current-context` bhi verify kar lena chahiye). Hamare sample mein `pod-reader` Role sirf `pods` aur `pods/log` par `get` aur `list` allow karta hai, `delete` nahi.

Debugging ke dauran kabhi `kubectl get secret -o yaml` mat chalao, kyunki `describe` jahan data chhupa deta hai wahin `get -o yaml` base64 value dikha deta hai—na to logs mein token dhundho aur na hi use chat mein bhejo (`kubectl` is sample mein live nahi chal raha, isliye neeche ke outputs sirf examples hain).

| | logs | logs --previous |
| --- | --- | --- |
| Kya hai | Chal rahe container ka stdout | Pichhli mri hui instance ka stdout |
| Syntax | `kubectl logs POD` | `kubectl logs POD --previous` |
| Kab use karo | Pod up hai, aaj ki lines chahiye | CrashLoop, current log khali hai |
| Speed ya memory | Jo process ne likha, utna | Wahi, purani instance se |
| Common pitfall | Khali current log ko poori kahani samajhna | `--previous` jab RESTARTS `0` ho |

CrashLoop pe pehle `--previous` padho, kyunki current container ki line crash se pehle ki wajah chhupa deti hai aur purani instance woh reason rakhti hai.

## Example

Order context se shuru hota hai, phir events. Role sirf pods padhne deti hai. Sample namespace `default` hai. kubectl yahan nahi chal raha. Ise kisi company ke cluster pe mat chalana.

```yaml pod-reader.yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-reader
  namespace: default
rules:
  - apiGroups:
      - ""
    resources:
      - pods
      - pods/log
    verbs:
      - get
      - list
```

Pending pod ka pehla event kya kahega, yeh pehle guess karo.

```output
Events:
  Warning  FailedScheduling  0/1 nodes are available: insufficient cpu
```

`insufficient cpu` request fit nahi hui. Image pull is event mein nahi hai. Node ka naam sample nahi, kyunki schedule hua hi nahi. `worker-1` yahan mat assume karo.

Crash ke baad previous log alag hota hai.

```output
current: 
previous: process exited on startup
```

`current` khali hai. `previous` reason dikhata hai. `auth can-i get pods` is sample role pe `yes` hai. `delete` pe `no` hoga, kyunki verb list mein nahi hai. Dono lines example hain.

Khud try karo. Running `1/1` aur client fail ho to logs se pehle kya dekho ge?

:::answer
Pod Ready hai to process jawab de raha hai. Aage Service endpoints, selector, aur Ingress backend dekho. `port-forward svc/demo-web 8080:80` local tunnel hai, production path nahi. Logs tab padho jab process crash kar raha ho ya error line chahiye. Ready pod pe seedha sirf logs se Service ka bug nahi milta.
:::

## Common mistakes

- Galat context ya namespace pe `get` karke sochna pod delete ho gaya. Pehle `current-context` dekho.
- CrashLoop pe sirf current logs padhna. `--previous` purani instance ka crash dikhata hai.
- Pending pod pe `exec` chalana. Container abhi hai hi nahi. Pehle events padho.
- `port-forward` ko Ingress samajhna. Tunnel band hote hi URL mar jaata hai.
- `get secret -o yaml` debug ke dauran chap dena. Base64 value mil jaati hai. Use chat mein mat daalo.

## Summary

- **Order.** Context aur namespace pehle. Phir `get` ka status word. Phir `describe` ke events.
- **Events.** Pehli warning aksar reason hoti hai. `get` sirf Pending kehta hai, event cpu ya image kehta hai.
- **Logs.** Current stdout aaj ki line hai. `--previous` pichhli dead instance hai. RESTARTS `0` pe previous nahi milta.
- **Tunnel.** `port-forward` laptop ko Service se jodta hai. Yeh production path nahi hai.
- **RBAC.** Forbidden pe `auth can-i` chalao. Sample role `get` aur `list` deti hai, `delete` nahi. Secret yaml mat chapo.

Agle course CI/CD mein pipeline yahi kubectl checks release pe chalati hai.

## Practice

1. RESTARTS `4` hai aur current log khali hai. Agli command kaun si hai, aur `--previous` kab fail hota hai?

:::answer
`kubectl logs POD --previous` pichhli instance ka stdout dikhata hai. Current container abhi start hua hai, isliye uski file khali ho sakti hai. Crash ki line purani instance mein hoti hai. `--previous` tab fail hota hai jab RESTARTS `0` ho, kyunki koi purani instance hai hi nahi. Pehle RESTARTS dekho.
:::

2. API Forbidden de. Context theek ho to `can-i` `no` ka matlab kya hai?

:::answer
`kubectl auth can-i get pods` role check karta hai. `no` ka matlab is user ke paas woh verb nahi hai. Sample Role `pod-reader` `get` aur `list` deti hai, `pods` aur `pods/log` pe. `delete` usme nahi hai, isliye delete `no` hoga. Galat context bhi ajeeb error de sakta hai, isliye context pehle confirm karo. Secret get is debug ka step nahi hai.
:::

## Interview Q&A

:::qa
Debug ka order kya hai?
---
Pehle `current-context` aur namespace dekho. Phir `get pods` ka status word. Phir `describe` events, pehli warning ke saath. Phir `logs`, aur CrashLoop pe `logs --previous`. `exec` tab jab container Running ho. `port-forward` local check ke liye hai. Forbidden pe `auth can-i` chalao. Pending pod pe exec mat chalao. kubectl is sample mein live nahi chal raha.
:::

:::qa
`logs` aur `logs --previous` mein kya farq hai?
---
`logs` chal rahe container ka stdout hai. CrashLoop mein woh file khali ya chhoti ho sakti hai, kyunki naya container abhi utha hai. `--previous` pichhli dead instance ka stdout hai, jahan crash ki line hoti hai. RESTARTS `0` ho to previous nahi milta. Deployment ke latest pod ke liye `logs deploy/demo-web` chal sakta hai. Secret wali line ko copy mat karo.
:::

:::qa
FailedScheduling aur ImagePullBackOff alag kaise pakden?
---
`describe` events reason dete hain. FailedScheduling aur `insufficient cpu` ka matlab request node pe fit nahi hui. Image pull abhi shuru hi nahi hua. ImagePullBackOff ka matlab registry ya tag ne image nahi di. ContainerCreating beech ka start hai. Running `0/1` probe hai, schedule nahi. Status word se agla command choose karo, har baar exec nahi.
:::

:::qa
`port-forward` aur RBAC debug mein kya karte hain?
---
`kubectl port-forward svc/demo-web 8080:80` laptop ke port ko Service se jodta hai. Yeh Ingress nahi hai. Tunnel band hote hi URL mar jaata hai. Cluster DNS laptop pe na ho to `/ready` dekhne ka yeh lab path hai. `auth can-i` `yes` ya `no` deta hai. Forbidden ka matlab aksar missing verb hai. Sample role pods padh sakti hai, delete nahi. Secret ki yaml is order mein nahi aati.
:::
