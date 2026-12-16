---
title: "Horizontal Pod Autoscaler"
slug: hpa
section: kubernetes
description: "HPA replica count metric se badalta hai. CPU percent request ke against hota hai, limit ke against nahi."
tags: ["kubernetes", "hpa", "autoscaling"]
code: none
template: concept
---

## Why it matters

Fixed `replicas` shaam ko kam pad sakta hai aur raat ko pods khaali chhod sakta hai. Horizontal Pod Autoscaler count ko metric se badalta hai. Bina request ke CPU percent ka base hi nahi banta, aur HPA compute nahi kar paata. Interviewer request versus limit poochta hai. Asli job mein metrics-server ke bina TARGETS unknown rehte hain, aur min aur max file ke bounds hain, kisi company ki traffic capacity nahi.

## Definition

Horizontal Pod Autoscaler Deployment ke replica count ko metric ke hisaab se badalta hai. English short naam HPA hai. CPU utilization us percent ko kehte hain jitna pod apni CPU request use kar raha hai. Limit is percent ka base nahi hai. Request missing ho to percent calculate nahi hota. `minReplicas` aur `maxReplicas` neeche aur upar ki deewar hain.

Chhota example: request `100m`, `averageUtilization: 70`. `100m` ka matlab `0.1` CPU hai, isliye `70` percent lagbhag `70m` hai. min `2` aur max `6` sample numbers hain. Yeh kisi company ka capacity plan nahi hai.

## How it works

### Percent request se banta hai

Pod template mein `resources.requests.cpu: 100m` likho. HPA average use ko is request se compare karta hai. Average `70m` ke aas paas ho to desired replicas usi ke aas paas rehte hain. Use `140m` ho to HPA count badhata hai, taaki average wapas target ke paas aaye. Limit `500m` ho to bhi percent request se hai. Log limit ko base maan lete hain aur galat target nikalte hain. Interview mein yahi sentence bolo: CPU percent request ka hai, limit ka nahi.

Bina request ke HPA CPU metric skip karta hai. Deployment pehle request ke bina chal sakta tha. Autoscaling chahiye to request zaroori hai. Request scheduler ko bhi fit batati hai. Bahut badi request chhote node pe Pending pods banati hai, aur HPA naya pod chahe kar bhi schedule nahi kara pata. Chhoti request percent ko jhootha bada dikhati hai, kyunki thoda sa use bhi `100` percent ke paas pahunch jaata hai.

### min, max, aur metrics-server

`minReplicas: 2` aur `maxReplicas: 6` bounds hain. HPA inke bahar nahi jaata. min `0` sirf tab jab koi metric ho jo zero pods pe bhi signal de. Sirf CPU pe measure karne ke liye kam se kam ek pod chahiye. Sample min `2` rakhta hai taaki ek pod ki death pe doosra bacha rahe. Yeh availability ka chhota sample hai, company SLO nahi.

Metric laane ke liye metrics-server, ya koi metrics source, chahiye. Bina uske status mein failed to get cpu utilization aata hai. `kubectl get hpa` TARGETS mein `<unknown>` dikhta hai. Unknown ka matlab HPA ne number nahi dekha, pods theek hain yeh nahi. Pehle metrics-server check karo, phir request. Cluster is sample mein nahi chal raha. Output example hai.

`scaleTargetRef` batata hai kaun sa Deployment scale hoga. `apiVersion: apps/v1`, `kind: Deployment`, `name: demo-web`. Galat naam pe HPA kisi aur object ko dhundhta hai aur count nahi badalta. HPA khud pods nahi banata. Woh Deployment ka `replicas` likhta hai, aur Deployment ka controller pods banata hai.

### Upar jaldi, neeche dheere

Scale up jaldi hota hai taaki load pe pods jud jayein. Scale down dheere hota hai taaki count idhar udhar flap na kare. `behavior` block in delays ko set karta hai. Sample default chhodta hai. Default ka matlab har cluster version pe same seconds nahi. Interview mein itna kaafi hai: up fast, down slow, flap rokne ke liye.

File mein `replicas: 2` likha ho aur HPA use `4` kar de, to agli `kubectl apply` file ka `2` wapas le sakti hai. Source of truth clear rakho. Autoscale on ho to file ko HPA se ladne mat do. Rolling update agle chapter mein image badlega. Yahan sirf count hai. Do versions ka traffic split is file ka topic nahi.

HPA pods ka average leta hai. Ek pod `100` percent pe ho aur doosra `40` pe, to average `70` ke paas reh sakta hai. Ek noisy pod tab tak poora Deployment double nahi karta jab tak average target ke upar na rahe. Metric thodi der ki hoti hai, ek second ka spike nahi. Sample `behavior` default chhodta hai, isliye scale down turant nahi hota. Yeh company ka traffic graph nahi hai.

| | CPU request | CPU limit |
| --- | --- | --- |
| Kya hai | Percent ka base, scheduler ki booking | Container ki ceiling |
| Syntax | `resources.requests.cpu` | `resources.limits.cpu` |
| Kab use karo | HPA CPU use kare to hamesha | Noisy pod ko cap karna ho |
| Speed ya memory | `100m` ka `70%` lagbhag `70m` | Limit ke paas throttle, percent is se nahi |
| Common pitfall | Request na ho to HPA compute nahi karta | `70%` ko limit ka hissa samajhna |

CPU autoscale pe request set karo aur `averageUtilization` usi request pe rakho, kyunki limit sirf ceiling hai aur percent us se nahi banta.

## Example

Deployment request `100m` aur limit `500m` rakhta hai. HPA `70` percent target, min `2`, max `6` rakhta hai. Numbers sample hain. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

```yaml hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: demo-web
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: demo-web
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

Metrics na hon to TARGETS kya dikhayega, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME       REFERENCE             TARGETS         MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   <unknown>/70%   2         6         2
```

`<unknown>` ka matlab CPU number nahi mila. `70%` target file ka hai. REPLICAS `2` min pe pada hai. Yeh company ka live load nahi hai.

Jab metric mile aur use request ke barabar ho, line aisi dikhti hai. Neeche ka text bhi example output hai. kubectl yahan nahi chal raha.

```output
NAME       REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   70%/70%   2         6         2
```

`70%/70%` ka matlab current average target ke barabar hai. Count badhega jab current percent target se upar rahe, max `6` tak. Limit `500m` is column ko nahi badalti.

Khud try karo. Request `100m` na ho to `70` percent ka matlab kyun toot jaata hai?

:::answer
Percent ka base request hai. `100m` ka `70` percent lagbhag `70m` hai. Request missing ho to base nahi banta aur HPA CPU metric compute nahi karta. Limit `500m` base nahi hai. Pehle request likho, phir target.
:::

## Common mistakes

- CPU percent ko limit se nikalna. `500m` ki `70` percent galat base hai. Base request hai.
- Request likhe bina HPA laga dena. TARGETS unknown rehte hain, ya CPU metric skip ho jaata hai.
- metrics-server ke bina unknown ko app ki galti samajhna. Metric source pehle check karo.
- min `0` sirf CPU pe rakh dena. Measure karne ke liye kam se kam ek pod chahiye.
- File ka `replicas` HPA ke number ko agli apply pe mita dena. Dono ko ek count ka malik mat banao.

## Summary

- **HPA.** Yeh Deployment ka replica count metric se badalta hai. Pods Deployment banata hai, HPA nahi.
- **Request.** CPU percent request ka hissa hai. `100m` ka `70` percent lagbhag `70m` hai.
- **Limit.** Limit ceiling hai. Percent is se calculate nahi hota. Throttle alag baat hai.
- **Bounds.** min aur max deewar hain. Sample `2` aur `6` capacity plan nahi hai.
- **Metrics.** Bina metrics-server ke TARGETS `<unknown>` rehte hain. Pehle source, phir request.

Agle chapter mein Rolling Updates naye pods tab laayega jab woh Ready hon.

## Practice

1. Request `100m` hai, limit `500m` hai, aur CPU use `70m` hai. HPA isko lagbhag kitne percent dekhega?

:::answer
Percent request se banta hai. `70m` divided by `100m` lagbhag `70` percent hai. Limit `500m` is hisaab mein nahi aati. `70m` ko `500m` se divide karke `14` percent nikalna galat base hai. Target `70` ho to count is sample point pe stable reh sakta hai.
:::

2. `get hpa` mein TARGETS `<unknown>/70%` ho to pehle kya check karoge?

:::answer
Pehle metrics-server ya metrics source dekho. Unknown ka matlab number aaya hi nahi. Phir pod pe CPU request hai ya nahi. Request na ho to percent compute nahi hota. Deployment ka naam `scaleTargetRef` se match kare yeh bhi dekho. Unknown ko traffic zero mat padho.
:::

## Interview Q&A

:::qa
HPA CPU percent kis number se nikalta hai?
---
Percent CPU request ka hissa hai, limit ka nahi. Request `100m` aur target `70` ka matlab lagbhag `70m` average use hai. Limit `500m` ceiling hai. Use uske paas throttle ho sakta hai, lekin percent wahi request se banta hai. Request missing ho to HPA CPU metric compute nahi kar paata. Interview mein yahi farq bolo.
:::

:::qa
min aur max kya rokte hain?
---
`minReplicas` count ko neeche nahi girne deta. `maxReplicas` upar nahi jaane deta. Sample `2` aur `6` hai, kisi company ki capacity nahi. Sirf CPU metric ho to min `0` mat rakho, kyunki measure karne ke liye kam se kam ek pod chahiye. min `2` ek death pe doosra pod chhodta hai. HPA in bounds ke bahar Deployment ko nahi likhta.
:::

:::qa
TARGETS unknown kyun dikhta hai?
---
HPA ko CPU number chahiye. metrics-server ya koi metrics source na ho to status mein failed to get cpu utilization aata hai aur TARGETS `<unknown>` rehta hai. Unknown ka matlab pods theek hain yeh nahi. Pehle metric source check karo, phir request. `scaleTargetRef` ka naam galat ho to HPA sahi Deployment ko dhundhta hi nahi.
:::

:::qa
HPA aur file ka `replicas` kyun ladte hain?
---
HPA Deployment ka replica field likhta hai. File mein `replicas: 2` ho aur HPA `4` kar de, to agli `apply` file ko desired state maan kar `2` wapas le sakti hai. Autoscale on ho to file aur HPA ko ek hi count ka malik mat banao. HPA pods khud nahi banata. Deployment ka controller pods banata hai.
:::
