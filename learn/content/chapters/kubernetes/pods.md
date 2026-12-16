---
title: "Pods"
slug: pods
section: kubernetes
description: "Pod sabse chhoti unit hai jo Kubernetes chalata hai. Node woh machine hai jispe scheduler pod rakhta hai."
tags: ["kubernetes", "pod", "node"]
code: none
template: concept
---

## Why it matters

Pod ke bina aap cluster pe app process start nahi kar sakte. Node woh machine hai jo pods chalati hai, aur pod us machine pe schedule hone wali unit hai. Bina is farq ke aap node pe SSH karke container chala doge, aur agla restart us process ko wapas nahi layega. Interviewer shared IP, labels, aur `kubectl apply` poochta hai. Asli job mein aap manifest dete ho, scheduler node chunta hai, aur pod ka IP client config mein nahi likhte.

## Definition

Pod sabse chhoti cheez hai jo Kubernetes chalata hai. English mein is unit ko Pod kehte hain. Ek pod ek ya zyada containers ka group hai. Woh containers ek hi network namespace share karte hain, isliye unka ek IP hota hai, aur woh same volumes bhi share kar sakte hain. Pod Docker container ka doosra naam nahi hai. Aksar andar ek hi container hota hai, lekin boundary pod hai. Container process hai. Pod schedule ki unit hai.

Chhota example: `kind` Pod, naam `demo-web`, image `nginx:1.27`. `containerPort: 80` sirf document hai. Yeh traffic khud publish nahi karta. `demo-web` sample naam hai. Yeh kisi company ka cluster nahi hai.

## How it works

### Ek IP aur shared ports

Do containers same pod mein `localhost` se baat karte hain, kyunki network namespace ek hai. Alag Docker containers mein `localhost` doosre tak nahi jaata. Port space bhi ek hai, isliye do processes same port pe bind nahi kar sakte. YAML valid ho sakti hai aur start pe crash ho sakta hai. Doosra container tabhi rakho jab use same IP aur same files chahiye. Roz ka app ek container per pod hai. Pod schedule ki unit hai. Container uske andar ka process hai.

Pod ephemeral hai. Woh mar sakta hai, aur naya pod naya IP leta hai. Node reboot pe pod doosri machine pe ja sakta hai. Manifest same rehta hai. Desired state file mein hai. Actual state cluster mein hai. `kubectl apply` dono ko milata hai. Pod IP client config mein likhoge to agla crash client tod dega. Stable naam Service ka kaam hai. Woh baad ke chapter mein aayega. IP pod ki life ka hai, file ka nahi.

### Manifest

`apiVersion` schema hai. Pod core group mein hai, isliye `v1`. `kind` yahan `Pod` hai. `metadata.name` namespace ke andar unique hota hai. Default namespace ka naam `default` hai. Naam lowercase DNS subdomain hai. Space aur underscore mat do. `demo-web` theek hai. `Demo_Web` reject ho sakta hai.

`spec.containers` list hai. `name` container ka hai, pod ka nahi. `image` pin karo, jaise `nginx:1.27`. `latest` mat likho, kyunki registry kal alag digest de sakti hai. Tag bhi move ho sakta hai. Sample ke liye pinned tag kaafi hai. `containerPort` document hai, Docker ke `EXPOSE` jaisa. Yeh port nahi kholta aur Service nahi banata.

Label select ke liye hai, jaise `app: demo-web`. Annotation note hai, jaise build id, aur query ka hissa nahi. Naam identity hai. Label group hai. Do pods same label rakh sakte hain. `kubectl get pods -l app=demo-web` filter hai. Galat label empty list deta hai, error nahi. YAML do spaces pe rakho. Tab aur anchor mat likho. Galat indent parser pe rukta hai, aur file cluster tak nahi jaati.

### apply, get, aur describe

`kubectl apply -f pod.yaml` desired state deta hai aur doosri baar object ko file se update karta hai. `kubectl create` doosri baar AlreadyExists de sakta hai, kyunki naam pehle se hota hai. Roz `apply` use karo. Bina cluster ke command fail hoti hai. Is sample mein kubectl nahi chal raha.

`get pods` READY aur STATUS dikhata hai. `1/1` ka matlab ek container ready hai. Pending ka matlab node nahi mila, ya pull adhuri hai. ImagePullBackOff ka matlab image nahi mili. CrashLoopBackOff ka matlab process start hoke mar gaya. Status word reason nahi hai. `describe` ka pehla warning aksar reason hota hai.

`-o wide` IP dikhata hai. Use bookmark mat banao. `-o yaml` lambi live file hai, cluster ki bhari hui fields ke saath. Use wapas commit mat karo. Status ke fields `spec` mein copy karoge to agli `apply` conflict de sakti hai. Aapki file chhoti desired state rehni chahiye.

`kubectl delete -f pod.yaml` object hata deta hai. Akela pod wapas nahi aata, kyunki koi controller count restore nahi karta. Jo count wapas banaye, woh Deployment hai. Agle chapter mein woh aayega. Seekhne ke liye nanga Pod isliye theek hai kyunki extra objects nahi hain.

### Node aur context

`kubectl get nodes` machines dikhata hai, apps nahi. Ready ka matlab node naye pods le sakta hai. NotReady ka matlab kubelet ya network mein problem hai. Roz ka deploy SSH se nahi hota. App manifest se start hoti hai. `worker-1` sample shape hai. Woh aapka cluster nahi hai, aur kisi company ka node naam nahi hai. Laptop pe kind ya minikube alag naam dikhata hai.

`spec.nodeName` scheduler ko bypass karta hai. Jab tak pod ek machine pe pin na karna ho, yeh field mat likho. Scheduler CPU, memory, taints, aur affinity dekhta hai. Aap pod maangte ho, cluster node chunta hai. Koi node Ready na ho to pod Pending rehta hai. `kubectl config current-context` batata hai aap kis cluster se baat kar rahe ho. Galat context pe `apply` galat jagah object bana deta hai. Company cluster pe experiment mat karo. Apna local cluster, ya apna namespace, use karo.

| | Pod | Node |
| --- | --- | --- |
| Kya hai | Containers ka group, ek IP, schedule ki unit | Worker machine jo pods chalati hai |
| Syntax | `kind: Pod` aur `spec.containers` | `kubectl get nodes` |
| Kab use karo | App process ko manifest se chalana | Machine Ready hai ya nahi dekhna |
| Speed ya memory | Request aur limit container pe lagte hain | Node ki CPU aur memory capacity |
| Common pitfall | Pod IP ko client config mein likh dena | `nodeName` se scheduler ko hata dena |

App ke liye Pod likho aur node scheduler ko chunne do, kyunki pod marne pe IP badalta hai aur reboot pe pod doosri machine pe ja sakta hai.

## Example

Yeh akela Pod hai. `containerPort` traffic publish nahi karta. Image tag pin hai. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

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

File apply hone ke baad READY column kya dikhayegi, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME       READY   STATUS    RESTARTS   AGE
demo-web   1/1     Running   0          12s
```

`1/1` ka matlab ek manga hua container ready hai. AGE sample number hai.

`describe` status word se aage reason dikhata hai. Neeche ka text example output hai. kubectl yahan nahi chal raha.

```output
Name:         demo-web
Node:         worker-1
Status:       Running
IP:           10.244.0.8
Events:
  Normal  Scheduled  pod assigned to worker-1
  Normal  Pulled     nginx:1.27
  Normal  Started    container web
```

`worker-1` aur `10.244.0.8` sample shape hain. Inhe kisi company ka node ya IP mat samajhna. Events order mein padho: pehle schedule, phir pull, phir start.

Khud try karo. `containerPort` Service kyun nahi banata, aur bare pod delete ke baad wapas kyun nahi aata?

:::answer
`containerPort` sirf document hai. Yeh kube-proxy rule nahi lagata aur bahar se port nahi kholta. `kubectl delete -f pod.yaml` object hata deta hai. Koi Deployment na ho to naya pod nahi banta. Count wapas lane ka kaam agle chapter ka Deployment karega.
:::

## Common mistakes

- Pod ko container ka doosra naam samajhna, aur do containers ko same port pe rakh dena. Port table ek hai, isliye doosra process crash karta hai.
- `nginx:latest` likhna. Kal registry dusri image de sakti hai. Tag pin karo, jaise `nginx:1.27`.
- Pod IP ko client config mein likh dena. Pod marte hi IP badal jaata hai aur client purane address pe atak jaata hai.
- `kubectl create` ko roz chalana, phir doosri baar AlreadyExists khaana. `apply` file ko desired state maan kar update karta hai.
- `-o yaml` ki lambi file wapas commit kar dena, ya `nodeName` laga dena. Chhoti desired file rakho aur scheduler ko node chunne do.

## Summary

- **Unit.** Pod schedule ki unit hai. Containers ek IP share karte hain, aur container uske andar ka process hai.
- **File.** `apiVersion`, `kind`, `metadata`, aur `spec` desired state hain. `kubectl apply` us file ko cluster se milata hai.
- **Label.** Label select ke liye hota hai. Annotation note ke liye hota hai. Naam identity hai, group nahi.
- **Status.** `get` status word deta hai. `describe` events deta hai. Pending aur ImagePullBackOff alag reason hain.
- **Node.** Node worker machine hai. Scheduler node chunta hai. `nodeName` us choice ko hata deta hai.

Agle chapter mein Deployment isi pod template ko ek count ke saath zinda rakhega.

## Practice

1. Do containers same pod mein `localhost` se kyun baat kar sakte hain, aur same port pe kyun nahi?

:::answer
Network namespace ek hai, isliye `localhost` doosre container tak jaata hai aur IP bhi ek hai. Port space bhi wahi ek hai. Do processes ek port pe bind nahi kar sakte. YAML valid ho sakti hai, phir bhi start pe crash hota hai. Doosra container tabhi rakho jab use same IP aur same files chahiye.
:::

2. `kubectl apply` doosri baar error kyun nahi deta, aur `create` kyun de sakta hai?

:::answer
`apply` file ko desired state maan kar maujood object ko update karta hai. Naam pehle se ho to bhi command fail nahi karti. `create` naya object maangta hai. Wahi naam maujood ho to API AlreadyExists deti hai. Roz ki file ke liye `apply` use karo. `-o yaml` ka lamba dump wapas commit mat karo.
:::

## Interview Q&A

:::qa
Pod aur container mein kya farq hai?
---
Pod schedule ki unit hai. Container uske andar ka process hai. Ek pod ke containers ek network namespace share karte hain, isliye unka ek IP hota hai aur `localhost` unke beech chalta hai. Roz ka app ek container per pod rakhta hai. Doosra container tabhi aata hai jab use same IP aur same volumes chahiye. Pod Docker container ka doosra naam nahi hai.
:::

:::qa
`containerPort` traffic publish kyun nahi karta?
---
`containerPort` document hai, Docker ke `EXPOSE` jaisa. Yeh kube-proxy rule nahi lagata aur client ke liye address nahi banata. Asli publish Service ka kaam hai, jo agle chapters mein aayega. Galat port pe process na sune to connection baad mein fail hoga, lekin YAML phir bhi valid reh sakti hai. Sample mein `80` sirf note hai.
:::

:::qa
ImagePullBackOff aur CrashLoopBackOff mein kya farq hai?
---
ImagePullBackOff ka matlab image nahi mili. Tag, image ka naam, ya registry check karo. Process start hi nahi hua. CrashLoopBackOff ka matlab process start hua aur mar gaya, phir kubelet ne dubara try kiya. Wahan logs chahiye. `get` sirf status word dikhata hai. `describe` events mein pehla warning aksar asli reason hota hai.
:::

:::qa
Bare pod delete ke baad wapas kyun nahi aata?
---
Akela Pod kisi controller ka baccha nahi hota. `kubectl delete` object hata deta hai aur koi desired count use wapas nahi banata. Production mein nanga Pod kam chalata hai, kyunki restart pe app gayab ho jaati hai. Deployment agle chapter mein wahi count zinda rakhta hai.
:::
