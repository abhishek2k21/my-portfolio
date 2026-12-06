---
title: Services
slug: services
section: kubernetes
code: none
description: "Service pods ko ek stable naam aur virtual IP deta hai. Selector labels se ready pods chunta hai."
tags: [kubernetes, service, clusterip]
---

## Introduction

Service ek stable address hai pods ke saamne. Pod IP badalta rehta hai. Service ka naam aur ClusterIP rehte hain. Selector app: menu-api un pods ko chunta hai jinpe woh label hai. Sirf ready pods endpoints mein aate hain, jab tak aap publishNotReadyAddresses na likho. Port 80 Service ka port hai. targetPort 8080 container ka port hai. Client Service ke 80 pe baat karta hai. kube-proxy, ya uski jagah ka dataplane, node pe rules lagata hai taaki woh virtual address ready pod IPs tak pahunche. Yeh kisi company ka load balancer number nahi hai.

Same namespace mein short naam menu-api kaafi hai. Poora naam menu-api.default.svc.cluster.local hai. Doosre namespace se short naam nahi milta. type ClusterIP cluster ke andar hai. NodePort har node pe ek high port kholta hai. LoadBalancer cloud se bahar ka address maangta hai. Laptop pe provider na ho to woh Pending reh jaata hai. Headless Service clusterIP None karke seedha pod DNS deti hai. Sample ClusterIP hai. External IP invent nahi karna. kubectl get svc address dikhata hai jo cluster ne diya.

## 1. Stable address

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Stable address
subtitle: Jaise Zomato Stable address dikhaye
nodes: Port | Target | Name
captions: front | pod | http
pill: ok | focus
step: 1. Port | port client ka number hai. | focus: 0
step: 2. Target | targetPort container ka number hai. | focus: 1
step: 3. Name | Port ka naam baad mein Ingress use kar sakta hai. | focus: 2
:::

### 1.1 Port aur targetPort

:::steps
title: Port aur targetPort
subtitle: Jaise Zomato aur Port aur targetPort
nodes: Port | Target | Name
captions: front | pod | http
pill: ok | focus
step: 1. Port | port client ka number hai. | focus: 0
step: 2. Target | targetPort container ka number hai. | focus: 1
step: 3. Name | Port ka naam baad mein Ingress use kar sakta hai. | focus: 2
:::

App 8080 sunti hai, jaise Docker chapter mein non-root. Service 80 dikhati hai taaki client ko container port yaad na rahe. Dono same bhi ho sakte hain. Alag rakhna isliye useful hai kyunki aap container port badal sakte ho bina client URL badle. targetPort number ya naam ho sakta hai. Sample number hai. Galat targetPort connection refused jaisa hota hai: Service mil gayi, pod pe koi nahi sun raha. Endpoints empty hon to selector ya readiness galat hai. Pehle endpoints dekho, phir app.

kubectl get endpoints menu-api pod IPs dikhata hai. Naye clusters mein EndpointSlice bhi hota hai. Dono ka idea same hai: ready addresses ki list. Pod NotReady ho to list se hat jaata hai. Traffic uspe nahi jaata. Yeh probe chapter se judega. Abhi yaad rakho Service load ko ready pods pe baant-ti hai, saare pods pe nahi. Ek hi pod ready ho to saara traffic usi pe jaata hai. Zero ready ho to connection fail. Replica count 3 hone ka matlab endpoints 3 nahi, jab tak teeno ready na hon.

### 1.2 DNS

:::steps
title: DNS
subtitle: Jaise Zomato aur DNS
nodes: Short | Full | Head
captions: ns | fqdn | none
pill: ok | focus
step: 1. Short | Same namespace mein short naam chalta hai. | focus: 0
step: 2. Full | Poora naam namespace ke saath hota hai. | focus: 1
step: 3. Head | Headless None seedha pods ke naam deti hai. | focus: 2
:::

Ek pod se curl http://menu-api Service ke port 80 pe jaata hai, phir kisi ready pod ke 8080 pe. Aap pod IP nahi likhte. DNS cluster ke andar hai. Laptop us naam ko nahi jaanta, jab tak aap port-forward na karo. port-forward debug ke liye hai, production path nahi. kubectl port-forward svc/menu-api 8080:80 laptop ke 8080 ko Service ke 80 se jodta hai. Yeh Ingress nahi hai. Yeh aapka local tunnel hai. Band karte hi URL mar jaata hai.

clusterIP: None headless hai. Koi virtual IP nahi. DNS pod IPs return karta hai. Stateful apps kabhi yeh chahti hain. Sample mein ClusterIP hai, kyunki menu API ko ek address chahiye. Dono ko mix mat karo. None likh doge to client ko ek IP ki expectation toot sakti hai. get svc mein CLUSTER-IP None dikhega. Woh bug nahi agar aapne jaan bujh kar likha. Sample mein field hi nahi, default ClusterIP hai.

## 2. Types

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Types
subtitle: Jaise Zomato Types dikhaye
nodes: In | Vip | Ready
captions: only | fake | only
pill: ok | focus
step: 1. In | ClusterIP sirf cluster ke andar hai. | focus: 0
step: 2. Vip | IP virtual hai, kisi ek pod ka nahi. | focus: 1
step: 3. Ready | Sirf ready pods ko jaata hai. | focus: 2
:::

### 2.1 ClusterIP

:::steps
title: ClusterIP
subtitle: Jaise Zomato aur ClusterIP
nodes: In | Vip | Ready
captions: only | fake | only
pill: ok | focus
step: 1. In | ClusterIP sirf cluster ke andar hai. | focus: 0
step: 2. Vip | IP virtual hai, kisi ek pod ka nahi. | focus: 1
step: 3. Ready | Sirf ready pods ko jaata hai. | focus: 2
:::

10.96.0.12 jaisa address cluster ki service range se aata hai. Woh aapka laptop ka address nahi. Ping uspe aksar fail hota hai, kyunki woh kube-proxy ka rule hai, hamesha ek real interface nahi. curl cluster ke andar se karo. Laptop se directly curl mat karo aur yeh mat kaho Service tooti hai. port-forward use karo. Sample IP example hai. Aapka cluster doosri range de sakta hai. Use company network map mat samajhna.

Session affinity ClientIP ek client ko ek pod pe chipka sakti hai. Default None hai, har connection alag pod pe ja sakti hai. Stateless app ke liye None theek hai. Local memory session ho to affinity chahiye, lekin behtar hai session bahar rakho, Redis ya token mein. Sample affinity nahi likhta. Interview mein default bolo: Service load ko ready pods pe baant-ti hai, sticky tabhi jab aap likho.

### 2.2 NodePort aur LoadBalancer

:::steps
title: NodePort aur LoadBalancer
subtitle: Jaise Zomato aur NodePort aur LoadBalancer
nodes: Node | Lb | Pend
captions: high | cloud | lap
pill: ok | focus
step: 1. Node | NodePort har node pe high port kholta hai. | focus: 0
step: 2. Lb | LoadBalancer cloud se address maangta hai. | focus: 1
step: 3. Pend | Bina provider ke woh Pending rehta hai. | focus: 2
:::

type: NodePort CLUSTER-IP ke saath ek nodePort 30000-32767 deta hai. Aap kisi bhi node ke us port pe ja sakte ho, aur kube-proxy pod tak pahunchata hai. Yeh dev ya bare metal pe useful hai. Security ke liye har node pe port khulna soch kar karo. Laptop pe kind mein extra setup ke bina node IP tak nahi pahunchte. Sample ClusterIP rakhta hai taaki aap pehle andar ka DNS seekho. NodePort tab jab aap bahar se bina Ingress ke test karna chaaho.

type: LoadBalancer cloud controller se EXTERNAL-IP maangta hai. Minikube ya kind pe woh <pending> reh sakta hai hamesha. Woh bug nahi. Provider nahi hai. minikube tunnel jaisa extra tool IP de sakta hai. Use sample ka hissa mat banao. Interview mein bolo: LoadBalancer tab jab cluster ke bahar ka TCP chahiye aur cloud hai. HTTP host routing Ingress ka kaam hai, agla chapter. Service L4 hai. Ingress L7 hai.

## 3. Selector bugs

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Selector bugs
subtitle: Jaise Zomato Selector bugs dikhaye
nodes: Lab | Ready | Ns
captions: same | in | same
pill: ok | focus
step: 1. Lab | Selector aur pod label same hone chahiye. | focus: 0
step: 2. Ready | Pod ready hona chahiye. | focus: 1
step: 3. Ns | Namespace same hona chahiye. | focus: 2
:::

### 3.1 Empty endpoints

:::steps
title: Empty endpoints
subtitle: Jaise Zomato aur Empty endpoints
nodes: Lab | Ready | Ns
captions: same | in | same
pill: ok | focus
step: 1. Lab | Selector aur pod label same hone chahiye. | focus: 0
step: 2. Ready | Pod ready hona chahiye. | focus: 1
step: 3. Ns | Namespace same hona chahiye. | focus: 2
:::

Sabse common bug label typo hai. Service app: menu dikhe aur pod app: menu-api. Endpoints empty. get pods -l app=menu khali. get pods -l app=menu-api teen pods. Selector ko pod ke label jaisa karo, ya ulta. Deployment ke template labels bhi wahi hone chahiye, pichhle chapter se. Teen jagah ek string: template, selector of deploy, selector of service. Ek jagah galat likha to traffic nahi jaata aur pods chal rahe dikhte hain. Yeh bahut confusing lagta hai. Endpoints se pakdo.

Ready na ho to endpoints mein nahi aata, label sahi hone pe bhi. Readiness probe fail ho to yahi hota hai. Abhi probe na ho to container start hote hi ready maan liya jaata hai. CrashLoop mein ready nahi rehta. Isliye endpoints 0 aur pods 3 ek saath ho sakte hain. Pehle pod status, phir endpoints. Sirf Service ko dubara apply karna is bug ko nahi theek karta jab pods hi ready nahi.

### 3.2 Galat port

:::steps
title: Galat port
subtitle: Jaise Zomato aur Galat port
nodes: 80 | 8080 | Name
captions: svc | pod | dns
pill: ok | focus
step: 1. 80 | Client Service port use karta hai. | focus: 0
step: 2. 8080 | Pod targetPort sunta hai. | focus: 1
step: 3. Name | URL mein ClusterIP mat likho. | focus: 2
:::

Client http://menu-api:8080 likhe aur Service port 80 ho to connection fail. Andar target 8080 hai, bahar 80. Docker -p wala left right yaad karo. Yahan port left jaisa hai, targetPort right jaisa. Document karo taaki team ek hi number use kare. Port ka name http Ingress ko number ke bajaye naam se jodne deta hai. Sample mein name http hai. Do ports hon to naam zaroori ho jaata hai. Ek port pe bhi naam achha hai.

ExternalName Service ek bahar ke DNS naam ko cluster naam deta hai, selector ke bina. Woh CNAME jaisa hai. Sample mein nahi hai. Use tab jab aap cluster ke bahar ki service ko andar se naam dena chaaho. IP hardcode se behtar, lekin woh bhi ek dependency hai. Interview mein teen types yaad rakho: ClusterIP, NodePort, LoadBalancer, aur headless ko alag se. ExternalName chautha hai, kam use. Pehle ClusterIP pakka karo.

## 4. Daily use

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Daily use
subtitle: Jaise Zomato Daily use dikhaye
nodes: File | Get | Ep
captions: svc | ip | pods
pill: ok | focus
step: 1. File | service.yaml alag file hai. | focus: 0
step: 2. Get | get svc CLUSTER-IP dikhata hai. | focus: 1
step: 3. Ep | get endpoints pods dikhata hai. | focus: 2
:::

### 4.1 Apply

:::steps
title: Apply
subtitle: Jaise Zomato aur Apply
nodes: File | Get | Ep
captions: svc | ip | pods
pill: ok | focus
step: 1. File | service.yaml alag file hai. | focus: 0
step: 2. Get | get svc CLUSTER-IP dikhata hai. | focus: 1
step: 3. Ep | get endpoints pods dikhata hai. | focus: 2
:::

kubectl apply -f service.yaml Service banata hai chahe pods abhi na hon. Endpoints baad mein bhar jaate hain jab pods ready hon. Order: Deployment pehle ya Service pehle, dono chalenge. Empty endpoints shuru mein normal hai. Hamesha ke liye empty hai to label bug hai. get svc TYPE aur PORT dikhata hai. CLUSTER-IP None na ho. External-IP ClusterIP type pe empty hota hai. Woh missing cloud nahi hai. Type hi andar ka hai.

Delete service pods ko nahi maarta. Woh sirf address hatata hai. Pods chal rahe rehte hain aur client naam se nahi pahunchta. Ulta, Deployment delete pods hataata hai aur Service empty endpoints ke saath reh jaati hai. Dono objects ki zindagi alag hai. Isliye alag files. Debug mein dono get karo. Ek ke theek hone ka matlab doosra theek hai, yeh mat samajhna.

### 4.2 Kya nahi hai

:::steps
title: Kya nahi hai
subtitle: Jaise Zomato aur Kya nahi hai
nodes: Ing | Pod | Pub
captions: later | ip | care
pill: ok | focus
step: 1. Ing | HTTP host routing Ingress hai. | focus: 0
step: 2. Pod | Pod IP Service nahi hai. | focus: 1
step: 3. Pub | Har Service ko bahar mat kholo. | focus: 2
:::

Service TCP ya UDP ko pods tak le jaati hai. Woh URL path /api ko nahi samajhti. Path Ingress ya app ka kaam hai. Isliye agla chapter Ingress hai. Service ko LoadBalancer bana dena har cheez ko internet pe khol sakta hai jab cloud ho. Andar ki API ko ClusterIP rakho. Bahar sirf woh jo sach mein bahar chahiye. Demo password wale DB ko NodePort mat do. Wahi Docker wala rule hai.

kube-proxy ka exact mode iptables ya IPVS ho sakta hai. Aapko mode yaad nahi karna. Aapko result yaad karna hai: virtual address, ready pods, node pe rules. Naya dataplane bhi yahi result deta hai. Interview mein tool ka naam se zyada behavior bolo. Sample output CLUSTER-IP example hai. Apne cluster ka IP alag hoga. Use screenshot mein company network mat kaho.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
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
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

port 80 client ka hai. targetPort 8080 container ka hai. Type ClusterIP hai, bahar ka IP nahi. Selector Deployment ke label se match karta hai.

```yaml service.yaml
apiVersion: v1
kind: Service
metadata:
  name: menu-api
spec:
  type: ClusterIP
  selector:
    app: menu-api
  ports:
    - name: http
      port: 80
      targetPort: 8080
```

Example output, CI mein nahi chalta:

```output
service/menu-api created
```

CLUSTER-IP example hai. Endpoints ready pod IPs hain. Khali endpoints label ya readiness ki problem hai.

```bash get-svc.sh
kubectl apply -f service.yaml
kubectl get svc menu-api
kubectl get endpoints menu-api
```

Example output, CI mein nahi chalta:

```output
service/menu-api created
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
menu-api   ClusterIP   10.96.0.12    <none>        80/TCP    15s
NAME       ENDPOINTS
menu-api   10.0.0.21:8080,10.0.0.22:8080,10.0.0.23:8080
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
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
line: A Service is a stable name in front of pods whose IPs change. | Service ek stable naam hai un pods ke saamne jinke IP badalte hain.
line: The selector only sends traffic to ready pods. | Selector traffic sirf ready pods ko bhejta hai.
line: port is what the client uses. targetPort is what the container listens on. | port woh hai jo client use karta hai. targetPort woh hai jo container sunta hai.
line: ClusterIP stays inside the cluster. My laptop needs port-forward. | ClusterIP cluster ke andar rehta hai. Mere laptop ko port-forward chahiye.
line: A Pending LoadBalancer on a laptop means there is no cloud provider. | Laptop pe Pending LoadBalancer ka matlab hai cloud provider nahi hai.
line: I keep the inside API as ClusterIP and do not publish the database. | Main andar ki API ko ClusterIP rakhta hoon aur database publish nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Stable address.** App 8080 sunti hai, jaise Docker chapter mein non-root. Service 80 dikhati hai taaki client ko container port yaad na rahe. Dono same bhi ho sakte hain. Alag rakhna isliye useful hai kyunki aap container port badal sakte ho bina client URL badle. targetPort number ya naam ho sakta hai. Sample number hai. Galat targetPort connection refused jaisa hota hai: Service mil gayi, pod pe koi nahi sun raha. Endpoints empty hon to selector ya readiness galat hai. Pehle endpoints dekho, phir app.
- **2. Types.** 10.96.0.12 jaisa address cluster ki service range se aata hai. Woh aapka laptop ka address nahi. Ping uspe aksar fail hota hai, kyunki woh kube-proxy ka rule hai, hamesha ek real interface nahi. curl cluster ke andar se karo. Laptop se directly curl mat karo aur yeh mat kaho Service tooti hai. port-forward use karo. Sample IP example hai. Aapka cluster doosri range de sakta hai. Use company network map mat samajhna.
- **3. Selector bugs.** Sabse common bug label typo hai. Service app: menu dikhe aur pod app: menu-api. Endpoints empty. get pods -l app=menu khali. get pods -l app=menu-api teen pods. Selector ko pod ke label jaisa karo, ya ulta. Deployment ke template labels bhi wahi hone chahiye, pichhle chapter se. Teen jagah ek string: template, selector of deploy, selector of service. Ek jagah galat likha to traffic nahi jaata aur pods chal rahe dikhte hain. Yeh bahut confusing lagta hai. Endpoints se pakdo.
- **4. Daily use.** kubectl apply -f service.yaml Service banata hai chahe pods abhi na hon. Endpoints baad mein bhar jaate hain jab pods ready hon. Order: Deployment pehle ya Service pehle, dono chalenge. Empty endpoints shuru mein normal hai. Hamesha ke liye empty hai to label bug hai. get svc TYPE aur PORT dikhata hai. CLUSTER-IP None na ho. External-IP ClusterIP type pe empty hota hai. Woh missing cloud nahi hai. Type hi andar ka hai.

## Practice Questions

1. Service pod IP se better kyun hai?

:::answer
**Jawab:** Pod IP marne pe badal jaata hai. Service ka naam aur ClusterIP rehte hain.

1. Selector labels se pods chunta hai.
2. Sirf ready pods endpoints mein aate hain.
3. Client naam use karta hai.
4. Laptop ko woh DNS nahi milta bina port-forward ke.

**Edges:** Replica count 3 hone se endpoints 3 nahi bante jab tak ready na hon.
:::

2. port aur targetPort ka farq kya hai?

:::answer
**Jawab:** port Service pe client ka number hai. targetPort container ka sunne wala number hai.

1. Sample mein 80 aur 8080 hain.
2. Client 80 use kare.
3. Galat target refused jaisa lagta hai.
4. Port name Ingress ke kaam aata hai.

**Edges:** Docker -p ki tarah left aur right alag audience hain.
:::

3. Empty endpoints ka pehla reason kya hota hai?

:::answer
**Jawab:** Label match nahi karta, ya pod ready nahi hai.

1. get pods -l se string check karo.
2. Teen jagah same label honi chahiye.
3. CrashLoop ready nahi rehta.
4. Service dubara apply karna pods ko ready nahi karta.

**Edges:** Namespace alag ho to bhi endpoints khali dikhte hain.
:::

4. LoadBalancer laptop pe Pending kyun rehta hai?

:::answer
**Jawab:** Koi cloud controller external address nahi deta.

1. Yeh bug nahi hai.
2. ClusterIP andar ke liye kaafi hai.
3. NodePort high port har node pe kholta hai.
4. HTTP host routing Ingress ka kaam hai.

**Edges:** Ping ClusterIP pe fail ho sakta hai. Andar se curl karo.
:::

5. Headless Service kab chahiye?

:::answer
**Jawab:** Jab aap virtual IP nahi, seedha pod DNS chahte ho.

1. clusterIP None likhte ho.
2. Sample menu API ke liye ClusterIP hai.
3. Stateful apps kabhi headless chahti hain.
4. get svc None dikhata hai.

**Edges:** Client jo ek IP maange, None pe toot sakta hai.
:::

6. Service delete pods ko kyun nahi marti?

:::answer
**Jawab:** Dono alag objects hain. Service sirf address hai.

1. Deployment delete pods hatati hai.
2. Service khali endpoints ke saath reh sakti hai.
3. Alag files rakho.
4. Dono ko debug mein get karo.

**Edges:** Har Service ko bahar mat kholo. Andar ki API ClusterIP rahe.
:::

## Assignment

service.yaml likho: naam menu-api, type ClusterIP, selector app menu-api, port 80, targetPort 8080, name http. Local cluster ho to apply karke get svc aur get endpoints likho. Endpoints khali hon to label check karo. Cluster na ho to port aur targetPort ka farq aur Pending LoadBalancer ka reason likho. Bahar ka IP invent mat karna.

## Q&A

:::qa
Service kya stable rakhti hai?
---
Naam aur ClusterIP. Pod IP badalta hai. Selector labels se pods chunta hai aur sirf ready addresses endpoints mein rakhta hai. Client short naam use karta hai same namespace mein.

kube-proxy ya naya dataplane us virtual address ko pod IPs tak pahunchata hai. Mode yaad rakhna zaroori nahi. Behavior yaad rakho. Laptop us DNS ko bina port-forward ke nahi jaanta.
:::

:::qa
port 80 aur targetPort 8080 kyun alag hain?
---
80 client ka number hai Service pe. 8080 woh hai jo container sunta hai. Aap container port badal sakte ho bina client ke badle. Galat side connection fail karti hai.

Docker -p jaisa left aur right socho. Port name http baad mein Ingress ko naam se jodne deta hai. Client URL mein ClusterIP mat likho. Naam likho.
:::

:::qa
Endpoints khali hon to kya check karte ho?
---
Pehle label string teen jagah: deploy selector, template, service selector. Phir pod Ready hai ya CrashLoop. Phir namespace. Service ko dubara apply karna ready nahi banata.

get pods -l se filter dekho. Empty list typo hai. Pods dikhen aur endpoints khali hon to readiness. Shuru ke kuch second khali normal hain.
:::

:::qa
ClusterIP, NodePort, aur LoadBalancer kab?
---
ClusterIP andar ke liye. NodePort har node pe high port, bare metal ya simple dev. LoadBalancer cloud se bahar ka TCP. Laptop pe LoadBalancer Pending reh sakta hai, provider nahi hai.

HTTP host aur path Ingress ka kaam hai. Har service ko bahar mat kholo. DB ko NodePort mat do. Headless None alag hai, seedha pod DNS.
:::

:::qa
port-forward production path kyun nahi hai?
---
Woh aapke laptop se Service tak ka tunnel hai. Aap band karo to URL mar jaata hai. Debug ke liye theek hai. Doosre users ke liye nahi.

ClusterIP ping se prove nahi hota. Andar ke pod se curl karo ya port-forward. ExternalName bahar ke DNS ka naam hai, sample mein nahi.
:::

:::qa
Service delete aur Deployment delete alag kyun hain?
---
Service address hatati hai, pods chhod deti hai. Deployment pods hatati hai, Service khali chhod sakti hai. Dono ki zindagi alag hai isliye alag files hain.

Debug mein dono get karo. Ek ke theek hone se doosra theek nahi maanna. --- is course ki YAML mein nahi. Do apply chalao.
:::

