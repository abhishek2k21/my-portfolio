---
title: Ingress
slug: ingress
section: kubernetes
code: none
description: "Ingress HTTP host aur path ko Service tak le jaata hai. Bina controller ke object kuch nahi karta."
tags: [kubernetes, ingress, http]
---

## Introduction

Ingress ek object hai jo HTTP aur HTTPS ko host aur path se Service tak bhejta hai. shop.example.com/api menu-api Service ke port 80 pe ja sakta hai. Yeh Service ka replacement nahi hai. Service ab bhi pods ko choose karti hai. Ingress sirf bahar se aayi request ko sahi Service ka naam deta hai. Bina ingress controller ke yeh YAML cluster mein padi rehti hai aur koi traffic nahi aata. Controller woh pod hai jo object padh kar apna proxy config banata hai, jaise nginx ya cloud ka controller. Sample controller ka naam assume nahi karta. example.com documentation domain hai.

pathType Prefix /api se shuru hone wale paths ko match karta hai. Exact sirf wahi path. Implementation Specific controller pe chhodta hai, isliye sample Prefix rakhta hai. Backend service.name menu-api hai aur port.number 80, jo Service ka port hai, container ka 8080 nahi. Galat number proxy ko galat port pe bhejta hai. TLS ke liye alag Secret chahiye. Sample mein TLS nahi hai, taaki file chhoti rahe. Certificate ko company ka asli cert mat samajhna. Yeh course cluster start nahi karta.

## 1. Host aur path

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Host aur path
subtitle: Jaise Flipkart Host aur path dikhaye
nodes: Host | Path | Back
captions: name | url | svc
pill: ok | focus
step: 1. Host | host kaun si site hai. | focus: 0
step: 2. Path | path URL ka hissa hai. | focus: 1
step: 3. Back | backend Service ka naam hai. | focus: 2
:::

### 1.1 Rule

:::steps
title: Rule
subtitle: Jaise Flipkart aur Rule
nodes: Host | Path | Back
captions: name | url | svc
pill: ok | focus
step: 1. Host | host kaun si site hai. | focus: 0
step: 2. Path | path URL ka hissa hai. | focus: 1
step: 3. Back | backend Service ka naam hai. | focus: 2
:::

Ek Ingress mein kai rules ho sakte hain. Sample ek host aur ek path rakhta hai. /api Prefix menu API ko jaata hai. / shop ke web Service ko ja sakta hai, alag rule mein. Order aur specificity controller pe depend karti hai. Exact ko Prefix se pehle sochna safe hai jab dono hon. Sample mein sirf /api hai taaki ek rule clear ho. Host khali chhodoge to kai controllers kisi bhi host ko le lete hain. Demo mein host likho taaki aap jaano kaun si site hai.

shop.example.com ko DNS se controller ke address pe point karna alag kaam hai. Ingress object DNS record nahi banata. Aapko domain ka A record chahiye, ya local /etc/hosts mein ek line, jo controller ke IP pe jaaye. Bina uske browser naam resolve nahi karta. Yeh Kubernetes ke bahar ka step hai. Sample IP nahi deta. Company ka real DNS zone yahan nahi hai. example.com reserved documentation domain hai.

### 1.2 Controller zaroori hai

:::steps
title: Controller zaroori hai
subtitle: Jaise Flipkart aur Controller zaroori hai
nodes: Obj | Ctl | Class
captions: wish | run | which
pill: ok | focus
step: 1. Obj | Ingress object sirf ichha hai. | focus: 0
step: 2. Ctl | Controller use padh kar proxy banata hai. | focus: 1
step: 3. Class | ingressClassName kaun sa controller hai. | focus: 2
:::

kubectl get ingress ADDRESS khali reh sakta hai jab controller nahi hai. Woh Pending LoadBalancer jaisa hai: object hai, implementation nahi. Pehle controller install hota hai, phir Ingress. Class name, jaise nginx, batati hai kaun sa controller is object ko lega. Galat class ignore ho jaati hai. Sample mein class nahi hai taaki YAML chhoti rahe. Apne cluster mein jo class maujood ho wahi likho. Do controllers hon to class ke bina galat controller le sakta hai.

Controller khud ek Deployment aur Service hota hai, aksar LoadBalancer ya NodePort. Wahi bahar se port 80 sunta hai. Aapke app pods port 80 nahi sunte. Request controller pe aati hai, rule match hota hai, phir menu-api Service. Teen hop: client, controller, Service, pod. Debug mein har hop alag check karo. Controller logs, phir Service endpoints, phir pod logs. Ek hop ko doosre ka blame mat do.

## 2. Path types

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Path types
subtitle: Jaise Flipkart Path types dikhaye
nodes: Pre | Ex | Impl
captions: start | same | skip
pill: ok | focus
step: 1. Pre | Prefix shuruat se match karta hai. | focus: 0
step: 2. Ex | Exact poora path maangta hai. | focus: 1
step: 3. Impl | ImplementationSpecific avoid karo jab tak pata na ho. | focus: 2
:::

### 2.1 Prefix aur Exact

:::steps
title: Prefix aur Exact
subtitle: Jaise Flipkart aur Prefix aur Exact
nodes: Pre | Ex | Impl
captions: start | same | skip
pill: ok | focus
step: 1. Pre | Prefix shuruat se match karta hai. | focus: 0
step: 2. Ex | Exact poora path maangta hai. | focus: 1
step: 3. Impl | ImplementationSpecific avoid karo jab tak pata na ho. | focus: 2
:::

Prefix /api /api/menu ko match karta hai aur /apiary ko bhi match kar sakta hai kuch versions mein, kyunki prefix string hai. Naye rules /api ko path segment ki tarah treat karte hain taaki /apiary na chhute. Behavior version pe depend karti hai. Isliye path ko /api/ trailing slash ke saath sochna aur test karna zaroori hai. Exact /api sirf /api hai, /api/menu nahi. API ke liye Prefix zyada useful hai. Sample Prefix hai. Apne controller ke docs se ek example chalao, yaad se assume mat karo.

Rewrite annotation controller specific hoti hai. nginx.ingress.kubernetes.io jaisi key har cluster pe nahi hoti. Sample annotation nahi rakhta, taaki YAML simple rahe aur parser ke liye seedha ho. App ko /api prefix ke saath chalna chahiye, ya aap controller ka rewrite jaan kar lagao. Bina soche annotation copy karna doosre controller pe ignore ho jaata hai. Interview mein bolo: path match object mein hai, rewrite controller ka extra hai.

### 2.2 Backend port

:::steps
title: Backend port
subtitle: Jaise Flipkart aur Backend port
nodes: Num | Not | Name
captions: 80 | 8080 | http
pill: ok | focus
step: 1. Num | number Service port hai. | focus: 0
step: 2. Not | 8080 container port yahan galat ho sakta hai. | focus: 1
step: 3. Name | name se bhi jod sakte ho. | focus: 2
:::

service.port.number 80 Service.yaml ke port se match karta hai. targetPort 8080 yahan nahi likhte. Ingress Service se baat karti hai, pod se seedha nahi. Agar aap 8080 likh do aur Service pe 8080 named port na ho, controller error deta hai ya traffic fail hota hai. get svc PORT column dekho. Wahi number Ingress mein aata hai. Name http tab useful hai jab number baad mein badle. Sample number use karta hai kyunki woh file mein dikhta hai.

Ek path galat Service pe chala jaaye to app 404 degi jo app ki 404 hai, Ingress ki nahi. Body mein app ka error page ho to request pahunch gayi. Controller ka 404 default page ho to rule match nahi hua. Dono 404 alag hain. Response body padho. Default backend kuch controllers mein ek fallback Service hota hai. Sample mein nahi. Pehle specific rule test karo.

## 3. TLS briefly

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: TLS briefly
subtitle: Jaise Flipkart TLS briefly dikhaye
nodes: Http | Tls | Fake
captions: now | cert | no
pill: ok | focus
step: 1. Http | Sample HTTP hai. | focus: 0
step: 2. Tls | TLS certificate Secret mein hota hai. | focus: 1
step: 3. Fake | Asli cert yahan nahi hai. | focus: 2
:::

### 3.1 Secret baad mein

:::steps
title: Secret baad mein
subtitle: Jaise Flipkart aur Secret baad mein
nodes: Http | Tls | Fake
captions: now | cert | no
pill: ok | focus
step: 1. Http | Sample HTTP hai. | focus: 0
step: 2. Tls | TLS certificate Secret mein hota hai. | focus: 1
step: 3. Fake | Asli cert yahan nahi hai. | focus: 2
:::

spec.tls hosts aur secretName leta hai. Secret type kubernetes.io/tls hota hai, tls.crt aur tls.key ke saath. Key ko git mein mat daalo. Cert-manager jaisa tool baad mein cert bana sakta hai. Sample is complexity ko chhodta hai. Interview mein itna bolo: Ingress TLS terminate kar sakta hai controller pe, phir Service tak HTTP ho sakta hai andar. End-to-end TLS alag design hai. Dono ko ek mat kaho.

Galat cert browser warning deta hai. -k se ignore karna client ki aadat mat banao, Docker chapter jaisa. Demo HTTP se seekho, phir TLS. Local hosts file se shop.example.com ko 127.0.0.1 pe point kar sakte ho jab controller wahan ho. Woh DNS nahi, sirf aapki machine. Doosre laptop pe kaam nahi karega. Team ko yahi samjhaao.

### 3.2 Debug order

:::steps
title: Debug order
subtitle: Jaise Flipkart aur Debug order
nodes: Dns | Ctl | Svc
captions: name | addr | ep
pill: ok | focus
step: 1. Dns | Pehle naam resolve ho. | focus: 0
step: 2. Ctl | Phir controller ka address. | focus: 1
step: 3. Svc | Phir Service endpoints. | focus: 2
:::

Browser fail ho to pehle curl -v host. Resolve fail DNS hai. Connection refused controller nahi sun raha. 404 body padho. 502 ya 503 aksar endpoints empty hain. Tab Service chapter wapas kholo. Ingress ko bar bar apply karna pods ko ready nahi karta. get ingress, phir get svc, phir get pods. Teen commands. Events describe ingress mein controller ki complaint hoti hai, jaise service not found.

Annotation aur class galat hon to object healthy dikhe aur traffic na aaye. describe mein events khali ho sakte hain kyunki koi controller use dekh hi nahi raha. Class list karo, kubectl get ingressclass. Khaali list ka matlab controller install nahi. Woh pehla fix hai, YAML ka teesra word nahi. Sample YAML tab kaam karti hai jab class aur controller maujood hon.

## 4. Kya yaad rakho

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Kya yaad rakho
subtitle: Jaise Flipkart Kya yaad rakho dikhaye
nodes: Ing | Svc | Pod
captions: http | pods | app
pill: ok | focus
step: 1. Ing | Ingress HTTP rules hain. | focus: 0
step: 2. Svc | Service pods choose karti hai. | focus: 1
step: 3. Pod | Pod app chalata hai. | focus: 2
:::

### 4.1 Teen objects

:::steps
title: Teen objects
subtitle: Jaise Flipkart aur Teen objects
nodes: Ing | Svc | Pod
captions: http | pods | app
pill: ok | focus
step: 1. Ing | Ingress HTTP rules hain. | focus: 0
step: 2. Svc | Service pods choose karti hai. | focus: 1
step: 3. Pod | Pod app chalata hai. | focus: 2
:::

Interview ka ek minute: client host aur path bhejta hai, controller rule padhta hai, Service ready pods pe bhejti hai, pod answer deta hai. Chaar actors. Ingress akela kuch nahi sunta. Service L4 hai, Ingress L7. Dono chahiye jab bahar se HTTP aaye. Sirf cluster ke andar ho to Ingress ki zaroorat nahi, Service kaafi hai. Sample bahar ke host ko dikhata hai isliye Ingress hai.

File ko git mein rakho. Host example.com rakho jab tak aapka domain na ho. Company domain copy mat karo. Path /api demo hai. Backend naam Service se match kare. Port Service port ho. Class apne cluster ki ho. Itna review checklist hai. Apply se pehle controller hai ya nahi, yeh poochho.

### 4.2 Limits

:::steps
title: Limits
subtitle: Jaise Flipkart aur Limits
nodes: Tcp | One | Gw
captions: no | http | later
pill: ok | focus
step: 1. Tcp | Ingress generic TCP nahi hai. | focus: 0
step: 2. One | Woh HTTP family ke liye hai. | focus: 1
step: 3. Gw | Gateway API naya alternative hai. | focus: 2
:::

Database TCP ko Ingress se mat bhejo. Woh Service ya LoadBalancer ka kaam hai. Ingress HTTP samajhta hai. Gateway API naya standard hai jo HTTP ke alawa bhi routes kar sakta hai. Bahut se clusters ab bhi Ingress use karte hain. Interview mein Ingress ko clearly bolo aur Gateway API ko naam se jaano, detail baad mein. Sample Ingress hai kyunki yahi abhi roz ka object hai.

Controller ki configuration, jaise body size limit, annotation se aati hai aur har product ki alag hoti hai. Use is chapter mein mat ghusaao. Pehle rule match karo. Phir limits. Warna aap annotation ki wajah se basic host ko debug nahi kar paoge. Chhoti file, ek path, ek service. Yahi se shuru karo.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Host shop.example.com documentation ke liye hai. Port 80 Service ka port hai. Bina controller ke yeh object traffic nahi sunta.

```yaml ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
spec:
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: menu-api
                port:
                  number: 80
```

Example output, CI mein nahi chalta:

```output
ingress.networking.k8s.io/shop created
```

ADDRESS khali ho to controller nahi hai. CLASS column aapke cluster pe alag ho sakta hai. Yeh example hai.

```bash get-ingress.sh
kubectl apply -f ingress.yaml
kubectl get ingress shop
```

Example output, CI mein nahi chalta:

```output
ingress.networking.k8s.io/shop created
NAME   CLASS   HOSTS              ADDRESS   PORTS   AGE
shop   nginx   shop.example.com   10.0.0.8  80      12s
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: An Ingress is a wish. A controller is what actually listens. | Ingress ek ichha hai. Controller woh hai jo sach mein sunta hai.
line: The backend port is the Service port, not the container port. | Backend port Service port hai, container port nahi.
line: I do not copy a company domain into the sample. example.com is enough. | Main sample mein company domain copy nahi karta. example.com kaafi hai.
line: A 502 often means the Service has no ready pods. | 502 aksar ka matlab hai Service ke paas ready pods nahi.
line: Prefix and Exact are different. I test the path. | Prefix aur Exact alag hain. Main path test karta hoon.
line: TLS lives in a Secret. I do not commit the key. | TLS Secret mein rehta hai. Main key commit nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Host aur path.** Ek Ingress mein kai rules ho sakte hain. Sample ek host aur ek path rakhta hai. /api Prefix menu API ko jaata hai. / shop ke web Service ko ja sakta hai, alag rule mein. Order aur specificity controller pe depend karti hai. Exact ko Prefix se pehle sochna safe hai jab dono hon. Sample mein sirf /api hai taaki ek rule clear ho. Host khali chhodoge to kai controllers kisi bhi host ko le lete hain. Demo mein host likho taaki aap jaano kaun si site hai.
- **2. Path types.** Prefix /api /api/menu ko match karta hai aur /apiary ko bhi match kar sakta hai kuch versions mein, kyunki prefix string hai. Naye rules /api ko path segment ki tarah treat karte hain taaki /apiary na chhute. Behavior version pe depend karti hai. Isliye path ko /api/ trailing slash ke saath sochna aur test karna zaroori hai. Exact /api sirf /api hai, /api/menu nahi. API ke liye Prefix zyada useful hai. Sample Prefix hai. Apne controller ke docs se ek example chalao, yaad se assume mat karo.
- **3. TLS briefly.** spec.tls hosts aur secretName leta hai. Secret type kubernetes.io/tls hota hai, tls.crt aur tls.key ke saath. Key ko git mein mat daalo. Cert-manager jaisa tool baad mein cert bana sakta hai. Sample is complexity ko chhodta hai. Interview mein itna bolo: Ingress TLS terminate kar sakta hai controller pe, phir Service tak HTTP ho sakta hai andar. End-to-end TLS alag design hai. Dono ko ek mat kaho.
- **4. Kya yaad rakho.** Interview ka ek minute: client host aur path bhejta hai, controller rule padhta hai, Service ready pods pe bhejti hai, pod answer deta hai. Chaar actors. Ingress akela kuch nahi sunta. Service L4 hai, Ingress L7. Dono chahiye jab bahar se HTTP aaye. Sirf cluster ke andar ho to Ingress ki zaroorat nahi, Service kaafi hai. Sample bahar ke host ko dikhata hai isliye Ingress hai.

## Practice Questions

1. Ingress Service se kaise alag hai?

:::answer
**Jawab:** Ingress host aur path se Service chunta hai. Service pods chunti hai.

1. Ingress L7 hai.
2. Service L4 hai.
3. Bina controller ke traffic nahi aata.
4. Backend port Service port hai.

**Edges:** Path /api container port 8080 nahi hai.
:::

2. ADDRESS khali kyun rehta hai?

:::answer
**Jawab:** Controller nahi hai, ya class match nahi karti.

1. get ingressclass se dekho.
2. Object apply ho sakta hai phir bhi.
3. DNS record Ingress khud nahi banata.
4. example.com documentation domain hai.

**Edges:** Khali events ka matlab koi controller dekh hi nahi raha.
:::

3. Prefix aur Exact mein kya farq hai?

:::answer
**Jawab:** Prefix shuruat match karta hai. Exact poora path maangta hai.

1. /api/menu Prefix se aa sakta hai.
2. Exact /api menu subpath nahi lega.
3. Version pe /apiary ka behavior badalta hai.
4. ImplementationSpecific avoid karo.

**Edges:** Rewrite annotation har controller pe nahi hoti.
:::

4. 502 kab aata hai?

:::answer
**Jawab:** Aksar Service ke endpoints khali hon. Ingress rule match ho chuka hota hai.

1. App ki 404 aur controller ki 404 alag hain.
2. Body padho.
3. get endpoints karo.
4. Ingress apply pods ko ready nahi karta.

**Edges:** service not found event galat backend naam hai.
:::

5. TLS sample mein kyun nahi hai?

:::answer
**Jawab:** Certificate Secret alag object hai aur key git mein nahi jaani chahiye.

1. Controller pe terminate ho sakta hai.
2. Andar HTTP ho sakta hai.
3. End-to-end TLS alag design hai.
4. -k ko aadat mat banao.

**Edges:** Local hosts file sirf aapki machine pe kaam karti hai.
:::

6. Database ko Ingress se kyun nahi bhejte?

:::answer
**Jawab:** Ingress HTTP samajhta hai. Database TCP Service ya LoadBalancer ka kaam hai.

1. Gateway API naya naam hai.
2. Bahut se clusters ab bhi Ingress use karte hain.
3. Pehle ek HTTP rule seekho.
4. Annotation limits baad mein.

**Edges:** Teen hop check karo: controller, Service, pod.
:::

## Assignment

ingress.yaml likho: host shop.example.com, path /api, pathType Prefix, backend service menu-api port number 80. Class tab likho jab aapke local cluster mein ingressclass ho. Apply se pehle get ingressclass chalao. Cluster na ho to teen hop aur empty ADDRESS ka reason likho. Company domain ya certificate mat daalna.

## Q&A

:::qa
Ingress bina controller ke kyun khali rehta hai?
---
Object sirf rule hai. Controller pod use padh kar proxy config banata hai aur bahar se port sunta hai. Controller na ho to ADDRESS khali rehta hai aur traffic nahi aata.

ingressClassName kaun sa controller lega yeh batati hai. get ingressclass khali ho to pehle controller install karo. YAML ka teesra word pehla fix nahi hai.
:::

:::qa
Backend port 80 kyun hai, 8080 nahi?
---
Ingress Service se baat karti hai. Service ka port 80 hai. Container 8080 targetPort hai, jo Service ke peeche chhupa hai. 8080 likhoge to controller galat port pe jaayega.

get svc PORT column dekho. Name http se bhi jod sakte ho. Path /api port number nahi hai.
:::

:::qa
Prefix match ki kya sair hai?
---
Purane controllers /api ko /apiary se bhi match kar sakte the. Naye segment rules behtar hain. Version check karo aur test karo. Exact sirf poora path hai.

Rewrite annotation controller specific hai. Sample annotation nahi rakhta. App ko /api ke saath chalna chahiye ya aap rewrite jaan kar lagao.
:::

:::qa
404 aur 502 ko kaise alag karte ho?
---
App ki 404 body app ki hoti hai, request pahunch gayi. Controller ki default 404 rule match nahi dikhati. 502 ya 503 aksar empty endpoints hain.

get endpoints, phir pod status. Ingress apply readiness theek nahi karta. describe ingress mein service not found ho sakta hai.
:::

:::qa
DNS aur Ingress ka rishta kya hai?
---
Ingress object DNS record nahi banata. Aap A record ya local hosts file se naam ko controller IP pe le jaate ho. example.com documentation domain hai.

Local hosts sirf aapki machine pe kaam karti hai. Company zone copy mat karo. TLS Secret alag hai aur key git mein nahi jaati.
:::

:::qa
Ingress TCP database ke liye kyun nahi?
---
Woh HTTP family ke liye hai. Database ko Service ya LoadBalancer chahiye. Gateway API naya standard hai jo aur protocols le sakta hai, lekin roz ka object abhi Ingress hai.

Pehle ek host aur ek path seekho. Annotation limits baad mein. Teen hop: controller, Service, pod.
:::

