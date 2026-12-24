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

Cluster ke andar Service ka naam kaafi hota hai, lekin bahar se client ko ek host aur path chahiye hota hai, jaise `shop.example.com/api`. Ingress wahi HTTP rule hai jo us request ko sahi Service tak pahunchata hai. Bina Ingress ke aapko har app ke liye alag public port kholna padega. Interviewer aksar host, path, aur controller ke baare mein poochta hai. Asli job mein ek hi host ke kai paths alag-alag Services pe jaate hain, jabki pods ko select karne ka kaam ab bhi Service hi karti hai.

## Definition

Ingress (English mein **Ingress**) woh Kubernetes object hai jo bahar se aane wale HTTP aur HTTPS traffic ko host aur path ke hisaab se ek Service tak bhejta hai. Yeh Service ki jagah nahi leta: Service ab bhi labels se pods chunti hai, aur Ingress bas yeh batata hai ki kis host aur path ki request kis Service port pe jaani chahiye. Agar cluster mein koi ingress controller nahi chal raha, to Ingress object bas pada rehta hai aur koi traffic nahi aata.

Ek chhota example dekho: host `shop.example.com` aur path `/api` (`pathType: Prefix`) ke saath request backend Service `demo-web` ke port `80` pe bheji jaati hai. Yahan `example.com` sirf ek documentation domain hai, kisi company ki site nahi.

## How it works

### Host, path, aur pathType

Har rule mein ek `host` aur `http.paths` ki list hoti hai (sample ko aasan rakhne ke liye humne ek host aur ek path rakha hai). `/api` pe `Prefix` lagane se woh saare paths match hote hain jo `/api` se shuru hote hain, jaise `/api/orders`, jabki `Exact` sirf `/api` ko hi match karta hai. Kyunki `ImplementationSpecific` matching controller pe chhod deta hai, sample mein `Prefix` use kiya hai; agar `Exact` aur `Prefix` dono hon to aam taur par `Exact` pehle check hota hai, par final order controller pe depend karta hai.

Agar aap `host` khaali chhod do to kai controllers kisi bhi `Host` header ko accept kar lete hain, isliye demo mein host likhna behtar rehta hai. Ek hi Ingress mein kai rules ho sakte hain—jaise `/api` ko API Service pe aur `/` ko frontend Service pe bhejna—par humne ek hi rule rakha hai taaki mapping saaf rahe.

Dhyan rakho ki `backend.service.name` Service ka naam hai, pod ka nahi, aur `backend.service.port.number` Service ka `port` hai, container ka `targetPort` nahi. Agar Service `80` pe listen karti hai aur container `8080` pe, to Ingress mein `80` likho; `8080` likhne par proxy galat port pe chali jayegi.

### Controller warna koi traffic nahi

Ingress YAML sirf aapka desired rule hai; ek **ingress controller** (jo khud ek pod ke roop mein chalta hai, jaise nginx ya cloud controller) us object ko padh kar proxy config banata hai. Bina controller ke `kubectl get ingress` object to dikha dega, lekin `ADDRESS` khaali rahega kyunki koi proxy rule ko apply nahi kar rahi.

Jab ek cluster mein kai controllers hon, to `ingressClassName` batata hai ki kaun sa controller is object ko handle karega. Agar class na likho to cluster ki setting ke hisaab se default controller ise le sakta hai, par galat class hone par rule chupchap ignore ho jaata hai. Bahar ka public IP bhi controller ki Service ya LoadBalancer se aata hai, Ingress khud koi public IP nahi banata.

TLS certificates Secret mein rakhe jaate hain (jo agle chapter ka topic hai). Is file mein TLS block nahi rakha hai taaki pehle HTTP routing ka structure saaf samajh aaye.

### Service ab bhi beech mein hai

Jab client `shop.example.com/api` kholta hai, to controller request ko Service `demo-web` ke port `80` pe bhejta hai, aur Service use ready pods ke `targetPort` tak pahunchati hai. Kyunki Ingress pods ko label se select nahi karta, agar Service ke endpoints khaali hon to Ingress rule bilkul sahi hone par bhi `502` error aa sakta hai. Isliye pehle Service aur endpoints check karo, phir Ingress rule dekho.

Galat path hone par controller `404` de deta hai aur request app tak pahunchti hi nahi, aur galat host rule se match nahi hota. `kubectl describe ingress` backend ka naam, port, aur controller ke events dikhata hai (`kubectl` is sample mein nahi chal raha, isliye output sirf ek example hai).

Ek hi host pe kai apps chalana bilkul theek hai jab tak unke paths alag hon, lekin kabhi bhi ek hi path do alag backends ko mat do warna controller kisi ek ko hi chunega. Har naye path ya host ke liye naya rule likho, aur Ingress mein kabhi pod IP mat dalo.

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

ADDRESS khaali kyun reh sakti hai, yeh pehle guess karo.

```output
NAME       CLASS    HOSTS               ADDRESS   PORTS   AGE
demo-web   <none>   shop.example.com    <none>    80      10s
```

CLASS `<none>` ka matlab is file mein class nahi hai. ADDRESS `<none>` ka matlab kisi controller ne address nahi diya. Object maujood hai. Traffic tab aayega jab controller rule padhe.

Backend Service ka port `80` hai, container ka `8080` nahi.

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
