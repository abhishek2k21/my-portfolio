---
title: Pods
slug: pods
section: kubernetes
code: none
description: "Pod sabse chhoti cheez hai jo Kubernetes chalata hai. Node woh machine hai jo pods chalati hai."
tags: [kubernetes, pod, node]
---

## Introduction

Pod sabse chhoti cheez hai jo Kubernetes chalata hai. Ek pod ek ya zyada containers ka group hai jo ek hi network namespace share karte hain, isliye unka ek IP hota hai, aur woh volumes share kar sakte hain. Pod Docker container ka doosra naam nahi hai. Aksar usme ek hi container hota hai, lekin boundary pod hai. Node ek worker machine hai, VM ya physical computer, jo pods chalati hai. Control plane decide karta hai kaun sa pod kaun se node pe jaaye. Aap app start karne ke liye node pe SSH nahi karte. Aap ek manifest dete ho, aur scheduler pod ko node pe rakhta hai. Yeh course cluster start nahi karta. YAML aur kubectl example hain.

Manifest ek YAML file hai. apiVersion, kind, metadata, aur spec hote hain. Pod ka kind Pod hota hai. metadata.name uska naam hai. spec.containers image aur port batata hai. kubectl apply -f file cluster ko woh desired state deta hai. kubectl get pods status dikhata hai. Pending ka matlab abhi node nahi mila ya image pull nahi hui. Running ka matlab container start ho gaya. Yeh status company ka uptime number nahi hai. Demo pod ka naam demo-web hai aur image nginx:1.27 hai. Kisi company ka cluster IP yahan nahi hai.

## 1. Pod aur node

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Pod aur node
subtitle: Jaise Google Pod aur node dikhaye
nodes: Pod | Ip | Vol
captions: group | one | share
pill: ok | focus
step: 1. Pod | Pod containers ka group hai. | focus: 0
step: 2. Ip | Unka ek IP hota hai. | focus: 1
step: 3. Vol | Woh volumes share kar sakte hain. | focus: 2
:::

### 1.1 Ek IP, ek ya zyada containers

:::steps
title: Ek IP, ek ya zyada containers
subtitle: Jaise Google aur Ek IP, ek ya zyada containers
nodes: Pod | Ip | Vol
captions: group | one | share
pill: ok | focus
step: 1. Pod | Pod containers ka group hai. | focus: 0
step: 2. Ip | Unka ek IP hota hai. | focus: 1
step: 3. Vol | Woh volumes share kar sakte hain. | focus: 2
:::

Do containers same pod mein localhost se baat karte hain, kyunki network namespace ek hai. Yeh Docker ke alag containers jaisa nahi, jahan localhost doosre tak nahi jaata. Port clash bhi ho sakta hai, kyunki port space ek hai. Isliye extra container tabhi rakho jab use same IP aur same volumes chahiye, jaise ek log sidecar. Roz ka app ek container per pod hai. Doosra container daalna design hai, default nahi. Interview mein bolo: pod schedule ki unit hai, container process hai.

Pod ephemeral hai. Woh mar sakta hai aur doosra pod naya IP le sakta hai. Isliye aap pod IP ko client config mein nahi likhte. Stable address Service ka kaam hai, agla chapter. Abhi itna yaad rakho ki pod ka IP uski life ka hai. Node reboot pe pod dusri jagah ja sakta hai. Aapka manifest phir bhi same rehta hai. Desired state file mein hai. Actual state cluster mein hai. kubectl apply dono ko milata hai.

### 1.2 Node worker hai

:::steps
title: Node worker hai
subtitle: Jaise Google aur Node worker hai
nodes: Node | Sched | Ssh
captions: machine | place | no
pill: ok | focus
step: 1. Node | Node pods chalane wali machine hai. | focus: 0
step: 2. Sched | Scheduler pod ko node pe rakhta hai. | focus: 1
step: 3. Ssh | App start karne ke liye SSH nahi karte. | focus: 2
:::

kubectl get nodes machines dikhata hai, apps nahi. Ready ka matlab node pods le sakta hai. NotReady ka matlab kubelet ya network mein problem hai. Aap node ka OS update karne ke liye kabhi SSH karte ho, lekin roz ka deploy kubectl se hota hai. Control plane ki apni machines ho sakti hain. Unpe user pods na chalana common hai. Sample mein node naam worker-1 hai. Woh aapka cluster nahi hai. Laptop pe kind ya minikube ho to node ka naam alag hoga.

Pod spec mein nodeName likh sakte ho, lekin woh scheduler ko bypass karta hai. Jab tak aapko pin karna na ho, nodeName mat likho. Scheduler resources, taints, aur affinity dekhta hai. Abhi un details ki zaroorat nahi. Itna kaafi hai ki aap pod maangte ho, cluster node chunta hai. Agar koi node Ready na ho, pod Pending rehta hai. Describe events mein reason dikhta hai. Events debug chapter mein gehre honge. Yahan Pending ko error message ki tarah padho.

## 2. Manifest

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Manifest
subtitle: Jaise Google Manifest dikhaye
nodes: Api | Kind | Spec
captions: v1 | pod | run
pill: ok | focus
step: 1. Api | apiVersion v1 core Pod ke liye hai. | focus: 0
step: 2. Kind | kind Pod hai. | focus: 1
step: 3. Spec | spec containers aur image rakhta hai. | focus: 2
:::

### 2.1 Char fields

:::steps
title: Char fields
subtitle: Jaise Google aur Char fields
nodes: Api | Kind | Spec
captions: v1 | pod | run
pill: ok | focus
step: 1. Api | apiVersion v1 core Pod ke liye hai. | focus: 0
step: 2. Kind | kind Pod hai. | focus: 1
step: 3. Spec | spec containers aur image rakhta hai. | focus: 2
:::

apiVersion batata hai object ka schema. Pod core group mein hai, isliye v1. Deployment baad mein apps/v1 hoga. kind object ka type hai. metadata.name namespace ke andar unique hota hai. Default namespace default hai. Labels key value hote hain jo baad mein Service choose karegi. spec.containers list hai. name container ka hai, pod ka nahi. image nginx:1.27 pin hai, latest nahi. containerPort document hai, Service publish nahi. Docker EXPOSE jaisa, yeh khud traffic nahi kholta.

YAML mein do spaces ka indent hai. Tab nahi. List item dash se shuru hoti hai. Anchor nahi hai. Is site ka parser yahi shape accept karta hai. Aap editor mein bhi yahi style rakho taaki diff saaf rahe. kubectl apply idempotent hai. Dobara chalane pe woh object ko file ke hisaab se update karta hai. kubectl create pehli baar banata hai aur doosri baar error de sakta hai. Roz ke workflow mein apply use karo. Delete alag command hai, apply ka ulta nahi automatically.

### 2.2 Labels

:::steps
title: Labels
subtitle: Jaise Google aur Labels
nodes: Key | Sel | Ann
captions: app | later | note
pill: ok | focus
step: 1. Key | app: demo-web ek label hai. | focus: 0
step: 2. Sel | Service baad mein isi se choose karegi. | focus: 1
step: 3. Ann | Annotation label nahi hai. | focus: 2
:::

Label select karne ke liye hota hai. Annotation note ke liye, jaise build id ya owner email, jo query ka hissa nahi. Sample mein sirf ek label hai, app. Naam aur label alag ho sakte hain. Naam identity hai. Label group hai. Do pods same label rakh sakte hain. Deployment chapter mein template labels aur selector match karenge. Agar woh match na karein, API object reject karti hai. Abhi pod akela hai, phir bhi label abhi laga do taaki aadat ban jaaye.

kubectl get pods -l app=demo-web sirf woh pods dikhata hai. Galat label empty list deta hai. Yeh error nahi, filter hai. -l ke bina saare pods aate hain, namespace ke andar. Namespace alag team ka alag kamra hai. default mein sab padh sakte hain jab RBAC loose ho. Demo namespace default hi rakho. Naya namespace banana is chapter ka kaam nahi. Company ke namespace names invent mat karo.

## 3. kubectl

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: kubectl
subtitle: Jaise Google kubectl dikhaye
nodes: Apply | Get | Wide
captions: file | now | node
pill: ok | focus
step: 1. Apply | apply file ko desired state maanta hai. | focus: 0
step: 2. Get | get abhi ka status dikhata hai. | focus: 1
step: 3. Wide | -o wide node ka naam dikhata hai. | focus: 2
:::

### 3.1 apply aur get

:::steps
title: apply aur get
subtitle: Jaise Google aur apply aur get
nodes: Apply | Get | Wide
captions: file | now | node
pill: ok | focus
step: 1. Apply | apply file ko desired state maanta hai. | focus: 0
step: 2. Get | get abhi ka status dikhata hai. | focus: 1
step: 3. Wide | -o wide node ka naam dikhata hai. | focus: 2
:::

kubectl apply -f pod.yaml cluster se baat karta hai. Bina cluster ke command fail hoti hai. Sample output example hai, CI mein nahi chalta. get pods NAME, READY, STATUS, RESTARTS, AGE dikhata hai. READY 1/1 ka matlab ek container ready hai, ek manga gaya tha. 0/1 ka matlab abhi ready nahi. STATUS ContainerCreating image pull ya start hai. ImagePullBackOff ka matlab image nahi mili. Tag ya registry check karo. CrashLoopBackOff ka matlab process start hoke mar raha hai. Logs agle debug chapter mein hain.

kubectl get pod demo-web -o wide NODE column dikhata hai. Wahi node hai jahan scheduler ne rakha. IP column pod ka ephemeral IP hai. Use bookmark mat banao. -o yaml actual object dikhata hai, file se zyada fields ke saath, jo cluster ne bhari. Us poori yaml ko wapas commit mat karna. Aapki file chhoti desired state rehni chahiye. Server-side fields status mein rehte hain. Unhe spec mein copy karna agli apply pe conflict banata hai.

### 3.2 describe

:::steps
title: describe
subtitle: Jaise Google aur describe
nodes: Events | Pull | Sched
captions: why | image | node
pill: ok | focus
step: 1. Events | Events batate hain kya hua. | focus: 0
step: 2. Pull | Pull fail event mein dikhti hai. | focus: 1
step: 3. Sched | Schedule fail bhi event hai. | focus: 2
:::

kubectl describe pod demo-web events ki list deta hai, neeche. FailedScheduling, Pulled, Started. Order padho. Pehla warning aksar asli reason hota hai. ImagePullBackOff ke neeche registry error hota hai. Insufficient cpu ka matlab node pe request fit nahi hui. Request abhi optional detail hai. Agar aapne CPU request likhi aur cluster chhota hai, pod Pending rehta hai. Describe yeh kehta hai. get sirf Pending kehta hai. Isliye describe doosra command hai.

kubectl delete -f pod.yaml object hatata hai. Pod khatam ho jaata hai. Koi Deployment na ho to woh wapas nahi aata. Yeh important hai. Akela pod replace nahi hota. Agle chapter ka Deployment wapas banata hai. Isliye production mein nanga Pod kam use hota hai. Seekhne ke liye Pod sahi hai, kyunki extra objects nahi hain. Demo khatam hone pe delete kar do taaki cluster saaf rahe. Doosre namespace ka pod mat hatana.

## 4. Kya galat hota hai

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Kya galat hota hai
subtitle: Jaise Google Kya galat hota hai dikhaye
nodes: Tag | Name | Ns
captions: pin | dns | room
pill: ok | focus
step: 1. Tag | latest move ho sakta hai. | focus: 0
step: 2. Name | Naam DNS label jaisa hona chahiye. | focus: 1
step: 3. Ns | Galat namespace mein object doosri jagah hai. | focus: 2
:::

### 4.1 Image aur naam

:::steps
title: Image aur naam
subtitle: Jaise Google aur Image aur naam
nodes: Tag | Name | Ns
captions: pin | dns | room
pill: ok | focus
step: 1. Tag | latest move ho sakta hai. | focus: 0
step: 2. Name | Naam DNS label jaisa hona chahiye. | focus: 1
step: 3. Ns | Galat namespace mein object doosri jagah hai. | focus: 2
:::

nginx:latest aaj aur kal alag ho sakta hai. 1.27 pin hai, phir bhi registry us tag ko move kar sakti hai. Digest production mein tighter hai. Sample tag theek hai. Naam demo-web lowercase hai. Underscore kabhi reject hota hai. Metadata name rules DNS subdomain hain. Space nahi. Capital se bacho. Namespace -n flag se change hota hai. Bina -n ke default. get mein nahi dikhe to pehle namespace check karo, phir naam. Yeh Docker network wale galat kamre jaisa hai.

Do containers same port pe same pod mein bind nahi kar sakte. YAML valid ho sakti hai aur start pe crash. describe event batayega. Resource ke bina chhota cluster bhi pod le leta hai, lekin production mein request likhna achha hai taaki scheduler fit dhundhe. Request guarantee hai, limit ceiling hai. Abhi dono ko naam se jaan lo. HPA chapter request ko use karega. Galat unit, jaise CPU ko memory ki jagah, schedule fail karta hai.

### 4.2 Pod ko service mat samjho

:::steps
title: Pod ko service mat samjho
subtitle: Jaise Google aur Pod ko service mat samjho
nodes: Die | Svc | One
captions: ip | next | learn
pill: ok | focus
step: 1. Die | Pod ke marne pe IP chala jaata hai. | focus: 0
step: 2. Svc | Stable naam Service degi. | focus: 1
step: 3. One | Abhi ek pod se command seekho. | focus: 2
:::

Client ko pod IP dene se agli death pe client toot jaata hai. Isliye agla chapter Service hai. Pod chapter ka goal object, node, aur kubectl hai. Service, Ingress, aur probes baad mein hain. Unhe is file mein mat jodo. Chhoti file debug aasan karti hai. Jab apply fail ho, YAML indent check karo. Tab error parser deta hai. Cluster error kubectl deta hai. Dono alag hain. Yeh site sirf YAML syntax dekhti hai, cluster nahi.

Kind ya minikube local cluster hai. Cloud cluster alag hai. Commands same hain jab context sahi ho. kubectl config current-context dikhata hai aap kis cluster se baat kar rahe ho. Galat context pe apply galat jagah object bana deta hai. Demo se pehle context dekho. Company cluster pe experiment mat karo. Apna local cluster ya ek namespace jo aapke liye bani ho. Sample output us local shape ka hai.

## 5. Commands aur config

:::company
name: Google
url: https://www.google.com
hi: Ek team jaise Google ek pod ko kisi node pe chala sakti hai. Yeh Google ka private cluster nahi hai, sirf Kubernetes ka ordinary idea hai.
en: A team like Google can run a pod on a node. This is not a private cluster from Google. It is the ordinary Kubernetes idea.
:::

:::steps
title: Config
subtitle: Jaise Google config file padhe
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
subtitle: Jaise Google config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh akela Pod hai. containerPort traffic publish nahi karta. Image tag pin hai. Ise company cluster pe apply mat karna.

```yaml pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: demo-web
  labels:
    app: demo-web
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports:
        - containerPort: 80
```

Example output, CI mein nahi chalta:

```output
pod/demo-web created
```

READY 1/1 ka matlab ek container ready hai. NODE column -o wide se aata hai. Naam worker-1 example hai.

```bash get-pod.sh
kubectl apply -f pod.yaml
kubectl get pods -o wide
```

Example output, CI mein nahi chalta:

```output
pod/demo-web created
NAME       READY   STATUS    RESTARTS   AGE   IP            NODE
demo-web   1/1     Running   0          10s   10.0.0.12     worker-1
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Google ek command chalaye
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
line: A pod is the smallest thing Kubernetes runs. It shares one IP across its containers. | Pod sabse chhoti cheez hai jo Kubernetes chalata hai. Uske containers ek IP share karte hain.
line: A node is the worker machine. The scheduler places the pod there. | Node worker machine hai. Scheduler pod ko wahan rakhta hai.
line: I do not put a pod IP in client config. The IP dies with the pod. | Main pod IP client config mein nahi rakhta. IP pod ke saath marti hai.
line: apply is desired state. I can run it again. | apply desired state hai. Main use dubara chala sakta hoon.
line: ImagePullBackOff is a missing image. CrashLoopBackOff is a dying process. | ImagePullBackOff missing image hai. CrashLoopBackOff marti hui process hai.
line: A label is for selection. The name is identity. | Label selection ke liye hai. Naam identity hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pod aur node.** Do containers same pod mein localhost se baat karte hain, kyunki network namespace ek hai. Yeh Docker ke alag containers jaisa nahi, jahan localhost doosre tak nahi jaata. Port clash bhi ho sakta hai, kyunki port space ek hai. Isliye extra container tabhi rakho jab use same IP aur same volumes chahiye, jaise ek log sidecar. Roz ka app ek container per pod hai. Doosra container daalna design hai, default nahi. Interview mein bolo: pod schedule ki unit hai, container process hai.
- **2. Manifest.** apiVersion batata hai object ka schema. Pod core group mein hai, isliye v1. Deployment baad mein apps/v1 hoga. kind object ka type hai. metadata.name namespace ke andar unique hota hai. Default namespace default hai. Labels key value hote hain jo baad mein Service choose karegi. spec.containers list hai. name container ka hai, pod ka nahi. image nginx:1.27 pin hai, latest nahi. containerPort document hai, Service publish nahi. Docker EXPOSE jaisa, yeh khud traffic nahi kholta.
- **3. kubectl.** kubectl apply -f pod.yaml cluster se baat karta hai. Bina cluster ke command fail hoti hai. Sample output example hai, CI mein nahi chalta. get pods NAME, READY, STATUS, RESTARTS, AGE dikhata hai. READY 1/1 ka matlab ek container ready hai, ek manga gaya tha. 0/1 ka matlab abhi ready nahi. STATUS ContainerCreating image pull ya start hai. ImagePullBackOff ka matlab image nahi mili. Tag ya registry check karo. CrashLoopBackOff ka matlab process start hoke mar raha hai. Logs agle debug chapter mein hain.
- **4. Kya galat hota hai.** nginx:latest aaj aur kal alag ho sakta hai. 1.27 pin hai, phir bhi registry us tag ko move kar sakti hai. Digest production mein tighter hai. Sample tag theek hai. Naam demo-web lowercase hai. Underscore kabhi reject hota hai. Metadata name rules DNS subdomain hain. Space nahi. Capital se bacho. Namespace -n flag se change hota hai. Bina -n ke default. get mein nahi dikhe to pehle namespace check karo, phir naam. Yeh Docker network wale galat kamre jaisa hai.

## Practice Questions

1. Pod aur container mein kya farq hai?

:::answer
**Jawab:** Pod schedule ki unit hai. Container uske andar ka process hai. Ek IP pod ka hai.

1. Aksar ek container hota hai.
2. Do containers localhost share karte hain.
3. Port space bhi ek hai.
4. Sidecar tabhi jab same IP chahiye.

**Edges:** Pod IP ephemeral hai. Client config mein mat likho.
:::

2. Node kya hai?

:::answer
**Jawab:** Woh worker machine hai jo pods chalati hai. Scheduler pod ko node pe rakhta hai.

1. get nodes machines dikhata hai.
2. Ready ka matlab pods le sakta hai.
3. App start ke liye SSH nahi karte.
4. nodeName scheduler ko bypass karta hai.

**Edges:** Koi Ready node na ho to pod Pending rehta hai.
:::

3. containerPort traffic kyun nahi kholta?

:::answer
**Jawab:** Woh document hai, jaise Docker EXPOSE. Service ya Ingress alag se chahiye.

1. apply object banata hai.
2. get status dikhata hai.
3. 1/1 ready ka matlab container ready hai.
4. ImagePullBackOff image nahi mili.

**Edges:** Poori -o yaml ko commit mat karna. Desired file chhoti rakho.
:::

4. Label aur annotation mein kya farq hai?

:::answer
**Jawab:** Label select hota hai. Annotation note hai.

1. app: demo-web label hai.
2. get -l filter karta hai.
3. Empty list error nahi, filter hai.
4. Namespace alag kamra hai.

**Edges:** Galat namespace mein object dikhai nahi deta bina -n ke.
:::

5. Bare pod delete ke baad kyun nahi laut-ta?

:::answer
**Jawab:** Koi controller use dobara nahi banata. Deployment woh kaam karega.

1. delete -f object hatata hai.
2. Desired state file mein rehti hai, cluster mein nahi.
3. Production mein nanga Pod kam hota hai.
4. Seekhne ke liye Pod theek hai.

**Edges:** Doosre namespace ka pod mat hatana.
:::

6. Apply fail ho to parser aur cluster ka farq kya hai?

:::answer
**Jawab:** Tab ya indent YAML ka error hai. ImagePull cluster ka error hai.

1. Do-space indent rakho.
2. describe events reason dikhata hai.
3. current-context galat cluster ho sakta hai.
4. Company cluster pe experiment mat karo.

**Edges:** Yeh site YAML syntax check karti hai, cluster start nahi karti.
:::

## Assignment

pod.yaml likho: kind Pod, naam demo-web, label app demo-web, image nginx:1.27, containerPort 80. Indent do spaces. kubectl apply tabhi chalao jab local cluster ho. get pods aur describe ke events ka ek reason apne words mein likho. Phir delete -f. Cluster na ho to Pending aur ImagePullBackOff ka farq likho, aur node ko define karo. Company cluster ka context use mat karna.

## Q&A

:::qa
Pod ko define karo.
---
Pod sabse chhoti cheez hai jo Kubernetes schedule karta hai. Ek ya zyada containers ek network namespace share karte hain, isliye ek IP, aur volumes share kar sakte hain. Aksar ek hi container hota hai. Doosra container sidecar tab hai jab same IP chahiye.

Pod ephemeral hai. IP marne pe badal sakta hai. Client ko woh IP mat do. Stable address Service degi. Bare pod delete ke baad wapas nahi aata.
:::

:::qa
Node ko define karo.
---
Node worker machine hai, VM ya physical, jo pods chalati hai. Scheduler decide karta hai kaun sa pod kis node pe jaaye. get nodes machines dikhata hai. Ready ka matlab pods accept ho sakte hain.

Aap roz deploy ke liye node pe SSH nahi karte. nodeName scheduler ko bypass karta hai. Koi Ready node na ho to pod Pending rehta hai. describe event reason dikhata hai.
:::

:::qa
kubectl apply aur create mein kya farq hai?
---
apply file ko desired state maanta hai aur dobara chalao to update karta hai. create pehli baar banata hai aur doosri baar error de sakta hai. Roz apply use karo.

get abhi ka status hai. -o yaml mein server fields hoti hain. Unhe apni chhoti file mein copy mat karo. delete object hatata hai. Bare pod ke saath replacement nahi hota.
:::

:::qa
ImagePullBackOff aur CrashLoopBackOff alag kyun hain?
---
ImagePullBackOff ka matlab image mili nahi, tag ya registry galat hai. CrashLoopBackOff ka matlab container start hota hai aur process mar jaata hai. Pehle mein image, doosre mein command ya app.

describe events pehla warning dikhata hai. get sirf status word dikhata hai. Logs crash wale case mein kaam aate hain. Pull wale mein registry message event mein hota hai.
:::

:::qa
Label kyun lagate hain jab naam already hai?
---
Naam ek object ki identity hai. Label group hai. Do pods same label rakh sakte hain aur Service unhe select karti hai. Annotation note hai, selector nahi.

get -l filter hai. Galat label empty list hai, error nahi. Deployment mein selector aur template labels match karne chahiye. Abhi se label laga do.
:::

:::qa
Galat kubectl context se kya nuksan hai?
---
current-context batata hai aap kis cluster se baat kar rahe ho. Galat context pe apply wahan object bana deta hai jahan aap nahi chahte. Demo se pehle context dekho.

Company cluster pe practice mat karo. Local kind ya minikube use karo. Namespace bhi kamra hai. Bina -n ke default. Yeh site cluster start nahi karti. YAML ka shape check hota hai.
:::

