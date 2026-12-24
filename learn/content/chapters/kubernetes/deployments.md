---
title: "Deployments"
slug: deployments
section: kubernetes
description: "Deployment ek pod template se fixed count zinda rakhta hai. Ek pod mare to controller naya pod bana deta hai."
tags: ["kubernetes", "deployment", "replica"]
code: none
template: concept
---

## Why it matters

Agar aapko teen pods chahiye hon to teen alag Pod files banana jaldi toot jaata hai, kyunki ek pod delete hote hi count gir jaata hai. Deployment ek template aur ek target number rakhta hai, aur us count ko khud poora rakhta hai. Bina is object ke aap har crash ke baad pods haath se banate rahoge. Interviewer aksar replicas, selector, aur ReplicaSet ke baare mein poochta hai. Asli job mein aap file mein count likhte ho, cluster us count ko zinda rakhta hai, aur generated pod names aap manifest mein kabhi nahi likhte.

## Definition

Deployment (English mein **Deployment**) woh Kubernetes object hai jo ek hi pod template se fixed number of pods zinda rakhta hai. `replicas: 3` likhne ka matlab hai ki ek hi template—same image aur same labels—se teen pods chalenge, teen alag Pod files nahi banani padengi. Agar ek pod mar jaaye to controller turant naya pod bana deta hai; yeh count ka self-heal hai, image ke andar ka bug theek nahi karta.

Ek chhota example dekho: naam `demo-web`, `replicas: 3`, label `app: demo-web`, aur image `nginx:1.27`. Isme pod ka naam cluster khud banata hai, jaise `demo-web-7d9f8b6c4-aaaaa`. Yeh sirf ek sample pattern hai, kisi company ka cluster nahi.

## How it works

### Template aur count

Bare pod ka naam aap khud likhte ho, jabki Deployment apne pods ke naam khud banata hai—aap unhe manifest mein nahi likhte. Template ke labels har replica pe lagte hain, taaki baad mein ek Service (agla chapter) un teeno pods ko ek saath select kar sake. Image ka tag hamesha pin karke rakho, kyunki `latest` kal koi alag digest de sakti hai.

Seekhne ke liye `replicas: 1` kaafi hai; sample mein `3` isliye rakha hai taaki ek pod ke marne par bhi do chalte rahein (yeh kisi company ki traffic capacity nahi, sirf file ka ek number hai). Controller lagatar desired count aur chal rahe pods ko compare karta hai—kam hon to naya banata hai, zyada hon to extra hata deta hai, bina aapko koi loop likhe.

Pod template ke andar wahi container fields hoti hain jo bare pod mein thin: `name`, `image`, aur `ports`. CPU request scheduler ko batati hai ki pod ko kitni jagah chahiye, aur limit woh ceiling hai jiske upar container throttle ho sakta hai. File chhoti rakhne ke liye sample mein resources nahi dale hain, lekin `100m` (`0.1` CPU) aur `Mi` (mebibytes) jaise units yaad rakho kyunki aage autoscaler inhe use karega.

### Selector match

`selector.matchLabels` controller ko batata hai ki kaun se pods uske hain, isliye yeh `template.metadata.labels` se bilkul match hona chahiye. Agar dono alag hon to API server object ko reject kar deta hai, taaki galti se kisi doosre app ke pods na gine jayein.

`apps/v1` mein selector immutable hota hai, yani aap baad mein `app: demo-web` ko patch karke `app: other` nahi kar sakte. Naya label lagane ke liye naya Deployment banana padta hai aur purane ko delete karne par beech mein downtime aa sakta hai, isliye pehle din se hi sahi label aur stable naam rakho.

Label hamesha specific rakho: `app: demo-web` sahi hai, jabki sirf `app: web` likhna risky hai agar ek hi namespace mein kai web apps chal rahi hon. Selector ek namespace ke andar kaam karta hai, isliye do alag namespaces bina clash ke same label rakh sakte hain; agar `kubectl get` empty dikhe to context aur namespace dono check karo.

### ReplicaSet aur self-heal

Deployment seedha pods ka malik nahi banta: woh ek ReplicaSet banata hai, aur ReplicaSet pods banata hai. Aap roz ke kaam mein ReplicaSet haath se nahi banate. `kubectl get rs` `DESIRED` aur `CURRENT` count dikhata hai, aur iske naam mein Deployment ke naam ke baad template ka hash juda hota hai. Yeh hash template ka fingerprint hai—template badalne par naya ReplicaSet banta hai aur purana scale down hota hai, jise hum rolling updates chapter mein detail se dekhenge.

`kubectl delete pod demo-web-7d9f8b6c4-aaaaa` chalane par ek replica hat jaata hai aur thodi der mein naya pod naye naam aur naye IP ke saath aa jaata hai, jisse `replicas` `3` hi rehta hai. Yeh self-heal sirf count restore karta hai, bug fix nahi karta—agar pod `CrashLoopBackOff` mein hai to naya pod bhi usi image se crash karega. Baar-baar pod delete karne ke bajay logs padho, image theek karo, aur phir template update karo.

ReplicaSet ko khud delete mat karo, warna Deployment naya bana dega ya pods ka malik toot jayega. Rollback purane ReplicaSet ko wapas scale up karke hota hai (rolling chapter mein). Abhi bas yeh rishta yaad rakho: ek Deployment, ek current ReplicaSet, aur N pods.

### File source of truth

`kubectl scale deployment demo-web --replicas=4` file ko chhue bina cluster mein count badal deta hai. Lekin agar file mein abhi bhi `replicas: 3` likha hai, to agli `kubectl apply` chalate hi count wapas `3` ho jayega. Apni git file ko hi source of truth rakho aur scale karne ke baad file ko bhi update karo, warna git aur cluster alag hone par agli apply aapko surprise kar degi.

`kubectl get deploy` mein `READY` column `3/3` dikhata hai; `2/3` ka matlab hai ki ek pod abhi ready nahi hai, jiska reason (`ImagePullBackOff`, crash, ya node pe jagah ki kami) aap `kubectl describe` events se dekh sakte ho. Bina cluster ke yeh commands fail hoti hain aur is sample page mein `kubectl` nahi chal raha.

| | Deployment | ReplicaSet |
| --- | --- | --- |
| Kya hai | Template aur desired count ka malik | Ek template hash ke pods ka count |
| Syntax | `kind: Deployment`, `apps/v1` | `kind: ReplicaSet`, `apps/v1` |
| Kab use karo | Roz ki app file | Haath se nahi, Deployment banati hai |
| Speed ya memory | Template badalne pe naya set | Sirf current pods scale |
| Common pitfall | Selector aur template labels alag | RS ko delete kar dena |

Roz Deployment likho, ReplicaSet haath se mat banao, kyunki Deployment count, selector, aur template ek saath rakhta hai.

## Example

Yeh Deployment teen pods maangta hai. Selector aur template label same hain. Image pin hai. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

```yaml deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: demo-web
  template:
    metadata:
      labels:
        app: demo-web
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports:
            - containerPort: 80
```

READY column teen ke teen kyun dikhegi, yeh pehle guess karo.

```output
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
demo-web   3/3     3            3           20s
```

`3/3` ka matlab teen replicas ready hain. UP-TO-DATE `3` ka matlab teen pods current template pe hain. AVAILABLE `3` ka matlab teen traffic le sakte hain, jab probe ready ho. Sample mein probe nahi hai, isliye start hote hi available gin sakte hain.

Pod naam aapne file mein nahi likhe.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    1/1     Running   0          18s
demo-web-7d9f8b6c4-bbbbb    1/1     Running   0          18s
demo-web-7d9f8b6c4-ccccc    1/1     Running   0          18s
```

`7d9f8b6c4` template hash ka sample hai. Aakhri hissa pod ka id hai. In naam ko bookmark mat banao. Delete ke baad naya id aata hai, count `3` rehta hai.

Khud try karo. Selector `app: other` aur template label `app: demo-web` ho to create kyun fail hota hai?

:::answer
Controller ko pata hona chahiye kaun se pods uske hain. Selector aur template labels alag hon to woh doosre app ke pods gin sakta hai, isliye API object reject karti hai. Dono jagah `app: demo-web` rakho. Selector baad mein badalna mushkil hai, kyunki woh immutable hai.
:::

## Common mistakes

- Selector `app: other` aur template `app: demo-web` likh dena. API create reject karti hai, cluster pods start hi nahi karta.
- Baad mein selector badalne ki koshish. apps/v1 mein selector immutable hai. Naya label naya Deployment hai.
- `kubectl scale` ke baad purani file apply kar dena. File ka purana count wapas aa jaata hai.
- ReplicaSet ko haath se delete karna. Deployment uska malik hai. Aap pods ka rishta tod dete ho.
- CrashLoop pe sirf pod delete karte rehna. Naya pod wahi image se crash karta hai. Image theek karo.

## Summary

- **Count.** `replicas` kitne pods chahiye yeh kehta hai. Controller kam ho to banata hai, zyada ho to hatata hai.
- **Template.** Image, labels, aur ports template mein hain. Pod naam cluster banata hai, aap nahi.
- **Selector.** `matchLabels` template labels se match karna chahiye. Selector baad mein immutable rehta hai.
- **ReplicaSet.** Deployment ReplicaSet banati hai, ReplicaSet pods banata hai. RS ko haath se mat hatao.
- **Self-heal.** Ek pod delete hone pe naya pod aata hai. Galat image ka crash is se theek nahi hota.

Agle chapter mein Service inhi labels wale pods ko ek stable naam degi.

## Practice

1. `replicas: 3` ke baad ek pod delete karo to count wapas `3` kyun ho jaata hai, aur CrashLoop kyun nahi rukta?

:::answer
Deployment desired count `3` rakhta hai. Ek pod gayab hote hi ReplicaSet naya pod template se banata hai. Naya naam aur naya IP aata hai. Image wahi rehti hai. Process start hoke marta hai to naya pod bhi wahi crash karta hai. Count restore bug fix nahi hai. Image ya command theek karke template badlo.
:::

2. `kubectl scale --replicas=4` ke baad purani file apply karne pe count `3` kyun ho sakta hai?

:::answer
`scale` cluster ka number badalta hai, file nahi. File mein `replicas: 3` ho to agli `apply` desired state `3` maan leti hai. Source of truth file rakho. Scale use karo to file bhi update karo, warna agli apply surprise karti hai. Git aur cluster alag ho jayein to yahi hota hai.
:::

## Interview Q&A

:::qa
Deployment aur bare Pod mein kya farq hai?
---
Bare Pod ka naam aap dete ho, aur delete ke baad woh wapas nahi aata. Deployment ek template aur `replicas` rakhta hai. Controller count kam ho to naya pod banata hai. Pod ka naam cluster generate karta hai. Production mein nanga Pod kam chalata hai, kyunki restart pe count gir jaata hai. Seekhne ke liye Pod theek tha. Roz ki app Deployment hai.
:::

:::qa
Selector template labels se match kyun hona chahiye?
---
Selector batata hai kaun se pods is Deployment ke hain. Template labels naye pods pe lagte hain. Dono alag hon to controller galat pods gin sakta hai, isliye API object reject karti hai. `app: demo-web` dono jagah likho. Sirf `app: web` tab risk hai jab namespace mein kai apps hon. Selector namespace ke andar kaam karta hai.
:::

:::qa
ReplicaSet ko haath se kyun nahi banate?
---
Deployment ReplicaSet banati hai, aur ReplicaSet pods banata hai. Aap Deployment apply karte ho. `kubectl get rs` current set dikhata hai, hash template ka fingerprint hota hai. RS delete karoge to pods ka malik toot sakta hai. Template badalne pe naya ReplicaSet banta hai. Purane set ko scale karke rollback hota hai. Woh rolling detail baad ke chapter ki hai.
:::

:::qa
Self-heal galat image ko theek kyun nahi karta?
---
Self-heal sirf desired count restore karta hai. Naya pod wahi template se banta hai. Image crash karti hai to naya pod bhi CrashLoop mein jaata hai. Pod delete karte rehna loop hai. `describe` events aur logs se reason padho, image pin theek karo, phir template update karo. `2/3` READY ka matlab ek pod abhi ready nahi, count ki file galat nahi.
:::
