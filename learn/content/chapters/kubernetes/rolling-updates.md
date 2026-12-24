---
title: "Rolling Updates"
slug: rolling-updates
section: kubernetes
description: "Rolling update naye pods Ready hone ke baad purane hataata hai. Readiness fail ho to rollout atak jaata hai."
tags: ["kubernetes", "rollout", "readiness"]
code: none
template: concept
---

## Why it matters

Agar aap image tag badalte hi saare purane pods ek saath band kar doge, to beech mein aapke paas zero pods bachenge. Rolling update naye pods dheere-dheere laata hai aur purane pods tabhi hatata hai jab naye pods `Ready` ho jayein. Bina in bounds ke aap ya to downtime jhelte ho, ya itne extra pods bana dete ho ki nodes pe jagah kam pad jaaye aur pods `Pending` reh jayein. Interviewer aksar `maxSurge`, `maxUnavailable`, aur `rollout undo` ke baare mein poochta hai. Asli job mein aap dekhoge ki readiness fail hone par rollout safely ruk jaata hai aur purane pods traffic sambhalte rehte hain.

## Definition

**Rolling update** (strategy `RollingUpdate`) purane template ke pods ko dheere-dheere naye template ke pods se replace karta hai. `maxSurge` batata hai ki desired `replicas` count se upar kitne extra pods ban sakte hain, jabki `maxUnavailable` batata hai ki ek saath kitne pods unavailable reh sakte hain. Controller tabhi aage badhta hai jab naya pod `Ready` ho jaaye—agar readiness fail ho to rollout ruk jaata hai aur purane pods traffic chalate rehte hain.

Ek chhota example dekho: `replicas: 3`, `maxUnavailable: 1`, aur `maxSurge: 1` hone par update ke dauran total pods `4` tak ja sakte hain ya `2` tak gir sakte hain. Yeh kisi company ki release speed nahi, bas file ke sample numbers hain.

## How it works

### Surge aur unavailable

`replicas: 3` ke saath `maxSurge: 1` ek extra naya pod start karne deta hai (jisse total `4` ho jaata hai), aur jaise hi woh pod `Ready` hota hai, ek purana pod hata diya jaata hai aur total wapas `3` ho jaata hai. Isi tarah `maxUnavailable: 1` pehle ek purane pod ko jaane deta hai (total `2`) aur phir naya pod aata hai. Dono ko ek saath `0` kabhi mat rakho, warna na naya pod ban payega na purana hat payega, aur rollout wahin atak jayega.

Aap numbers ki jagah percentage (jaise `25%`) bhi likh sakte ho, lekin sample mein hisaab seedha rakhne ke liye integers use kiye hain. Dhyan rakho ki chhote cluster mein agar node pe jagah na ho, to surge pod `Pending` reh jaata hai aur `kubectl describe` CPU ya memory kam hone ka event dikhata hai, jisse rollout ruk jaata hai.

### Readiness gate

Controller tabhi aage badhta hai jab naya pod `Ready` report kare. Agar readiness probe baar-baar fail hoti rahe, to rollout ruk jaata hai aur purane pods Service endpoints mein rehkar traffic lete rehte hain—yahi safety net galat image ko poori app down karne se bachata hai. `kubectl rollout status deployment demo-web` tab tak wait karta hai jab tak saare replicas update aur available na ho jayein.

`progressDeadlineSeconds` ek time limit hai jiske andar progress na hone par Deployment ko failed mark kar diya jaata hai (sample mein yeh cluster default par chhoda gaya hai). `READY 2/3` dekh kar yeh mat maano ki release poori ho gayi; `kubectl get rs` aapko do ReplicaSets dikhayega—purana aur naya (alag template hash ke saath).

### History aur undo

`kubectl rollout history deployment demo-web` revision numbers dikhata hai, jahan har pod template change ek naya revision banata hai. Agar koi dikkat aaye, to `kubectl rollout undo deployment demo-web` pichhle revision par wapas le jaata hai. Yaad rakho ki `undo` khud bhi ek naya rolling update hai: yeh purane pods ko jaadu se wapas nahi laata, balki purane ReplicaSet ko scale up aur naye ko scale down karta hai, wahi `maxSurge` aur `maxUnavailable` bounds ke andar.

`undo` chalane se pehle hamesha history check karo, kyunki galat revision par wapas jaane se koi purana bug bhi wapas aa sakta hai. (Yahan `nginx:1.27` se `nginx:1.28` sirf ek sample change hai, aur `kubectl` live nahi chal raha.)

### Recreate

`strategy.type: Recreate` pehle saare purane pods ko hata deta hai aur uske baad naye pods start karta hai, jisse beech mein zero pods rehne par downtime aata hai. `Recreate` sirf tab chuno jab aapki app ke do versions bilkul ek saath nahi chal sakte; rozmarra ke stateless APIs ke liye hamesha `RollingUpdate` hi rakho.

Agar naya pod `Pending` mein atka hai, to woh surge slot pakad kar rakhta hai jabki purane `Ready` pods tab tak chalte rehte hain jab tak `maxUnavailable` ek ko jaane na de. Rollout ke beech mein haath se pods delete mat karo, warna available count bound se neeche gir sakta hai—`rollout status` ko poora hone do ya `undo` chalao.

(`kubectl` is sample mein nahi chal raha; neeche ka output sirf ek example hai, aur is file ko kisi company cluster pe apply mat karna.)

| | RollingUpdate | Recreate |
| --- | --- | --- |
| Kya hai | Bounds mein pods replace | Pehle saare purane, phir naye |
| Syntax | `type: RollingUpdate` | `type: Recreate` |
| Kab use karo | Stateless API, default | Do versions saath nahi chal sakte |
| Speed ya memory | Extra pods `maxSurge` tak | Beech mein zero pods |
| Common pitfall | Readiness fail, rollout atka | Har release pe downtime |

Roz RollingUpdate choose karo, kyunki naye pods Ready hone tak purane traffic lete rehte hain aur Recreate beech mein gap chhodta hai.

## Example

Yeh Deployment `maxUnavailable: 1` aur `maxSurge: 1` rakhti hai. Readiness `/ready` port `8080` pe hai. Image pin hai. kubectl yahan nahi chal raha. Ise kisi company ke cluster pe apply mat karna.

```yaml rollout.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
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
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
```

Naya pod Ready na ho to status line kya kahegi, yeh pehle guess karo.

```output
Waiting for deployment "demo-web" rollout to finish: 1 out of 3 new replicas have been updated...
```

Ek naya replica update hua, teen nahi. Rollout finished nahi likha. Purane pods ab bhi hain. Readiness pass hone pe agli line success ho sakti hai.

Undo pichhli revision maangta hai.

```output
deployment.apps/demo-web rolled back
```

Yeh message rollback shuru hone ka hai. Naya rollout phir status se dekho. History ka revision number sample hai, company ki release list nahi.

Khud try karo. `maxSurge: 0` aur `maxUnavailable: 0` progress kyun rokte hain?

:::answer
Surge `0` extra pod nahi banne deta. Unavailable `0` purana pod nahi hatne deta. Dono ek saath hon to controller na naya la sakta hai na purana hata sakta hai. Kam se kam ek bound `1` ya koi percent hona chahiye. Sample dono `1` rakhta hai.
:::

## Common mistakes

- Dono bounds `0` kar dena. Rollout aage nahi badhta, kyunki na surge hai na unavailable.
- Readiness fail ko success samajhna. Status waiting rehta hai aur purane pods traffic lete rehte hain.
- `rollout undo` ko turant purani pods ka wapas chipakna samajhna. Undo khud ek rollout hai.
- Chhote node pe `maxSurge` itna rakhna ki naye pods Pending reh jayein. Jagah na ho to progress rukti hai.
- Stateless API pe Recreate laga dena. Beech mein zero pods aur downtime hota hai.

## Summary

- **Bounds.** `maxSurge` extra pods ki chadar hai. `maxUnavailable` ek saath gayab pods ki chadar hai. Dono `0` progress rokte hain.
- **Ready.** Naya pod Ready ho tabhi aage badho. Readiness fail pe purane pods traffic rakhte hain.
- **Status.** `rollout status` tab tak wait karta hai jab tak update poora na ho. `2/3` khatam nahi hai.
- **Undo.** History revision dikhati hai. Undo purana template wapas rollout karta hai.
- **Recreate.** Saare purane pehle hatte hain. Downtime hota hai. Do versions saath na chal sakein tab use karo.

Agle chapter mein Helm Basics chart, release, aur values se yahi objects repeat karega.

## Practice

1. `replicas: 3`, surge `1`, unavailable `1`. Total pods `4` kyun dikh sakte hain, aur yeh bug kyun nahi?

:::answer
`maxSurge: 1` desired `3` se ek upar allow karta hai. Naya pod start hota hai, total `4`, phir Ready hone pe ek purana hat ta hai. Yeh bound ke andar hai. Unavailable `1` ulta raasta hai: pehle ek purana hatao, total `2`. Controller in dono deewaron ke beech rehta hai.
:::

2. Nayi image ka pod Running hai lekin Ready nahi. Purane pods traffic kyun lete rehte hain?

:::answer
Rolling update agla step tab leta hai jab naya pod Ready ho. Readiness fail pe rollout atakta hai. Purane pods endpoints mein rehte hain. `rollout status` waiting dikhata hai. Image theek karo ya probe theek karo. Undo se purana template wapas la sakte ho, woh bhi ek rollout hai.
:::

## Interview Q&A

:::qa
`maxSurge` aur `maxUnavailable` kya kehte hain?
---
`maxSurge` batata hai desired count se kitne extra pods ban sakte hain. `replicas: 3` aur surge `1` total `4` tak ja sakta hai. `maxUnavailable` batata hai kitne pods ek saath gayab ho sakte hain, total `2` tak. Dono `0` progress rokte hain. Percent bhi chalega. Sample integers rakhta hai. Chhote node pe surge Pending bana sakta hai.
:::

:::qa
Readiness fail pe rollout safe kyun rehta hai?
---
Controller naya pod Ready hone ke baad hi aage badhta hai. Readiness pass na ho to rollout atak jaata hai. Purane pods Service endpoints mein rehte hain aur traffic lete hain. Galat image poori tarah replace nahi hoti. `rollout status` waiting dikhata hai. Ise success mat padho. Probe ya image theek karo, ya undo karo.
:::

:::qa
`rollout undo` kya karta hai?
---
History revision numbers dikhati hai. Undo pichhli revision ka template wapas le aata hai. Yeh purani pods ko turant chipkaata nahi. Yeh naya rollout hai: purana ReplicaSet scale up, naya scale down, surge aur unavailable ke bounds mein. Galat revision bug bhi wapas la sakti hai. History padh kar command chalao. kubectl is chapter mein live nahi chal raha.
:::

:::qa
RollingUpdate aur Recreate mein kab kaun?
---
RollingUpdate default hai. Naye pods Ready hone tak purane traffic rakhte hain. Recreate pehle saare purane hata deta hai, phir naye start karta hai, isliye downtime hota hai. Recreate tab lo jab do versions ek saath nahi chal sakte. Stateless API pe RollingUpdate rakho. Sample `maxUnavailable: 1` aur `maxSurge: 1` hai, company ki release speed nahi.
:::
