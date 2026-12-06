---
title: Deployments
slug: deployments
section: kubernetes
code: none
description: "Replica ek pod hai jo same template se banta hai. Deployment us count ko zinda rakhta hai."
tags: [kubernetes, deployment, replica]
---

## Introduction

Replica ek pod hai jo same template se banta hai. Agar aap replicas: 3 likhte ho, to aap teen aise pods maang rahe ho. Deployment woh object hai jo yeh count zinda rakhta hai. Ek pod mar jaaye to controller naya pod bana deta hai. Aap khud teen Pod YAML na likho. Ek template likho aur count do. Neeche Deployment ek ReplicaSet banata hai, aur ReplicaSet pods banata hai. Roz aap ReplicaSet ko haath se create nahi karte. Aap Deployment apply karte ho. Rolling update baad ka chapter hai. Yahan count aur self-heal hai.

selector.matchLabels woh labels hain jin se ReplicaSet apne pods pehchanta hai. template.metadata.labels wahi hone chahiye. Match na ho to API object reject karti hai. Yeh guard hai taaki aap doosre app ke pods na gin lo. Image menu-api:1.2 demo hai. Teen replicas ek chhota example hai, kisi company ka traffic capacity number nahi. kubectl get deploy READY column dikhata hai, jaise 3/3. 2/3 ka matlab ek pod abhi ready nahi. Describe se reason nikalo. Cluster na ho to bhi YAML ka shape seekho.

## 1. Count

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Count
subtitle: Jaise Swiggy Count dikhaye
nodes: Spec | Count | Name
captions: pod | n | gen
pill: ok | focus
step: 1. Spec | template ek pod spec hai. | focus: 0
step: 2. Count | replicas us spec ki ginati hai. | focus: 1
step: 3. Name | Pod ka naam Deployment generate karti hai. | focus: 2
:::

### 1.1 Template

:::steps
title: Template
subtitle: Jaise Swiggy aur Template
nodes: Spec | Count | Name
captions: pod | n | gen
pill: ok | focus
step: 1. Spec | template ek pod spec hai. | focus: 0
step: 2. Count | replicas us spec ki ginati hai. | focus: 1
step: 3. Name | Pod ka naam Deployment generate karti hai. | focus: 2
:::

Bare pod ka naam aap dete ho. Deployment pods ke naam khud banati hai, jaise menu-api-7d9f-abc. Aap un naam ko manifest mein nahi likhte. Template labels app: menu-api hain. Har replica wahi labels leta hai. Isliye Service baad mein un teeno ko ek saath choose kar sakti hai. Image badalne se naya rollout hota hai. Abhi image ko pin karke rakho. replicas ko 1 se shuru kar sakte ho jab aap seekh rahe ho. 3 isliye hai taaki ek ke marne pe do bachain, picture mein.

kubectl scale deployment menu-api --replicas=4 count badalta hai bina file ke. Agli apply purani file ka count wapas le aayegi agar file mein 3 hai. Isliye source of truth file rakho aur scale ke baad file update karo, ya scale ko sirf emergency maano. Git mein file hai. Cluster mein actual hai. Dono alag ho jayein to agli apply surprise karti hai. Team ko yahi rule do: jo production mein hai, woh file mein hai.

### 1.2 ReplicaSet

:::steps
title: ReplicaSet
subtitle: Jaise Swiggy aur ReplicaSet
nodes: Own | Old | Hands
captions: dep | keep | no
pill: ok | focus
step: 1. Own | Deployment ReplicaSet ko own karti hai. | focus: 0
step: 2. Old | Purana ReplicaSet rollback ke liye reh sakta hai. | focus: 1
step: 3. Hands | Use haath se edit mat karo. | focus: 2
:::

kubectl get rs ReplicaSets dikhata hai. Naam mein deployment ka prefix hota hai aur ek hash. DESIRED aur CURRENT count hote hain. Aap rs ko delete kar doge to Deployment naya bana sakti hai, ya aap pods ka malik kho doge. Isliye rs ko chhodo. Rollback purane ReplicaSet ko scale up karke karta hai. Woh rolling chapter ka detail hai. Abhi itna: ek Deployment, ek current ReplicaSet, N pods. Hash template ka fingerprint hai. Template badla to naya hash.

Pod template ke andar wahi container fields hain jo bare pod mein thin: name, image, ports. Resources yahan likh sakte ho. Request ke bina scheduler tight fit nahi jaanta. Limit ke bina ek pod node bhar sakta hai. Sample mein resources nahi hain taaki YAML chhoti rahe. Production mein CPU aur memory request likho. Unit m CPU ke liye hai, Mi memory ke liye. 100m ka matlab 0.1 CPU. Yeh company sizing nahi hai. Yeh unit ka matlab hai.

## 2. Selector

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Selector
subtitle: Jaise Swiggy Selector dikhaye
nodes: Sel | Lab | Api
captions: want | have | no
pill: ok | focus
step: 1. Sel | selector bataata hai kaun se pods mere hain. | focus: 0
step: 2. Lab | template labels wahi hone chahiye. | focus: 1
step: 3. Api | Mismatch pe API reject karti hai. | focus: 2
:::

### 2.1 Match zaroori hai

:::steps
title: Match zaroori hai
subtitle: Jaise Swiggy aur Match zaroori hai
nodes: Sel | Lab | Api
captions: want | have | no
pill: ok | focus
step: 1. Sel | selector bataata hai kaun se pods mere hain. | focus: 0
step: 2. Lab | template labels wahi hone chahiye. | focus: 1
step: 3. Api | Mismatch pe API reject karti hai. | focus: 2
:::

Agar selector app: menu-api hai aur template label app: other hai, to create fail. Error selector does not match template labels jaisa hota hai. Yeh tab hota hai jab koi label rename kare aur selector bhool jaaye. Purane Deployment ka selector change karna mushkil hai. Woh immutable hota hai kai versions mein. Naya naam naya Deployment hai. Purane ko delete karke naya banana downtime ho sakta hai. Isliye pehle din label sahi rakho. app naam stable rakho.

Selector zyada pods utha sakta hai agar do apps same label use karen. Isliye label specific rakho, app: menu-api, sirf app: web nahi jab kai web hon. Namespace alag hone se crash nahi hota, kyunki selector namespace ke andar hai. Do namespaces same label rakh sakte hain. get -n se confirm karo. Galat namespace ki deployment empty lagti hai. Context aur namespace dono check karo, pod chapter jaisa.

### 2.2 Self-heal

:::steps
title: Self-heal
subtitle: Jaise Swiggy aur Self-heal
nodes: Die | New | Node
captions: pod | rs | move
pill: ok | focus
step: 1. Die | Pod delete hone pe count girta hai. | focus: 0
step: 2. New | ReplicaSet naya pod banata hai. | focus: 1
step: 3. Node | Node gayab ho to pods dusri jagah ja sakte hain. | focus: 2
:::

kubectl delete pod menu-api-7d9f-abc ek replica hatata hai. Kuch seconds mein naya pod dikhta hai, naya naam, naya IP. Deployment ka replicas ab bhi 3 hai. Yeh self-heal hai. Aapne bug fix nahi kiya. Aapne count restore kiya. Agar pod CrashLoop mein hai, naya pod bhi wahi image se crash karega. Self-heal galat image ko theek nahi karta. Logs padho. Image theek karo. Phir naya template. Sirf delete pod karte rehna loop hai.

Node NotReady hone pe pods us node pe Unknown ya Pending dikh sakte hain. Controller dusri node pe naya pod bana sakta hai jab node ko dead maana jaaye. Isme time lagta hai. Turant magic nahi. PodDisruptionBudget production mein batata hai kam se kam kitne ready rehne chahiye jab aap jaan bujh kar node nikalo. Sample mein PDB nahi hai. Idea yaad rakho: voluntary drain aur accidental crash alag hain. Drain pe aap pods ko politely hataate ho.

## 3. Commands

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Commands
subtitle: Jaise Swiggy Commands dikhaye
nodes: Ready | Up | Avail
captions: col | age | serve
pill: ok | focus
step: 1. Ready | READY desired mein se ready hai. | focus: 0
step: 2. Up | UP-TO-DATE naye template pe hai. | focus: 1
step: 3. Avail | AVAILABLE traffic le sakta hai. | focus: 2
:::

### 3.1 get deploy

:::steps
title: get deploy
subtitle: Jaise Swiggy aur get deploy
nodes: Ready | Up | Avail
captions: col | age | serve
pill: ok | focus
step: 1. Ready | READY desired mein se ready hai. | focus: 0
step: 2. Up | UP-TO-DATE naye template pe hai. | focus: 1
step: 3. Avail | AVAILABLE traffic le sakta hai. | focus: 2
:::

kubectl get deploy menu-api READY 3/3 dikha sakta hai. UP-TO-DATE kitne pods latest template pe hain. AVAILABLE kitne minimum time se ready hain. Rollout ke dauran UP-TO-DATE aur AVAILABLE alag ho sakte hain. Abhi static count mein teeno 3 hone chahiye jab sab theek ho. 0/3 image pull ya crash hai. describe deployment events dikhata hai. ReplicaFailure wahan hota hai. get rs se dekho CURRENT 0 hai ya nahi.

kubectl get pods -l app=menu-api sirf is app ke pods hai. Teen lines, teen nodes pe ho sakte hain ya ek pe. Scheduler decide karta hai. Aap node spread baad mein anti-affinity se maang sakte ho. Abhi default theek hai. -o wide node dikhata hai. Agar teeno ek hi chhote node pe hain aur woh node mare, teeno saath jaayein. Production mein ek se zyada nodes chahiye. Sample cluster ek node bhi ho sakta hai. Picture ko limit samjho.

### 3.2 Apply aur diff

:::steps
title: Apply aur diff
subtitle: Jaise Swiggy aur Apply aur diff
nodes: Diff | File | Del
captions: see | truth | dep
pill: ok | focus
step: 1. Diff | kubectl diff apply se pehle dikhata hai. | focus: 0
step: 2. File | File hi commit hoti hai. | focus: 1
step: 3. Del | Deployment delete pods bhi hata deta hai. | focus: 2
:::

kubectl diff -f deploy.yaml cluster aur file ka farq dikhata hai. Apply se pehle yeh padho. Kuch bhi na ho to koi change nahi. Image line badli ho to sirf wahi dikhe. Poori -o yaml ko file mein mat daalna, pod chapter jaisa. status fields diff mein noise karti hain. Aap spec rakhte ho. Server status rakhta hai. Yeh Git jaisa hai: aap desired commit karte ho, cluster working tree hai. Galat analogy mat kheenchna. Idea sirf itna hai.

kubectl delete -f deploy.yaml Deployment aur uske pods hata deta hai. Service alag object hai, woh nahi mit-ta jab tak file mein na ho. Isliye alag files rakho: deploy.yaml aur service.yaml. Ek file mein dono --- se alag ho sakte hain, lekin is course ka parser ek document chahta hai, --- nahi. Do files safer hain yahan. Apply dono pe alag chalao. Delete bhi alag socho.

## 4. Kitne replicas

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Kitne replicas
subtitle: Jaise Swiggy Kitne replicas dikhaye
nodes: One | Three | Zero
captions: learn | demo | off
pill: ok | focus
step: 1. One | Seekhte waqt 1 kaafi hai. | focus: 0
step: 2. Three | 3 picture ke liye hai. | focus: 1
step: 3. Zero | 0 scale down hai, delete nahi. | focus: 2
:::

### 4.1 Ek se shuru

:::steps
title: Ek se shuru
subtitle: Jaise Swiggy aur Ek se shuru
nodes: One | Three | Zero
captions: learn | demo | off
pill: ok | focus
step: 1. One | Seekhte waqt 1 kaafi hai. | focus: 0
step: 2. Three | 3 picture ke liye hai. | focus: 1
step: 3. Zero | 0 scale down hai, delete nahi. | focus: 2
:::

replicas: 0 pods hata deta hai aur Deployment object rehta hai. Wapas 3 karne pe pods laut aate hain. Yeh delete se alag hai. Maintenance mein kabhi scale to zero hota hai. Bhool jao to app gayab lagti hai aur object get deploy mein maujood hota hai. READY 0/0 dekh kar samajh jao. Sample 3 rakhta hai. Production number capacity se aata hai, is file se nahi. Koi company ka 3 yahan claim nahi hai.

Do replicas tab theek hain jab ek node pe dono na hon aur aap ek ki death seh sako. Teen odd number hai taaki baad mein quorum jaisa soch sake, lekin stateless app ko quorum nahi chahiye. Menu API stateless maano: koi local disk nahi. Stateful set alag object hai, database ke liye. Use Deployment mein database mat chalao jab tak aap volume aur identity na samjho. Sample stateless hai. Volume chapter Docker ka tha. Yahan pod disk ephemeral hai.

### 4.2 File chhoti rakho

:::steps
title: File chhoti rakho
subtitle: Jaise Swiggy aur File chhoti rakho
nodes: Spec | No | Pin
captions: only | status | tag
pill: ok | focus
step: 1. Spec | Sirf spec jo aap chahte ho. | focus: 0
step: 2. No | status file mein mat likho. | focus: 1
step: 3. Pin | Image tag pin karo. | focus: 2
:::

Generated fields, jaise creationTimestamp, file mein nahi. kubectl apply unhe ignore ya conflict karta hai. Apni file ko haath se likho, get -o yaml se copy karke nahi. Tag 1.2 hai. latest nahi. Registry move kar sakti hai, phir bhi latest se behtar. Digest baad mein. Abhi tag aur replica count aur labels. Teen cheezein yaad rakho. Baaki probes aur resources agle chapters mein judenge. Unhe abhi khali chhod sakte ho.

Namespace file mein metadata.namespace se likh sakte ho. Sample default pe depend karta hai, isliye field nahi hai. Team namespace use kare to field likho taaki galat context pe bhi sahi kamra ho. Yeh extra safety hai. Demo mein optional hai. Company namespace ka naam guess mat karo. Apna local namespace default rakho jab tak aapne banaya na ho.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Ek team jaise Swiggy teen replicas maang sakti hai taaki ek pod girne pe doosra chal raha ho. Yeh Swiggy ka private count nahi hai, sirf Deployment ka idea hai.
en: A team like Swiggy can ask for three replicas so another pod is running if one falls. This is not a private count from Swiggy. It is the Deployment idea.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

replicas 3 ek chhota example hai, kisi company ki capacity nahi. selector aur template labels same hain. Image tag pin hai.

```yaml deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: menu-api
  labels:
    app: menu-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: menu-api
  template:
    metadata:
      labels:
        app: menu-api
    spec:
      containers:
        - name: api
          image: menu-api:1.2
          ports:
            - containerPort: 8080
```

Example output, CI mein nahi chalta:

```output
deployment.apps/menu-api created
```

3/3 ka matlab teen replicas ready hain. Pod naam controller banata hai. Yeh local example hai.

```bash get-deploy.sh
kubectl apply -f deploy.yaml
kubectl get deploy menu-api
kubectl get pods -l app=menu-api
```

Example output, CI mein nahi chalta:

```output
deployment.apps/menu-api created
NAME       READY   UP-TO-DATE   AVAILABLE   AGE
menu-api   3/3     3            3           20s
NAME                        READY   STATUS    RESTARTS   AGE
menu-api-7d9f8b6c4-abcde   1/1     Running   0          20s
menu-api-7d9f8b6c4-fghij   1/1     Running   0          20s
menu-api-7d9f8b6c4-klmno   1/1     Running   0          20s
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: A replica is one pod from the template. The Deployment keeps the count. | Replica template se ek pod hai. Deployment count zinda rakhti hai.
line: The selector and the template labels must match. | Selector aur template labels match hone chahiye.
line: Deleting a pod restores the count. It does not fix a bad image. | Pod delete karna count restore karta hai. Galat image theek nahi karta.
line: I do not edit the ReplicaSet by hand. | Main ReplicaSet ko haath se edit nahi karta.
line: The file is the source of truth for the replica count. | Replica count ki source of truth file hai.
line: replicas zero keeps the object. Delete removes it. | replicas zero object rakhta hai. Delete use hataata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Count.** Bare pod ka naam aap dete ho. Deployment pods ke naam khud banati hai, jaise menu-api-7d9f-abc. Aap un naam ko manifest mein nahi likhte. Template labels app: menu-api hain. Har replica wahi labels leta hai. Isliye Service baad mein un teeno ko ek saath choose kar sakti hai. Image badalne se naya rollout hota hai. Abhi image ko pin karke rakho. replicas ko 1 se shuru kar sakte ho jab aap seekh rahe ho. 3 isliye hai taaki ek ke marne pe do bachain, picture mein.
- **2. Selector.** Agar selector app: menu-api hai aur template label app: other hai, to create fail. Error selector does not match template labels jaisa hota hai. Yeh tab hota hai jab koi label rename kare aur selector bhool jaaye. Purane Deployment ka selector change karna mushkil hai. Woh immutable hota hai kai versions mein. Naya naam naya Deployment hai. Purane ko delete karke naya banana downtime ho sakta hai. Isliye pehle din label sahi rakho. app naam stable rakho.
- **3. Commands.** kubectl get deploy menu-api READY 3/3 dikha sakta hai. UP-TO-DATE kitne pods latest template pe hain. AVAILABLE kitne minimum time se ready hain. Rollout ke dauran UP-TO-DATE aur AVAILABLE alag ho sakte hain. Abhi static count mein teeno 3 hone chahiye jab sab theek ho. 0/3 image pull ya crash hai. describe deployment events dikhata hai. ReplicaFailure wahan hota hai. get rs se dekho CURRENT 0 hai ya nahi.
- **4. Kitne replicas.** replicas: 0 pods hata deta hai aur Deployment object rehta hai. Wapas 3 karne pe pods laut aate hain. Yeh delete se alag hai. Maintenance mein kabhi scale to zero hota hai. Bhool jao to app gayab lagti hai aur object get deploy mein maujood hota hai. READY 0/0 dekh kar samajh jao. Sample 3 rakhta hai. Production number capacity se aata hai, is file se nahi. Koi company ka 3 yahan claim nahi hai.

## Practice Questions

1. Replica kya hai?

:::answer
**Jawab:** Ek pod jo Deployment ke template se banta hai. replicas: 3 ka matlab teen aise pods.

1. Aap teen alag Pod files nahi likhte.
2. Naam controller generate karta hai.
3. Labels har replica pe same hote hain.
4. Count file mein source of truth hai.

**Edges:** scale command file se drift kar sakti hai. File update karo.
:::

2. Selector match kyun zaroori hai?

:::answer
**Jawab:** Warna ReplicaSet galat pods gin sakta hai, isliye API mismatch reject karti hai.

1. matchLabels template labels ke barabar hon.
2. Selector aksar immutable hota hai.
3. Label specific rakho.
4. Namespace ke bahar selector nahi jaata.

**Edges:** Do apps same label use karen to count galat ho sakta hai.
:::

3. Pod delete karne pe Deployment kya karti hai?

:::answer
**Jawab:** Count girta hai, phir naya pod banta hai. replicas number same rehta hai.

1. Naya naam aur naya IP hota hai.
2. Yeh bug fix nahi hai.
3. CrashLoop wali image naya pod bhi crash karti hai.
4. Logs padho, phir template badlo.

**Edges:** Self-heal galat config ko theek nahi karta.
:::

4. ReplicaSet ko haath se kyun nahi badalte?

:::answer
**Jawab:** Deployment uska owner hai. Aap edit karoge to controller wapas likh dega ya rollout tootega.

1. get rs hash dikhata hai.
2. Hash template ka fingerprint hai.
3. Rollback purane rs ko scale karta hai.
4. Delete rs pods ka owner hata sakta hai.

**Edges:** Roz ka object Deployment hai, ReplicaSet nahi.
:::

5. READY 2/3 ka matlab kya hai?

:::answer
**Jawab:** Teen maange gaye, do ready hain. Ek abhi pending, pull, ya crash hai.

1. describe events dekho.
2. get pods -l se kaun sa pod hai woh dekho.
3. UP-TO-DATE latest template ka count hai.
4. 0/3 aksar image ya crash hai.

**Edges:** Ek node pe teeno pods us node ki death se saath jaate hain.
:::

6. replicas: 0 delete se kaise alag hai?

:::answer
**Jawab:** 0 pods hataata hai aur Deployment object rakhta hai. Delete object bhi hataata hai.

1. READY 0/0 scale down hai.
2. Wapas 3 karne pe pods aate hain.
3. Service alag file mein rehti hai.
4. --- is course ke YAML mein mat use karo.

**Edges:** Database ko is sample Deployment mein mat chalao. Yeh stateless hai.
:::

## Assignment

deploy.yaml likho: Deployment menu-api, replicas 3, selector aur template label app menu-api, image menu-api:1.2, containerPort 8080. kubectl diff aur apply tabhi jab local cluster ho. Ek pod delete karke dekho naya naam aata hai ya nahi. Cluster na ho to replica define karo aur selector mismatch ka result likho. Company ka replica count guess mat karna.

## Q&A

:::qa
Replica aur Deployment ko ek saath samjhao.
---
Replica ek pod hai jo template se banta hai. Deployment replicas count zinda rakhta hai. Neeche ReplicaSet pods banata hai. Aap rs ko haath se nahi banate.

Pod marne pe naya pod aata hai, naya IP ke saath. Yeh self-heal hai, bug fix nahi. Galat image naya pod bhi crash karti hai. Count file mein rakho. scale se drift ho sakta hai.
:::

:::qa
Selector match na kare to kya hota hai?
---
API object create reject karti hai. ReplicaSet galat pods na gin le, isliye template labels aur matchLabels same hone chahiye. Selector baad mein change karna mushkil hai.

Label specific rakho. Do apps same label na dein. Selector namespace ke andar hai. Galat namespace empty list hai. Pehle din app naam stable rakho.
:::

:::qa
READY, UP-TO-DATE, aur AVAILABLE ka farq kya hai?
---
READY abhi ready pods hain, desired ke against. UP-TO-DATE latest template pe hain. AVAILABLE minimum time se ready hain. Static picture mein teeno count ke barabar hote hain.

Rollout ke dauran yeh alag ho jaate hain. 0/3 pull ya crash hai. describe aur get pods -l se kaun sa pod hai woh dekho. Ek node pe teeno ek hi failure se ja sakte hain.
:::

:::qa
Self-heal kab kaam nahi karta?
---
Jab image ya config hi galat ho. Naya pod wahi template se banta hai aur wahi crash karta hai. Delete pod loop hai. Logs aur template fix chahiye.

Node death pe naya pod dusri node pe ja sakta hai, lekin turant nahi. PDB voluntary drain ke liye hai. Sample mein PDB nahi. Stateless app maano. Database Deployment mein mat daalo.
:::

:::qa
replicas 0 aur delete mein kya farq hai?
---
0 pods hataata hai, Deployment rehti hai, wapas scale pe pods aate hain. delete object aur pods dono hataata hai. Service alag file mein bachi rehti hai.

READY 0/0 dekh kar scale down pehchano. --- se do objects ek file mein mat jodo is course mein. Parser ek document chahta hai. Do files apply karo.
:::

:::qa
Deployment YAML mein kya nahi likhte?
---
status, creationTimestamp, aur generated pod names. Sirf spec: replicas, selector, template, image tag. get -o yaml ko commit mat karo.

latest tag mat use karo. Resources production mein likho, sample mein chhode gaye hain taaki file chhoti rahe. 100m ka matlab 0.1 CPU hai, company size nahi. Namespace tab likho jab team use karti ho.
:::

