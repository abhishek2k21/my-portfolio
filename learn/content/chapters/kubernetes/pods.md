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

Pod ke bina aap Kubernetes cluster pe apni app process start nahi kar sakte. Node woh machine hai jo pods chalati hai, aur pod woh unit hai jise scheduler us machine pe rakhta hai. Agar aap is farq ko samjhe bina node pe SSH karke seedha container chala doge, to agle restart pe Kubernetes use wapas nahi layega. Interviewer aksar shared IP, labels, aur `kubectl apply` ke baare mein poochta hai. Asli job mein aap ek chhota manifest dete ho, scheduler khud node chunta hai, aur aap pod ka IP kabhi client config mein nahi likhte.

## Definition

Pod (English mein **Pod**) sabse chhoti unit hai jo Kubernetes chalata hai. Ek pod ke andar ek ya zyada containers hote hain jo ek hi network namespace share karte hain—yani unka ek hi IP hota hai—aur woh same storage volumes bhi share kar sakte hain. Pod Docker container ka doosra naam nahi hai: container andar chalne wala process hai, jabki pod uske upar schedule hone wali unit hai. Aksar ek pod mein ek hi container hota hai, lekin Kubernetes boundary pod ko hi maanta hai.

Ek chhota example dekho: `kind: Pod`, naam `demo-web`, aur `image: nginx:1.27`. Isme `containerPort: 80` sirf ek jankari hai, yeh khud se traffic publish nahi karta. Yahan `demo-web` sirf ek sample naam hai, kisi company ka cluster nahi.

## How it works

### Ek IP aur shared ports

Ek hi pod ke andar do containers `localhost` pe baat kar sakte hain kyunki unka network namespace ek hota hai, jabki alag Docker containers mein `localhost` doosre container tak nahi jaata. Kyunki port table bhi ek hi hai, isliye do processes same port pe bind nahi ho sakte—YAML bilkul valid hogi, phir bhi start pe container crash ho jayega. Doosra container tabhi add karo jab use sach mein same IP aur same files chahiye hon; rozmarra ke apps mein ek pod mein ek hi container rakho.

Pod ephemeral hota hai: jab woh marta hai to naya pod naya IP leta hai, aur node reboot ke baad pod kisi doosri machine pe bhi ja sakta hai. Aapki desired state file (manifest) wahi rehti hai, actual state cluster mein hoti hai, aur `kubectl apply` dono ko milata hai. Agar aap pod IP ko client config mein hardcode karoge, to agle crash pe client toot jayega. Clients ko ek stable naam dena Service ka kaam hai jo aap aage ke chapter mein seekhoge, kyunki IP sirf ek pod ki life tak rehta hai.

### Manifest

`apiVersion` API schema batata hai, aur kyunki Pod core group mein hai, iski value `v1` hoti hai. `kind` yahan `Pod` hai, aur `metadata.name` apne namespace ke andar unique hona chahiye (default namespace ka naam `default` hai). Pod ka naam lowercase DNS subdomain rules follow karta hai, isliye space ya underscore mat lagao—`demo-web` sahi hai, jabki `Demo_Web` reject ho sakta hai.

`spec.containers` ek list hai jisme `name` container ka hota hai, pod ka nahi. Image ka tag hamesha pin karo, jaise `nginx:1.27`; `latest` mat likho kyunki kal registry alag digest de sakti hai. `containerPort` Docker ke `EXPOSE` jaisa sirf ek note hai—yeh koi port nahi kholta aur na hi Service banata hai.

Label (`app: demo-web`) objects ko select aur group karne ke liye hota hai, jabki annotation sirf ek note hai (jaise build ID) jo query mein kaam nahi aata. Naam pod ki pehchan (identity) hai, jabki label ek group ko dikhata hai, aur kai pods pe same label ho sakta hai. `kubectl get pods -l app=demo-web` ek filter hai jisme galat label error nahi balki empty list deta hai. YAML mein indentation do spaces pe rakho aur tab ya anchor mat use karo, kyunki galat indent pe parser ruk jaata hai aur file cluster tak nahi jaati.

### apply, get, aur describe

`kubectl apply -f pod.yaml` aapki desired state cluster ko bhejta hai aur doosri baar chalane par maujood object ko file ke hisaab se update karta hai, jabki `kubectl create` doosri baar mein `AlreadyExists` error de sakta hai. Roz ke kaam mein `apply` use karo, aur dhyan rakho ki bina cluster ke yeh commands fail hoti hain (is sample page mein `kubectl` nahi chal raha).

`kubectl get pods` mein `READY` aur `STATUS` columns dikhte hain, jahan `1/1` ka matlab hai ki manga gaya ek container ready hai. `Pending` ka matlab hai node abhi assign nahi hua ya image pull chal raha hai, `ImagePullBackOff` ka matlab hai image nahi mili, aur `CrashLoopBackOff` ka matlab hai process start hoke baar-baar mar raha hai. Sirf status word se asli wajah nahi dikhti, isliye `kubectl describe` ke events mein pehla warning padho.

`-o wide` pod ka IP dikhata hai jise sirf debugging ke liye dekho, bookmark mat banao. `-o yaml` poora live object dikhata hai jisme cluster ki bhari hui status fields bhi hoti hain—ise wapas git mein commit mat karo, warna status fields `spec` ke saath agli `apply` mein conflict kar sakti hain. Apni file ko chhoti desired state tak hi rakho.

`kubectl delete -f pod.yaml` pod ko hata deta hai, aur kyunki bare pod ke peeche koi controller nahi hota, woh khud wapas nahi aata. Count ko wapas lana Deployment ka kaam hai jo agle chapter mein aayega. Seekhne ke liye ek akela Pod isliye achha hai kyunki usme extra objects nahi hote.

### Node aur context

`kubectl get nodes` apps nahi balki cluster ki worker machines dikhata hai. `Ready` ka matlab hai ki node naye pods le sakta hai, jabki `NotReady` kubelet ya network mein dikkat batata hai. Roz ke deploy SSH se nahi balki manifest se hote hain (`worker-1` yahan sirf ek sample naam hai, aapka cluster ya kisi company ka node nahi).

`spec.nodeName` scheduler ko bypass kar deta hai, isliye jab tak pod ko ek hi machine pe pin karna zaroori na ho, ise mat likho. Aap bas pod maangte ho aur scheduler CPU, memory, taints, aur affinity dekh kar node chunta hai; agar koi node `Ready` na ho to pod `Pending` rehta hai. `kubectl config current-context` se hamesha check karo ki aap kis cluster se baat kar rahe ho, aur experiments company cluster pe nahi balki local cluster ya apne namespace mein karo.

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

File apply hone ke baad READY column kya dikhayegi, yeh pehle guess karo.

```output
NAME       READY   STATUS    RESTARTS   AGE
demo-web   1/1     Running   0          12s
```

`1/1` ka matlab ek manga hua container ready hai. AGE sample number hai.

`describe` status word se aage reason dikhata hai.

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
