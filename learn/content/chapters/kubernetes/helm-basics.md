---
title: "Helm Basics"
slug: helm-basics
section: kubernetes
code: none
description: "Helm chart templates ka package hai. Release us chart ka ek install hai. Values default ko override karti hain."
tags: [kubernetes, helm, values]
---

## Introduction

Helm Kubernetes ke liye package tool hai. Chart templates aur default values ka bundle hai. Release us chart ka ek installed naam hai, jaise demo. Same chart do releases ho sakti hain, alag values ke saath. helm install pehli baar objects banata hai. helm upgrade unhe naye values se update karta hai. helm rollback purani revision pe wapas le jaata hai. Helm ke bina bhi kubectl apply chal sakta hai. Helm tab useful hai jab aap ek hi app ko kai environments mein repeat karte ho. Yeh Kubernetes ko replace nahi karta. Yeh YAML generate karta hai.

Templates Go template hain. Render se pehle woh hamesha valid YAML nahi hote. Is course ka parser unhe tabhi accept karta hai jab woh seedhe YAML hon. Isliye sample values.yaml hai, poora template nahi. helm template local render karta hai bina cluster ke. Output ko aankhon se padho, phir apply socho. values mein image tag, replicaCount, aur service port hote hain. Secret values file mein demo se zyada mat rakho. Company ka private chart yahan nahi hai. Public chart bhi review ke bina install mat karo.

## 1. Chart aur release

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Chart aur release
subtitle: Jaise Uber Chart aur release dikhaye
nodes: Chart | Rel | Val
captions: box | name | over
pill: ok | focus
step: 1. Chart | Chart templates ka folder hai. | focus: 0
step: 2. Rel | Release ek install ka naam hai. | focus: 1
step: 3. Val | Values defaults ko override karti hain. | focus: 2
:::

### 1.1 Package

:::steps
title: Package
subtitle: Jaise Uber aur Package
nodes: Chart | Rel | Val
captions: box | name | over
pill: ok | focus
step: 1. Chart | Chart templates ka folder hai. | focus: 0
step: 2. Rel | Release ek install ka naam hai. | focus: 1
step: 3. Val | Values defaults ko override karti hain. | focus: 2
:::

Chart.yaml naam aur version rakhta hai. templates/ folder mein Deployment aur Service hote hain, placeholders ke saath. values.yaml un placeholders ko bharta hai. Aap helm install demo ./mychart chalaoge to release demo banti hai. Doosri command helm install demo-2 ./mychart alag release hai, alag objects, jab tak naam same na ho. Same release name doosri baar error de sakti hai. Upgrade usi naam pe hota hai. Install aur upgrade ko mix mat karo. helm upgrade --install dono kaam karta hai: na ho to install, ho to upgrade.

helm list releases dikhata hai. helm status demo revision aur notes dikhata hai. helm uninstall demo objects hata deta hai jo chart ne banaye. Kuch resources, jaise PVC, annotation se reh sakti hain. Uninstall ko delete samjho aur pehle status padho. Namespace -n se alag hota hai. Galat namespace mein release dikhai nahi deti. helm list -A sab namespaces, carefully. Company cluster pe list chala kar dusre team ki release mat uninstall karna.

### 1.2 Values

:::steps
title: Values
subtitle: Jaise Uber aur Values
nodes: Def | File | Set
captions: file | -f | one
pill: ok | focus
step: 1. Def | Chart ki values.yaml default hai. | focus: 0
step: 2. File | -f aapki file override karti hai. | focus: 1
step: 3. Set | --set ek key ke liye hai. | focus: 2
:::

helm install demo ./mychart -f values-demo.yaml aapki file se image tag aur replicaCount badal sakta hai. --set image.tag=1.2 ek value ke liye hai. Bahut saare --set review mein mushkil hain. File behtar hai, git mein dikhti hai. Nested keys dot se milti hain: image.tag. Galat key chup chap ignore ho sakti hai aur aap sochte ho tag badla. helm get values demo dikhata hai cluster pe kya laga. Usse file se compare karo. Drift yahan bhi hota hai.

Default values ko poora copy karke commit mat karo agar aap sirf do keys badal rahe ho. Chhoti override file kaafi hai. Baaki chart default se aayega. Chart upgrade pe aapki chhoti file kam tootegi. Poori copy purane defaults ko jam kar deti hai. Yeh Helm ka common advice hai. Sample values chhoti hai: replicaCount, image, service. Secret key is file mein nahi.

## 2. Render

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Render
subtitle: Jaise Uber Render dikhaye
nodes: Local | Yaml | Read
captions: no | out | eye
pill: ok | focus
step: 1. Local | template cluster se baat nahi karta. | focus: 0
step: 2. Yaml | Output rendered YAML hai. | focus: 1
step: 3. Read | Apply se pehle padho. | focus: 2
:::

### 2.1 helm template

:::steps
title: helm template
subtitle: Jaise Uber aur helm template
nodes: Local | Yaml | Read
captions: no | out | eye
pill: ok | focus
step: 1. Local | template cluster se baat nahi karta. | focus: 0
step: 2. Yaml | Output rendered YAML hai. | focus: 1
step: 3. Read | Apply se pehle padho. | focus: 2
:::

helm template demo ./mychart stdout pe YAML deta hai. Aap diff dekh sakte ho. kubectl apply --dry-run=client bhi local check hai, thoda alag. Helm ka template chart ke if aur range ko expand karta hai. Galat values pe aap empty image dekhoge. Wahi mauka hai rokne ka. CI mein helm template aur kubeconform jaise tools YAML check karte hain. Yeh site Helm binary nahi chalati. Aap local pe chalao agar helm installed ho.

Rendered output mein labels helm.sh/chart aur app.kubernetes.io/instance aate hain. Woh release ko objects se jodte hain. Unhe haath se mat mitana. Helm unse ownership jaanta hai. Do charts same object naam pe fight karte hain. Naam values se unique rakho, ya release name use karo. Sample repository demo/web hai, real registry nahi. Tag 1.0.0 pin hai.

### 2.2 Upgrade aur rollback

:::steps
title: Upgrade aur rollback
subtitle: Jaise Uber aur Upgrade aur rollback
nodes: Up | Back | Hist
captions: rev | old | list
pill: ok | focus
step: 1. Up | Upgrade nayi revision banati hai. | focus: 0
step: 2. Back | Rollback purani revision lagati hai. | focus: 1
step: 3. Hist | helm history number dikhati hai. | focus: 2
:::

helm upgrade demo ./mychart -f values-demo.yaml revision 2 banati hai. Pods tab roll honge jab template badle, jaise image tag. Sirf values same hon to kuch pods na hilain. helm history demo revisions dikhati hai. helm rollback demo 1 revision 1 ke values wapas laati hai. Yeh bhi ek upgrade jaisa roll hai. Kubernetes rollout undo se alag command hai, lekin idea milta-julta hai: pichhli desired state. Dono ko ek command mat samajhna.

Failed upgrade beech mein secrets ya hooks chhod sakti hai. helm status dekho. --atomic fail pe rollback karta hai. Useful hai aur slow ho sakta hai. Sample atomic nahi likhta. Naam jaan lo. Hooks pre-install jobs hain. Galat hook install ko atka deta hai. Jab tak chart aapka na ho, hooks ko andhere mein mat badlo. Public chart ke hooks padho.

## 3. Kab use karein

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Kab use karein
subtitle: Jaise Uber Kab use karein dikhaye
nodes: Env | One | Team
captions: many | skip | own
pill: ok | focus
step: 1. Env | Kai environments ek chart. | focus: 0
step: 2. One | Ek file ho to kubectl kaafi hai. | focus: 1
step: 3. Team | Chart tab jab team use maintain kare. | focus: 2
:::

### 3.1 Repeat

:::steps
title: Repeat
subtitle: Jaise Uber aur Repeat
nodes: Env | One | Team
captions: many | skip | own
pill: ok | focus
step: 1. Env | Kai environments ek chart. | focus: 0
step: 2. One | Ek file ho to kubectl kaafi hai. | focus: 1
step: 3. Team | Chart tab jab team use maintain kare. | focus: 2
:::

Ek Deployment YAML seedhi hai. Helm tab jab aap demo aur prod mein sirf tag aur replicas badalte ho. Template ek baar likho. Values alag. Yeh DRY hai. Yeh complexity bhi hai: debug rendered YAML mein hota hai, source template mein nahi. Junior ko pehle plain YAML aani chahiye, phir Helm. Is course ka order wahi hai. Aap Deployments pehle seekh chuke ho.

Chart version aur app version alag ho sakte hain. Chart.yaml version package ka hai. App version image ka ho sakta hai. Dono ko ek number mat samajhna. Upgrade chart version ka matlab templates badle. App version ka matlab image badli. Release history dono ko dhyaan mein rakhti hai. Interview mein yeh farq bolo.

### 3.2 Trust

:::steps
title: Trust
subtitle: Jaise Uber aur Trust
nodes: Pub | Repo | Pin
captions: read | add | ver
pill: ok | focus
step: 1. Pub | Public chart padh ke install karo. | focus: 0
step: 2. Repo | helm repo add source hai. | focus: 1
step: 3. Pin | Chart version pin karo. | focus: 2
:::

helm repo add naam URL hai. Woh code download karta hai jo aapke cluster mein chalega. Random repo mat jodo. Official chart bhi values mein ClusterIP ke bajaye LoadBalancer khol sakta hai. values dekho. helm show values chart pin karke padho. Version pin karo, latest chart mat. Image tag bhi pin. Do pins. Sample repository demo/web hai, repo add ka URL nahi.

OCI registry se bhi chart aa sakti hai. Command thodi alag hai. Idea same hai: package, version, values. Is chapter mein folder chart kaafi hai. OCI naam jaan lo taaki error aaye to pehchaan sako. Cluster permission helm ko chahiye, wahi kubectl jaisi. Galat kubeconfig company cluster pe install kar dega. current-context pehle.

## 4. Debug render

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Debug render
subtitle: Jaise Uber Debug render dikhaye
nodes: Key | If | Out
captions: path | hide | read
pill: ok | focus
step: 1. Key | Galat values path empty string banata hai. | focus: 0
step: 2. If | if template poora object chhupa sakta hai. | focus: 1
step: 3. Out | Rendered YAML hi sach hai. | focus: 2
:::

### 4.1 Khali image

:::steps
title: Khali image
subtitle: Jaise Uber aur Khali image
nodes: Key | If | Out
captions: path | hide | read
pill: ok | focus
step: 1. Key | Galat values path empty string banata hai. | focus: 0
step: 2. If | if template poora object chhupa sakta hai. | focus: 1
step: 3. Out | Rendered YAML hi sach hai. | focus: 2
:::

Template image tag ka placeholder likhta hai. Values mein tag na ho to empty. Result image line invalid ho sakti hai. helm template yeh dikha deta hai. Apply se pehle pakdo. Values mein tag ke around quotes isliye hain taaki YAML number 1.0 ko float na samjhe. Yeh purana YAML surprise hai. Sample tag quoted hai. Parser us string ko value maanta hai.

if replicaCount template Deployment ko skip kar sakta hai. Aap sochte ho install hua, object hai hi nahi. Rendered file mein kind Deployment dhoondo. Na mile to if ne hata diya. Values ko true banana bhool gaye. Yeh Helm debug ka roz ka scene hai. Plain kubectl file mein if nahi hota, isliye woh aasan hai. Helm ki taqat yahi if hai aur yahi uska jhaar.

### 4.2 Uninstall

:::steps
title: Uninstall
subtitle: Jaise Uber aur Uninstall
nodes: Gone | Keep | Ns
captions: obj | pvc | check
pill: ok | focus
step: 1. Gone | uninstall chart ke objects hatata hai. | focus: 0
step: 2. Keep | Kuch PVC reh sakti hai. | focus: 1
step: 3. Ns | Namespace check karo. | focus: 2
:::

helm uninstall demo release record bhi hataata hai. history uske baad nahi milti. Data PVC pe ho to reh sakta hai. Pehle helm status se resources ki list dekho. Phir uninstall. Galat release naam doosri app hata dega. Naam demo rakho jab tak aap practice karo. Production naam meaningful hota hai. Sample demo hai.

Is course ka Kubernetes yahan package tak aata hai. Agla chapter kubectl se debug karega, chahe objects Helm se bane hon ya seedhi YAML se. Helm ke baad bhi get, describe, aur logs wahi hain. Package tool debugger ko replace nahi karta. Rendered YAML ko kubectl jaise padho. Chart sirf YAML banata hai, cluster nahi chalata.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber Helm chart se same app ko alag values se install kar sakti hai. Yeh Uber ka private chart nahi hai, sirf Helm ka idea hai.
en: A team like Uber can install the same app with different values through a Helm chart. This is not a private chart from Uber. It is the Helm idea.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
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
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh values file hai, Go template nahi. Tag quoted hai taaki YAML use number na samjhe. demo/web real registry nahi hai.

```yaml values.yaml
replicaCount: 2
image:
  repository: demo/web
  tag: "1.0.0"
service:
  type: ClusterIP
  port: 80
```

Example output, CI mein nahi chalta:

```output
Release "demo" has been upgraded. Happy Helming!
```

template cluster se baat nahi karta. Output mein kind Deployment hona chahiye. Yeh site helm binary nahi chalati.

```bash helm-template.sh
helm template demo ./mychart -f values.yaml
```

Example output, CI mein nahi chalta:

```output
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 2
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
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
line: A chart is the package. A release is one install of it. | Chart package hai. Release uska ek install hai.
line: I render with helm template before I upgrade. | Upgrade se pehle main helm template se render karta hoon.
line: I keep a short values file instead of copying every default. | Main chhoti values file rakhta hoon, har default copy karne ke bajaye.
line: I pin the chart version and the image tag. | Main chart version aur image tag dono pin karta hoon.
line: Helm rollback is not the same command as kubectl rollout undo. | Helm rollback kubectl rollout undo jaisa command nahi hai.
line: After Helm, I still debug with get, describe, and logs. | Helm ke baad bhi main get, describe, aur logs se debug karta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chart aur release.** Chart.yaml naam aur version rakhta hai. templates/ folder mein Deployment aur Service hote hain, placeholders ke saath. values.yaml un placeholders ko bharta hai. Aap helm install demo ./mychart chalaoge to release demo banti hai. Doosri command helm install demo-2 ./mychart alag release hai, alag objects, jab tak naam same na ho. Same release name doosri baar error de sakti hai. Upgrade usi naam pe hota hai. Install aur upgrade ko mix mat karo. helm upgrade --install dono kaam karta hai: na ho to install, ho to upgrade.
- **2. Render.** helm template demo ./mychart stdout pe YAML deta hai. Aap diff dekh sakte ho. kubectl apply --dry-run=client bhi local check hai, thoda alag. Helm ka template chart ke if aur range ko expand karta hai. Galat values pe aap empty image dekhoge. Wahi mauka hai rokne ka. CI mein helm template aur kubeconform jaise tools YAML check karte hain. Yeh site Helm binary nahi chalati. Aap local pe chalao agar helm installed ho.
- **3. Kab use karein.** Ek Deployment YAML seedhi hai. Helm tab jab aap demo aur prod mein sirf tag aur replicas badalte ho. Template ek baar likho. Values alag. Yeh DRY hai. Yeh complexity bhi hai: debug rendered YAML mein hota hai, source template mein nahi. Junior ko pehle plain YAML aani chahiye, phir Helm. Is course ka order wahi hai. Aap Deployments pehle seekh chuke ho.
- **4. Debug render.** Template image tag ka placeholder likhta hai. Values mein tag na ho to empty. Result image line invalid ho sakti hai. helm template yeh dikha deta hai. Apply se pehle pakdo. Values mein tag ke around quotes isliye hain taaki YAML number 1.0 ko float na samjhe. Yeh purana YAML surprise hai. Sample tag quoted hai. Parser us string ko value maanta hai.

## Practice Questions

1. Chart aur release ka farq kya hai?

:::answer
**Jawab:** Chart package hai. Release uska ek install naam hai.

1. Same chart do releases ho sakti hain.
2. upgrade --install dono cases cover karta hai.
3. uninstall objects hatata hai.
4. PVC reh sakti hai.

**Edges:** Galat namespace mein helm list khali dikhta hai.
:::

2. values.yaml poora default copy kyun nahi?

:::answer
**Jawab:** Chhoti override upgrade pe kam tootti hai. Poori copy purane defaults jam karti hai.

1. -f file git mein dikhti hai.
2. --set bahut saare review mein mushkil hain.
3. helm get values drift dikhata hai.
4. Galat key chup ignore ho sakti hai.

**Edges:** Tag ko quote karo taaki YAML use float na banaye.
:::

3. helm template cluster kyun nahi maangta?

:::answer
**Jawab:** Woh local render hai. Apply alag se hota hai.

1. if galat ho to object gayab ho sakta hai.
2. Empty image render mein dikhti hai.
3. Labels ownership ke liye hain.
4. Do charts same naam pe fight karte hain.

**Edges:** Yeh site Helm binary nahi chalati.
:::

4. Helm rollback aur kubectl rollout undo same kyun nahi?

:::answer
**Jawab:** Helm purani values aur templates lagata hai. kubectl ek Deployment ki purani revision.

1. helm history release ki hai.
2. Dono pichhli desired state ka idea hai.
3. Command alag hai.
4. Failed upgrade hooks chhod sakti hai.

**Edges:** --atomic fail pe rollback karta hai. Sample use nahi likhta.
:::

5. Public chart install se pehle kya dekho?

:::answer
**Jawab:** values, service type, aur pinned version.

1. LoadBalancer khula ho sakta hai.
2. Image tag bhi pin karo.
3. Random repo add mat karo.
4. current-context pehle dekho.

**Edges:** Chart version aur app version alag numbers hain.
:::

6. Plain YAML kab kaafi hai?

:::answer
**Jawab:** Jab ek environment ho aur repeat na ho.

1. Helm tab jab kai env same template hon.
2. Debug rendered file mein hota hai.
3. Junior pehle kubectl seekhe.
4. Secret values mein demo se zyada mat rakho.

**Edges:** OCI chart ka idea same hai, command alag.
:::

## Assignment

values.yaml likho jisme replicaCount 2, image repository demo/web, tag quoted 1.0.0, aur service type ClusterIP port 80 ho. Ek paragraph mein likho chart, release, aur values ka farq. Helm ho to kisi local chart pe helm template chalao aur kind Deployment dhoondo. Na ho to upgrade --install ka matlab likho. Public chart company cluster pe install mat karna.

## Q&A

:::qa
Helm Kubernetes se alag kaise hai?
---
Kubernetes objects chalata hai. Helm un objects ki YAML templates se banata hai aur release ke naam se track karta hai. Bina Helm ke kubectl apply kaafi hai jab file ek ho.

Chart package hai. Release install hai. Values override hain. upgrade --install na ho to install, ho to upgrade. Yeh scheduler nahi hai.
:::

:::qa
Render ke bina upgrade kyun risky hai?
---
Template if poora Deployment chhupa sakta hai. Galat key empty image bana sakti hai. helm template yeh local dikhata hai. Apply ke baad debug mushkil hota hai.

Labels ownership hain. Unhe mat mitana. Do charts same naam pe fight karte hain. Rendered YAML hi sach hai.
:::

:::qa
values mein tag quote kyun karte hain?
---
YAML 1.0 ko number bana sakta hai aur tag string bigad jaati hai. Quotes string rakhti hain. Sample 1.0.0 quoted hai.

Chhoti override file poori default copy se behtar hai. helm get values drift dikhata hai. Galat key chup ignore ho sakti hai.
:::

:::qa
Rollback kubectl undo se alag kyun hai?
---
Helm release ki purani values aur kai objects lagata hai. kubectl rollout undo ek Deployment ki revision hai. Idea milta hai, command aur scope alag hai.

helm history rollback se pehle padho. uninstall ke baad history nahi milti. --atomic fail pe rollback karta hai.
:::

:::qa
Public chart pe kya check karte ho?
---
Pinned chart version, image tag, aur service type. LoadBalancer aap kholna nahi chahte to values mein ClusterIP karo. Repo URL ko code samjho.

current-context galat cluster pe install kar dega. Chart version package hai. App version image ho sakti hai. Dono alag hain.
:::

:::qa
Helm ke baad debug kaise hota hai?
---
Rendered YAML ko kubectl se padho. get, describe, logs wahi hain. Package tool inki jagah nahi leta. Khali image ya missing kind render mein dikhta hai.

Namespace check karo. Uninstall se pehle status ki resource list dekho. PVC reh sakti hai. Company release uninstall mat karna.
:::

