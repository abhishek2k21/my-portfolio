---
title: "Ingress"
slug: ingress
section: kubernetes
description: "Ingress HTTP host aur path ko Service tak le jaata hai. Bina controller ke object traffic nahi chalata."
tags: ["kubernetes", "ingress", "http"]
code: none
template: concept
---

## Why it matters

Cluster ke andar Service ka naam kaafi hai. Bahar se client ko host aur path chahiye, jaise `shop.example.com/api`. Ingress wahi HTTP rule hai jo request ko sahi Service ka naam deta hai. Bina is object ke har app ke liye alag public port kholna padta hai. Interviewer host, path, aur controller poochta hai. Asli job mein ek host pe kai paths alag Services pe jaate hain, aur pods ab bhi Service choose karti hai.

## Definition

Ingress woh object hai jo HTTP aur HTTPS ko host aur path se ek Service tak bhejta hai. English mein is object ko Ingress kehte hain. Yeh Service ki jagah nahi hai. Service ab bhi labels se pods chunti hai. Ingress sirf yeh kehta hai: is host ke is path ki request is Service ke is port pe jaaye. Bina ingress controller ke object cluster mein pada rehta hai aur koi traffic nahi aata.

Chhota example: host `shop.example.com`, path `/api`, Prefix, backend Service `demo-web` port `80`. `example.com` documentation domain hai. Yeh kisi company ki site nahi hai.

## How it works

### Host, path, aur pathType

Ek rule mein `host` aur `http.paths` hote hain. Sample ek host aur ek path rakhta hai. `/api` Prefix un paths ko match karta hai jo `/api` se shuru hote hain, jaise `/api/orders`. Exact sirf wahi path match karta hai, `/api/orders` nahi. ImplementationSpecific controller pe chhodta hai, isliye sample Prefix rakhta hai. Exact aur Prefix dono hon to Exact ko pehle sochna safe hai, lekin asli order controller pe depend karta hai.

Host khali chhodoge to kai controllers kisi bhi Host header ko le lete hain. Demo mein host likho, taaki pata ho kaun si site hai. Ek Ingress mein kai rules ho sakte hain. `/api` API Service pe ja sakta hai aur `/` doosri Service pe. Sample ek rule rakhta hai taaki mapping saaf rahe.

`backend.service.name` Service ka naam hai, pod ka naam nahi. `backend.service.port.number` Service ka `port` hai, container ka `targetPort` nahi. Service `80` sunti hai aur container `8080` sunta hai to Ingress mein `80` likho. `8080` likhoge to proxy galat port pe jayega. Service chapter ka mapping yahin kaam aata hai.

### Controller warna koi traffic nahi

Ingress YAML desired rule hai. Controller woh program hai jo object padh kar apna proxy config banata hai. Woh khud ek pod hota hai, jaise nginx wala controller ya cloud ka controller. Sample kisi ek product ko assume nahi karta. Bina controller ke `kubectl get ingress` object dikha sakta hai aur ADDRESS khaali rehta hai. Rule file mein hai. Koi proxy use apply nahi kar raha.

Kai controllers hon to `ingressClassName` batata hai kaun sa controller yeh object lega. Class na ho to default controller le sakta hai, aur default cluster pe depend karta hai. Demo se pehle class check karo. Galat class pe rule chup chap ignore ho sakta hai. Controller ka Service ya LoadBalancer hi bahar ka address hota hai. Ingress object khud public IP nahi banata.

TLS certificate ek Secret mein rehta hai. Secret agle chapter ka topic hai. Is file mein TLS block nahi hai, taaki certificate ka shape yahan na sikhe. HTTP sample kaafi hai. Asli certificate ko is chapter ka demo mat samajhna.

### Service ab bhi beech mein hai

Client `shop.example.com/api` kholta hai. Controller request ko Service `demo-web` ke port `80` pe bhejta hai. Service ready pods chunti hai aur `targetPort` pe pahunchati hai. Ingress pods ko label se select nahi karti. Selector Service pe rehta hai. Isliye endpoints khaali hon to Ingress theek ho kar bhi `502` jaisa result de sakta hai. Pehle Service aur endpoints dekho, phir Ingress rule.

Path galat ho to controller `404` de sakta hai, app tak request jaati hi nahi. Host galat ho to rule match nahi hota. `describe ingress` backend ka naam aur port dikhata hai. Events mein controller ne rule accept kiya ya nahi, yeh bhi ho sakta hai. kubectl is sample mein nahi chal raha. Output example hai.

Do apps ko ek host pe rakhna tabhi theek hai jab paths alag hon. Same path do backends pe mat do, warna controller ek ko chunega aur doosra chup rahega. Naya path naya rule hai. Naya host naya rule hai. Pod IP Ingress mein mat likho.

| | Ingress | Service |
| --- | --- | --- |
| Kya hai | HTTP host aur path ka rule | Pods ka stable naam aur virtual IP |
| Syntax | `networking.k8s.io/v1`, `rules` | `v1`, `selector`, `ports` |
| Kab use karo | Bahar se ek host, kai paths | Cluster ke andar pod se pod |
| Speed ya memory | Controller ka proxy, ek entry | kube-proxy ready pod IPs tak |
| Common pitfall | Controller na ho to traffic nahi | Host routing Service se expect karna |

Dono rakho: Ingress aage, Service peeche, kyunki Ingress pods nahi chunti aur Service bina host rule ke bahar ka URL nahi banati.

## Example

Yeh Ingress `/api` ko Service `demo-web` ke port `80` pe bhejta hai. `pathType` Prefix hai. Class aur TLS nahi hain. `shop.example.com` documentation host hai. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

```yaml ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: demo-web
spec:
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: demo-web
                port:
                  number: 80
```

ADDRESS khaali kyun reh sakti hai, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME       CLASS    HOSTS               ADDRESS   PORTS   AGE
demo-web   <none>   shop.example.com    <none>    80      10s
```

CLASS `<none>` ka matlab is file mein class nahi hai. ADDRESS `<none>` ka matlab kisi controller ne address nahi diya. Object maujood hai. Traffic tab aayega jab controller rule padhe.

Backend Service ka port `80` hai, container ka `8080` nahi. Neeche ka text example output hai. kubectl yahan nahi chal raha.

```output
Host: shop.example.com
Path: /api
Backend: demo-web:80
```

`demo-web:80` Service port hai. Controller isi pe proxy karta hai. Service phir ready pods ke `8080` pe jaati hai. Pod IP is output mein nahi hai.

Khud try karo. Controller na ho to YAML valid hone ke baad bhi browser kyun fail hota hai?

:::answer
Ingress object sirf rule store karta hai. Controller us rule ko proxy config mein badalta hai. Controller pod na ho to ADDRESS khaali rehta hai aur koi request Service tak nahi jaati. Pehle controller check karo, phir Service endpoints, phir path.
:::

## Common mistakes

- Controller ke bina Ingress apply kar dena. Object dikhta hai, ADDRESS khaali rehta hai, traffic nahi chalta.
- Backend port mein container ka `8080` likh dena. Ingress ko Service ka `port` chahiye, yahan `80`.
- `pathType: Exact` laga dena jab `/api/orders` bhi chahiye. Exact sirf `/api` leta hai. Prefix aage ka path bhi leta hai.
- Ingress ko pod selector samajhna. Labels Service pe hain. Ingress sirf Service ka naam leti hai.
- `shop.example.com` ki jagah kisi company ka asli host likh dena. Sample documentation domain hai.

## Summary

- **Rule.** Host aur path batate hain kaun si HTTP request kis Service pe jayegi.
- **pathType.** Prefix `/api` se shuru hone wale paths leta hai. Exact sirf wahi path leta hai.
- **Backend.** `service.name` aur `port.number` Service ke hain, container port ke nahi.
- **Controller.** Bina controller ke object pada rehta hai. ADDRESS tab banta hai jab controller rule apply kare.
- **Service.** Ingress pods select nahi karti. Endpoints khaali hon to rule theek ho kar bhi request fail hoti hai.

Agle chapter mein ConfigMaps aur Secrets image ke bahar ki config aur token rakhenge.

## Practice

1. `/api/orders` chalna chahiye aur path sirf `/api` hai. `Exact` kyun fail karega aur `Prefix` kyun nahi?

:::answer
Exact sirf likha hua path match karta hai, isliye `/api/orders` alag path hai aur rule nahi lagta. Prefix un paths ko leta hai jo `/api` se shuru hote hain, isliye `/api/orders` match ho sakta hai. Sample Prefix rakhta hai. ImplementationSpecific controller pe chhodta hai, isliye use yahan mat likho.
:::

2. Ingress `get` mein hai, Service bhi hai, phir bhi client `502` kyun dekh sakta hai?

:::answer
Ingress Service ka naam use karti hai, pods ko khud nahi chunti. Service ke endpoints khaali hon to proxy ke peeche koi ready pod nahi hota. Selector, Ready status, aur `targetPort` check karo. ADDRESS khaali ho to pehle controller dekho, `502` se pehle.
:::

## Interview Q&A

:::qa
Ingress aur Service mein kya farq hai?
---
Service pods ko ek stable naam aur virtual IP deti hai, selector se. Ingress HTTP host aur path ko us Service tak bhejti hai. Ingress pod labels nahi padhti. Bina Service ke Ingress ke peeche backends nahi hote. Bina Ingress ke cluster ke andar naam kaafi hai, bahar ka host aur path nahi milta. Dono ek saath chalte hain.
:::

:::qa
Bina controller ke Ingress kyun kuch nahi karta?
---
YAML sirf desired rule hai. Controller pod us object ko padh kar proxy ka config banata hai. Controller na ho to `get ingress` object dikhata hai aur ADDRESS khaali rehta hai. Koi request Service tak nahi jaati. `ingressClassName` batata hai kaun sa controller rule lega, jab kai controllers hon. Sample kisi ek company ke controller ko assume nahi karta.
:::

:::qa
Backend port Service ka hona chahiye ya container ka?
---
`port.number` Service ka `port` hai. Sample mein woh `80` hai. Container `8080` sunta hai, woh `targetPort` hai, aur woh Service ke ports mein hai. Ingress mein `8080` likhoge to proxy galat port pe jayega. Pehle `kubectl get svc` se Service port padho, phir wahi number Ingress mein likho.
:::

:::qa
Prefix aur Exact mein kya farq hai?
---
Prefix un paths ko match karta hai jo diye gaye path se shuru hote hain. `/api` se `/api/orders` bhi match ho sakta hai. Exact sirf wahi path leta hai. Sample Prefix rakhta hai, kyunki ImplementationSpecific controller pe depend karta hai. Dono rules ek saath hon to Exact ko pehle sochna safe hai, lekin final order controller decide karta hai.
:::
