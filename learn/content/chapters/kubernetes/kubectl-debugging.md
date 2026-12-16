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

Pod Pending ho aur aap seedha `exec` chala do to command fail hoti hai, kyunki container abhi hai hi nahi. Debug ka order chhota hai: context, `get`, `describe`, logs, phir previous logs. Bina is order ke aap khali current log padhte ho aur crash ki purani line miss kar dete ho. Interviewer events, `--previous`, aur RBAC poochta hai. Asli job mein Forbidden ka matlab galat cluster nahi, permission hai, aur Secret ki yaml chat mein nahi jaati.

## Definition

kubectl debugging ek fixed order hai jis se pata chalta hai pod serve kyun nahi kar raha. English mein yahi commands debug kehte hain. Pehle `current-context` aur namespace. Phir `get pods` ka status word. Phir `describe` ke events. Phir `logs`, aur CrashLoop pe `logs --previous`. `exec` tab jab pod Running ho. `port-forward` local tunnel hai. `auth can-i` tab jab API Forbidden kahe.

Chhota example: `kubectl describe pod demo-web` ke events mein pehli warning reason hoti hai. Sample pod `demo-web` hai. Yeh kisi company ka incident dump nahi hai.

## How it works

### Context, phir status word

`kubectl config current-context` ek line mein cluster batata hai. Galat cluster pe aap sochte ho pod nahi hai, woh doosri jagah hai. `kubectl config set-context --current --namespace=default` room set karta hai taaki har command pe `-n` na likhna pade. Galat default namespace bhi pods gayab dikhata hai. `get ns` list dikhata hai. Company ka namespace guess mat karo. Sample `default` hai.

`kubectl get pods` status word deta hai. Pending ka matlab schedule ya resources. ContainerCreating ka matlab pull ya start. ImagePullBackOff ka matlab image nahi mili. CrashLoopBackOff ka matlab process start hoke mar raha hai. Running aur READY `0/1` probe hai. Running `1/1` aur client fail ho to Service ya Ingress aage dekho. Har status ka agla command alag hai. Sab pe `exec` mat chalao.

### Events, logs, aur previous

`describe` neeche events likhta hai: FailedScheduling, Failed, Pulled, Started. Time order mein padho. Pehli warning aksar asli reason hoti hai, aakhri line hamesha nahi. `insufficient cpu` ka matlab request node pe fit nahi hui. ImagePullBackOff ke neeche registry ya tag hota hai. `get` sirf status word kehta hai. Reason events mein hota hai.

`kubectl logs deploy/demo-web` current container ka stdout hai. Deployment naam se latest pod chun sakte ho. CrashLoop mein current log chhota ya khali ho sakta hai, kyunki naya container abhi start hua aur purana mar chuka. `kubectl logs POD --previous` pichhli container instance ka stdout hai. Wahi crash ki line hoti hai. `--previous` tab fail hota hai jab restart hua hi na ho. Pehle RESTARTS column dekho.

`exec` tab chalta hai jab container Running ho. CrashLoop ke beech exec often fail hota hai. `kubectl exec -it POD -- sh` shell maangta hai. Image mein `sh` na ho to command nahi milti. Debug ke liye ek command kaafi hai, poora shell zaroori nahi. Secret ka env `exec` se print mat karo.

### port-forward aur RBAC

`kubectl port-forward svc/demo-web 8080:80` laptop ke `8080` ko Service ke `80` se jodta hai. Yeh Ingress nahi hai. Yeh aapka local tunnel hai. Band karte hi URL mar jaata hai. Production client is path se nahi aata. Tunnel tab useful hai jab cluster DNS laptop pe nahi hai aur aap `/ready` dekhna chahte ho.

`kubectl auth can-i get pods` `yes` ya `no` deta hai. API Forbidden de to pehle yahi chalao. `no` ka matlab role mein verb nahi hai. Galat context bhi Forbidden jaisa mehsoos ho sakta hai, isliye context pehle dekho. Sample Role `pod-reader` sirf `get` aur `list` deta hai, pods aur `pods/log` pe. `delete` is role mein nahi hai. Yeh kisi company ki policy nahi hai.

Secret debug mein `get secret -o yaml` mat chalao. `describe` data chhupa sakta hai, `get -o yaml` base64 value laata hai. Logs mein token mat dhundo aur chat mein mat bhejo. kubectl is sample mein nahi chal raha. Output example hai.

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

Pending pod ka pehla event kya kahega, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
Events:
  Warning  FailedScheduling  0/1 nodes are available: insufficient cpu
```

`insufficient cpu` request fit nahi hui. Image pull is event mein nahi hai. Node ka naam sample nahi, kyunki schedule hua hi nahi. `worker-1` yahan mat assume karo.

Crash ke baad previous log alag hota hai. Neeche ka text example output hai. kubectl yahan nahi chal raha.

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
