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

Image tag badalte hi saare purane pods ek saath maar doge to beech mein zero pods bachenge. Rolling update naye pods laata hai aur purane tab hataata hai jab naye Ready hon. Bina in bounds ke aap ya to downtime lete ho, ya node pe itne extra pods rakhte ho ki schedule Pending ho jaaye. Interviewer `maxSurge`, `maxUnavailable`, aur undo poochta hai. Asli job mein readiness fail pe rollout rukta hai aur purane pods traffic lete rehte hain.

## Definition

Rolling update naye template ke pods dheere laata hai aur purane hataata hai. English mein is strategy ko RollingUpdate kehte hain. `maxSurge` kitne extra pods desired count se upar ban sakte hain. `maxUnavailable` kitne pods ek saath gayab ho sakte hain. Naya pod Ready hone ke baad hi controller aage badhta hai. Ready na ho to rollout atak jaata hai. Purane pods tab bhi kaam karte hain.

Chhota example: `replicas: 3`, `maxUnavailable: 1`, `maxSurge: 1`. Total `4` tak ja sakta hai, ya `2` tak gir sakta hai. Yeh company ki release speed nahi hai. Yeh file ke numbers hain.

## How it works

### Surge aur unavailable

`replicas: 3` hai. `maxSurge: 1` ek extra naya pod allow karta hai, total `4`. Woh Ready ho to ek purana hat ta hai, total wapas `3`. `maxUnavailable: 1` ek purana pehle hatane deta hai, total `2`, phir naya aata hai. Controller in bounds ke andar rehta hai. Dono `0` nahi ho sakte, warna na extra pod banega na purana hatega, aur progress ruk jayegi.

Percent bhi likh sakte ho, jaise `25%`. Sample integers rakhta hai taaki hisaab seedha ho. Chhote cluster pe surge ke liye node pe jagah na ho to naya pod Pending rehta hai. Rollout bhi atak jaata hai. `describe` event mein cpu ya memory fit nahi hui, yeh dikhta hai. Image pull fail ho to naya pod Ready kabhi nahi hota.

### Readiness gate

Naya pod tabhi aage badhne deta hai jab Ready ho. Readiness probe fail karti rahe to rollout rukta hai. Purane pods endpoints mein rehte hain aur traffic lete hain. Yeh safety hai. Galat image poori tarah live nahi hoti. `kubectl rollout status deployment demo-web` tab tak wait karta hai jab tak available count poora na ho. Status line mein kitne new replicas update hue, yeh dikhta hai.

`progressDeadlineSeconds` itni der mein progress na ho to Deployment progress fail mark karti hai. Sample ise chhodta hai. Default seconds version pe depend karte hain. Atka rollout success nahi hai. `READY 2/3` dekh kar assume mat karo release khatam ho gayi. Naye pods ka template hash alag hota hai. `kubectl get rs` do ReplicaSets dikha sakta hai: purana aur naya.

### History aur undo

`kubectl rollout history deployment demo-web` revision numbers dikhati hai. Har template change ek revision hai. `kubectl rollout undo deployment demo-web` pichhli revision pe wapas le jaata hai. Undo bhi ek naya rollout hai. Woh purani pods ko magic se wapas nahi chipkata. Woh purana template scale up karta hai aur naya scale down, wahi surge aur unavailable ke bounds mein.

Image tag change se naya ReplicaSet banta hai. `nginx:1.27` se `nginx:1.28` sample change hai, kisi company ka release nahi. Pause se beech mein ruk sakte ho. Sample pause nahi karta. Pehle status aur undo seekho. Galat revision pe undo karne se purani image wapas aati hai, jo bug bhi wapas la sakti hai. History padh kar undo karo.

### Recreate

`strategy.type: Recreate` pehle saare purane pods hata deti hai, phir naye start karti hai. Beech mein count zero ho sakta hai. Downtime hota hai. Yeh tab use karo jab do versions ek saath nahi chal sakte, jaise ek aisa process jo do copy allow nahi karta. Roz ke stateless API ke liye RollingUpdate rakho. Sample wahi hai.

Naya pod Pending ho to uski surge jagah pakdi hui hai, aur purane Ready pods tab tak rehte hain jab tak unavailable ek ko jaane de. Beech mein haath se pod delete mat karo. Extra delete available count ko bound se neeche le ja sakta hai. `rollout status` ko khatam hone do, ya undo karo.

kubectl is sample mein nahi chal raha. Neeche ka output example hai. Company cluster pe yeh file apply mat karna.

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

Naya pod Ready na ho to status line kya kahegi, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
Waiting for deployment "demo-web" rollout to finish: 1 out of 3 new replicas have been updated...
```

Ek naya replica update hua, teen nahi. Rollout finished nahi likha. Purane pods ab bhi hain. Readiness pass hone pe agli line success ho sakti hai.

Undo pichhli revision maangta hai. Neeche ka text example output hai. kubectl yahan nahi chal raha.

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
