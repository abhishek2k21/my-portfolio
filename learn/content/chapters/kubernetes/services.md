---
title: "Services"
slug: services
section: kubernetes
description: "Service pods ko ek stable naam aur virtual IP deti hai. Selector labels se ready pods chunta hai."
tags: ["kubernetes", "service", "clusterip"]
code: none
template: concept
---

## Why it matters

Pod ka IP har naye pod ke saath badal jaata hai, isliye client us address par bharosa nahi kar sakta. Service pods ko ek stable naam aur ek virtual IP deti hai, aur labels ke hisaab se ready pods chunti hai. Bina Service ke aapko har naye pod ka IP baar-baar config mein update karna padega. Interviewer aksar `port`, `targetPort`, aur `ClusterIP` ke baare mein poochta hai. Asli job mein same namespace ke andar Service ka short naam hi kaafi hota hai, aur koi bhi pod IP bookmark nahi karta.

## Definition

Service (English mein **Service**) pods ke aage lagne wala ek stable naam aur virtual IP hai. `app: demo-web` jaisa selector un pods ko chunta hai jinpe woh label laga ho, aur sirf ready pods hi endpoints mein shaamil hote hain. Client Service ke `port` pe request bhejta hai aur traffic container ke `targetPort` pe jaata hai—is tarah pod IP badalte rehne par bhi Service ka naam aur ClusterIP wahi rehte hain.

Ek chhota example dekho: naam `demo-web`, `port: 80`, `targetPort: 8080`, aur selector `app: demo-web` hone par client `http://demo-web` use karta hai aur pod IP config mein nahi likhta. Yeh sirf ek sample hai, kisi company ka load balancer nahi.

## How it works

### Port aur targetPort

Maan lo app container `8080` pe listen karta hai, aur Service `80` expose karti hai taaki client ko container ka internal port yaad na rakhna pade. Dono numbers same bhi ho sakte hain, lekin alag rakhne ka fayda yeh hai ki container port badalne par bhi client ka URL nahi badalta. Yahan `port` Service ka port hai aur `targetPort` container ka port hai (yeh number ya named port ho sakta hai; sample mein number hai).

Agar `targetPort` galat ho to client ko Service to mil jaati hai, lekin pod pe koi us port pe sun nahi raha hota aur connection refused milta hai. Aise mein pehle endpoints dekho, phir app ka listen port check karo. `containerPort` ab bhi sirf ek note hai—asli routing Service ports se hoti hai, jahan `kube-proxy` (ya uski jagah ka dataplane) node pe rules lagata hai taaki virtual IP ready pod IPs tak pahunche.

### Endpoints aur DNS

`kubectl get endpoints demo-web` ready pod IPs aur unke ports dikhata hai (naye clusters mein yahi list `EndpointSlice` mein bhi hoti hai). Jaise hi koi pod `NotReady` hota hai, woh list se hat jaata hai taaki uspe traffic na jaaye—aage ke chapter mein readiness probe is list ko control karegi. Agar sirf ek pod ready hai to saara traffic usi pe jaata hai, aur agar zero ready hain to connection fail hota hai; `replicas: 3` ka matlab tab tak teen endpoints nahi hota jab tak teeno pods ready na ho jayein.

Same namespace mein sirf short naam `demo-web` kaafi hai, jabki poora DNS naam `demo-web.default.svc.cluster.local` hota hai. Doosre namespace se short naam nahi milta, isliye wahan `demo-web.default` ya poora naam likhna padta hai. Dhyan rakho ki yeh DNS sirf cluster ke andar chalta hai—aapka laptop is naam ko resolve nahi kar sakta, aur `kubectl port-forward` production path nahi balki ek local debug tunnel hai (jise hum debug chapter mein dekhenge).

`publishNotReadyAddresses: true` set karne par `NotReady` pods bhi list mein rehte hain, lekin sample mein yeh nahi hai kyunki aam HTTP apps ko sirf ready pods pe traffic chahiye. Agar selector mein typo ho to Service object to ban jaata hai, par endpoints khaali rehte hain kyunki `app: demo-web` Deployment ke template labels se match hona zaroori hai.

### ClusterIP, NodePort, aur LoadBalancer

Agar aap `type` na likho to default `ClusterIP` banta hai, jo sirf cluster ke andar pod-to-pod baat karne ke liye virtual IP deta hai. Sample yahi type use karta hai, aur `kubectl get svc` mein dikhne wala `CLUSTER-IP` cluster ka diya hua ek sample address hai, kisi company ka public IP nahi.

`NodePort` har node pe ek high port (aksar `30000` se `32767` ke beech) kholta hai, aur uske peeche ek `ClusterIP` bhi rehta hai. Aap `nodePort: 30080` se port pin kar sakte ho ya field chhod kar cluster ko chunne de sakte ho. Yeh lab mein browser se node IP aur port kholne ke liye kaam aata hai, lekin production mein private services pe har node pe extra port kholna galat hota hai.

`LoadBalancer` cloud provider se cluster ke bahar ka address maangta hai, isliye bina cloud controller wale laptop pe `EXTERNAL-IP` `Pending` rehta hai—ise error mat samjho. Headless Service mein `clusterIP: None` likha jaata hai jisse virtual IP nahi banta aur DNS seedha pod IPs deta hai, jiski zaroorat kuch stateful apps ko hoti hai. Sample mein `ClusterIP` hai kyunki `demo-web` ko ek stable address chahiye.

| | ClusterIP | NodePort |
| --- | --- | --- |
| Kya hai | Cluster ke andar ka virtual IP | Har node pe high port, saath mein ClusterIP |
| Syntax | `type` chhodo, ya `ClusterIP` | `type: NodePort` |
| Kab use karo | Pod se pod, roz ka app | Lab jahan node port kholna ho |
| Speed ya memory | kube-proxy rules, extra public IP nahi | Har node pe `30000`–`32767` ka port |
| Common pitfall | Laptop DNS cluster naam nahi jaanta | Private app ko bahar khol dena |

Roz ke app-to-app call ke liye ClusterIP choose karo, kyunki naam cluster ke andar stable rehta hai aur aap har node pe extra port nahi kholte.

## Example

Yeh Service port `80` ko container ke `8080` pe bhejti hai. Selector `app: demo-web` hai. Type nahi likha, isliye ClusterIP. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

```yaml service.yaml
apiVersion: v1
kind: Service
metadata:
  name: demo-web
spec:
  selector:
    app: demo-web
  ports:
    - name: http
      port: 80
      targetPort: 8080
```

CLUSTER-IP column khali kyun nahi rahegi, yeh pehle guess karo.

```output
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
demo-web   ClusterIP   10.96.12.20   <none>        80/TCP    15s
```

`10.96.12.20` sample shape hai. Aapka cluster dusra address de sakta hai. EXTERNAL-IP `<none>` hai, kyunki type ClusterIP hai. In numbers ko public address mat samajhna.

Endpoints tab bharte hain jab ready pods ka label match kare.

```output
NAME       ENDPOINTS
demo-web   10.244.0.8:8080,10.244.0.9:8080
```

Port `8080` targetPort hai, Service ka `80` nahi. Do addresses ka matlab do ready pods hain. Teesra pod abhi ready na ho to list mein nahi aata. `10.244.0.8` sample pod IP hai, kisi company ka node nahi.

Khud try karo. Endpoints empty hon aur Service `get` mein dikhe, to pehle kya check karoge?

:::answer
Selector aur pod labels compare karo. `app: demo-web` dono pe hona chahiye, aur namespace same hona chahiye. Phir dekho pods Ready hain ya nahi. NotReady pod list mein nahi aata. `targetPort` tab dekho jab endpoints hon aur client ko connection refused mile.
:::

## Common mistakes

- `port` aur `targetPort` ulta likh dena. Client Service port use karta hai. Container `targetPort` sunta hai.
- Selector mein typo, jaise `app: demo` jab pods `app: demo-web` hain. Service banti hai, endpoints khaali rehte hain.
- Client ko pod IP de dena. Agli pod life pe address badal jaata hai aur Service bekaar ho jaati hai.
- Private app pe `type: NodePort` laga dena. Har node pe high port khul jaata hai.
- Laptop pe cluster DNS naam expect karna, ya Pending LoadBalancer ko company ka public IP samajhna.

## Summary

- **Naam.** Service ka naam aur ClusterIP rehte hain. Pod IP har life pe badal sakta hai.
- **Selector.** Label match karne wale ready pods endpoints mein aate hain. Galat label khaali list deta hai.
- **Ports.** `port` client ka port hai. `targetPort` container ka port hai. Dono alag ho sakte hain.
- **ClusterIP.** Default type cluster ke andar hai. Short DNS naam same namespace mein chalta hai.
- **NodePort.** Har node pe high port kholta hai. Lab ke liye hai, private app ke liye nahi.

Agle chapter mein Ingress isi Service tak HTTP host aur path le jayega.

## Practice

1. Service mil jaati hai, phir bhi client ko connection refused kyun mil sakta hai?

:::answer
Service ka `port` sahi ho aur `targetPort` galat ho to virtual IP mil jaata hai, lekin container us port pe nahi sunta. Endpoints mein jo port dikhe, wahi `targetPort` hai. Container us port pe listen kare yeh alag check hai. Endpoints khaali hon to refused se pehle selector aur Ready status dekho.
:::

2. Same namespace mein `demo-web` kyun chal jaata hai, aur doosre namespace se kyun nahi?

:::answer
Cluster DNS short naam ko usi namespace mein resolve karta hai. Poora naam `demo-web.default.svc.cluster.local` hai. Doosre namespace se short naam doosri Service dhundhta hai, ya kuch nahi milta. Wahan poora naam likho. Laptop is DNS ko nahi jaanta. `port-forward` debug tunnel hai, roz ka client path nahi.
:::

## Interview Q&A

:::qa
ClusterIP aur NodePort mein kya farq hai?
---
ClusterIP cluster ke andar ka virtual address hai. Pods isi naam se ek doosre ko bulati hain. Bahar se yeh IP nahi khulta. NodePort har node pe ek high port kholta hai, aksar `30000` se `32767`, aur andar ClusterIP bhi rakhta hai. Roz ke app-to-app call ke liye ClusterIP kaafi hai. NodePort lab ke liye hai. Private service pe NodePort extra surface khol deta hai.
:::

:::qa
`port` aur `targetPort` alag kyun hote hain?
---
`port` woh number hai jo client Service pe use karta hai. `targetPort` woh number hai jo container sunta hai. Dono `80` ho sakte hain. Alag rakhne se container port badal sakta hai, client URL nahi. Galat `targetPort` pe Service milti hai aur connection refused aata hai. Endpoints ki list mein target port dikhta hai, Service port nahi.
:::

:::qa
Endpoints khaali hon to kya check karoge?
---
Pehle selector aur pod labels match karo, same namespace mein. `app: demo-web` ek taraf ho aur doosri taraf `app: web` ho to list khaali rehti hai, Service object phir bhi `get` mein dikhti hai. Phir Ready status dekho. NotReady pod endpoints mein nahi aata. Zero ready pods pe connection fail hota hai. `replicas: 3` apne aap teen endpoints nahi banata.
:::

:::qa
Client ko pod IP kyun nahi dete?
---
Pod ephemeral hai. Delete, crash, ya node reboot pe naya pod naya IP leta hai. Service ka naam aur ClusterIP rehte hain, aur kube-proxy traffic ready pods tak pahunchata hai. Client `http://demo-web` likhta hai, `10.244` wala address nahi. Laptop us DNS naam ko nahi jaanta. Cluster ke andar short naam same namespace mein kaafi hai.
:::
