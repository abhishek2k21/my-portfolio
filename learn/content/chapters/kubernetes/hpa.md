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

Fixed `replicas` shaam ke traffic peak pe kam pad sakta hai aur raat ko pods khaali chhod sakta hai. Horizontal Pod Autoscaler kisi metric ke hisaab se replica count khud badalta hai. Bina CPU request ke CPU percent ka base hi nahi banta, isliye HPA use compute nahi kar paata. Interviewer aksar request aur limit ka farq poochta hai. Asli job mein `metrics-server` na hone par `TARGETS` `<unknown>` dikhta hai, aur `minReplicas` aur `maxReplicas` file ke guardrails hain, kisi company ka capacity plan nahi.

## Definition

**Horizontal Pod Autoscaler** (**HPA**) Deployment ke replica count ko kisi metric ke hisaab se upar ya neeche karta hai. CPU utilization ka matlab hai ki pod apni CPU **request** ka kitna percent use kar raha hai—limit is percent ka base nahi hoti, aur agar request missing ho to percent calculate nahi hota. `minReplicas` aur `maxReplicas` neeche aur upar ki limits set karte hain.

Ek chhota example dekho: `100m` (`0.1` CPU) ki request aur `averageUtilization: 70` ka matlab hai lagbhag `70m` target per pod, jisme `minReplicas: 2` aur `maxReplicas: 6` bounds hain. Yeh sirf sample numbers hain, kisi company ka capacity plan nahi.

## How it works

### Percent request se banta hai

Pod template mein `resources.requests.cpu: 100m` likho taaki HPA average CPU usage ko usse compare kar sake. Jab average usage `70m` ke aas-paas hota hai to replica count steady rehta hai, aur jab usage `140m` tak jaata hai to HPA replicas badhata hai taaki average wapas target ke paas aa sake. Bhale hi aapne `limits.cpu: 500m` rakha ho, percent hamesha request se hi nikalta hai—interview mein yeh baat saaf bolo ki CPU percent request ka hota hai, limit ka nahi.

Bina CPU request ke HPA CPU metric ko skip kar deta hai, bhale hi aapka Deployment pehle bina request ke chal raha ho. Request realistic rakho: bahut badi request chhote nodes pe pods ko `Pending` chhod sakti hai, jabki bahut chhoti request thode se usage ko bhi `100` percent ke paas dikha deti hai.

### min, max, aur metrics-server

`minReplicas: 2` aur `maxReplicas: 6` aise bounds hain jinke bahar HPA nahi jaata. `minReplicas: 0` sirf tab rakhte hain jab koi aisa metric ho jo zero pods pe bhi signal de sake, kyunki CPU measure karne ke liye kam se kam ek pod chalna zaroori hai. Sample mein min `2` rakha hai taaki ek pod marne par doosra available rahe.

Metrics dene ke liye cluster mein `metrics-server` (ya koi metrics source) hona zaroori hai. Bina uske status mein `failed to get cpu utilization` aata hai aur `kubectl get hpa` mein `TARGETS` `<unknown>` dikhta hai—iska matlab hai metric nahi mila, yeh nahi ki pods bilkul theek hain. Pehle `metrics-server` check karo, phir pod ki CPU request (`kubectl` is sample mein nahi chal raha, isliye output sirf ek example hai).

`scaleTargetRef` batata hai ki kaun sa Deployment scale hoga (`apiVersion: apps/v1`, `kind: Deployment`, `name: demo-web`). Naam galat hone par HPA object dhundh nahi paata aur count nahi badalta. Yaad rakho ki HPA khud pods nahi banata—woh sirf Deployment ka `replicas` field badalta hai, aur Deployment controller pods banata ya hatata hai.

### Upar jaldi, neeche dheere

Default roop se HPA scale up jaldi karta hai taaki load badhne par naye pods turant jud jayein, aur scale down dheere karta hai taaki count baar-baar upar-neeche flap na kare. Aap `behavior` block se yeh delays badal sakte ho, par sample cluster defaults chhodta hai. Interview ke liye itna yaad rakho: up fast, down slow, taaki flapping na ho.

Agar aapki YAML file mein `replicas: 2` likha hai aur HPA ne use `4` kar diya hai, to agli baar `kubectl apply` chalane par file wapas `2` set kar sakti hai. Isliye autoscale on hone par ownership saaf rakho taaki aapki file HPA se na lade.

HPA ek second ke spike ke bajay thodi der ke window mein sabhi pods ka average leta hai. Agar ek pod `100` percent pe ho aur doosra `40` pe, to average `70` ke aas-paas rehta hai—isliye ek akela noisy pod tab tak poora Deployment double nahi karta jab tak overall average target se upar na rahe. (Nayi image rollout karna agle chapter mein aayega; yahan hum sirf count scale kar rahe hain.)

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

Metrics na hon to TARGETS kya dikhayega, yeh pehle guess karo.

```output
NAME       REFERENCE             TARGETS         MINPODS   MAXPODS   REPLICAS
demo-web   Deployment/demo-web   <unknown>/70%   2         6         2
```

`<unknown>` ka matlab CPU number nahi mila. `70%` target file ka hai. REPLICAS `2` min pe pada hai. Yeh company ka live load nahi hai.

Jab metric mile aur use request ke barabar ho, line aisi dikhti hai.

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
