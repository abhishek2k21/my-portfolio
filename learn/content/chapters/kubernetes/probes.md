---
title: "Probes"
slug: probes
section: kubernetes
description: "Liveness container restart karti hai. Readiness pod ko Service se hatati hai. Startup dheere boot ko time deti hai."
tags: ["kubernetes", "probe", "readiness"]
code: none
template: concept
---

## Why it matters

Bina check ke crash hua process traffic leta rehta hai, ya slow start wala theek process jaldi mar jaata hai. Probe kubelet ka repeated check hai. Liveness fail pe container restart hota hai. Readiness fail pe pod Service se hat ta hai, restart nahi. Interviewer teen probes aur unka asar poochta hai. Asli job mein liveness sirf apni process dekhti hai, database nahi, warna saare pods saath restart ho kar outage bada kar dete hain.

## Definition

Probe ek check hai jo kubelet container pe baar baar chalata hai. English mein is check ko probe kehte hain. Teen results alag hain. Liveness fail ka matlab process atki hai, isliye kubelet container restart karta hai. Readiness fail ka matlab abhi traffic mat bhejo, isliye pod endpoints se hat ta hai aur process zinda rehta hai. Startup dheere boot ko time deti hai. Jab tak startup success na ho, liveness aur readiness wait karti hain.

Chhota example: `httpGet` path `/health`, port `8080`. `200` success hai. `500` ya timeout fail hai. Yeh sample path hai, kisi company ka health URL nahi.

## How it works

### Liveness sirf atki process ke liye

Liveness tab hai jab process deadlock mein ho aur khud exit na kare. HTTP `200` success hai. `500` ya timeout fail hai. `failureThreshold` kitni lagatar fails ke baad action hoga. `periodSeconds` do checks ke beech ka gap hai. `timeoutSeconds` ek check kitni der mein jawab de. `initialDelaySeconds` start ke baad pehli check tak ka wait hai. In numbers ko company SLO mat samajhna. Yeh kubelet ke timer hain.

Liveness ko dependency pe mat rakho. Database down ho to process restart se database nahi theek hota. Saare pods ek saath restart hon to outage aur bada ho jaata hai. `/health` sirf yeh bole: process jawab de sakti hai. Dependency ke liye readiness use karo. Galat liveness CrashLoopBackOff banati hai jabki app theek hoti. Pehle bina liveness ke chalao, phir add karo.

### Readiness traffic ka gate hai

Readiness fail pe kubelet container restart nahi karta. Pod Service endpoints se hat jaata hai. READY column `0/1` dikhta hai, STATUS Running reh sakta hai, RESTARTS nahi badhte. Process theek hai, abhi request lene layak nahi. Jaise cache abhi load ho raha ho, ya dependency down ho. Check pass hote hi pod list mein wapas aata hai.

Liveness ko "abhi ready nahi" ke liye mat use karo. Woh restart loop bana deti hai. Readiness hatao, process ko jeene do. `periodSeconds: 5` aur `failureThreshold: 3` ka matlab lagbhag pandrah second ke fail ke baad pod hat ta hai. Utne time tak purana endpoint traffic le sakta hai. Numbers chhote karoge to flap hoga. Bade karoge to kharab pod der tak list mein rahega.

### Startup, HTTP, TCP, aur command

Startup probe slow boot ko bachati hai. Jab tak yeh success na ho, liveness aur readiness start nahi hoti. `failureThreshold: 30` aur `periodSeconds: 2` lagbhag ek minute dete hain. Yeh kisi company ka boot budget nahi hai. Yeh slow start ka sample hai. Startup ke bina slow app pehli liveness pe mar jaata hai, kyunki `/health` abhi listen nahi kar raha.

`httpGet` path aur port leta hai. Port container ka hai, Service ka `80` nahi. Sample `8080` hai. `tcpSocket` sirf yeh dekhta hai port open hai. Path ka `500` yeh nahi pakadta. `exec` container mein command chalata hai. Exit `0` success hai, koi aur code fail. HTTP sample isliye hai kyunki path alag sawal pooch sakta hai: `/health` zinda hai, `/ready` traffic le sakta hai. Dono path alag rakho.

`successThreshold` kitni lagatar success ke baad probe pass maani jaaye. Readiness pe kabhi `1` se zyada rakha jaata hai, taaki ek lucky `200` turant traffic na khol de. Liveness ka yeh number `1` hi rehta hai, kyunki restart ke baad ek success kaafi hai. Sample default chhodta hai. `timeoutSeconds` ek check ki der hai. Use period se lamba mat rakho, warna agla check overlap karta hai. Galat port pe status `500` nahi aata, timeout aata hai.

| | Liveness | Readiness |
| --- | --- | --- |
| Kya hai | Process atki hai ya nahi | Traffic lene layak hai ya nahi |
| Syntax | `livenessProbe` | `readinessProbe` |
| Kab use karo | Deadlock, process khud exit na kare | Abhi ready nahi, process theek hai |
| Speed ya memory | Restart naya container hai | Restart nahi, sirf endpoints se bahar |
| Common pitfall | Database check karke sabko restart | Ise liveness ki jagah na laga kar loop banana |

"Abhi ready nahi" pe readiness choose karo, aur liveness sirf atki process pe rakho, kyunki readiness restart nahi karti aur liveness poore pods ko ek saath maar sakti hai.

## Example

Yeh Deployment `/health` ko liveness aur `/ready` ko readiness deta hai. Port `8080` container ka hai. Startup is sample mein nahi hai. Ise kisi company ke cluster pe apply mat karna. kubectl yahan nahi chal raha.

```yaml probes.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: demo-web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: demo-web
  template:
    metadata:
      labels:
        app: demo-web
    spec:
      containers:
        - name: web
          image: nginx:1.27
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
            periodSeconds: 5
            failureThreshold: 3
          livenessProbe:
            httpGet:
              path: /health
              port: 8080
            periodSeconds: 10
            failureThreshold: 3
```

Readiness fail pe RESTARTS badhega ya nahi, yeh pehle guess karo. Neeche ka text example output hai, live cluster nahi.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    0/1     Running   0          20s
```

READY `0/1` hai aur RESTARTS `0` hai. Process chal raha hai. `/ready` pass nahi hua, isliye Service is pod ko nahi chunegi. Yeh CrashLoop nahi hai.

Liveness fail pe restart badhta hai. Neeche ka text example output hai. kubectl yahan nahi chal raha.

```output
NAME                        READY   STATUS             RESTARTS   AGE
demo-web-7d9f8b6c4-bbbbb    0/1     CrashLoopBackOff   4          3m
```

`4` restarts ka matlab kubelet ne container baar baar maara. `/health` dependency pe atka hua ho to yahi loop banta hai. Path ko sirf process ki sehat pe rakho.

Khud try karo. Startup probe slow app ko pehli liveness se kaise bachati hai?

:::answer
Jab tak startup success na ho, liveness aur readiness wait karti hain. Slow process ko `/health` listen karne ka time milta hai. `failureThreshold` aur `periodSeconds` ka product wahi window hai. Startup ke bina pehli liveness fail restart kar deti hai, jabki app abhi boot kar rahi hoti hai.
:::

## Common mistakes

- `/health` mein database call rakh dena. Database down pe saare pods restart ho jaate hain, database theek nahi hota.
- "Abhi ready nahi" ko liveness se restart karna. Readiness `0/1` dikhati hai aur process ko jeene deti hai.
- Probe port Service ka `80` likh dena. Kubelet container ke port pe check karta hai, sample mein `8080`.
- `failureThreshold: 1` aur chhota `periodSeconds`. Ek slow jawab CrashLoop bana deta hai.
- TCP probe se HTTP `500` pakadne ki ummeed. TCP sirf port open dekhta hai.

## Summary

- **Check.** Probe kubelet ka repeated check hai. `200` success hai. Timeout ya `500` fail hai.
- **Liveness.** Fail pe container restart hota hai. Ise sirf atki process pe rakho, dependency pe nahi.
- **Readiness.** Fail pe pod endpoints se hat ta hai. RESTARTS nahi badhte. Process zinda rehta hai.
- **Startup.** Slow boot ke dauran liveness wait karti hai. Window `failureThreshold` aur period se banti hai.
- **Path.** `/health` aur `/ready` alag sawal hain. Port container ka hota hai, Service ka nahi.

Agle chapter mein Horizontal Pod Autoscaler CPU request ke hisaab se replica count badlega.

## Practice

1. READY `0/1`, STATUS Running, RESTARTS `0`. Kaun si probe fail ho rahi hai, aur traffic kahan jayega?

:::answer
Yeh readiness fail hai. Process chal raha hai, isliye liveness ne restart nahi kiya. Pod Service endpoints se bahar hai. Doosra ready pod traffic lega. Koi ready na ho to connection fail hoga. Liveness theek karne ke liye pod delete mat karo. `/ready` kyun fail hai, woh dekho.
:::

2. Startup na ho aur app ek minute baad `/health` sunna shuru kare, to kya hota hai?

:::answer
Liveness pehle hi fail ho sakti hai, kyunki path abhi listen nahi kar raha. `failureThreshold` poora hote hi kubelet container restart karta hai. App boot finish karne se pehle mar jaati hai. Startup probe us window mein liveness ko rok ke rakhti hai. Success ke baad liveness aur readiness start hoti hain.
:::

## Interview Q&A

:::qa
Liveness aur readiness mein kya farq hai?
---
Liveness poochti hai process atki to nahi. Fail pe kubelet container restart karta hai. Readiness poochti hai abhi traffic lena theek hai ya nahi. Fail pe pod endpoints se hat ta hai, process zinda rehta hai. READY `0/1` aur RESTARTS `0` readiness fail dikhate hain. CrashLoop aur badhte restarts liveness fail dikhate hain. Dono ko ek path pe mat rakhna.
:::

:::qa
Liveness database kyun nahi check karti?
---
Database down ho to restart se database nahi theek hota. Saare pods ek saath restart hon to outage bada ho jaata hai. `/health` sirf yeh bole ki yeh process jawab de sakti hai. Dependency down ho to readiness fail karo, taaki traffic doosre ready pod pe jaaye ya ruk jaaye. Process deadlock mein ho aur khud exit na kare, tab liveness sahi hai.
:::

:::qa
Startup probe slow app ko kaise bachati hai?
---
Jab tak startup success na ho, liveness aur readiness wait karti hain. `failureThreshold: 30` aur `periodSeconds: 2` lagbhag ek minute dete hain. Yeh company ka SLO nahi hai. Yeh slow boot ka sample hai. Startup na ho to pehli liveness `/health` pe fail ho kar restart kar deti hai, jabki app abhi listen shuru nahi kar rahi. Success ke baad normal probes chalti hain.
:::

:::qa
`httpGet`, TCP, aur exec mein kya farq hai?
---
`httpGet` path aur port pe HTTP status dekhta hai. `200` success hai, `500` fail hai. `tcpSocket` sirf port open dekhta hai, isliye `500` pakad mein nahi aata. `exec` container mein command chalata hai. Exit code `0` success hai. Port container ka hona chahiye, Service ka published port nahi. Sample HTTP isliye hai kyunki `/health` aur `/ready` alag sawal pooch sakte hain.
:::
