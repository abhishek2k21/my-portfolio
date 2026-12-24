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

Agar aap log level aur token ko container image ke andar hi bake kar doge, to har chhote change ke liye naya image build karna padega. ConfigMap plain config ko image ke bahar rakhta hai, jabki Secret sensitive bytes ko sambhalta hai. Is farq ko na samajhne par aap token ko git mein plain text chhod doge ya base64 ko chhupa hua password maan loge. Interviewer aksar env, volume mount, aur base64 ke baare mein poochta hai. Asli job mein config badalne ke baad naya pod chahiye hota hai kyunki env start hote waqt hi set ho chuka hota hai.

## Definition

**ConfigMap** image ke bahar plain configuration keys rakhne ke liye hai, aur **Secret** sensitive bytes (jaise tokens ya passwords) ke liye. Pod inhe env variables ya files ke roop mein padhta hai taaki aapko values image mein na daalni padein. Dhyan rakho ki Secret ka `data` field base64 mein hota hai—jo sirf encoding hai, encryption nahi—isliye jo bhi user Secret ko `get` kar sakta hai, woh use aasani se decode bhi kar sakta hai.

Ek chhota example dekho: ConfigMap mein `LOG_LEVEL` ki value `info` hai, aur Secret mein `TOKEN` ki value `demo` hai (jiska base64 `ZGVtbw==` hota hai). Yeh sirf ek sample hai, kisi company ka asli token nahi.

## How it works

### Keys pod tak kaise jaati hain

Sample mein ConfigMap ka naam `app-config` hai aur plain keys `data` ke neeche rakhi hain. Pod `envFrom` aur `configMapRef` se saari keys ko env vars bana leta hai, jabki ek akeli key ke liye `valueFrom` aur `configMapKeyRef` use hota hai. Naam bilkul exact hona chahiye—agar koi key missing ho to pod start hi nahi hota aur `CreateContainerConfigError` ke saath `kubectl describe` mein key not found dikhta hai.

`optional: true` lagane par key missing hone par bhi container start ho jaata hai, jisse app ko khaali value mil sakti hai aur bug baad mein pakad mein aata hai. Isliye sample mein `optional` nahi rakha hai kyunki zaroori config loudly fail honi chahiye. Secret ke liye bhi `secretKeyRef` ke saath yahi pattern chalta hai, aur `TOKEN` missing hone par wahi `CreateContainerConfigError` aata hai.

### Env freeze, file baad mein badal sakti hai

Env variable container start hote waqt set hota hai, isliye baad mein ConfigMap edit karne par chal rahe process ka env apne aap nahi badalta. Process ko nayi value tabhi milti hai jab naya container start ho, isliye config change ke baad aksar pod restart ya rollout karna padta hai.

Volume mount mein har key ek file ki tarah dikhti hai, aur kubelet baad ke sync mein us file ko update kar sakta hai. Lekin app ko bhi woh file dubara padhni padti hai—jo app sirf start pe file padhti hai use naya pod chahiye, jabki jo app file ko watch karti hai woh bina restart ke nayi value le leti hai. Sample env use karta hai taaki yeh freeze saaf dikhe; probes se restart agle chapter mein aayega.

### Base64 value ko chhupata nahi

`stringData` mein aap plain `TOKEN: demo` likhte ho, aur API server use store karte waqt base64 mein badal kar `data` mein rakhta hai. `kubectl get secret app-token -o yaml` chalane par `stringData` nahi dikhta balki `data.TOKEN: ZGVtbw==` dikhta hai—yeh design hai, aur ise decode karne par wapas `demo` mil jaata hai, isliye base64 ko kabhi password mat samjho.

etcd mein encryption at rest ek cluster feature hai jo har cluster pe on nahi hota, isliye Secret ko locked box mat maano. Asli security RBAC se aati hai: jiske paas secrets `get` karne ki permission nahi hai, woh value nahi padh sakta. `kubectl describe` data chhupa deta hai lekin `get -o yaml` sab dikha deta hai, isliye us YAML ko kabhi logs ya chat mein mat daalo.

Asli `data` ya `stringData` values kabhi git mein commit mat karo; sample mein `demo` sirf format dikhane ke liye hai, jabki production secrets ek alag secret store se aani chahiye. Volume mount (jaise `/etc/config`) mein har key ek file naam ban jaati hai—hyphen wale naam env mein reject ho sakte hain par file mount mein chal jaate hain. Badi config files volume pe rakho, chhote flags env mein, aur Secret files ka permission mode tight rakho (default `0644` pe mat chhodo).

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

Pod in objects ko env se padhta hai. Missing key pe start rukega, yeh pehle guess karo.

```output
Warning  Failed  CreateContainerConfigError  secret "app-token" not found
```

Secret object hi na ho to container start nahi hota. Key galat ho to message key not found hota hai. `optional: true` yeh warning chhupa deta hai. Sample use nahi karta.

`get -o yaml` plain `demo` nahi dikhata.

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
