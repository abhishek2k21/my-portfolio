---
title: "Rolling Updates"
slug: rolling-updates
section: kubernetes
code: none
description: "Rolling update naye pods ready hone pe purane hataata hai. Readiness fail ho to rollout atak jaata hai."
tags: [kubernetes, rollout, readiness]
---

## Introduction

Rolling update ka matlab hai naye template ke pods dheere dheere laana aur purane hatana. maxSurge kitne extra pods ban sakte hain. maxUnavailable kitne purane ek saath gayab ho sakte hain. Naya pod Ready hone ke baad hi aage badhta hai. Readiness kabhi pass na ho to rollout atak jaata hai aur purane pods traffic lete rehte hain. Yeh safety hai. Recreate strategy pehle saare purane maar deti hai, phir naye. Usme downtime hota hai. Sample RollingUpdate hai, maxUnavailable 1 aur maxSurge 1. Yeh company release speed nahi hai.

Image tag badalne se naya ReplicaSet banta hai. kubectl rollout status deployment web tab tak wait karta hai jab tak available na ho. kubectl rollout undo pichhli revision pe wapas le jaata hai. History revision numbers dikhati hai. Undo bhi ek naya rollout hai, purani pods ko wapas laana. Pause se aap beech mein ruk kar canary jaisa dekh sakte ho. Sample pause nahi karta. Pehle status aur undo seekho. Cluster na ho to bhi numbers ka matlab likh sakte ho.

## 1. Strategy

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Strategy
subtitle: Jaise Myntra Strategy dikhaye
nodes: Surge | Down | Ready
captions: extra | miss | gate
pill: ok | focus
step: 1. Surge | maxSurge extra pods hai. | focus: 0
step: 2. Down | maxUnavailable kitne gayab ho sakte hain. | focus: 1
step: 3. Ready | Ready gate hai. | focus: 2
:::

### 1.1 Surge aur unavailable

:::steps
title: Surge aur unavailable
subtitle: Jaise Myntra aur Surge aur unavailable
nodes: Surge | Down | Ready
captions: extra | miss | gate
pill: ok | focus
step: 1. Surge | maxSurge extra pods hai. | focus: 0
step: 2. Down | maxUnavailable kitne gayab ho sakte hain. | focus: 1
step: 3. Ready | Ready gate hai. | focus: 2
:::

replicas 3, maxSurge 1, maxUnavailable 1. Naya pod chautha ban sakta hai, total 4, phir ek purana hata. Ya ek purana pehle hata, total 2, phir naya. Controller in bounds mein rehta hai. Dono 0 nahi ho sakte, warna progress nahi. Percent bhi likh sakte ho, jaise 25 percent. Sample integers hain taaki hisaab seedha ho. Chhote cluster pe surge node memory se Pending ho sakta hai. Tab rollout bhi atakta hai. Node capacity dekho.

Readiness probe is gate ka hissa hai. Naya pod Running hai lekin Ready nahi, to unavailable count mein reh sakta hai aur aage naya pod nahi banta jab bound full ho. Isliye probe chapter yahan judta hai. Galat readiness poori release rok deti hai. Woh theek hai agar app sach mein kharab ho. Woh bura hai agar probe path galat ho. Events aur rollout status dono dekho. status kehta hai waiting for readiness. describe pod reason deta hai.

### 1.2 Recreate

:::steps
title: Recreate
subtitle: Jaise Myntra aur Recreate
nodes: Kill | Gap | When
captions: all | down | lock
pill: ok | focus
step: 1. Kill | Recreate saare purane pehle hatati hai. | focus: 0
step: 2. Gap | Beech mein koi ready nahi hota. | focus: 1
step: 3. When | Tab use karo jab do versions saath na chal sakti hon. | focus: 2
:::

Kuch apps do versions ek saath database schema ke saath nahi chalti. Rolling unhe overlap karti hai. Recreate overlap nahi karti. Downtime clear hota hai. User ko pata hona chahiye. Sample rolling hai kyunki menu API stateless hai. Schema change ho to pehle migration, phir rollout, aur socho overlap safe hai ya nahi. Yeh application ka faisla hai, YAML ka default nahi. Default RollingUpdate hai agar strategy na likho.

maxSurge aur maxUnavailable Recreate pe ignore hote hain. Unhe likh kar sochna ki rolling ho rahi hai, galat hai jab type Recreate ho. File mein type clearly likho. Reviewer ko type dikhna chahiye. Chhupa default kabhi surprise karta hai. Sample type likhta hai taaki koi yeh na samjhe ki numbers kaam kar rahe hain.

## 2. Commands

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Commands
subtitle: Jaise Myntra Commands dikhaye
nodes: Wait | Watch | Rs
captions: ok | pods | two
pill: ok | focus
step: 1. Wait | rollout status success ya wait dikhata hai. | focus: 0
step: 2. Watch | get pods -w naye aur purane dikhata hai. | focus: 1
step: 3. Rs | Do ReplicaSets rollout ke dauran hote hain. | focus: 2
:::

### 2.1 status

:::steps
title: status
subtitle: Jaise Myntra aur status
nodes: Wait | Watch | Rs
captions: ok | pods | two
pill: ok | focus
step: 1. Wait | rollout status success ya wait dikhata hai. | focus: 0
step: 2. Watch | get pods -w naye aur purane dikhata hai. | focus: 1
step: 3. Rs | Do ReplicaSets rollout ke dauran hote hain. | focus: 2
:::

kubectl rollout status deployment/web exit 0 tab deta hai jab available ho. Script mein yeh wait useful hai. Timeout laga sakte ho. Bina timeout ke woh atke rollout pe ruk sakta hai, jo theek hai debug mein aur bura CI mein. get rs do rows dikhata hai, ek purani desired 0 ki taraf, ek nayi desired 3. Pods ke naam ka hash alag hota hai. Purane hash wale kam hote jaate hain. Naye badhte hain. Yahi rolling dikhta hai.

Image pull slow ho to status waiting for pods to be ready kehta hai. Events Pulling dikhate hain. Woh readiness fail nahi hai. Pehle reason alag karo. ProgressDeadlineExceeded tab aata hai jab deadline ke andar progress na ho. Default seconds kaafi lamba hota hai. Sample use chhodta hai. Agar aap chhota deadline doge to slow pull ko failure maan lega. Apne registry ke hisaab se rakho.

### 2.2 undo

:::steps
title: undo
subtitle: Jaise Myntra aur undo
nodes: Rev | Back | New
captions: num | prev | roll
pill: ok | focus
step: 1. Rev | History revision number dikhati hai. | focus: 0
step: 2. Back | undo bina number ke pichhli revision hai. | focus: 1
step: 3. New | Undo naya rollout hai. | focus: 2
:::

kubectl rollout history deployment/web CHANGE-CAUSE tab dikhta hai jab aap annotation kubernetes.io/change-cause lagao. Bina uske sirf numbers. Numbers kaafi hain jab aap image tag yaad rakho. undo revision 2 specific revision pe jaata hai. Galat revision aur purana bug wapas la sakti hai. History padho, phir undo. Revision ReplicaSet se linked hai. Purana ReplicaSet delete ho chuka ho to us revision pe wapas nahi jaate. revisionHistoryLimit kitni purani rs rakhni hai. Default kaafi hoti hai. Sample limit nahi likhta.

Undo ke baad bhi readiness gate lagti hai. Purana image bhi fail ho to aap beech mein phans sakte ho. Isliye dono versions ka health pata ho. Sirf undo ko magic mat samjho. Woh wahi rolling mechanism hai ulta image ke saath. Logs naye pods ke dekho undo ke dauran bhi. Purane pods tab tak traffic lete hain jab tak naye ready na hon, bounds ke andar.

## 3. Image change

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Image change
subtitle: Jaise Myntra Image change dikhaye
nodes: Tag | Same | Pull
captions: new | no | pol
pill: ok | focus
step: 1. Tag | Naya tag naya rollout hai. | focus: 0
step: 2. Same | Same tag same digest ho to kuch nahi hota. | focus: 1
step: 3. Pull | imagePullPolicy Always latest ko har baar kheench sakti hai. | focus: 2
:::

### 3.1 Template

:::steps
title: Template
subtitle: Jaise Myntra aur Template
nodes: Tag | Same | Pull
captions: new | no | pol
pill: ok | focus
step: 1. Tag | Naya tag naya rollout hai. | focus: 0
step: 2. Same | Same tag same digest ho to kuch nahi hota. | focus: 1
step: 3. Pull | imagePullPolicy Always latest ko har baar kheench sakti hai. | focus: 2
:::

kubectl set image deployment/web web=web:1.4 template badalta hai aur rollout shuru karta hai. File mein bhi tag badlo, warna agli apply purana tag wapas le aayegi. Source of truth file hai, jaise replicas mein tha. set image emergency ho sakta hai. Uske baad commit karo. latest tag har apply pe naya ho sakta hai agar pull policy Always ho. Pin karo. Digest sabse tight hai. Sample web:1.3 se 1.4 ka idea dikhata hai.

Sirf annotation badalne se bhi rollout ho sakta hai agar woh template mein ho. Spec ke bahar ka label change rollout nahi karta. Template ke andar ki cheez karegi. Isliye restart annotation alag command hai, rollout restart, jo template mein ek changing annotation daalta hai bina image badle. Config chapter ne yeh use kiya tha. Yahan image change asli rollout hai.

### 3.2 Stuck

:::steps
title: Stuck
subtitle: Jaise Myntra aur Stuck
nodes: See | Fix | Undo
captions: stat | probe | back
pill: ok | focus
step: 1. See | status waiting dikhata hai. | focus: 0
step: 2. Fix | Probe ya image theek karo. | focus: 1
step: 3. Undo | Undo tab jab naya version kharab ho. | focus: 2
:::

Stuck rollout pe naye pods CrashLoop ya Ready nahi. Purane Available reh sakte hain jab maxUnavailable allow kare. Users ko purana version milta hai. Yeh better hai silent bad replacement se. Phir bhi aap release ko finish nahi keh sakte. Fix: image theek karke naya tag, ya undo. Beech ke crash pods ko delete karte rehna self-heal loop hai, rolling ko finish nahi karta. Cause hatao.

kubectl rollout pause deployment/web beech mein rokta hai. Aap ek naya pod dekh kar resume karte ho. Yeh manual canary hai. Galat pause bhool jaane pe rollout hamesha adhoora rehta hai. status paused kehta hai. resume bhoolna common hai. Sample pause nahi sikhata as the main path. Naam jaan lo. Production canary aksar alag tool hota hai. Yahan pause sirf ek knob hai.

## 4. Safe release

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Safe release
subtitle: Jaise Myntra Safe release dikhaye
nodes: Pin | Ready | Undo
captions: tag | real | know
pill: ok | focus
step: 1. Pin | Naya tag pin hai. | focus: 0
step: 2. Ready | Readiness sachchi hai. | focus: 1
step: 3. Undo | Pichhli revision pata hai. | focus: 2
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Jaise Myntra aur Checklist
nodes: Pin | Ready | Undo
captions: tag | real | know
pill: ok | focus
step: 1. Pin | Naya tag pin hai. | focus: 0
step: 2. Ready | Readiness sachchi hai. | focus: 1
step: 3. Undo | Pichhli revision pata hai. | focus: 2
:::

Release se pehle history dekho, current revision likho. Phir apply. Phir status. Fail ho to undo us number pe. Yeh chhota runbook hai. Company ka release calendar yahan nahi hai. Aap local pe nginx ya demo image se yahi practice kar sakte ho. Do tags chahiye. Ek hi tag ho to rollout dikhai nahi dega. Dusri image ka alag repo bhi chalega, jaise nginx:1.27 se nginx:1.26, sirf practice ke liye.

Database migration ko rollout se pehle socho. Backward compatible migration rolling ke saath chalti hai, kyunki purane pods naye schema ko bhi padh sakein. Incompatible change Recreate ya do step maangti hai. Yeh design ka hissa hai. YAML strategy us design ko follow karti hai, replace nahi karti. Interview mein overlap ka sawal poochha jaata hai. Sample stateless hai isliye overlap safe hai.

### 4.2 Kya mat karo

:::steps
title: Kya mat karo
subtitle: Jaise Myntra aur Kya mat karo
nodes: Del | Zero | Blind
captions: rs | surge | undo
pill: ok | focus
step: 1. Del | Beech mein ReplicaSet delete mat karo. | focus: 0
step: 2. Zero | Surge aur unavailable dono zero mat karo. | focus: 1
step: 3. Blind | History padhe bina undo mat karo. | focus: 2
:::

ReplicaSet delete karne se rollback ka rasta kat sakta hai. revisionHistoryLimit 0 mat karo jab tak aap undo nahi chahte. Disk bachane ke liye limit 3 rakhi ja sakti hai. Sample default pe rehta hai. Pods ko force delete karna rollout ko confuse karta hai. Graceful delete do. Controller naya bana lega. Aapki race uske saath buri hai.

Production rollout ko local test ke bina mat chalao. Same YAML, chhota cluster, do tags. Phir socho. Company cluster pe pehli baar seekhna mehnga hai. Is chapter ka assignment local ya paper pe ho sakta hai. Dono theek hain. Numbers ka matlab likhna zaroori hai chahe cluster na ho. Pehle paper pe bounds likho, phir command.

## 5. Commands aur config

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra nayi image ko rolling update se ek-ek karke la sakti hai. Yeh Myntra ka private release nahi hai, sirf rollout ka idea hai.
en: A team like Myntra can bring a new image in one pod at a time with a rolling update. This is not a private release from Myntra. It is the rollout idea.
:::

:::steps
title: Config
subtitle: Jaise Myntra config file padhe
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
subtitle: Jaise Myntra config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

maxUnavailable 1 aur maxSurge 1 example hain. Readiness /ready gate hai. Tag 1.3 pin hai.

```yaml web-deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: web:1.3
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
```

Example output, CI mein nahi chalta:

```output
deployment.apps/web configured
```

status tab tak wait karta hai jab tak available na ho. undo pichhli revision hai. Numbers example hain.

```bash rollout.sh
kubectl rollout status deployment/web
kubectl rollout history deployment/web
kubectl rollout undo deployment/web
```

Example output, CI mein nahi chalta:

```output
Waiting for deployment "web" rollout to finish: 1 out of 3 new replicas have been updated...
deployment "web" successfully rolled out
REVISION  CHANGE-CAUSE
1         <none>
2         <none>
deployment.apps/web rolled back
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Myntra ek command chalaye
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
line: A rolling update waits until the new pod is Ready before it drops an old one. | Rolling update purana tab hatata hai jab naya pod Ready ho.
line: If readiness never passes, the rollout sticks and the old version keeps serving. | Readiness pass na ho to rollout atak jaata hai aur purana version serve karta rehta hai.
line: Recreate has downtime. I use it when two versions cannot overlap. | Recreate mein downtime hai. Main use tab karta hoon jab do versions overlap na kar sakein.
line: Undo is another rollout back to an old ReplicaSet. | Undo ek aur rollout hai purane ReplicaSet pe wapas.
line: I change the file too, or the next apply brings the old tag back. | Main file bhi badalta hoon, warna agli apply purana tag wapas le aati hai.
line: I write down the current revision before I roll out. | Rollout se pehle main current revision likh leta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Strategy.** replicas 3, maxSurge 1, maxUnavailable 1. Naya pod chautha ban sakta hai, total 4, phir ek purana hata. Ya ek purana pehle hata, total 2, phir naya. Controller in bounds mein rehta hai. Dono 0 nahi ho sakte, warna progress nahi. Percent bhi likh sakte ho, jaise 25 percent. Sample integers hain taaki hisaab seedha ho. Chhote cluster pe surge node memory se Pending ho sakta hai. Tab rollout bhi atakta hai. Node capacity dekho.
- **2. Commands.** kubectl rollout status deployment/web exit 0 tab deta hai jab available ho. Script mein yeh wait useful hai. Timeout laga sakte ho. Bina timeout ke woh atke rollout pe ruk sakta hai, jo theek hai debug mein aur bura CI mein. get rs do rows dikhata hai, ek purani desired 0 ki taraf, ek nayi desired 3. Pods ke naam ka hash alag hota hai. Purane hash wale kam hote jaate hain. Naye badhte hain. Yahi rolling dikhta hai.
- **3. Image change.** kubectl set image deployment/web web=web:1.4 template badalta hai aur rollout shuru karta hai. File mein bhi tag badlo, warna agli apply purana tag wapas le aayegi. Source of truth file hai, jaise replicas mein tha. set image emergency ho sakta hai. Uske baad commit karo. latest tag har apply pe naya ho sakta hai agar pull policy Always ho. Pin karo. Digest sabse tight hai. Sample web:1.3 se 1.4 ka idea dikhata hai.
- **4. Safe release.** Release se pehle history dekho, current revision likho. Phir apply. Phir status. Fail ho to undo us number pe. Yeh chhota runbook hai. Company ka release calendar yahan nahi hai. Aap local pe nginx ya demo image se yahi practice kar sakte ho. Do tags chahiye. Ek hi tag ho to rollout dikhai nahi dega. Dusri image ka alag repo bhi chalega, jaise nginx:1.27 se nginx:1.26, sirf practice ke liye.

## Practice Questions

1. maxSurge 1 aur maxUnavailable 1 ka matlab kya hai?

:::answer
**Jawab:** Ek extra pod ban sakta hai aur ek purana gayab ho sakta hai. Ready gate aage badhti hai.

1. replicas 3 pe total 4 tak ja sakta hai.
2. Dono zero progress rok dete hain.
3. Percent bhi likh sakte ho.
4. Chhote node pe surge Pending ho sakta hai.

**Edges:** Readiness fail poori release rok sakti hai. Woh safety hai jab app kharab ho.
:::

2. Recreate rolling se kab alag hai?

:::answer
**Jawab:** Recreate overlap nahi karti. Beech mein downtime hota hai.

1. Do versions schema ke saath na chalen to Recreate.
2. Stateless API rolling theek hai.
3. Surge numbers Recreate pe ignore hote hain.
4. Default RollingUpdate hai.

**Edges:** Type file mein likho taaki reviewer ko dikhe.
:::

3. rollout status kya wait karta hai?

:::answer
**Jawab:** Deployment available hone ka. Ready pods bounds ke andar.

1. Timeout CI ke liye useful hai.
2. Do ReplicaSets dikhte hain.
3. Pulling readiness fail nahi hai.
4. ProgressDeadlineExceeded slow pull ko fail kar sakta hai.

**Edges:** Pause bhool jao to rollout adhoora rehta hai.
:::

4. undo magic kyun nahi hai?

:::answer
**Jawab:** Woh ulta image ke saath wahi rolling hai. Readiness phir bhi lagti hai.

1. History pehle padho.
2. Galat revision purana bug laati hai.
3. Purana ReplicaSet delete ho to wapas nahi.
4. change-cause annotation label hai.

**Edges:** Dono versions kharab hon to beech mein phans sakte ho.
:::

5. set image file se kaise drift karta hai?

:::answer
**Jawab:** Cluster ka tag badal jaata hai aur file purani rehti hai. Agli apply purana tag laati hai.

1. Emergency ke baad commit karo.
2. latest Always pull pe har baar badal sakta hai.
3. Digest sabse tight hai.
4. rollout restart image nahi badalta.

**Edges:** Template ke bahar ka label change rollout nahi karta.
:::

6. Migration rolling ke saath kab unsafe hai?

:::answer
**Jawab:** Jab purane pods naya schema na padh sakein. Overlap unhe tod dega.

1. Backward compatible change rolling ke saath chal sakti hai.
2. Sample stateless hai isliye overlap safe hai.
3. Strategy design ko follow karti hai.
4. Pehle local pe do tags try karo.

**Edges:** revisionHistoryLimit 0 undo ka rasta kaat deta hai.
:::

## Assignment

Deployment YAML likho jisme RollingUpdate ho, maxUnavailable 1, maxSurge 1, aur readinessProbe /ready port 8080. Do image tags ka plan likho. Cluster ho to pehla tag apply karo, doosra set karke rollout status dekho, phir undo. Cluster na ho to stuck rollout ka reason aur undo ka matlab likho. Company release ka number mat likhna.

## Q&A

:::qa
Rolling update Ready ko gate kyun banata hai?
---
Naya pod Ready hone ke baad hi purana hata, bounds ke andar. Readiness kabhi pass na ho to rollout atak jaata hai aur purane pods traffic lete rehte hain.

maxSurge extra pods hai. maxUnavailable kitne gayab ho sakte hain. Dono zero progress rok dete hain. Probe galat ho to release rukti hai, kabhi safety kabhi galti.
:::

:::qa
Recreate kab chahte ho?
---
Jab do versions ek saath na chal sakti hon, jaise incompatible schema. Overlap nahi hota, downtime hota hai. Rolling stateless app ke liye hai.

Surge numbers Recreate pe ignore hote hain. Type file mein likho. Default RollingUpdate hai. Users ko downtime pata hona chahiye.
:::

:::qa
rollout undo kya karta hai?
---
Pichhli revision pe wapas le jaata hai, jo ek purana ReplicaSet hai. Yeh naya rollout hai, magic rewind nahi. Readiness phir bhi lagti hai.

History padho. Galat number purana bug laata hai. ReplicaSet delete ho to revision gayab. change-cause annotation insaan ke liye hai.
:::

:::qa
Stuck rollout pe users ko kya milta hai?
---
Aksar purana version, jab maxUnavailable purane pods ko Available rehne de. Yeh bad replacement se better hai. Release finish nahi hoti.

Delete pod loop cause nahi hatata. Image fix ya undo. status waiting for readiness kehta hai. Pulling alag reason hai.
:::

:::qa
set image aur file mein farq kyun padta hai?
---
set image cluster badalta hai. File purani rehti hai. Agli apply purana tag wapas le aati hai. Emergency ke baad commit karo.

latest aur Always pull har baar naya ho sakta hai. Pin ya digest use karo. Template ke bahar ka change rollout nahi karta.
:::

:::qa
Migration rolling ko unsafe kab banati hai?
---
Jab purane pods naya schema na padh sakein. Overlap unhe tod deta hai. Backward compatible change safe hai. Incompatible change Recreate ya do step maangti hai.

Strategy design ko follow karti hai. Sample stateless hai. Local pe do tags se practice karo, company cluster pe pehli baar nahi.
:::

