---
title: "Helm Basics"
slug: helm-basics
section: kubernetes
description: "Helm chart templates aur default values ka package hai. Release us chart ka ek installed naam hai."
tags: ["kubernetes", "helm", "values"]
code: none
template: concept
---

## Why it matters

Wahi Deployment aur Service teen environments mein copy karoge to har file ka tag aur count alag se edit hoga. Helm ek chart mein templates rakhta hai aur values se unhe bharta hai. Bina is farq ke aap release ka naam aur chart ka version mix kar doge. Interviewer chart, release, aur upgrade poochta hai. Asli job mein `helm template` pehle local text dikhata hai, cluster ke bina, aur aap rendered YAML padh kar apply sochte ho.

## Definition

Helm Kubernetes objects generate karne ka package tool hai. Chart templates aur default values ka bundle hai. English mein us bundle ko chart kehte hain. Release us chart ka ek installed naam hai, jaise `demo`. Same chart ki do releases alag values ke saath ho sakti hain. Helm Kubernetes ki jagah nahi hai. Yeh YAML banata hai. Cluster phir bhi Deployment aur Service hi chalata hai.

Chhota example: `helm install demo ./demo-web` release `demo` banata hai. `replicaCount: 2` values se aata hai. Yeh sample chart hai. Yeh kisi company ka private chart nahi hai.

## How it works

### Chart ke hisse

`Chart.yaml` naam aur version rakhta hai. `version` chart ka version hai. `appVersion` app ka tag note hai, Helm usse image apne aap nahi badalta jab tak template use na padhe. `templates/` folder mein Deployment aur Service hote hain, placeholders ke saath. `values.yaml` un placeholders ko default se bharta hai. Render se pehle template hamesha valid YAML nahi hota. Is site ka parser seedha YAML maangta hai, isliye sample `values.yaml` hai, poora `{{ }}` template nahi.

`helm template ./demo-web` local render karta hai. Cluster ki zaroorat nahi. Output text hai. Use aankhon se padho: naam, image tag, replica count, Service port. Galat indent yahin dikhta hai, apply se pehle. `helm install` pehli baar objects banata hai. Doosri baar same release naam error de sakta hai, kyunki release pehle se hai.

### Release aur values

Release ka naam objects ke naam mein aksar aa jaata hai, taaki do installs ek doosre ko overwrite na karen. `demo` aur `demo-test` do releases hain, ek hi chart se. Unki values alag ho sakti hain: ek pe `replicaCount: 2`, doosre pe `1`. Namespace bhi alag ho sakta hai. Sample namespace `default` hai. Company ka namespace invent mat karo.

`-f values-dev.yaml` default values ko override karti hai. Jo key file mein hai woh jeetti hai. Jo key nahi hai, chart ka default rehta hai. Command line pe `--set image.tag=1.27` bhi override hai. `--set` chhoti change ke liye hai. Badi file `-f` se rakho, taaki git mein diff dikhe. Secret values file mein `demo` se zyada mat rakho. Asli token chart mein commit mat karo.

### Upgrade, rollback, aur public charts

`helm upgrade demo ./demo-web` usi release ko naye values ya naye templates se update karta hai. `helm upgrade --install demo ./demo-web` dono kaam karta hai: release na ho to install, ho to upgrade. Roz ki command yahi rakho, taaki pehli aur doosri baar alag na sochna pade. Upgrade cluster ke objects badalta hai. `helm template` sirf text dikhata hai.

`helm rollback demo 1` revision `1` pe wapas le jaata hai. Helm ki revision Deployment ki rollout revision se alag list hai. Rollback bhi objects ko purani rendered YAML pe le jaata hai. History padh kar number choose karo. Galat revision purana bug wapas la sakti hai.

Public chart review ke bina install mat karo. Templates padho, values ke defaults padho, phir `helm template` ka output padho. Chart Kubernetes ko replace nahi karta. Cluster permissions wahi hain. Galat chart cluster-wide objects bana sakta hai. Sample local folder `./demo-web` hai, internet ka chart nahi.

Values ki teen layers hain. Chart folder ka naam release ka naam nahi hota. Release naam command mein likhte ho. Chart ki `values.yaml` sabse neeche hai. `-f` uske upar jeetta hai. `--set` sabse upar hai. Isliye `--set` sirf chhoti emergency hai aur jo rehne wali ho woh file mein likho. `helm status demo` revision aur notes dikhata hai. `helm list` saari releases dikhata hai. Dono cluster se baat karte hain. Is sample mein helm nahi chal raha.

| | Chart | Release |
| --- | --- | --- |
| Kya hai | Templates aur default values ka package | Us chart ka ek installed naam |
| Syntax | `Chart.yaml`, `values.yaml`, `templates/` | `helm install demo ./demo-web` |
| Kab use karo | Ek app ko kai jagah repeat karna | Har environment ka apna naam |
| Speed ya memory | Render local text hai | Upgrade live objects badalta hai |
| Common pitfall | Template render se pehle valid YAML nahi | Same release naam doosri install pe error |

Ek chart rakho aur kai releases, kyunki template ek baar likhte ho aur values har jagah ka count aur tag badalti hain.

## Example

`Chart.yaml` naam aur version rakhta hai. `values.yaml` count, image, aur port rakhta hai. Dono seedhe YAML hain. Template ki `{{ }}` line text hai, parser ke liye YAML nahi. helm yahan nahi chal raha. Ise kisi company ke cluster pe install mat karna.

```yaml Chart.yaml
apiVersion: v2
name: demo-web
description: Sample chart for one web Deployment
type: application
version: 0.1.0
appVersion: "1.27"
```

```yaml values.yaml
replicaCount: 2
image:
  repository: nginx
  tag: "1.27"
service:
  port: 80
```

Template mein count aise likha hota hai. Yeh fence render se pehle valid YAML nahi hai.

```text
replicas: {{ .Values.replicaCount }}
```

Render ke baad number values se aata hai. Neeche ka text example output hai, live cluster nahi.

```output
replicas: 2
image: nginx:1.27
servicePort: 80
```

`2`, `nginx:1.27`, aur `80` values ki keys hain. Release list aisi dikhti hai. Neeche ka text bhi example output hai. helm yahan nahi chal raha.

```output
NAME  NAMESPACE  REVISION  STATUS    CHART
demo  default    1         deployed  demo-web-0.1.0
```

`demo` release hai. `demo-web-0.1.0` chart naam aur chart version hai. REVISION `1` pehli install hai. Yeh kisi company ki release list nahi hai.

Khud try karo. `helm install demo` doosri baar error kyun de sakta hai, aur `upgrade --install` kyun nahi?

:::answer
Install naya release maangta hai. Naam `demo` pehle se ho to command fail karti hai. `helm upgrade --install` release na ho to install karta hai aur ho to upgrade. Roz yahi command rakho. Do environments ke liye do release naam rakho, ek naam do baar install mat karo.
:::

## Common mistakes

- `{{ }}` template ko seedha `kubectl apply` kar dena. Render se pehle woh hamesha valid YAML nahi hota.
- Same release naam doosri baar `install` karna. Error aata hai. Upgrade usi naam pe hota hai.
- Chart version aur app image tag ko ek samajhna. `version` chart ki hai. `appVersion` note hai, jab tak template use na kare.
- Asli token `values.yaml` mein commit kar dena. Sample mein sirf image aur count hain.
- Public chart bina `helm template` padhe install karna. Output mein extra objects ho sakte hain.

## Summary

- **Chart.** Templates aur default values ka package hai. `Chart.yaml` naam aur version rakhta hai.
- **Values.** `values.yaml` aur `-f` defaults ko override karte hain. `--set` chhoti change hai.
- **Release.** Ek installed naam hai, jaise `demo`. Same chart ki doosri release alag naam se hoti hai.
- **Render.** `helm template` cluster ke bina text dikhata hai. Apply se pehle output padho.
- **Upgrade.** `upgrade --install` na ho to banata hai, ho to update karta hai. Rollback purani revision pe jaata hai.

Agle chapter mein kubectl Debugging events, previous logs, port-forward, aur RBAC se pod ka reason dhundhega.

## Practice

1. `replicaCount` values mein `2` hai aur template `{{ .Values.replicaCount }}` dikhata hai. Render se pehle apply kyun mat karte?

:::answer
Woh line tab tak valid YAML nahi jab tak Helm values bhar na de. `helm template` local text banata hai, cluster ke bina. Output mein `replicas: 2` dikhe tab file ka matlab saaf hai. Seedha template apply parser ya API pe fail hota hai. Pehle rendered text padho.
:::

2. Do environments same chart se kaise chalte hain bina ek doosre ko overwrite kiye?

:::answer
Do release naam rakho, jaise `demo` aur `demo-test`. Har release apni values file se count aur image tag leti hai. Objects ke naam mein release ka naam aata hai, isliye woh alag rehte hain. Same naam doosri `install` error deti hai. Us naam pe `upgrade` hota hai.
:::

## Interview Q&A

:::qa
Chart aur release mein kya farq hai?
---
Chart templates aur default values ka package hai. `Chart.yaml`, `values.yaml`, aur `templates/` uske hisse hain. Release us chart ka ek installed naam hai, jaise `demo`. Same chart ki do releases alag values ke saath ho sakti hain. Helm Kubernetes ki jagah nahi hai. Yeh YAML generate karta hai. Cluster Deployment aur Service hi chalata hai.
:::

:::qa
`helm template` aur `helm upgrade` mein kya farq hai?
---
`helm template` local text dikhata hai aur cluster ko touch nahi karta. Galat indent aur galat image yahin dikhte hain. `helm upgrade` usi release ke live objects badalta hai. `upgrade --install` release na ho to pehle banata hai. Install doosri baar same naam pe error de sakta hai. Roz ki command upgrade --install rakho, render padh kar.
:::

:::qa
`version` aur `appVersion` ek kyun nahi hain?
---
`version` chart ka version hai, jaise `0.1.0`. `appVersion` app ka note hai, jaise `1.27`. Helm image tab badalta hai jab template `appVersion` ya values ki `image.tag` padhe. Sirf `appVersion` badalne se container nahi badalta. Values mein tag pin rakho. Chart version templates ke change ke liye badhao.
:::

:::qa
Values mein Secret kyun nahi rakhte?
---
Values file git mein jaati hai aur `helm template` output mein value plain dikhti hai. Sample mein sirf `replicaCount`, image, aur port hain. Asli token wahan commit mat karo. `demo` se zyada sensitive value is chapter mein nahi hai. Public chart bhi pehle template aur values padh kar install karo. Extra cluster-wide objects us output mein dikh jaate hain.
:::
