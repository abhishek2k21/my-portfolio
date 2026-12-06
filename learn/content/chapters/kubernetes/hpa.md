---
title: "Horizontal Pod Autoscaler"
slug: hpa
section: kubernetes
code: none
description: "HPA replica count ko metric se badalta hai. CPU percent request ke against hota hai, limit ke nahi."
tags: [kubernetes, hpa, autoscaling]
---

## Introduction

Horizontal Pod Autoscaler Deployment ke replicas ko metric ke hisaab se badalta hai. CPU utilization us percent ko kehte hain jitna pod apni CPU request use kar raha hai, limit ko nahi. 70 percent ka matlab request ka 70 percent. Request missing ho to percent ka base nahi banta aur HPA compute nahi kar paata. metrics-server ya koi metrics source chahiye. Bina uske status mein failed to get cpu utilization aata hai. minReplicas aur maxReplicas bounds hain. Sample 2 aur 6 hai. Yeh kisi company ka traffic capacity nahi hai. Yeh file ka shape hai.

CPU metric chalne wale pod se aati hai. minReplicas 0 sirf tab jab koi aur metric ho jo zero pods pe bhi signal de. Sirf CPU pe min 1 ya zyada rakho, warna measure karne ke liye pod hi nahi. Sample min 2 rakhta hai taaki ek pod ki death pe doosra bacha rahe. Scale up jaldi aur scale down dheere hota hai, taaki flap na ho. behavior block is detail ko set karta hai. Sample default chhodta hai. kubectl get hpa TARGETS aur REPLICAS dikhata hai. Unknown target ka matlab metrics nahi mili.

## 1. Request hi base hai

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon CPU request ke hisaab se replica count badal sakti hai. Yeh Amazon ka private traffic number nahi hai, sirf HPA ka idea hai.
en: A team like Amazon can change replica count from CPU requests. This is not a private traffic number from Amazon. It is the HPA idea.
:::

:::steps
title: Request hi base hai
subtitle: Jaise Amazon Request hi base hai dikhaye
nodes: Req | Use | Lim
captions: base | now | cap
pill: ok | focus
step: 1. Req | Request denominator hai. | focus: 0
step: 2. Use | Usage abhi ki CPU hai. | focus: 1
step: 3. Lim | Limit percent ka base nahi hai. | focus: 2
:::

### 1.1 CPU percent

:::steps
title: CPU percent
subtitle: Jaise Amazon aur CPU percent
nodes: Req | Use | Lim
captions: base | now | cap
pill: ok | focus
step: 1. Req | Request denominator hai. | focus: 0
step: 2. Use | Usage abhi ki CPU hai. | focus: 1
step: 3. Lim | Limit percent ka base nahi hai. | focus: 2
:::

Pod spec mein resources.requests.cpu 100m likho. 100m 0.1 CPU hai. HPA averageUtilization 70 ka matlab hai average use 70m ke aas paas ho to desired replicas adjust ho. Limit 500m ho to bhi percent request se hai. Log limit ko base maan lete hain aur surprise hote hain. Interview mein yeh sentence bolo. Bina request ke HPA CPU metric skip karta hai. Deployment chapter ne request ko optional chhoda tha. Autoscaling chahiye to request zaroori hai.

Memory metric bhi ho sakti hai, lekin memory scale up asaan aur scale down mushkil hai, kyunki process memory chhodta nahi. CPU is chapter ka metric hai. Do metrics hon to HPA unme se zyada replicas wala choose karta hai. Sample sirf CPU rakhta hai. Custom metric, jaise queue length, advanced hai. Woh tab jab aap CPU ko galat signal maano. CPU high hona hamesha zyada users nahi hota. Loop bhi CPU khaata hai. Metric ko samajh kar choose karo.

### 1.2 metrics-server

:::steps
title: metrics-server
subtitle: Jaise Amazon aur metrics-server
nodes: Top | Miss | Wait
captions: see | no | lag
pill: ok | focus
step: 1. Top | kubectl top pods metrics dikhata hai. | focus: 0
step: 2. Miss | top fail ho to HPA bhi andha hai. | focus: 1
step: 3. Wait | Metrics thodi der baad aati hain. | focus: 2
:::

kubectl top pods CPU aur memory dikhata hai jab metrics-server ho. error metrics not available ka matlab HPA bhi kaam nahi karega. Local kind mein metrics-server alag se lagta hai. Bina uske YAML valid hai aur scaler chup hai. get hpa TARGETS <unknown> dikhata hai. Pehle top theek karo, phir HPA. Yeh order debug ka hai. Company cluster pe metrics ho sakti hain. Sample assume nahi karta.

Metrics scrape interval ki wajah se HPA turant react nahi karta. Ek minute ka lag normal ho sakta hai. Load test ek second ka spike replicas nahi badalta. Lambe load se badalta hai. Isse flap kam hota hai. Agar aap chahte ho tez scale, behavior.scaleUp window chhota karo, jaan kar. Default se shuru karo. Sample behavior block nahi rakhta.

## 2. Bounds

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon CPU request ke hisaab se replica count badal sakti hai. Yeh Amazon ka private traffic number nahi hai, sirf HPA ka idea hai.
en: A team like Amazon can change replica count from CPU requests. This is not a private traffic number from Amazon. It is the HPA idea.
:::

:::steps
title: Bounds
subtitle: Jaise Amazon Bounds dikhaye
nodes: Min | Max | Dep
captions: floor | ceil | own
pill: ok | focus
step: 1. Min | min se neeche nahi jaata. | focus: 0
step: 2. Max | max se upar nahi jaata. | focus: 1
step: 3. Dep | Deployment replicas HPA ke baad uske control mein hai. | focus: 2
:::

### 2.1 min aur max

:::steps
title: min aur max
subtitle: Jaise Amazon aur min aur max
nodes: Min | Max | Dep
captions: floor | ceil | own
pill: ok | focus
step: 1. Min | min se neeche nahi jaata. | focus: 0
step: 2. Max | max se upar nahi jaata. | focus: 1
step: 3. Dep | Deployment replicas HPA ke baad uske control mein hai. | focus: 2
:::

HPA lagne ke baad aap kubectl scale karo to HPA thodi der mein apna number wapas likh deta hai. Dono owners mat banao. Ya file mein replicas HPA ke hawale, ya manual. Deployment YAML mein replicas tab bhi ho sakta hai, lekin HPA use overwrite karega. Git mein min aur max source of truth rakho. replicas ko comment se likho ki HPA own karta hai, taaki reviewer scale na kare. Sample HPA file alag hai.

max bahut bada ho to cluster khatam ho sakta hai, nodes full. max ko cluster capacity se jodo, anant nahi. min 2 sample mein ek pod ke fail hone pe capacity bachati hai. min 1 single replica hai, self-heal to hai lekin ek pod ki death pe short gap. CPU percent ke liye min 0 mat rakho. Kuch bhi measure nahi hoga. Scale to zero queue metric maangta hai. Woh is file mein nahi.

### 2.2 Targets

:::steps
title: Targets
subtitle: Jaise Amazon aur Targets
nodes: Avg | One | New
captions: all | hot | slow
pill: ok | focus
step: 1. Avg | averageUtilization saare pods ka average hai. | focus: 0
step: 2. One | Ek garam pod average ko chhupa sakta hai. | focus: 1
step: 3. New | Naya pod metrics late deta hai. | focus: 2
:::

HPA desired replicas roughly current times use/target hota hai. Exact formula version pe depend karti hai. Interview mein direction bolo, formula ratna nahi. Use target se zyada ho to scale up. Kam ho to scale down, dheere. Naye pods ki metrics missing ho to HPA unhe count mein carefully leta hai. Turant doosra scale nahi. Isse oscillation kam hoti hai. get hpa REPLICAS desired dikhata hai aur Deployment usse match karta hai jab scale ho chuka ho.

Readiness fail pods traffic nahi lete lekin CPU use kar sakte hain. HPA unhe apne hisaab mein le sakta hai. Galat readiness se aap scale karte raho aur traffic na badhe. Pehle probes theek karo, phir HPA. Dono chapters judte hain. Ek broken probe autoscaler ko bewakoof banati hai. Debug order: top, phir pod ready, phir hpa describe.

## 3. File

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon CPU request ke hisaab se replica count badal sakti hai. Yeh Amazon ka private traffic number nahi hai, sirf HPA ka idea hai.
en: A team like Amazon can change replica count from CPU requests. This is not a private traffic number from Amazon. It is the HPA idea.
:::

:::steps
title: File
subtitle: Jaise Amazon File dikhaye
nodes: Kind | Name | Api
captions: dep | same | apps
pill: ok | focus
step: 1. Kind | kind Deployment hai. | focus: 0
step: 2. Name | name Deployment ke naam se match kare. | focus: 1
step: 3. Api | apiVersion apps/v1 hai. | focus: 2
:::

### 3.1 scaleTargetRef

:::steps
title: scaleTargetRef
subtitle: Jaise Amazon aur scaleTargetRef
nodes: Kind | Name | Api
captions: dep | same | apps
pill: ok | focus
step: 1. Kind | kind Deployment hai. | focus: 0
step: 2. Name | name Deployment ke naam se match kare. | focus: 1
step: 3. Api | apiVersion apps/v1 hai. | focus: 2
:::

Galat name pe HPA kisi ko scale nahi karta aur condition mein fail dikhta hai. describe hpa events padho. AbleToScale false ho sakta hai. Target exist kare yeh pehla check hai. Phir metrics. Phir bounds. Teen checks. Sample menu-api Deployment se match karta hai. Doosri file ke bina HPA akela kuch nahi karta. Dono apply karo.

autoscaling/v2 current API hai. v1 purani hai, sirf CPU. v2 memory aur custom metrics ka shape rakhti hai. Sample v2 hai chahe metric CPU hi ho. Purani manifest v1 ho to samajh lo woh sirf CPU thi. Convert karte waqt request add karna mat bhoolna. v2 hone se request automatic nahi banti.

### 3.2 Describe

:::steps
title: Describe
subtitle: Jaise Amazon aur Describe
nodes: Cond | Evt | Unk
captions: why | lag | met
pill: ok | focus
step: 1. Cond | Conditions batati hain kyun nahi scale hua. | focus: 0
step: 2. Evt | Events scaling replica set dikhate hain. | focus: 1
step: 3. Unk | Unknown metrics missing hain. | focus: 2
:::

kubectl describe hpa menu-api conditions: AbleToScale, ScalingActive, ScalingLimited. ScalingLimited true ka matlab min ya max pe atak gaye. Aur load hai lekin max rok raha hai. Woh capacity ka signal hai, bug nahi hamesha. Events mein New size: 4 old size: 2 dikhta hai. Yeh history hai. get hpa ek line hai. describe reason hai. Pods ki tarah yahan bhi describe doosra command hai.

Delete hpa karne ke baad Deployment last replicas pe reh jaata hai. Woh wapas file wale number pe apne aap nahi jaata. Agli apply Deployment file ka number likhegi agar aap apply karo. Isliye HPA hataane se pehle socho current count kya hai. Surprise scale down ho sakta hai. Sample mein yeh operation carefully karo. Production mein change window.

## 4. Kya expect na karo

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon CPU request ke hisaab se replica count badal sakti hai. Yeh Amazon ka private traffic number nahi hai, sirf HPA ka idea hai.
en: A team like Amazon can change replica count from CPU requests. This is not a private traffic number from Amazon. It is the HPA idea.
:::

:::steps
title: Kya expect na karo
subtitle: Jaise Amazon Kya expect na karo dikhaye
nodes: Cpu | Fast | Cost
captions: sig | no | max
pill: ok | focus
step: 1. Cpu | CPU hamesha sahi signal nahi. | focus: 0
step: 2. Fast | Turant double users double pods nahi. | focus: 1
step: 3. Cost | max hi bill ka upper bound hai. | focus: 2
:::

### 4.1 Magic nahi

:::steps
title: Magic nahi
subtitle: Jaise Amazon aur Magic nahi
nodes: Cpu | Fast | Cost
captions: sig | no | max
pill: ok | focus
step: 1. Cpu | CPU hamesha sahi signal nahi. | focus: 0
step: 2. Fast | Turant double users double pods nahi. | focus: 1
step: 3. Cost | max hi bill ka upper bound hai. | focus: 2
:::

HPA capacity badhata hai, bug nahi theek karta. Leak CPU khaaye to aap max tak scale karoge aur phir ScalingLimited. Paise badhenge, bug rahega. Pehle profile, phir HPA. Interview mein yeh bolo. Autoscaler ko architect ka substitute mat banao. Woh ek controller hai jo ek metric dekhta hai. Metric galat ho to controller galat kaam sahi tarah karega.

Vertical Pod Autoscaler alag cheez hai. Woh request badalta hai, count nahi. Naam milta hai, kaam nahi. Is chapter ka H horizontal hai, count. V vertical hai, size. Dono ek saath advanced hain. Sample sirf H. Interview mein farq bolo taaki acronym mix na ho. Pehle horizontal count seekho, phir size ke baare mein sochna.

### 4.2 Local test

:::steps
title: Local test
subtitle: Jaise Amazon aur Local test
nodes: Load | Watch | Stop
captions: gen | hpa | down
pill: ok | focus
step: 1. Load | Load generator alag pod ho sakta hai. | focus: 0
step: 2. Watch | get hpa -w changes dikhata hai. | focus: 1
step: 3. Stop | Load band karo to dheere scale down. | focus: 2
:::

Local test mein ek pod se CPU burn karna mushkil hai agar request chhoti na ho. 100m pe chhota loop jaldi 70 percent cross kar sakta hai. Bada request test ko mushkil banata hai. Apne demo ke hisaab se request rakho. Company QPS mat copy karo. get hpa -w se TARGETS ko dekhte raho. Up hone ke baad load hatao aur dekho down slow hai. Woh default behavior hai, bug nahi.

Cluster chhota ho to max pods schedule nahi honge. Pending pods HPA ko aur confuse kar sakte hain. Pehle nodes ka capacity dekho, phir max. Kind ek node pe 6 replicas memory se Pending ho sakte hain. Sample number tab kam karo. YAML ka idea same rahega. Yeh practical limit hai, formula nahi.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com
hi: Ek team jaise Amazon CPU request ke hisaab se replica count badal sakti hai. Yeh Amazon ka private traffic number nahi hai, sirf HPA ka idea hai.
en: A team like Amazon can change replica count from CPU requests. This is not a private traffic number from Amazon. It is the HPA idea.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

min 2 aur max 6 example bounds hain, capacity number nahi. CPU 70 percent request ke against hai. Deployment mein requests.cpu hona chahiye.

```yaml hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: menu-api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: menu-api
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

Example output, CI mein nahi chalta:

```output
horizontalpodautoscaler.autoscaling/menu-api created
```

TARGETS unknown ho to metrics-server nahi hai. 40 percent example hai. Yeh company traffic nahi hai.

```bash get-hpa.sh
kubectl apply -f hpa.yaml
kubectl get hpa menu-api
```

Example output, CI mein nahi chalta:

```output
horizontalpodautoscaler.autoscaling/menu-api created
NAME       REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
menu-api   Deployment/menu-api   40%/70%   2         6         2          30s
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
line: The HPA percent is of the CPU request, not the limit. | HPA ka percent CPU request ka hai, limit ka nahi.
line: Without metrics-server the target stays unknown. | metrics-server ke bina target unknown rehta hai.
line: I keep min at least one for CPU, because a pod must exist to measure. | CPU ke liye main min kam se kam ek rakhta hoon, kyunki measure karne ko pod chahiye.
line: The HPA adds capacity. It does not fix a leak. | HPA capacity badhata hai. Leak theek nahi karta.
line: I do not fight the HPA with kubectl scale. | Main HPA se kubectl scale se nahi ladta.
line: Horizontal changes the count. Vertical changes the size. | Horizontal count badalta hai. Vertical size badalta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Request hi base hai.** Pod spec mein resources.requests.cpu 100m likho. 100m 0.1 CPU hai. HPA averageUtilization 70 ka matlab hai average use 70m ke aas paas ho to desired replicas adjust ho. Limit 500m ho to bhi percent request se hai. Log limit ko base maan lete hain aur surprise hote hain. Interview mein yeh sentence bolo. Bina request ke HPA CPU metric skip karta hai. Deployment chapter ne request ko optional chhoda tha. Autoscaling chahiye to request zaroori hai.
- **2. Bounds.** HPA lagne ke baad aap kubectl scale karo to HPA thodi der mein apna number wapas likh deta hai. Dono owners mat banao. Ya file mein replicas HPA ke hawale, ya manual. Deployment YAML mein replicas tab bhi ho sakta hai, lekin HPA use overwrite karega. Git mein min aur max source of truth rakho. replicas ko comment se likho ki HPA own karta hai, taaki reviewer scale na kare. Sample HPA file alag hai.
- **3. File.** Galat name pe HPA kisi ko scale nahi karta aur condition mein fail dikhta hai. describe hpa events padho. AbleToScale false ho sakta hai. Target exist kare yeh pehla check hai. Phir metrics. Phir bounds. Teen checks. Sample menu-api Deployment se match karta hai. Doosri file ke bina HPA akela kuch nahi karta. Dono apply karo.
- **4. Kya expect na karo.** HPA capacity badhata hai, bug nahi theek karta. Leak CPU khaaye to aap max tak scale karoge aur phir ScalingLimited. Paise badhenge, bug rahega. Pehle profile, phir HPA. Interview mein yeh bolo. Autoscaler ko architect ka substitute mat banao. Woh ek controller hai jo ek metric dekhta hai. Metric galat ho to controller galat kaam sahi tarah karega.

## Practice Questions

1. HPA CPU percent kis number se nikalta hai?

:::answer
**Jawab:** CPU request se, limit se nahi.

1. 100m 0.1 CPU hai.
2. 70 percent lagbhag 70m hai us request pe.
3. Bina request ke metric compute nahi hoti.
4. Limit ceiling hai, denominator nahi.

**Edges:** Memory scale down mushkil hai kyunki process memory nahi chhodta.
:::

2. metrics-server na ho to kya dikhta hai?

:::answer
**Jawab:** kubectl top fail hota hai aur hpa TARGETS unknown.

1. YAML phir bhi valid hai.
2. Pehle top theek karo.
3. Kind mein metrics-server alag se lagta hai.
4. Company cluster assume mat karo.

**Edges:** Scrape lag ki wajah se ek second ka spike scale nahi karta.
:::

3. minReplicas 0 CPU pe kyun nahi?

:::answer
**Jawab:** CPU measure karne ke liye chal raha pod chahiye.

1. Scale to zero queue metric maangta hai.
2. Sample min 2 hai.
3. max capacity se jodo.
4. HPA scale command ko overwrite kar deta hai.

**Edges:** Do owners mat banao. min aur max git mein rakho.
:::

4. ScalingLimited ka matlab kya hai?

:::answer
**Jawab:** Aap min ya max pe atak gaye. Aur load ho sakta hai.

1. Yeh hamesha bug nahi.
2. describe conditions dikhata hai.
3. Events new size old size dikhate hain.
4. Pending pods chhote cluster pe max tak nahi pahunchte.

**Edges:** HPA bug theek nahi karta. Leak max tak scale karega.
:::

5. Readiness HPA ko kaise bigadti hai?

:::answer
**Jawab:** NotReady pod traffic nahi leta lekin CPU use kar sakta hai. Average galat ho jaata hai.

1. Pehle probes theek karo.
2. Phir hpa describe.
3. Naye pods metrics late dete hain.
4. Turant doosra scale nahi hota.

**Edges:** Vertical autoscaler count nahi, request badalta hai.
:::

6. HPA delete ke baad replicas kahan rehte hain?

:::answer
**Jawab:** Last count pe. File wala number tab aata hai jab aap Deployment apply karo.

1. Surprise scale down ho sakta hai.
2. Pehle current count likho.
3. v2 API memory shape bhi rakhti hai.
4. v2 request automatic nahi banati.

**Edges:** Behavior default scale down dheere karta hai.
:::

## Assignment

hpa.yaml likho jo menu-api Deployment ko target kare, min 2, max 4, CPU averageUtilization 70. Deployment mein requests.cpu 100m add karne ka note likho. Cluster aur metrics-server hon to kubectl top aur get hpa chalao. Na hon to teen lines likho: request kyun base hai, metrics na hone pe kya dikhega, aur min 0 CPU pe kyun nahi. Company QPS mat likhna.

## Q&A

:::qa
HPA CPU ko kaise percent maanta hai?
---
Request ke against, limit ke against nahi. 100m request aur 70 percent ka matlab lagbhag 70m use. Bina request ke compute nahi hota.

Limit sirf ceiling hai. Interview mein yahi sentence kaafi hai. Memory metric scale down mushkil karti hai. Sample sirf CPU hai.
:::

:::qa
metrics-server kyun zaroori hai?
---
HPA usage kubectl top se wahi pipeline se aata hai. top fail ho to TARGETS unknown. YAML valid reh sakti hai.

Kind mein alag install hota hai. Company cluster pe hona assume mat karo. Pehle top, phir HPA. Scrape lag ek minute ho sakta hai.
:::

:::qa
min aur max kis cheez ko rokte hain?
---
min se neeche aur max se upar nahi. CPU pe min 0 mat rakho, measure karne ko pod chahiye. max cluster capacity se jodo.

HPA manual scale ko overwrite kar deta hai. Git mein min max rakho. ScalingLimited ka matlab bound pe ho. Hamesha bug nahi.
:::

:::qa
HPA leak ko kaise badhaata hai?
---
Leak CPU khata hai, HPA pods badhata hai, max pe rukta hai. Bill badhti hai, bug rehta hai. Pehle profile.

Readiness fail CPU use kar sakta hai bina traffic ke. Probes pehle theek karo. Autoscaler architect nahi hai.
:::

:::qa
v1 aur v2 HPA mein kya farq hai?
---
v1 CPU only thi. v2 memory aur custom metrics ka shape rakhti hai. Sample v2 hai. v2 request khud nahi banati.

Vertical Pod Autoscaler count nahi badalta, request badalta hai. H horizontal hai. Dono ke naam mix mat karo.
:::

:::qa
HPA hataane pe replicas kyun nahi girte?
---
Deployment last desired count pe rehti hai. File ka number tab likhta hai jab aap Deployment apply karte ho. Bina soche apply surprise scale down hai.

Pehle current replicas note karo. Behavior default down dheere karta hai. Delete ko change window mein rakho.
:::

