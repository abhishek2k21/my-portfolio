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

Pod IP har nayi life pe badal jaata hai, isliye client us address pe tik nahi sakta. Service ek naam aur ek virtual IP deti hai, aur labels se ready pods chunti hai. Bina Service ke aap har naye pod ka IP config mein likhte rahoge. Interviewer `port`, `targetPort`, aur ClusterIP poochta hai. Asli job mein same namespace ka short naam kaafi hota hai, aur pod IP bookmark nahi banta.

## Definition

Service pods ke saamne ek stable naam aur ek virtual IP hai. English mein is object ko Service kehte hain. Selector, jaise `app: demo-web`, un pods ko chunta hai jinpe woh label hai. Sirf ready pods endpoints mein aate hain. Client Service ke port pe baat karta hai. Woh traffic container ke `targetPort` pe jaata hai. Pod IP badalta rehta hai. Service ka naam aur ClusterIP rehte hain.

Chhota example: naam `demo-web`, `port: 80`, `targetPort: 8080`, selector `app: demo-web`. Client `http://demo-web` use karta hai. Pod IP config mein nahi likhta. Yeh sample hai. Yeh kisi company ka load balancer nahi hai.

## How it works

### Port aur targetPort

App container `8080` sunti hai. Service `80` dikhati hai, taaki client ko container ka port yaad na rahe. Dono same bhi ho sakte hain. Alag rakhna isliye useful hai kyunki container port badal sakta hai, client URL nahi. `port` Service ka port hai. `targetPort` container ka port hai. `targetPort` number ya named port ho sakta hai. Sample number hai.

Galat `targetPort` pe Service mil jaati hai, lekin pod pe koi nahi sunta. Client ko connection refused jaisa result milta hai. Pehle endpoints dekho, phir app ka listen port. `containerPort` ab bhi document hai. Asli mapping Service ke ports se banti hai. kube-proxy, ya uski jagah ka dataplane, node pe rules lagata hai taaki virtual address ready pod IPs tak pahunche.

### Endpoints aur DNS

`kubectl get endpoints demo-web` ready pod IPs dikhata hai, port ke saath. Naye clusters mein EndpointSlice bhi hota hai. Idea same hai: ready addresses ki list. Pod NotReady ho to list se hat jaata hai. Traffic uspe nahi jaata. Readiness probe is list ko baad ke chapter mein control karegi. Abhi yaad rakho: Service load ready pods pe bhejti hai, saare pods pe nahi. Ek hi pod ready ho to saara traffic usi pe jaata hai. Zero ready ho to connection fail hota hai. `replicas: 3` ka matlab endpoints `3` nahi, jab tak teeno ready na hon.

Same namespace mein short naam `demo-web` kaafi hai. Poora naam `demo-web.default.svc.cluster.local` hai. Doosre namespace se short naam nahi milta. Wahan poora naam, ya `demo-web.default`, likho. Yeh DNS cluster ke andar hai. Aapka laptop is naam ko nahi jaanta. `kubectl port-forward` local tunnel hai, production path nahi. Woh debug chapter mein aayega.

`publishNotReadyAddresses: true` NotReady pods ko bhi list mein rakhta hai. Sample ise nahi likhta. Roz ke HTTP app ko sirf ready pods chahiye. Galat selector empty endpoints deta hai. Yeh Service ke missing hone jaisa nahi. Object maujood hai, backends nahi. Label `app: demo-web` Deployment template se match hona chahiye.

### ClusterIP, NodePort, aur LoadBalancer

`type` na likho to ClusterIP banta hai. ClusterIP sirf cluster ke andar ka virtual address hai. Pods isi se ek doosre ko bulati hain. Sample yahi rakhta hai. External IP invent mat karo. `kubectl get svc` jo CLUSTER-IP dikhata hai, woh cluster ne diya hua sample shape hai, kisi company ka public address nahi.

NodePort har node pe ek high port kholta hai, range aksar `30000` se `32767`. Andar ek ClusterIP bhi rehta hai. `nodePort: 30080` pin hai. Field chhodo to cluster port chunta hai. Yeh lab ke liye hai, jab aap node ka IP aur woh port browser se kholna chaaho. Production mein har node pe extra port kholna aksar galat hota hai. Jo service private rehni chahiye, use NodePort mat do.

LoadBalancer cloud se bahar ka address maangta hai. Laptop pe provider na ho to EXTERNAL-IP Pending rehta hai. Woh error ki tarah mat padho jab cloud controller hai hi nahi. Headless Service `clusterIP: None` likhti hai. Virtual IP nahi milta. DNS seedha pod IPs deta hai. Kuch stateful apps yeh chahti hain. Sample ClusterIP hai, kyunki `demo-web` ko ek address chahiye. `None` jaan bujh kar likho, typo se nahi.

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

CLUSTER-IP column khali kyun nahi rahegi, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
demo-web   ClusterIP   10.96.12.20   <none>        80/TCP    15s
```

`10.96.12.20` sample shape hai. Aapka cluster dusra address de sakta hai. EXTERNAL-IP `<none>` hai, kyunki type ClusterIP hai. In numbers ko public address mat samajhna.

Endpoints tab bharte hain jab ready pods ka label match kare. Neeche ka text example output hai. kubectl yahan nahi chal raha.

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
