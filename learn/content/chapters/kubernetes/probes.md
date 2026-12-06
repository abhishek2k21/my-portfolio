---
title: Probes
slug: probes
section: kubernetes
code: none
description: "Liveness restart karti hai, readiness Service se hatati hai, startup dheere boot ko time deti hai."
tags: [kubernetes, probe, readiness]
---

## Introduction

Probe ek check hai jo kubelet container ke andar ya uske port pe chalata hai. Teen tarah hain. Liveness fail ho to kubelet container restart karta hai. Readiness fail ho to pod Service endpoints se hat jaata hai, restart nahi hota. Startup dheere boot ke liye hai. Jab tak startup success na ho, liveness aur readiness wait karte hain. Isse slow Java app jaldi liveness se mar nahi jaata. httpGet path aur port leta hai. TCP socket ya command bhi ho sakti hai. Sample HTTP hai. Path /health aur /ready alag isliye hain kyunki zinda hona aur traffic lene ke layak hona alag sawal hain.

Liveness ko readiness ki jagah mat use karo. App abhi ready nahi, lekin process theek hai, to restart loop ban jaata hai. Readiness hatao, process ko jeene do. periodSeconds kitni der baad dubara check. failureThreshold kitni baar fail ke baad action. Startup ka failureThreshold 30 aur period 2 second lagbhag ek minute deta hai. Yeh company SLO nahi hai. Yeh slow start ka example hai. Galat probe CrashLoopBackOff banati hai jabki app theek hoti. Pehle bina liveness ke chalao, phir add karo.

## 1. Teen checks

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Teen checks
subtitle: Jaise Paytm Teen checks dikhaye
nodes: Dead | Restart | Care
captions: kill | new | loop
pill: ok | focus
step: 1. Dead | Fail ka matlab process atka maana jaata hai. | focus: 0
step: 2. Restart | Kubelet container restart karta hai. | focus: 1
step: 3. Care | Galat check restart loop hai. | focus: 2
:::

### 1.1 Liveness

:::steps
title: Liveness
subtitle: Jaise Paytm aur Liveness
nodes: Dead | Restart | Care
captions: kill | new | loop
pill: ok | focus
step: 1. Dead | Fail ka matlab process atka maana jaata hai. | focus: 0
step: 2. Restart | Kubelet container restart karta hai. | focus: 1
step: 3. Care | Galat check restart loop hai. | focus: 2
:::

Liveness tab hai jab process deadlock mein ho aur khud exit na kare. HTTP 500 ya timeout ko aap fail maan sakte ho. Sirf 200 success. App ke /health ko dependencies pe mat rakhna agar aap liveness use kar rahe ho. Database down ho to process restart se database nahi theek hota, aur saare pods saath restart ho jaate hain. Woh outage bada kar deta hai. Liveness sirf apni process ki sehat. Dependency ke liye readiness.

initialDelaySeconds pehle check se pehle wait hai. Startup probe ke baad yeh kam zaroori hai, kyunki startup hi wait karta hai. Dono laga doge to double wait. Sample startup use karta hai aur liveness pe initialDelay 0 rakhta hai. periodSeconds 10 hai. Bahut chhota period CPU aur log noise karta hai. Bahut bada period atke process ko der se pakadta hai. Beech ka number choose karo aur test karo. Company millisecond yahan nahi hai.

### 1.2 Readiness

:::steps
title: Readiness
subtitle: Jaise Paytm aur Readiness
nodes: Out | Live | Dep
captions: svc | stay | ok
pill: ok | focus
step: 1. Out | Fail endpoints se hataata hai. | focus: 0
step: 2. Live | Process chalta rehta hai. | focus: 1
step: 3. Dep | Dependency yahan check ho sakti hai. | focus: 2
:::

Readiness fail hone pe Service traffic nahi bhejti. Pod Running dikh sakta hai aur READY 0/1. Yeh CrashLoop nahi hai. Yeh theek design hai jab cache warm nahi hua ya database abhi nahi mila. Thodi der baad probe pass ho to endpoints mein wapas aa jaata hai. Client ko error tab kam milta hai. Liveness yahan lagao to kubelet restart karega aur warm cache phir se gayab. Interview mein yeh farq ek sentence mein bolo.

Readiness ko hamesha pass mat banao. Tab pod traffic le lega jab woh answer na de sake. Aur hamesha fail mat rakhna, warna endpoints hamesha khali. /ready ko sachchi check banao: listener up, zaroori config loaded. Bahar ki har dependency nahi, warna ek remote slow hone pe aap khud ko hata doge aur cascade banaoge. Judgment chahiye. Sample /ready alag path hai /health se.

## 2. Startup

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Startup
subtitle: Jaise Paytm Startup dikhaye
nodes: Hold | Fail | Once
captions: wait | kill | done
pill: ok | focus
step: 1. Hold | Startup success tak doosri probes rukti hain. | focus: 0
step: 2. Fail | Startup khud fail ho to container restart hota hai. | focus: 1
step: 3. Once | Success ke baad startup hat jaati hai. | focus: 2
:::

### 2.1 Slow boot

:::steps
title: Slow boot
subtitle: Jaise Paytm aur Slow boot
nodes: Hold | Fail | Once
captions: wait | kill | done
pill: ok | focus
step: 1. Hold | Startup success tak doosri probes rukti hain. | focus: 0
step: 2. Fail | Startup khud fail ho to container restart hota hai. | focus: 1
step: 3. Once | Success ke baad startup hat jaati hai. | focus: 2
:::

Java app 40 second le sakti hai. Liveness period 10 aur failureThreshold 3 ho to 30 second mein restart. App kabhi ready nahi hoti. Startup failureThreshold 30 aur period 2 second 60 second deta hai. Uske baad liveness normal period pe aati hai. Numbers example hain. Apni app ka start time measure karo, company ka nahi. Local container se time lo. Phir threshold usse thoda upar rakho.

Startup probe command bhi ho sakti hai, jaise ek file exist karti hai. httpGet tab jab server listen kare. Start se pehle server nahi sunta, isliye failureThreshold high rakho. TCP probe sirf port khula dekhti hai, HTTP 500 nahi. HTTP behtar hai jab aap status code chahte ho. Exec probe container ke andar command hai. Image mein woh binary honi chahiye. wget na ho to exec fail karega. Sample httpGet hai kyunki path clear hai.

### 2.2 Port

:::steps
title: Port
subtitle: Jaise Paytm aur Port
nodes: Same | Name | Local
captions: app | ok | in
pill: ok | focus
step: 1. Same | Probe port containerPort jaisa ho. | focus: 0
step: 2. Name | Named port bhi chal sakta hai. | focus: 1
step: 3. Local | Probe pod ke andar se aati hai. | focus: 2
:::

httpGet port 8080 container ka port hai, Service ka 80 nahi. Kubelet pod IP pe check karta hai. Galat port pe probe hamesha fail, phir liveness restart loop. describe events mein Liveness probe failed dikhega. Connection refused ka matlab galat port ya server abhi nahi. Timeout ka matlab process atka ya network policy. Pehle port match karo. Phir path.

Host header aur scheme bhi set ho sakte hain. Sample http hai. https tab jab container TLS sunta ho. Galat scheme fail. Abhi HTTP rakho. path /health ko app mein banao. 404 probe fail hai. Sirf nginx default page / pe 200 deta hai. /health 404 hai jab tak aap route na banayo. Isliye sample pay-api image maanti hai jo woh routes deti hai. nginx ko / pe probe karo agar wahi image ho.

## 3. Loops

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Loops
subtitle: Jaise Paytm Loops dikhaye
nodes: Dep | Ready | See
captions: no | yes | event
pill: ok | focus
step: 1. Dep | Dependency ko liveness mat banao. | focus: 0
step: 2. Ready | Use readiness banao. | focus: 1
step: 3. See | Events mein probe failed dikhega. | focus: 2
:::

### 3.1 Galat liveness

:::steps
title: Galat liveness
subtitle: Jaise Paytm aur Galat liveness
nodes: Dep | Ready | See
captions: no | yes | event
pill: ok | focus
step: 1. Dep | Dependency ko liveness mat banao. | focus: 0
step: 2. Ready | Use readiness banao. | focus: 1
step: 3. See | Events mein probe failed dikhega. | focus: 2
:::

Classic outage: database blink, liveness fail, saare pods restart, db pe connections ka naya storm. Readiness se pods endpoints se hat jaate aur process zinda rehta hai. DB wapas aaye to woh phir ready. Liveness sirf deadlock. Agar aap sure nahi, liveness hata do. Kubernetes bina liveness ke bhi chalega. Galat liveness se zyada nuksan hota hai. Yeh senior advice hai aur interview mein strong lagti hai.

restartPolicy Always Deployment pods ka default hai. Probe restart is policy se judi hai. Job mein Never ya OnFailure hota hai. Sample Deployment style app hai. Probe fail Job ko alag tarah treat karta hai. Is chapter ka focus long-running API hai. Batch job pe liveness mat chipkao bina soche. Job khatam honi chahiye, restart nahi.

### 3.2 Debug

:::steps
title: Debug
subtitle: Jaise Paytm aur Debug
nodes: Desc | Ready | Log
captions: ev | col | app
pill: ok | focus
step: 1. Desc | describe events probe line dikhata hai. | focus: 0
step: 2. Ready | READY 0/1 readiness fail ho sakta hai. | focus: 1
step: 3. Log | App log batati hai check kyun fail. | focus: 2
:::

kubectl describe pod pay-api ke events mein Warning Unhealthy aur HTTP probe failed. Message mein path aur status code hota hai. 404 alag hai connection refused se. Logs mein app ki line dekho. Agar events kehte hain probe failed aur logs khali hain, to path galat hai ya server bind nahi. get pod READY column 0/1 readiness ya start. RESTARTS badh rahe hon to liveness ya startup. Dono columns alag padho.

kubectl get pod -o yaml mein probes dikhti hain jo cluster ne store ki. File se compare karo. Agar file mein readiness hai aur object mein nahi, apply hui nahi. Context galat ho sakta hai. Phir se current-context. Probe debug bhi galat cluster pe time barbaad karti hai. Local pe ek pod se shuru karo.

## 4. Numbers

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Numbers
subtitle: Jaise Paytm Numbers dikhaye
nodes: Per | Fail | Time
captions: gap | n | prod
pill: ok | focus
step: 1. Per | periodSeconds gap hai. | focus: 0
step: 2. Fail | failureThreshold count hai. | focus: 1
step: 3. Time | Total time dono ka product hai. | focus: 2
:::

### 4.1 Threshold

:::steps
title: Threshold
subtitle: Jaise Paytm aur Threshold
nodes: Per | Fail | Time
captions: gap | n | prod
pill: ok | focus
step: 1. Per | periodSeconds gap hai. | focus: 0
step: 2. Fail | failureThreshold count hai. | focus: 1
step: 3. Time | Total time dono ka product hai. | focus: 2
:::

30 failures times 2 seconds is about 60 seconds, plus a little overhead. Startup ko itna do jitna aapka slowest normal start ho, plus margin. 3 failures times 10 seconds liveness ko 30 second deta hai atka process pakadne mein. Yeh mental math interview mein kaafi hai. Exact jitter kubelet add kar sakta hai. Number ko promise mat banao. Apni app measure karo.

timeoutSeconds ek check kitni der rukhe. Default 1 second kabhi chhote local pe theek hai aur loaded app pe fail. Sample default chhod sakta hai. Agar aap likho to period se chhota rakho. timeout bada aur period chhota overlap karta hai. Simple rakho. successThreshold readiness ke liye 1 se zyada ho sakta hai, kehte hain kai baar pass ke baad hi ready. Sample 1 maanta hai. Zyada karna tab jab check flaky ho.

### 4.2 Review

:::steps
title: Review
subtitle: Jaise Paytm aur Review
nodes: Split | No | Port
captions: two | dep | box
pill: ok | focus
step: 1. Split | health aur ready alag paths. | focus: 0
step: 2. No | Liveness mein database nahi. | focus: 1
step: 3. Port | Port container ka hai. | focus: 2
:::

PR mein probe dekhte hi teen sawal. Liveness dependency to nahi? Startup slow app pe hai? Port containerPort se match? Teen haan hon to merge. Ek na ho to restart loop ka risk likho. Yeh review comments useful hain. Sirf YAML valid hai kaafi nahi. Valid YAML bhi production ko gira sakti hai. Probe us category mein hai.

Sample pay-api:1.4 routes maanti hai. Aapke paas woh image na ho to probe ko nginx / pe badal kar local test karo. Concept same rahega. Company health URL copy mat karo. /health aur /ready kaafi generic hain. Apni app ka real path alag ho to wahi likho, sample ko force mat karo.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com
hi: Ek team jaise Paytm readiness probe se traffic tab tak rok sakti hai jab tak app ready na ho. Yeh Paytm ka private health URL nahi hai, sirf probe ka idea hai.
en: A team like Paytm can hold traffic with a readiness probe until the app is ready. This is not a private health URL from Paytm. It is the probe idea.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Startup lagbhag ek minute deta hai: 30 times 2 seconds. Liveness dependency check nahi hai. Port container ka 8080 hai.

```yaml probes.yaml
apiVersion: v1
kind: Pod
metadata:
  name: pay-api
  labels:
    app: pay-api
spec:
  containers:
    - name: api
      image: pay-api:1.4
      ports:
        - containerPort: 8080
      startupProbe:
        httpGet:
          path: /health
          port: 8080
        failureThreshold: 30
        periodSeconds: 2
      readinessProbe:
        httpGet:
          path: /ready
          port: 8080
        periodSeconds: 5
      livenessProbe:
        httpGet:
          path: /health
          port: 8080
        periodSeconds: 10
```

Example output, CI mein nahi chalta:

```output
pod/pay-api created
```

READY 0/1 readiness fail ho sakta hai, restart nahi. RESTARTS tab badhte hain jab liveness mare. Output example hai.

```bash probe-events.sh
kubectl describe pod pay-api
```

Example output, CI mein nahi chalta:

```output
Name: pay-api
Status: Running
Warning  Unhealthy  Liveness probe failed: HTTP probe failed with statuscode: 404
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: Liveness restarts a stuck process. Readiness only removes traffic. | Liveness atki process ko restart karti hai. Readiness sirf traffic hatati hai.
line: I do not put a database check on liveness. | Main database check ko liveness pe nahi rakhta.
line: Startup gives a slow app time before liveness begins. | Startup dheere app ko time deta hai usse pehle ki liveness shuru ho.
line: The probe port is the container port, not the Service port. | Probe port container port hai, Service port nahi.
line: READY 0/1 can be healthy design. Rising restarts are not. | READY 0/1 healthy design ho sakta hai. Badhte restarts nahi.
line: If I am not sure, I remove liveness and keep readiness. | Agar main sure nahi, to liveness hata deta hoon aur readiness rakhta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen checks.** Liveness tab hai jab process deadlock mein ho aur khud exit na kare. HTTP 500 ya timeout ko aap fail maan sakte ho. Sirf 200 success. App ke /health ko dependencies pe mat rakhna agar aap liveness use kar rahe ho. Database down ho to process restart se database nahi theek hota, aur saare pods saath restart ho jaate hain. Woh outage bada kar deta hai. Liveness sirf apni process ki sehat. Dependency ke liye readiness.
- **2. Startup.** Java app 40 second le sakti hai. Liveness period 10 aur failureThreshold 3 ho to 30 second mein restart. App kabhi ready nahi hoti. Startup failureThreshold 30 aur period 2 second 60 second deta hai. Uske baad liveness normal period pe aati hai. Numbers example hain. Apni app ka start time measure karo, company ka nahi. Local container se time lo. Phir threshold usse thoda upar rakho.
- **3. Loops.** Classic outage: database blink, liveness fail, saare pods restart, db pe connections ka naya storm. Readiness se pods endpoints se hat jaate aur process zinda rehta hai. DB wapas aaye to woh phir ready. Liveness sirf deadlock. Agar aap sure nahi, liveness hata do. Kubernetes bina liveness ke bhi chalega. Galat liveness se zyada nuksan hota hai. Yeh senior advice hai aur interview mein strong lagti hai.
- **4. Numbers.** 30 failures times 2 seconds is about 60 seconds, plus a little overhead. Startup ko itna do jitna aapka slowest normal start ho, plus margin. 3 failures times 10 seconds liveness ko 30 second deta hai atka process pakadne mein. Yeh mental math interview mein kaafi hai. Exact jitter kubelet add kar sakta hai. Number ko promise mat banao. Apni app measure karo.

## Practice Questions

1. Liveness aur readiness ka farq kya hai?

:::answer
**Jawab:** Liveness restart karti hai. Readiness Service se hatati hai aur process ko jeene deti hai.

1. Deadlock liveness ka kaam hai.
2. Warm cache readiness ka kaam hai.
3. READY 0/1 crash nahi hota zaroori.
4. RESTARTS badhna liveness dikhata hai.

**Edges:** Database ko liveness mat banao. Saare pods saath restart ho jaayenge.
:::

2. Startup probe slow Java ko kaise bachati hai?

:::answer
**Jawab:** Jab tak startup pass na ho, liveness wait karti hai. App ko boot time milta hai.

1. failureThreshold times period lagbhag total time hai.
2. 30 times 2 seconds ek minute ke kareeb hai.
3. Apni app ka start measure karo.
4. Success ke baad startup hat jaati hai.

**Edges:** initialDelay aur startup dono lagane se double wait hota hai.
:::

3. Probe port Service port kyun nahi hai?

:::answer
**Jawab:** Kubelet pod IP pe container port check karta hai.

1. 8080 sample container port hai.
2. Galat port restart loop banata hai.
3. 404 path galat hai.
4. Connection refused server nahi sun raha.

**Edges:** nginx /health 404 dega jab tak route na ho. / use karo.
:::

4. Hamesha pass readiness kyun kharab hai?

:::answer
**Jawab:** Pod traffic le lega jab woh answer na de sake.

1. Hamesha fail endpoints khali rakhta hai.
2. /ready listener aur config check kare.
3. Har dependency cascade bana sakti hai.
4. Judgment chahiye.

**Edges:** TCP probe HTTP 500 nahi dekhti.
:::

5. Events mein probe fail kaise dikhta hai?

:::answer
**Jawab:** Warning Unhealthy aur path ke saath HTTP probe failed.

1. RESTARTS aur READY alag columns hain.
2. Logs empty hon to bind ya path.
3. get -o yaml file se compare karo.
4. Galat context time barbaad karta hai.

**Edges:** Job pe liveness bina soche mat lagana. Job khatam honi chahiye.
:::

6. Review ke teen sawal kya hain?

:::answer
**Jawab:** Liveness dependency to nahi, startup slow app pe hai, port match karta hai.

1. Valid YAML bhi loop bana sakti hai.
2. Numbers app ke start time se aane chahiye.
3. Company SLO invent mat karo.
4. Pehle bina liveness ke chalao.

**Edges:** timeoutSeconds period se chhota rakho.
:::

## Assignment

Ek pod YAML likho jisme startup, readiness, aur liveness httpGet hon. /health liveness aur startup pe, /ready readiness pe, port 8080. failureThreshold aur period likho aur total startup time ka hisaab ek line mein. Local cluster ho to galat port laga kar events dekho, phir sahi port. Cluster na ho to teen probes ka farq likho. Company health URL mat use karna.

## Q&A

:::qa
Teen probes ka kaam kya hai?
---
Liveness fail pe restart. Readiness fail pe endpoints se hatao, process zinda. Startup success tak baaki probes wait. Startup khud fail ho to restart.

/health apni process. /ready traffic ke layak. Dependency ko liveness mat banao. Warna ek blink saare pods restart kar deta hai.
:::

:::qa
Startup ke numbers kaise choose karte ho?
---
Apni app ka slow start measure karo. failureThreshold times periodSeconds usse thoda zyada ho. 30 times 2 about one minute hai, example hai, SLO nahi.

initialDelay ke saath double wait mat banao. timeout period se chhota. Jitter ho sakti hai. Number ko promise mat banao.
:::

:::qa
READY 0/1 aur RESTARTS badhna alag kyun hain?
---
0/1 readiness ya startup abhi fail hai, process chal sakta hai. RESTARTS badhna liveness ya startup ne container maara. describe events path aur code dikhate hain.

404 path galat. Connection refused port ya bind. Logs empty hon to server start hi nahi hua. nginx /health 404 dega.
:::

:::qa
Galat liveness outage kaise badhati hai?
---
Database blink pe saare pods restart, phir connections ka storm. Readiness pods ko traffic se hatati hai aur process ko rehne deti hai. DB wapas aaye to ready.

Agar sure nahi, liveness hata do. Kubernetes bina uske chalta hai. Valid YAML bhi yeh galti kar sakti hai. Review ke teen sawal yahi hain.
:::

:::qa
Probe Service port pe kyun nahi chalti?
---
Kubelet pod ke IP aur container port pe check karta hai. Service 80 proxy hai. Probe 8080 pe honi chahiye agar app wahan sunti hai.

Galat port restart loop hai. Named port chal sakta hai. TCP sirf socket dekhti hai, HTTP code nahi. httpGet status ke liye hai.
:::

:::qa
Job pe probe kyun alag hai?
---
Job khatam hona chahta hai. restartPolicy Never ya OnFailure hai. Liveness use baar baar restart kar sakti hai. Long-running API Deployment ka topic hai.

Sample pay-api Deployment style hai. Batch pe probe bina soche mat lagana. Pehle process ko finish karne do.
:::

