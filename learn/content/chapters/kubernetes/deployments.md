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

Teen pods chahiye hon to teen alag Pod files jaldi toot jaati hain, kyunki ek delete pe count gir jaata hai. Deployment ek template aur ek number rakhta hai, aur wahi number khud bharata hai. Bina is object ke aap crash ke baad pod haath se banate rahoge. Interviewer replicas, selector, aur ReplicaSet poochta hai. Asli job mein count file mein hota hai, cluster us count ko zinda rakhta hai, aur generated pod naam manifest mein nahi likhte.

## Definition

Deployment woh object hai jo ek pod template se fixed count zinda rakhta hai. English mein is object ko Deployment kehte hain. `replicas: 3` ka matlab teen pods hain, teen alag Pod files nahi. Har pod same template se banta hai: same image, same labels. Ek pod mar jaaye to controller naya pod bana deta hai. Yeh self-heal count ka hai. Yeh image ke bug ko theek nahi karta.

Chhota example: naam `demo-web`, replicas `3`, label `app: demo-web`, image `nginx:1.27`. Pod ka naam cluster banata hai, jaise `demo-web-7d9f8b6c4-aaaaa`. Yeh sample shape hai. Yeh kisi company ka cluster nahi hai.

## How it works

### Template aur count

Bare pod ka naam aap dete ho. Deployment pods ke naam khud banati hai. Aap un naam ko manifest mein nahi likhte. Template ke labels har replica pe lagte hain. Isliye baad mein ek Service un teeno ko ek saath choose kar sakti hai. Service agle chapter mein aayegi. Image ko pin karke rakho. `latest` kal alag digest de sakti hai.

`replicas: 1` seekhne ke liye kaafi hai. `3` isliye sample mein hai taaki ek pod ke marne pe do bachain. Yeh kisi company ki traffic capacity nahi hai. Yeh file ka number hai. Controller desired count aur chal rahe pods ko compare karta hai. Kam pods hon to naya banata hai. Zyada hon to extra hataata hai. Aap loop nahi chalate.

Pod template ke andar wahi container fields hain jo bare pod mein thin: `name`, `image`, `ports`. CPU request scheduler ko batati hai kitni jagah chahiye. Limit ceiling hai, uske upar container throttle ho sakta hai. Sample mein resources nahi hain, taaki file chhoti rahe. `100m` ka matlab `0.1` CPU hai, aur `Mi` memory ki unit hai. In units ko baad mein autoscaler use karega. Yahan sirf naam yaad rakho.

### Selector match

`selector.matchLabels` woh labels hain jin se controller apne pods pehchanta hai. `template.metadata.labels` wahi hone chahiye. Match na ho to API object reject karti hai. Error aksar kehta hai selector template labels se match nahi karta. Yeh guard hai, taaki aap doosre app ke pods na gin lo. Koi label rename kare aur selector bhool jaaye to create fail hota hai.

Selector apps/v1 mein immutable hai. Baad mein `app: demo-web` ko `app: other` karna patch se nahi hota. Naya label naya Deployment hai. Purane ko delete karke naya banana beech mein gap la sakta hai. Pehle din label sahi rakho. Naam stable rakho.

Label specific rakho. `app: demo-web` theek hai. Sirf `app: web` tab kharab hai jab namespace mein kai web apps hon, kyunki selector zyada pods utha leta hai. Selector namespace ke andar kaam karta hai. Do namespaces same label rakh sakte hain, crash nahi hota. Galat namespace mein `get` empty dikhta hai. Context aur namespace dono check karo.

### ReplicaSet aur self-heal

Deployment seedha pods ka malik nahi banta. Woh ek ReplicaSet banata hai, aur ReplicaSet pods banata hai. Roz aap ReplicaSet ko haath se create nahi karte. `kubectl get rs` DESIRED aur CURRENT dikhata hai. Naam mein deployment ka prefix hota hai aur template ka hash. Hash template ka fingerprint hai. Template badla to naya hash aur naya ReplicaSet banta hai. Purana ReplicaSet scale down hota hai. Image badalne ka dheere wala rollout baad ke chapter mein hai. Yahan count aur self-heal hai.

`kubectl delete pod demo-web-7d9f8b6c4-aaaaa` ek replica hatata hai. Thodi der mein naya pod dikhta hai, naya naam, naya IP. Deployment ka `replicas` ab bhi `3` hai. Yeh self-heal hai. Aapne bug fix nahi kiya. Aapne count restore kiya. Pod CrashLoop mein hai to naya pod bhi wahi image se crash karega. Sirf delete karte rehna loop hai. Logs padho, image theek karo, phir template badlo.

ReplicaSet ko khud delete mat karo. Deployment naya bana sakti hai, ya aap pods ka malik kho doge. Rollback purane ReplicaSet ko scale up karke karta hai. Woh detail rolling chapter ki hai. Abhi relation yaad rakho: ek Deployment, ek current ReplicaSet, N pods.

### File source of truth

`kubectl scale deployment demo-web --replicas=4` count badalta hai bina file ke. Agli `apply` purani file ka `3` wapas le aati hai, agar file mein `3` hai. Isliye source of truth file rakho. Scale ke baad file update karo, ya scale ko sirf emergency maano. Git mein file hai. Cluster mein actual hai. Dono alag ho jayein to agli apply surprise karti hai.

`kubectl get deploy` READY column dikhata hai, jaise `3/3`. `2/3` ka matlab ek pod abhi ready nahi. `describe` events se reason nikalo: image pull, crash, ya node pe jagah nahi. Bina cluster ke yeh commands fail hoti hain. Is sample mein kubectl nahi chal raha. Output example hai.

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

READY column teen ke teen kyun dikhegi, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
demo-web   3/3     3            3           20s
```

`3/3` ka matlab teen replicas ready hain. UP-TO-DATE `3` ka matlab teen pods current template pe hain. AVAILABLE `3` ka matlab teen traffic le sakte hain, jab probe ready ho. Sample mein probe nahi hai, isliye start hote hi available gin sakte hain.

Pod naam aapne file mein nahi likhe. Neeche ka text example output hai. kubectl yahan nahi chal raha.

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
