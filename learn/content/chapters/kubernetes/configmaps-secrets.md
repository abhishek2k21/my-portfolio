---
title: "ConfigMaps and Secrets"
slug: configmaps-secrets
section: kubernetes
code: none
description: "ConfigMap plain config hai. Secret sensitive bytes hai. Base64 encryption nahi hai."
tags: [kubernetes, configmap, secret]
---

## Introduction

ConfigMap key value config hai jo image ke bahar rehti hai. LOG_LEVEL info aur APP_MODE demo jaise values. Secret sensitive bytes ke liye hai, jaise token. Dono pod mein env var ban sakte hain ya file ki tarah mount ho sakte hain. Env var pod start pe set hota hai aur ConfigMap badalne pe apne aap nahi badalta. Mounted file kubelet ke sync se baad mein update ho sakti hai, lekin app use dubara padhe yeh zaroori nahi. Isliye config change ke baad aksar naya pod chahiye. Sample token base64 mein ZGVtbw== hai, jo demo shabd hai. Yeh Razorpay ya kisi company ka token nahi hai.

Base64 encoding hai, encryption nahi. Jo bhi Secret get kar sake, woh decode kar sakta hai. etcd encryption at rest ek cluster feature hai, har cluster pe on nahi hota. Isliye Secret ko safe box mat samajhna. RBAC se get rokna asli control hai. Git mein data: field mat daalo jab value asli ho. Sample demo isliye hai taaki aap shape dekho. stringData plain text likhne deta hai aur API use base64 bana kar store karti hai. get -o yaml mein stringData nahi, data dikhta hai. Yeh surprise nahi, design hai.

## 1. ConfigMap

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay config ko ConfigMap mein aur token ko Secret mein rakh sakti hai. Yeh Razorpay ka asli token nahi hai, sirf object ka idea hai.
en: A team like Razorpay can keep config in a ConfigMap and a token in a Secret. This is not a real token from Razorpay. It is the object idea.
:::

:::steps
title: ConfigMap
subtitle: Jaise Razorpay ConfigMap dikhaye
nodes: Data | Env | File
captions: text | start | mount
pill: ok | focus
step: 1. Data | data plain text keys hain. | focus: 0
step: 2. Env | env var start pe set hota hai. | focus: 1
step: 3. File | Volume file baad mein update ho sakti hai. | focus: 2
:::

### 1.1 Keys

:::steps
title: Keys
subtitle: Jaise Razorpay aur Keys
nodes: Data | Env | File
captions: text | start | mount
pill: ok | focus
step: 1. Data | data plain text keys hain. | focus: 0
step: 2. Env | env var start pe set hota hai. | focus: 1
step: 3. File | Volume file baad mein update ho sakti hai. | focus: 2
:::

ConfigMap ka naam app-config hai. Pod spec mein envFrom configMapRef se saari keys env ban jaati hain. Ek key ke liye env valueFrom configMapKeyRef. Galat key pe pod start nahi hota, CreateContainerConfigError. describe event mein key not found hota hai. Isliye naam exact rakho. Optional: true se missing key pe start ho jaata hai, lekin app khali value dekh sakti hai. Sample optional nahi rakhta. Missing config ko loudly fail karo.

Volume mount /etc/config jaisi jagah pe har key ek file banati hai. App file padhti hai. Kubelet file update kar sakta hai jab ConfigMap change ho, aksar kuch der baad. App ne startup pe file memory mein le li ho to woh purani value use karti rahegi. Process ko restart chahiye. Deployment mein kubectl rollout restart deployment menu-api naya pod banata hai. Yeh config ko image mein bake karne se behtar hai, kyunki image rebuild nahi chahiye, lekin restart chahiye. Dono cost alag hain.

### 1.2 Kya nahi rakhte

:::steps
title: Kya nahi rakhte
subtitle: Jaise Razorpay aur Kya nahi rakhte
nodes: Big | Bin | Sec
captions: no | no | no
pill: ok | focus
step: 1. Big | Bahut badi file ConfigMap mein nahi. | focus: 0
step: 2. Bin | Binary Secret ya volume hai. | focus: 1
step: 3. Sec | Token ConfigMap mein nahi. | focus: 2
:::

ConfigMap etcd mein rehti hai. Megabytes ki file cluster ko bhaari karti hai. Limit lagbhag 1 MiB ke aas paas hoti hai. Badi file ke liye object storage ya image use karo. Config chhoti honi chahiye: flags, urls, feature names. URL mein password mat chipkao. Woh phir bhi plain text hai aur logs mein aa jaata hai. APP_MODE demo theek hai. DATABASE_URL with a password Secret mein hona chahiye, ConfigMap mein nahi.

Immutable: true ConfigMap ko lock kar deta hai. Change ke liye naya naam aur pod template update. Yeh accidental edit rokta hai aur kubelet ko watch se hata sakta hai. Sample immutable nahi hai taaki aap edit dekh sako. Production mein immutable useful hai jab aap rollout se config badalte ho. Purani aur nayi dono naam ek daur mein reh sakti hain. Phir purani delete. Yeh pattern advanced hai. Pehle mutable sample samjho.

## 2. Secret

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay config ko ConfigMap mein aur token ko Secret mein rakh sakti hai. Yeh Razorpay ka asli token nahi hai, sirf object ka idea hai.
en: A team like Razorpay can keep config in a ConfigMap and a token in a Secret. This is not a real token from Razorpay. It is the object idea.
:::

:::steps
title: Secret
subtitle: Jaise Razorpay Secret dikhaye
nodes: Enc | Data | Str
captions: no | b64 | plain
pill: ok | focus
step: 1. Enc | Yeh encryption nahi hai. | focus: 0
step: 2. Data | data field base64 rakhti hai. | focus: 1
step: 3. Str | stringData likhte waqt plain hoti hai. | focus: 2
:::

### 2.1 Base64

:::steps
title: Base64
subtitle: Jaise Razorpay aur Base64
nodes: Enc | Data | Str
captions: no | b64 | plain
pill: ok | focus
step: 1. Enc | Yeh encryption nahi hai. | focus: 0
step: 2. Data | data field base64 rakhti hai. | focus: 1
step: 3. Str | stringData likhte waqt plain hoti hai. | focus: 2
:::

echo -n demo | base64 ZGVtbw== deta hai. Newline mat jodna, isliye -n. echo bina -n ke alag string banata hai. data.token wahi value hai. kubectl get secret app-secret -o jsonpath token nikaalta hai, phir base64 -d demo dikhata hai. Jo bhi yeh command chala sake, woh secret jaanta hai. Isliye RBAC get secrets ko restrict karo. Sample command sirf itna dikhane ke liye hai. Production token ko chat mein decode mat karo.

stringData plain text YAML mein hoti hai. Apply ke baad API data mein convert kar deti hai. Git mein stringData bhi secret hai, chahe base64 na ho. Sample data use karta hai taaki aap encoding dekho, value demo hai. type Opaque generic hai. kubernetes.io/tls cert ke liye hai. kubernetes.io/dockerconfigjson registry login ke liye. Galat type mount fail kar sakta hai. Opaque token ke liye theek hai.

### 2.2 Pod mein dena

:::steps
title: Pod mein dena
subtitle: Jaise Razorpay aur Pod mein dena
nodes: Env | Vol | Log
captions: var | file | no
pill: ok | focus
step: 1. Env | env valueFrom secretKeyRef. | focus: 0
step: 2. Vol | Volume file 0400 jaisi permission le sakti hai. | focus: 1
step: 3. Log | Value ko log mein mat likho. | focus: 2
:::

secretKeyRef name aur key leta hai. Galat key pe wahi CreateContainerConfigError. Env mein secret aa jaaye to crash log use print kar sakta hai agar app env dump kare. Volume file better hai kyunki aap permissions defaultMode se tight kar sakte ho aur app file padhe. Phir bhi process ke memory mein value hogi. Perfect hiding nahi. Kam se kam etcd aur git se plain text door rakho. Demo mein env ya file dono seekh sakte ho. Production file prefer karo.

kubectl describe pod env ki value nahi dikhata, sirf secret ka reference. Yeh accha hai. get -o yaml pod ka bhi value nahi dikhata env source mein. Secret object khud dikhata hai. Isliye describe pod safe lagta hai aur get secret nahi. Team ko yahi sikhao. Logs mein galti se print ho to secret rotate karo. Purani value leak maan lo. Naya token banao. Sample demo ko rotate karne ki zaroorat nahi, woh public word hai.

## 3. Change

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay config ko ConfigMap mein aur token ko Secret mein rakh sakti hai. Yeh Razorpay ka asli token nahi hai, sirf object ka idea hai.
en: A team like Razorpay can keep config in a ConfigMap and a token in a Secret. This is not a real token from Razorpay. It is the object idea.
:::

:::steps
title: Change
subtitle: Jaise Razorpay Change dikhaye
nodes: Env | File | Roll
captions: stale | maybe | new
pill: ok | focus
step: 1. Env | Env purana reh jaata hai. | focus: 0
step: 2. File | File update ho sakti hai, app nahi. | focus: 1
step: 3. Roll | rollout restart naya pod banata hai. | focus: 2
:::

### 3.1 Restart

:::steps
title: Restart
subtitle: Jaise Razorpay aur Restart
nodes: Env | File | Roll
captions: stale | maybe | new
pill: ok | focus
step: 1. Env | Env purana reh jaata hai. | focus: 0
step: 2. File | File update ho sakti hai, app nahi. | focus: 1
step: 3. Roll | rollout restart naya pod banata hai. | focus: 2
:::

Config badalne ka safe tareeka naya pod hai. rollout restart Deployment ko naya ReplicaSet jaisa roll deta hai bina image badle. Pods naye env ke saath aate hain. Sirf ConfigMap edit karke sochna ki live app badal gayi, galat hai jab env use ho. File mount pe bhi app ko reload code chahiye. Bahut si apps ke paas woh code nahi hota. Restart assume karo. Zero downtime ke liye rolling chapter wala pattern use hoga.

Helm ya Kustomize config ko template se bana sakte hain. Woh baad ka chapter hai. Abhi plain YAML kaafi hai. Do environments ke liye do ConfigMaps, app-config-demo aur app-config-prod, ya ek file mein namespace alag. Same naam do namespaces mein theek hai. Same namespace mein naam unique hona chahiye. Galat namespace ka config pod start fail karta hai, key nahi milti. Namespace check karo.

### 3.2 Git

:::steps
title: Git
subtitle: Jaise Razorpay aur Git
nodes: Demo | Real | Ex
captions: ok | no | file
pill: ok | focus
step: 1. Demo | demo word commit ho sakta hai. | focus: 0
step: 2. Real | Asli token commit nahi hota. | focus: 1
step: 3. Ex | Example file alag rakho. | focus: 2
:::

Repo mein configmap.yaml with APP_MODE demo theek hai. secret.yaml with ZGVtbw== bhi theek hai kyunki woh public word hai. Same file mein real base64 commit karna leak hai. .gitignore se real secret file hatao. Sealed Secrets ya external secret operator production mein git ko encrypted form de sakte hain. Unka naam jaan lo. Is chapter mein operator nahi. Rule chhota hai: git mein sirf demo.

CI logs mein kubectl get secret mat chhodo. Mask karo. Local terminal history mein bhi decode command reh jaati hai. Sample command padho, production value pe mat chalao. Interview mein base64 ko encryption mat kaho. RBAC aur encryption at rest ko alag bolo. Agar cluster encryption on hai yeh aapko pata ho tab hi kaho. Sample cluster ke baare mein woh claim nahi hai.

## 4. Pod snippet

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay config ko ConfigMap mein aur token ko Secret mein rakh sakti hai. Yeh Razorpay ka asli token nahi hai, sirf object ka idea hai.
en: A team like Razorpay can keep config in a ConfigMap and a token in a Secret. This is not a real token from Razorpay. It is the object idea.
:::

:::steps
title: Pod snippet
subtitle: Jaise Razorpay Pod snippet dikhaye
nodes: Name | Key | Err
captions: obj | tok | start
pill: ok | focus
step: 1. Name | secret name object ka naam hai. | focus: 0
step: 2. Key | key uske andar ki key hai. | focus: 1
step: 3. Err | Galat key start rok deti hai. | focus: 2
:::

### 4.1 Reference

:::steps
title: Reference
subtitle: Jaise Razorpay aur Reference
nodes: Name | Key | Err
captions: obj | tok | start
pill: ok | focus
step: 1. Name | secret name object ka naam hai. | focus: 0
step: 2. Key | key uske andar ki key hai. | focus: 1
step: 3. Err | Galat key start rok deti hai. | focus: 2
:::

Pod YAML mein env ke neeche valueFrom. secretKeyRef.name app-secret. key token. ConfigMap ke liye configMapKeyRef. Dono ek saath ho sakte hain. Image mein yeh values nahi hoti. Twelve-factor style yahi hai: config bahar. Docker -e jaisa, lekin yahan object hai jo kai pods share karte hain. Ek ConfigMap, teen replicas. Ek jagah badla, teen restarts. Yeh faayda hai aur yahi reason restart zaroori hai.

Optional keys aur default values app code mein rakho jab woh safe hon. Missing token ke liye default mat rakho. App ko start pe fail karna chahiye. Missing LOG_LEVEL ke liye info default theek hai. Yeh farq Secret aur ConfigMap ka use batata hai. Secret missing hai to chup chap demo mode mein mat chalo. Config missing ho to safe default ho sakta hai. Code mein yeh decide karo, YAML mein chhupao mat.

### 4.2 Rotate

:::steps
title: Rotate
subtitle: Jaise Razorpay aur Rotate
nodes: New | Roll | Old
captions: key | pods | dead
pill: ok | focus
step: 1. New | Naya token naya Secret value hai. | focus: 0
step: 2. Roll | Pods restart ke bina purana env rehta hai. | focus: 1
step: 3. Old | Purani value ko leak maano agar print ho gayi. | focus: 2
:::

Rotation ka order: naya value Secret mein, phir rollout, phir purana token revoke. Pehle revoke kar doge to naye pods se pehle purane bhi fail. Dono versions thodi der valid rakhna provider pe depend karta hai. Sample mein provider nahi hai. Idea yaad rakho. Kubernetes Secret khud rotate nahi karta. Aap ya operator karta hai. External operator is automation ka naam hai, magic nahi.

Audit ke liye dekho kaun get secrets kar sakta hai. kubectl auth can-i get secrets --as developer jaisa check. Sample user developer real nahi hai. Apne user pe can-i chalao. Yes aaye to aap decode kar sakte ho. Production mein developers ko get secrets na do agar unhe value nahi chahiye. Mounted file kaafi hai. Yeh RBAC ka chhota hissa hai. Poora RBAC alag topic hai. Yahan sirf secret get ko tight rakho.

## 5. Commands aur config

:::company
name: Razorpay
url: https://razorpay.com
hi: Ek team jaise Razorpay config ko ConfigMap mein aur token ko Secret mein rakh sakti hai. Yeh Razorpay ka asli token nahi hai, sirf object ka idea hai.
en: A team like Razorpay can keep config in a ConfigMap and a token in a Secret. This is not a real token from Razorpay. It is the object idea.
:::

:::steps
title: Config
subtitle: Jaise Razorpay config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Razorpay config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

APP_MODE demo plain text hai. Yeh Secret nahi hai. Token yahan mat rakho.

```yaml app-config.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  LOG_LEVEL: info
  APP_MODE: demo
```

Example output, CI mein nahi chalta:

```output
configmap/app-config created
```

ZGVtbw== demo ka base64 hai, bina newline. Yeh encryption nahi hai. Asli token is file mein mat likhna.

```yaml app-secret.yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
data:
  token: ZGVtbw==
```

Example output, CI mein nahi chalta:

```output
secret/app-secret created
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Razorpay ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A ConfigMap is plain config. A Secret is sensitive bytes, and base64 is not encryption. | ConfigMap plain config hai. Secret sensitive bytes hain, aur base64 encryption nahi hai.
line: Env is copied at pod start. I restart to pick up a change. | Env pod start pe copy hota hai. Change lene ke liye main restart karta hoon.
line: The sample token decodes to the word demo. It is not a company secret. | Sample token demo shabd banta hai. Woh company secret nahi hai.
line: describe pod hides the value. get secret does not. | describe pod value chhupata hai. get secret nahi chhupata.
line: I do not commit a real token. Demo in git is only the word demo. | Main asli token commit nahi karta. Git mein demo sirf shabd demo hai.
line: Rotate by writing the new value, restarting, then revoking the old one. | Rotate aise karo: naya value, restart, phir purana revoke.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. ConfigMap.** ConfigMap ka naam app-config hai. Pod spec mein envFrom configMapRef se saari keys env ban jaati hain. Ek key ke liye env valueFrom configMapKeyRef. Galat key pe pod start nahi hota, CreateContainerConfigError. describe event mein key not found hota hai. Isliye naam exact rakho. Optional: true se missing key pe start ho jaata hai, lekin app khali value dekh sakti hai. Sample optional nahi rakhta. Missing config ko loudly fail karo.
- **2. Secret.** echo -n demo | base64 ZGVtbw== deta hai. Newline mat jodna, isliye -n. echo bina -n ke alag string banata hai. data.token wahi value hai. kubectl get secret app-secret -o jsonpath token nikaalta hai, phir base64 -d demo dikhata hai. Jo bhi yeh command chala sake, woh secret jaanta hai. Isliye RBAC get secrets ko restrict karo. Sample command sirf itna dikhane ke liye hai. Production token ko chat mein decode mat karo.
- **3. Change.** Config badalne ka safe tareeka naya pod hai. rollout restart Deployment ko naya ReplicaSet jaisa roll deta hai bina image badle. Pods naye env ke saath aate hain. Sirf ConfigMap edit karke sochna ki live app badal gayi, galat hai jab env use ho. File mount pe bhi app ko reload code chahiye. Bahut si apps ke paas woh code nahi hota. Restart assume karo. Zero downtime ke liye rolling chapter wala pattern use hoga.
- **4. Pod snippet.** Pod YAML mein env ke neeche valueFrom. secretKeyRef.name app-secret. key token. ConfigMap ke liye configMapKeyRef. Dono ek saath ho sakte hain. Image mein yeh values nahi hoti. Twelve-factor style yahi hai: config bahar. Docker -e jaisa, lekin yahan object hai jo kai pods share karte hain. Ek ConfigMap, teen replicas. Ek jagah badla, teen restarts. Yeh faayda hai aur yahi reason restart zaroori hai.

## Practice Questions

1. ConfigMap change ke baad env kyun purana rehta hai?

:::answer
**Jawab:** Env pod start pe copy hota hai. Object badalne se process ke env nahi badalte.

1. Volume file baad mein update ho sakti hai.
2. App memory mein purani value rakh sakti hai.
3. rollout restart naya pod banata hai.
4. Image rebuild hamesha zaroori nahi.

**Edges:** CreateContainerConfigError galat key ka naam hai.
:::

2. Base64 encryption kyun nahi hai?

:::answer
**Jawab:** Koi bhi decode kar sakta hai. Yeh sirf bytes ko YAML mein rakhne ka tarika hai.

1. ZGVtbw== demo hai.
2. echo -n newline hataata hai.
3. RBAC get rokna asli control hai.
4. etcd encryption har cluster pe assume mat karo.

**Edges:** stringData git mein bhi secret hai.
:::

3. Secret env se file better kab hai?

:::answer
**Jawab:** Jab aap permissions tight karna chahte ho aur crash log env dump na kare.

1. describe pod value nahi dikhata.
2. get secret value dikhata hai.
3. defaultMode file mode set karta hai.
4. Process memory mein value phir bhi hoti hai.

**Edges:** Log mein print ho to rotate karo.
:::

4. Immutable ConfigMap kya rokta hai?

:::answer
**Jawab:** Accidental edit. Change ke liye naya naam chahiye.

1. Sample mutable hai taaki aap edit dekh sako.
2. Production mein rollout ke saath immutable useful hai.
3. Badi file ConfigMap mein mat daalo.
4. Password URL mein mat chhupao.

**Edges:** Limit lagbhag 1 MiB hai. Exact cluster docs dekho.
:::

5. Do namespaces same ConfigMap naam rakh sakte hain?

:::answer
**Jawab:** Haan. Naam namespace ke andar unique hai.

1. Galat namespace pe key not found.
2. envFrom saari keys laata hai.
3. Ek key ke liye configMapKeyRef.
4. Optional true chup fail ho sakta hai.

**Edges:** Missing token ka default mat rakho. App start pe fail ho.
:::

6. Rotation ka order kya hai?

:::answer
**Jawab:** Naya value, phir rollout, phir purana revoke.

1. Pehle revoke karne se purane pods fail ho jaate hain.
2. Secret khud rotate nahi hota.
3. CI log mein get secret mat chhodo.
4. Demo word public hai.

**Edges:** can-i get secrets batata hai aap decode kar sakte ho ya nahi.
:::

## Assignment

app-config ConfigMap likho jisme APP_MODE demo aur LOG_LEVEL info ho. app-secret Secret likho jisme token ZGVtbw== ho aur note karo yeh demo ka base64 hai. Pod ya Deployment mein ek env secretKeyRef dikhao. Cluster ho to galat key se CreateContainerConfigError dekho, phir sahi key. Cluster na ho to env aur volume ka farq likho. Asli token mat likhna.

## Q&A

:::qa
ConfigMap aur Secret ka farq kya hai?
---
ConfigMap plain config hai. Secret sensitive bytes hai, base64 mein store, jo encryption nahi. Dono env ya file ban sakte hain. Token ConfigMap mein nahi jaata.

RBAC get secrets rokta hai. etcd encryption har cluster pe assume mat karo. Git mein sirf demo value. stringData bhi secret hai.
:::

:::qa
Env update khud kyun nahi hota?
---
Kubelet env pod start pe set karta hai. ConfigMap edit process ke environment ko nahi chhedta. Volume file sync ho sakti hai, lekin app reload kare yeh alag hai.

rollout restart naya pod banata hai bina image badle. CreateContainerConfigError galat key hai. Optional true missing config ko chhupa sakta hai.
:::

:::qa
ZGVtbw== kya hai?
---
demo ka base64, bina newline ke. echo -n demo se banta hai. Decode karne wala secret jaanta hai. Isliye yeh public sample hai, company token nahi.

get secret value dikhata hai. describe pod sirf reference dikhata hai. Production decode chat mein mat karo. Leak ho to rotate.
:::

:::qa
File mount env se safer kab hai?
---
Jab crash log env dump karta hai. File pe defaultMode tight ho sakta hai. Value phir bhi memory mein hoti hai. Perfect nahi, behtar hai.

URL mein password mat rakho. Woh ConfigMap ban ke logs mein aa jaata hai. Badi file 1 MiB ke aas paas limit todti hai.
:::

:::qa
Immutable config kab use karte ho?
---
Jab aap chahte ho edit se live pods na badlen, balki naya naam aur rollout ho. Accidental change rukta hai.

Sample mutable hai. Do namespaces same naam rakh sakte hain. Galat namespace key not found deta hai. Helm baad mein template karega.
:::

:::qa
Rotation mein pehle revoke kyun nahi?
---
Purane pods abhi purana token use kar rahe hain. Pehle revoke se woh fail ho jaate hain jab tak rollout naya pod na laaye. Order: naya value, restart, phir revoke.

Secret khud rotate nahi karta. Operator automation hai. can-i get secrets se dekho kaun decode kar sakta hai.
:::

