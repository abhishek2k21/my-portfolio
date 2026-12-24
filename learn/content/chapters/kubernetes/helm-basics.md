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

Agar aap wahi Deployment aur Service teen environments mein copy karoge, to har file mein image tag aur replica count alag se edit karna padega. Helm templates ko ek chart mein rakhta hai aur values file se unhe bhar deta hai. Is farq ko na samajhne par aap release ka naam aur chart ka version aapas mein mix kar doge. Interviewer aksar chart, release, aur `helm upgrade` ke baare mein poochta hai. Asli job mein aap pehle bina cluster ke `helm template` chala kar local text dekhte ho aur rendered YAML padhne ke baad hi apply karte ho.

## Definition

**Helm** ek package manager hai jo reusable templates se Kubernetes manifests generate karta hai. **Chart** un templates aur default values ka bundle hai, jabki **release** us chart ka ek installed instance hai (jaise `demo`), jisse ek hi chart ki do releases alag-alag values ke saath chal sakti hain. Helm Kubernetes ki jagah nahi leta—woh sirf YAML banata hai, aur cluster ab bhi normal Deployment aur Service hi chalata hai.

Ek chhota example dekho: `helm install demo ./demo-web` chalane par `demo` naam ki release banti hai jisme `replicaCount: 2` values file se aata hai. Yeh sirf ek sample chart hai, kisi company ka private chart nahi.

## How it works

### Chart ke hisse

Ek chart folder mein `Chart.yaml` (jisme chart ka naam aur `version` hota hai), `values.yaml` (default values), aur `templates/` folder (placeholders ke saath Deployment aur Service) hote hain. `Chart.yaml` mein `appVersion` sirf app version ki ek jankari hai—Helm isse container image nahi badalta jab tak koi template ise explicitly na padhe. Render hone se pehle `{{ }}` placeholders wale templates valid YAML nahi hote, isliye hamare sample mein seedha `values.yaml` dikhaya gaya hai.

`helm template ./demo-web` bina kisi cluster ke locally YAML render karke text dikhata hai, jahan aap naam, image tag, replica count, aur Service port check karke galat indentation apply se pehle hi pakad sakte ho. `helm install` pehli baar objects banata hai, lekin doosri baar wahi release naam dene par error aata hai kyunki release pehle se maujood hoti hai.

### Release aur values

Helm aksar generated objects ke naam mein release ka naam jod deta hai taaki do installs ek-doosre ko overwrite na karein. Is tarah `demo` aur `demo-test` ek hi chart ki do alag releases ho sakti hain—ek mein `replicaCount: 2` aur doosri mein `1`, aur chaho to alag namespaces mein bhi (sample mein `default` hai).

`-f values-dev.yaml` dene par default values override ho jaati hain: jo key is file mein hai woh jeetti hai, aur jo missing hai usme `values.yaml` ka default rehta hai. Chhote badlav ke liye command line pe `--set image.tag=1.27` bhi chal jaata hai, lekin permanent changes `-f` files mein rakho taaki git mein diff dikhe. Values file mein kabhi asli tokens commit mat karo.

### Upgrade, rollback, aur public charts

`helm upgrade demo ./demo-web` maujooda release ko nayi values ya template changes se update karta hai, jabki `helm upgrade --install demo ./demo-web` release na hone par install aur hone par upgrade dono kar deta hai—roz ke kaam mein yahi command sabse sahi hai. `helm template` sirf text dikhata hai, jabki `upgrade` cluster mein live objects badalta hai.

Kuch tootne par `helm rollback demo 1` release ko revision `1` par wapas le jaata hai. Helm ki revision list Deployment ke rollout history se alag hoti hai aur yeh purane rendered YAML ko wapas apply karti hai, isliye rollback se pehle history zaroor padho taaki koi purana bug wapas na aa jaaye.

Kisi bhi public chart ko bina review kiye install mat karo—pehle uske templates, default values, aur `helm template` output padho kyunki chart aapki cluster permissions ke saath cluster-wide objects bhi bana sakta hai. Values mein teen layers hoti hain: sabse neeche chart ki `values.yaml`, uske upar `-f`, aur sabse upar `--set` jeetta hai. `helm status demo` aur `helm list` cluster se baat karte hain (`helm` is sample mein live nahi chal raha).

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

Render ke baad number values se aata hai.

```output
replicas: 2
image: nginx:1.27
servicePort: 80
```

`2`, `nginx:1.27`, aur `80` values ki keys hain. Release list aisi dikhti hai.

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
