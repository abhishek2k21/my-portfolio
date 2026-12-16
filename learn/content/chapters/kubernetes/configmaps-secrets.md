---
title: "ConfigMaps and Secrets"
slug: configmaps-secrets
section: kubernetes
description: "ConfigMap plain config hai. Secret sensitive bytes hai. Base64 encryption nahi hai, sirf encoding hai."
tags: ["kubernetes", "configmap", "secret"]
code: none
template: concept
---

## Why it matters

Log level aur token image ke andar bake karoge to har change pe naya image chahiye. ConfigMap plain config image ke bahar rakhta hai. Secret sensitive bytes rakhta hai. Bina is farq ke aap token ko git mein plain text chhod doge, ya base64 ko chhupa hua password samajh loge. Interviewer env, volume, aur base64 poochta hai. Asli job mein config badalne ke baad aksar naya pod chahiye, kyunki env start pe set ho chuka hota hai.

## Definition

Config image ke bahar ka data hai jo pod env ya file ki tarah padhta hai. Plain keys ke liye English term ConfigMap hai. Sensitive bytes ke liye English term Secret hai. Dono ka idea ek hai: image mein value mat daalo. Farq sensitivity ka hai. Secret ki `data` field base64 mein hoti hai. Base64 encoding hai, encryption nahi. Jo Secret `get` kar sake, woh decode kar sakta hai.

Chhota example: ConfigMap mein `LOG_LEVEL` ki value `info`. Secret mein `TOKEN` ki value `demo`. `ZGVtbw==` usi shabd ka base64 hai. Yeh kisi company ka token nahi hai.

## How it works

### Keys pod tak kaise jaati hain

ConfigMap ka naam `app-config` hai. `data` ke neeche plain keys hain. Pod `envFrom` aur `configMapRef` se saari keys env bana leta hai. Ek key ke liye `valueFrom` aur `configMapKeyRef` kaafi hai. Naam exact hona chahiye. Key missing ho to pod start nahi hota. Status CreateContainerConfigError hota hai. `describe` event mein key not found likha hota hai.

`optional: true` missing key pe start hone deta hai. App ko khali value mil sakti hai, aur bug baad mein dikhta hai. Sample optional nahi rakhta. Zaroori config loudly fail honi chahiye. Secret ke liye `secretKeyRef` wahi pattern hai. Key `TOKEN` na ho to wahi CreateContainerConfigError aata hai.

### Env freeze, file baad mein badal sakti hai

Env var container start pe set hota hai. Baad mein ConfigMap ki value badlo to chal rahe process ka env apne aap nahi badalta. Process ko naya env tab milta hai jab naya container start ho. Isliye config change ke baad aksar rollout ya pod replace chahiye. Sirf object edit karke purana process purani value pe reh jaata hai.

Volume mount file ki tarah key dikhata hai. kubelet sync se file baad mein update ho sakti hai. App us file ko dubara padhe, yeh zaroori nahi. Jo app sirf start pe file padhta hai, use bhi naya pod chahiye. Jo app file watch karta hai, woh nayi value bina restart le sakta hai. Sample env use karta hai, taaki freeze saaf dikhe. Probe se restart agle chapter ka topic hai. Yahan restart isliye hai kyunki naya process nayi config padhe.

### Base64 chhupata nahi

`stringData` mein aap plain `TOKEN: demo` likhte ho. API use store karte waqt base64 bana kar `data` mein rakhti hai. `kubectl get secret app-token -o yaml` mein `stringData` nahi dikhta. `data.TOKEN` mein `ZGVtbw==` dikhta hai. Yeh surprise nahi, design hai. Decode karke wapas `demo` milta hai. Isliye base64 ko password ki tarah mat samajhna.

etcd encryption at rest ek cluster feature hai. Har cluster pe on nahi hota. Isliye Secret ko locked box mat samajhna. Asli control RBAC hai: jise `get` secret ki permission nahi, woh value nahi padh sakta. `describe` bhi data chhupa kar dikha sakta hai, lekin `get -o yaml` value laata hai. Logs aur chat mein woh yaml mat chipkao.

Git mein asli `data` ya `stringData` mat daalo. Sample ka `demo` isliye hai taaki shape dikhe. Production value ek alag secret store se aani chahiye, is chapter ke file se nahi. Company ka token yahan invent nahi karna. Namespace `default` sample hai.

Volume ka path aap dete ho, jaise `/etc/config`. Har key ek file banti hai, aur file ka naam key hota hai. Sample simple keys rakhta hai, slash wala nested path nahi. Env naam ka rule alag hai. `APP_MODE` theek hai. Hyphen wala naam env mein kabhi reject hota hai, file mount pe reh sakta hai. Badi file volume pe rakho. Chhoti flags env pe rakho. Dono ek saath chal sakte hain. Secret volume bhi file banata hai. File mode tight rakho taaki container user ke alawa koi na padhe. Default mode aksar `0644` hota hai. Sample mode nahi likhta.

| | ConfigMap | Secret |
| --- | --- | --- |
| Kya hai | Plain config keys, image ke bahar | Sensitive bytes, image ke bahar |
| Syntax | `data` mein plain text | `stringData` plain, store `data` base64 |
| Kab use karo | Log level, mode, non-secret URL | Token ya password |
| Speed ya memory | Env start pe freeze, file baad mein update ho sakti hai | Wahi mount, base64 extra CPU nahi bachata |
| Common pitfall | Env badlega, yeh expect karna | Base64 ko encryption samajhna |

Plain config ConfigMap mein rakho aur token Secret mein, kyunki base64 value chhupata nahi aur RBAC hi `get` rokta hai.

## Example

ConfigMap do plain keys rakhta hai. Secret `stringData` mein shabd `demo` rakhta hai. Dono sample hain. Asli token mat likhna. kubectl yahan nahi chal raha.

```yaml app-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: info
  APP_MODE: demo
```

```yaml app-token.yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-token
type: Opaque
stringData:
  TOKEN: demo
```

Pod in objects ko env se padhta hai. Missing key pe start rukega, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
Warning  Failed  CreateContainerConfigError  secret "app-token" not found
```

Secret object hi na ho to container start nahi hota. Key galat ho to message key not found hota hai. `optional: true` yeh warning chhupa deta hai. Sample use nahi karta.

`get -o yaml` plain `demo` nahi dikhata. Neeche ka text example output hai. kubectl yahan nahi chal raha.

```output
data:
  TOKEN: ZGVtbw==
```

`ZGVtbw==` shabd `demo` ka base64 hai. Jo yeh yaml padh sake, woh token padh sakta hai. Ise chat mein mat bhejna, sample hone ke baad bhi.

Khud try karo. ConfigMap edit ke baad purana pod purana `LOG_LEVEL` kyun dikhata hai?

:::answer
Env container start pe set hota hai. ConfigMap badalne se chal rahe process ka env nahi badalta. Naya pod ya naya rollout naya env deta hai. Volume file kubelet se update ho sakti hai, lekin app use dubara padhe tabhi. Sample env hai, isliye replace chahiye.
:::

## Common mistakes

- Token ConfigMap mein daal dena. ConfigMap plain text hai. Sensitive value Secret mein honi chahiye.
- `ZGVtbw==` ko encrypted samajhna. Yeh base64 hai. `get` karne wala decode kar leta hai.
- Asli token git ki `stringData` mein commit kar dena. Sample sirf shabd `demo` hai.
- Env badalne ki ummeed rakhna bina naye pod ke. Purana process purani value pe rehta hai.
- `optional: true` se missing key chhupa dena. App khali value ke saath start ho jaati hai.

## Summary

- **Bahar.** Config image mein nahi hoti. ConfigMap plain keys hain. Secret sensitive bytes hain.
- **Env.** `envFrom` saari keys deta hai. Ek key `valueFrom` se aati hai. Missing key start rok deti hai.
- **Freeze.** Env start pe set hota hai. Config badlo to naya container chahiye.
- **File.** Volume baad mein update ho sakta hai. App dubara padhe tabhi nayi value milti hai.
- **Base64.** Secret store encoding hai, encryption nahi. RBAC `get` rokta hai, base64 nahi.

Agle chapter mein Probes batayenge kab container restart hoga aur kab Service se hatega.

## Practice

1. `stringData` mein `demo` likha, `get -o yaml` mein `ZGVtbw==` kyun aata hai, aur yeh safe kyun nahi?

:::answer
API plain `stringData` ko base64 `data` mein store karti hai. `get -o yaml` stored form dikhata hai, `stringData` nahi. Decode se wapas `demo` milta hai. Jo Secret get kar sake, woh value padh sakta hai. Encryption at rest har cluster pe on nahi hoti. Permission ke bina get mat do, aur yaml chat mein mat daalo.
:::

2. CreateContainerConfigError kab aata hai, aur `optional: true` use kyun nahi chhupata?

:::answer
ConfigMap ya Secret missing ho, ya key ka naam galat ho, to container start nahi hota. Event mein not found likha hota hai. `optional: true` missing ko allow kar deta hai, isliye pod Running dikhta hai aur app khali env dekhti hai. Zaroori token pe optional mat lagao. Naam exact rakho.
:::

## Interview Q&A

:::qa
ConfigMap aur Secret mein kya farq hai?
---
Dono image ke bahar ka data hain, jo pod env ya file se padhta hai. ConfigMap plain keys ke liye hai, jaise log level. Secret sensitive bytes ke liye hai, jaise token. Secret `data` base64 mein store hoti hai. Base64 encryption nahi hai. Jo object get kar sake, woh Secret decode kar sakta hai. Asli token git mein mat rakho.
:::

:::qa
Env update apne aap kyun nahi hota?
---
Kubelet env container start pe set karta hai. Baad mein ConfigMap edit hone se us process ka environment nahi badalta. Nayi value ke liye naya container chahiye, rollout se ya pod replace se. Volume ki file kubelet sync se badal sakti hai. App file dubara na padhe to purani value rehti hai. Sample env isliye dikhata hai kyunki freeze saaf hai.
:::

:::qa
Base64 Secret ko safe kyun nahi banata?
---
Base64 encoding hai, taaki binary bytes YAML mein aa sakein. Yeh password nahi hai. `ZGVtbw==` decode karke `demo` ban jaata hai. etcd encryption at rest har cluster pe on nahi hota. Asli rok RBAC hai. `get` secret na ho to value nahi milti. `get -o yaml` mil jaaye to value mil gayi. Use logs mein mat likho.
:::

:::qa
Missing key pe pod Running kyun nahi hona chahiye?
---
CreateContainerConfigError batata hai config resolve nahi hui. `describe` key not found ya object not found kehta hai. `optional: true` yeh error hata deta hai aur app khali string dekh sakti hai. Zaroori `TOKEN` pe optional mat lagao. Naam `app-token` aur key `TOKEN` exact rakho. Galat namespace mein object doosri jagah hota hai, isliye `-n` check karo.
:::
