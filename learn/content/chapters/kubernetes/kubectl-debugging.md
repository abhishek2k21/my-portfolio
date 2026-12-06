---
title: "kubectl Debugging"
slug: kubectl-debugging
section: kubernetes
code: none
description: "get, describe, logs, previous logs, exec, aur can-i se pod kyun nahi chala yeh dhundo."
tags: [kubernetes, kubectl, debug]
---

## Introduction

kubectl debug ka order chhota hai. current-context aur namespace pehle. Phir get pods, status word. Phir describe events. Phir logs, aur CrashLoop pe logs --previous. Exec tab jab pod Running ho. port-forward tab jab aap Service ko laptop se dekhna chaaho. auth can-i tab jab command forbidden ho. Yeh Docker debug jaisa hai, par objects aur events zyada hain. Sample pod menu-api ka ek replica hai. Output example hai. Kisi company ka incident dump yahan nahi hai. Secret ko describe se mat uthana, get secret se value mat chapna.

Pending schedule ya resources. ContainerCreating pull. ImagePullBackOff naam ya registry. CrashLoopBackOff process. Running lekin READY 0/1 probe. Running 1/1 lekin client fail Service ya Ingress. Har status ka agla command alag hai. Sab pe exec mat chalao. Ruka container exec nahi leta. Previous logs pichhli container instance ke hain, current khali ho to wahi crash dikhate hain. Events time ke saath sort karo. Pehla warning aksar reason hota hai, aakhri line nahi.

## 1. Context

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Context
subtitle: Jaise PhonePe Context dikhaye
nodes: Ctx | Ns | All
captions: cluster | room | ns
pill: ok | focus
step: 1. Ctx | current-context cluster hai. | focus: 0
step: 2. Ns | -n namespace hai. | focus: 1
step: 3. All | -A sab namespaces hai, carefully. | focus: 2
:::

### 1.1 Kahan ho

:::steps
title: Kahan ho
subtitle: Jaise PhonePe aur Kahan ho
nodes: Ctx | Ns | All
captions: cluster | room | ns
pill: ok | focus
step: 1. Ctx | current-context cluster hai. | focus: 0
step: 2. Ns | -n namespace hai. | focus: 1
step: 3. All | -A sab namespaces hai, carefully. | focus: 2
:::

kubectl config current-context ek line mein cluster batata hai. Galat cluster pe aap sochte ho pod nahi hai, woh doosri jagah hai. kubectl config set-context --current --namespace=default room set karta hai taaki har command pe -n na likhna pade. Galat default namespace bhi gayab pods dikhata hai. get ns se list dekho. Company namespace ka naam guess mat karo. Apna local default rakho.

kubectl get pods -A har namespace dikhata hai. Badi list mein galti se doosri team ka pod padh sakte ho. Debug apne label se filter karo, -l app=menu-api. -A ko habit mat banao. Jab naam kahin nahi mile tab hi. Wide output IP aur node dikhata hai. IP ko ticket mein tab rakho jab woh zaroori ho, aur yaad rakho woh ephemeral hai.

### 1.2 can-i

:::steps
title: can-i
subtitle: Jaise PhonePe aur can-i
nodes: Yes | No | As
captions: ok | rbac | user
pill: ok | focus
step: 1. Yes | yes ka matlab command allowed hai. | focus: 0
step: 2. No | no RBAC hai, bug nahi. | focus: 1
step: 3. As | --as doosre user ki tarah check karta hai. | focus: 2
:::

kubectl auth can-i create deployments yes ya no deta hai. Forbidden error aaye to pehle can-i. YAML theek ho sakti hai. Aapko verb nahi diya gaya. Cluster-admin se role maango, object ko force mat karo. can-i get secrets production mein no hona chahiye agar aapko value nahi chahiye. Sample yes example hai, aapke user pe alag hoga.

Service account pod ke andar alag hota hai aapke kubectl user se. App ke can-i alag se check hote hain. Aapka kubectl kaam kare aur app forbidden de, yeh normal hai. Debug app ke logs mein RBAC message dhoondo. Phir us service account ka can-i. Dono users ko ek mat samajhna.

## 2. Events aur logs

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Events aur logs
subtitle: Jaise PhonePe Events aur logs dikhaye
nodes: Bot | Warn | Sort
captions: ev | first | time
pill: ok | focus
step: 1. Bot | Events neeche hote hain. | focus: 0
step: 2. Warn | Pehla warning reason hota hai. | focus: 1
step: 3. Sort | Time se sort karo. | focus: 2
:::

### 2.1 describe

:::steps
title: describe
subtitle: Jaise PhonePe aur describe
nodes: Bot | Warn | Sort
captions: ev | first | time
pill: ok | focus
step: 1. Bot | Events neeche hote hain. | focus: 0
step: 2. Warn | Pehla warning reason hota hai. | focus: 1
step: 3. Sort | Time se sort karo. | focus: 2
:::

kubectl describe pod naam events: Scheduled, Pulling, Pulled, Created, Started, ya Failed. Warning Unhealthy probe. FailedScheduling resources. Back-off restarting. In lines ko upar se padho. Aakhri line repeat ho sakti hai aur asli reason upar reh jaata hai. kubectl get events --sort-by=.lastTimestamp namespace ke events time pe rakhta hai. Bahut events hon to field-selector se involvedObject.name filter karo. Sample short hai.

Events ek ghante ke aas paas mein gayab ho jaate hain. Purana crash describe mein na ho. Tab logs --previous ya monitoring. Isliye turant describe karo, kal mat. Event ko permanent record mat samajhna. Company ka event history yahan nahi hai. Aapka local cluster short memory rakhta hai. Jo abhi dikhe use likh lo.

### 2.2 logs --previous

:::steps
title: logs --previous
subtitle: Jaise PhonePe aur logs --previous
nodes: Now | Prev | Empty
captions: live | crash | why
pill: ok | focus
step: 1. Now | logs current container hai. | focus: 0
step: 2. Prev | --previous pichhli instance hai. | focus: 1
step: 3. Empty | Current khali ho to previous dekho. | focus: 2
:::

CrashLoop mein naya container start hota hai aur purane ka stdout chhoot jaata hai. kubectl logs pod --previous woh purana stdout hai. Bina flag ke aap khali ya sirf naya start dekhte ho. Java exception aksar previous mein hoti hai. --tail 100 lagao. Container name -c tab jab pod mein do containers hon. Galat -c khali logs. Pehle describe se container naam lo.

logs follow -f tab jab aap live dekhna chaaho. Ctrl-C follow band karta hai, pod nahi. Production mein follow chhod kar mat jaana, terminal history bhar jaati hai. Ek baar --tail kaafi hai. Secret print ho to us line ko ticket mein mat chipkana. Rotate karo. Sample log demo exception hai.

## 3. Exec aur forward

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Exec aur forward
subtitle: Jaise PhonePe Exec aur forward dikhaye
nodes: Run | Sh | Tmp
captions: only | image | fix
pill: ok | focus
step: 1. Run | Sirf Running pod. | focus: 0
step: 2. Sh | sh image mein hona chahiye. | focus: 1
step: 3. Tmp | Andar ka edit temporary hai. | focus: 2
:::

### 3.1 exec

:::steps
title: exec
subtitle: Jaise PhonePe aur exec
nodes: Run | Sh | Tmp
captions: only | image | fix
pill: ok | focus
step: 1. Run | Sirf Running pod. | focus: 0
step: 2. Sh | sh image mein hona chahiye. | focus: 1
step: 3. Tmp | Andar ka edit temporary hai. | focus: 2
:::

kubectl exec -it pod -- sh shell hai. -- zaroori hai taaki flags pod ke na samjhe. Distroless mein sh nahi. Tab logs aur previous. Command ek baar ke liye kubectl exec pod -- printenv APP_MODE. -it hatao script mein. Output mein secret ho sakta hai. printenv carefully. Sample APP_MODE demo expect karta hai. Agar empty aaye to ConfigMap mount hua nahi.

exec se file edit karke sochna ki fix ho gaya, galat hai. Naya pod template se aayega. Dockerfile ya ConfigMap badlo aur rollout karo. Debug ke dauran exec theek hai dekhne ke liye. Permanent change git mein ho. Yahi Docker wala rule hai, ab pod pe. Layer mein chhoda hua edit agli deploy pe mit jaata hai.

### 3.2 port-forward

:::steps
title: port-forward
subtitle: Jaise PhonePe aur port-forward
nodes: Tun | Svc | Not
captions: local | or | ing
pill: ok | focus
step: 1. Tun | Yeh local tunnel hai. | focus: 0
step: 2. Svc | svc ya pod dono pe chal sakta hai. | focus: 1
step: 3. Not | Yeh Ingress nahi hai. | focus: 2
:::

kubectl port-forward svc/menu-api 8080:80 laptop ke 8080 ko Service ke 80 se jodta hai. curl localhost:8080 tab kaam karta hai. Aap Ctrl-C karo to band. Doosra user use nahi kar sakta. Debug path hai. Production path Ingress ya LoadBalancer hai. Pod IP se forward bhi hota hai, lekin pod marte hi toot jaata hai. Service behtar target hai.

Port already allocated ka matlab laptop pe 8080 busy hai. Doosra local port likho, 18080:80. Colon ke left laptop hai, right Service. Docker -p jaisa. Galat side se curl fail. Pehle get svc PORT dekho. Phir forward. Phir curl. Teen steps. Sample 8080:80 hai kyunki Service port 80 hai aur aap local pe 8080 chahte ho.

## 4. Ek runbook

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Ek runbook
subtitle: Jaise PhonePe Ek runbook dikhaye
nodes: Pend | Crash | Ready
captions: desc | prev | probe
pill: ok | focus
step: 1. Pend | Pending pe describe scheduling. | focus: 0
step: 2. Crash | CrashLoop pe logs previous. | focus: 1
step: 3. Ready | 0/1 pe probe events. | focus: 2
:::

### 4.1 Status se command

:::steps
title: Status se command
subtitle: Jaise PhonePe aur Status se command
nodes: Pend | Crash | Ready
captions: desc | prev | probe
pill: ok | focus
step: 1. Pend | Pending pe describe scheduling. | focus: 0
step: 2. Crash | CrashLoop pe logs previous. | focus: 1
step: 3. Ready | 0/1 pe probe events. | focus: 2
:::

Pending: describe, FailedScheduling, cpu ya memory ya taint. ImagePullBackOff: image naam aur imagePullSecrets. CrashLoopBackOff: logs --previous, exception. READY 0/1 aur RESTARTS stable: readiness. RESTARTS badh rahe: liveness. 1/1 aur client fail: endpoints, phir Ingress. Yeh table yaad rakho. Har row ka agla command alag hai. Ek hi command sab pe mat chalao.

kubectl diff -f file apply se pehle batata hai cluster aur file ka farq. Debug mein bhi: jo aap soch rahe ho woh apply hua ya nahi. Farq ho to pehle wahi. Objects theek hon aur file alag ho to agli apply aapko surprise degi. Helm ho to pehle helm template. Phir yahi kubectl tools. Package ke baad bhi yahi runbook hai.

### 4.2 Kya share karo

:::steps
title: Kya share karo
subtitle: Jaise PhonePe aur Kya share karo
nodes: Line | No | No
captions: one | sec | all
pill: ok | focus
step: 1. Line | Status, ek event, ek log line. | focus: 0
step: 2. No | Secret value nahi. | focus: 1
step: 3. No | Poora -o yaml nahi. | focus: 2
:::

Ticket mein naam, namespace, status, RESTARTS, ek Warning event, aur exception ki aakhri line. Itna kaafi hai doosre ko shuru karne ke liye. Poora describe env references ke saath lamba hai aur kabhi sensitive. get secret kabhi nahi. IP tabhi jab network debug ho aur aap batao woh ephemeral hai. Sample output yahi shape dikhata hai.

Is course ka DevOps yahan practical ho jaata hai. Git se image, image se pod, pod se Service, Service se Ingress, probe se rollout, Helm se repeat, kubectl se sach. Har chapter ka demo number fake tha. Aap local cluster pe yahi order chala sakte ho. Company cluster pe tab jab role ho aur context check ho. Woh last habit hai.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe kubectl describe aur logs se dekh sakti hai ki pod kyun nahi chala. Yeh PhonePe ka private incident nahi hai, sirf debug ka idea hai.
en: A team like PhonePe can use kubectl describe and logs to see why a pod did not start. This is not a private incident from PhonePe. It is the debug idea.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Pehle context, phir get, phir describe. CrashLoop pe --previous. Output example hai. Secret value isme nahi hai.

```bash debug-pod.sh
kubectl config current-context
kubectl get pods -l app=menu-api
kubectl logs deploy/menu-api --tail=20 --previous
```

Example output, CI mein nahi chalta:

```output
kind-demo
NAME                        READY   STATUS             RESTARTS   AGE
menu-api-7d9f8b6c4-abcde   0/1     CrashLoopBackOff   3          4m
Exception in thread "main" java.lang.IllegalStateException: demo
```

yes example hai. Aapke user pe no aa sakta hai. Woh bug nahi, RBAC hai. get secrets yahan nahi chalaya gaya.

```bash can-i.sh
kubectl auth can-i create deployments
```

Example output, CI mein nahi chalta:

```output
yes
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
line: I check the context and the namespace before I say the pod is missing. | Pod missing kehne se pehle main context aur namespace check karta hoon.
line: On CrashLoop I read logs previous, not only the current empty start. | CrashLoop pe main logs previous padhta hoon, sirf current khali start nahi.
line: Forbidden means I lack a verb. I run can-i before I edit the YAML. | Forbidden ka matlab hai mere paas verb nahi. YAML edit se pehle main can-i chalata hoon.
line: exec is for looking. The permanent fix is in git. | exec dekhne ke liye hai. Permanent fix git mein hai.
line: port-forward is my tunnel. It is not the Ingress. | port-forward mera tunnel hai. Woh Ingress nahi hai.
line: I share one event and one log line, not the secret and not the whole object. | Main ek event aur ek log line share karta hoon, secret nahi aur poora object nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Context.** kubectl config current-context ek line mein cluster batata hai. Galat cluster pe aap sochte ho pod nahi hai, woh doosri jagah hai. kubectl config set-context --current --namespace=default room set karta hai taaki har command pe -n na likhna pade. Galat default namespace bhi gayab pods dikhata hai. get ns se list dekho. Company namespace ka naam guess mat karo. Apna local default rakho.
- **2. Events aur logs.** kubectl describe pod naam events: Scheduled, Pulling, Pulled, Created, Started, ya Failed. Warning Unhealthy probe. FailedScheduling resources. Back-off restarting. In lines ko upar se padho. Aakhri line repeat ho sakti hai aur asli reason upar reh jaata hai. kubectl get events --sort-by=.lastTimestamp namespace ke events time pe rakhta hai. Bahut events hon to field-selector se involvedObject.name filter karo. Sample short hai.
- **3. Exec aur forward.** kubectl exec -it pod -- sh shell hai. -- zaroori hai taaki flags pod ke na samjhe. Distroless mein sh nahi. Tab logs aur previous. Command ek baar ke liye kubectl exec pod -- printenv APP_MODE. -it hatao script mein. Output mein secret ho sakta hai. printenv carefully. Sample APP_MODE demo expect karta hai. Agar empty aaye to ConfigMap mount hua nahi.
- **4. Ek runbook.** Pending: describe, FailedScheduling, cpu ya memory ya taint. ImagePullBackOff: image naam aur imagePullSecrets. CrashLoopBackOff: logs --previous, exception. READY 0/1 aur RESTARTS stable: readiness. RESTARTS badh rahe: liveness. 1/1 aur client fail: endpoints, phir Ingress. Yeh table yaad rakho. Har row ka agla command alag hai. Ek hi command sab pe mat chalao.

## Practice Questions

1. Debug se pehle context kyun dekhte ho?

:::answer
**Jawab:** Galat cluster pe pod gayab lagta hai. Woh doosri jagah hota hai.

1. current-context ek line hai.
2. Namespace bhi room hai.
3. -A habit nahi hai.
4. Label se filter karo.

**Edges:** Company namespace guess mat karo.
:::

2. Forbidden pe pehla command kya hai?

:::answer
**Jawab:** kubectl auth can-i us verb ke saath.

1. YAML theek ho sakti hai.
2. Service account alag user hai.
3. get secrets production mein na ho.
4. Force mat karo.

**Edges:** App ke logs mein RBAC message ho sakta hai.
:::

3. CrashLoop pe logs kyun khali lagte hain?

:::answer
**Jawab:** Current container naya start hai. Exception previous mein hai.

1. --previous purani instance hai.
2. --tail 100 lagao.
3. -c sahi container ka naam.
4. Events ek ghante mein gayab ho sakte hain.

**Edges:** Follow chhod kar mat jaana. Ek tail kaafi hai.
:::

4. exec kab nahi chalega?

:::answer
**Jawab:** Pod Running na ho, ya image mein sh na ho.

1. -- flags ko alag karta hai.
2. printenv secret chhupa sakta hai.
3. Edit temporary hai.
4. Fix git mein rollout se aata hai.

**Edges:** APP_MODE empty ho to ConfigMap mount nahi hua.
:::

5. port-forward Ingress kyun nahi hai?

:::answer
**Jawab:** Woh aapka tunnel hai. Doosra user use nahi karta. Ctrl-C pe band.

1. Left local port hai, right Service port.
2. Service target pod se behtar hai.
3. Busy port pe doosra local number.
4. Production path Ingress hai.

**Edges:** Pehle get svc PORT, phir forward, phir curl.
:::

6. Ticket mein kya nahi chipkate?

:::answer
**Jawab:** Secret value aur poora -o yaml.

1. Status, ek event, ek log line kaafi hai.
2. IP ephemeral hai.
3. get secret kabhi nahi.
4. diff batata hai file cluster se alag hai ya nahi.

**Edges:** Helm ho to pehle template, phir yahi kubectl runbook.
:::

## Assignment

Ek local pod ya Deployment lo. current-context likho. get pods se status. describe se pehla Warning. logs aur, ho sake to, logs --previous ka farq likho. can-i create deployments chalao. Cluster na ho to status table likho: Pending, ImagePullBackOff, CrashLoopBackOff, READY 0/1, aur har ek ka agla command. Secret value mat likhna.

## Q&A

:::qa
kubectl debug ka order kya hai?
---
Context aur namespace. get status. describe events upar se. logs, CrashLoop pe --previous. Exec sirf Running pe. port-forward sirf local test. can-i jab Forbidden ho.

Har status ka agla command alag hai. Sab pe exec mat chalao. Events jaldi gayab hote hain. Turant describe karo.
:::

:::qa
logs aur logs --previous ka farq kya hai?
---
logs current container hai, jo CrashLoop mein naya start ho sakta hai. --previous pichhli instance ka stdout hai, jahan exception hoti hai.

--tail lagao. -c galat ho to khali. Follow pod nahi rokta. Secret line ticket mein mat daalna.
:::

:::qa
Pending aur CrashLoop alag kaise debug hote hain?
---
Pending scheduling hai: CPU, memory, taint. describe FailedScheduling. CrashLoop process hai: logs --previous. ImagePullBackOff beech mein registry ka naam hai.

READY 0/1 probe hai jab RESTARTS stable hon. 1/1 aur client fail endpoints aur Ingress hain. Ek command sab ke liye nahi.
:::

:::qa
can-i kab chalaate ho?
---
Jab API Forbidden de. YAML theek ho sakti hai. Verb aapke user pe nahi hai. Role maango, force mat karo.

Pod ka service account alag hota hai. App fail aur kubectl success normal hai. get secrets ko production mein tight rakho.
:::

:::qa
port-forward ko production kyun nahi kehte?
---
Woh aapke machine ka tunnel hai. Ctrl-C pe band. Doosre users ke paas nahi. Ingress ya LoadBalancer bahar ka rasta hai.

Left local port, right Service port. Busy ho to doosra local number. Pehle get svc. Pod target marte hi toot jaata hai.
:::

:::qa
Ticket mein kitna kaafi hai?
---
Naam, namespace, status, RESTARTS, ek Warning, exception ki aakhri line. Poora yaml aur secret value nahi. IP tabhi jab ephemeral likho.

kubectl diff batata hai file lagu hui ya nahi. Helm ho to template pehle. Yahi runbook package ke baad bhi hai.
:::

