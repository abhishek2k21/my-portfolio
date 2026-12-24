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

Bina health check ke crash ya hang hua process traffic leta rehta hai, ya phir slow start hone wali theek app jaldi maar di jaati hai. Probe kubelet ka ek repeated check hai: liveness fail hone par container restart hota hai, jabki readiness fail hone par pod Service se hat jaata hai bina restart hue. Interviewer teeno probes aur unke asar ke baare mein poochta hai. Asli job mein aapka liveness path sirf apni process ko check karta hai, database ko nahi, taaki ek dependency down hone par saare pods ek saath restart na ho jayein.

## Definition

**Probe** ek health check hai jo kubelet container ke upar baar-baar chalata hai. Teeno probes ke alag kaam hain: **liveness** fail hone ka matlab hai process atak gayi hai, isliye kubelet container restart karta hai; **readiness** fail hone ka matlab hai abhi traffic mat bhejo, isliye pod Service endpoints se hat jaata hai aur process chalta rehta hai; aur **startup** probe slow boot hone wali app ko time deta hai aur tab tak liveness aur readiness ko rok kar rakhta hai.

Ek chhota example dekho: `httpGet` path `/health` aur port `8080` pe `200` ko success aur `500` ya timeout ko fail maanta hai. Yeh sirf ek sample path hai, kisi company ka health URL nahi.

## How it works

### Liveness sirf atki process ke liye

Liveness probe tab use hota hai jab process deadlock mein phans jaaye aur khud exit na kare. HTTP `200` success hai aur `500` ya timeout fail hai. Ise kubelet ke timers control karte hain: `initialDelaySeconds` start ke baad pehle check ka wait hai, `periodSeconds` do checks ke beech ka gap hai, `timeoutSeconds` ek check ka time limit hai, aur `failureThreshold` batata hai ki lagatar kitne fails ke baad restart hoga. Inhe company ka SLO mat samjho, yeh sirf kubelet timers hain.

Liveness probe mein kabhi database jaisi external dependency check mat karo. Agar database down ho to app container restart karne se database theek nahi hoga, ulta saare pods ek saath restart hoke outage aur bada kar denge. `/health` sirf yeh bataye ki yeh process khud response de sakti hai, aur dependencies ke liye readiness use karo. Galat liveness check `CrashLoopBackOff` bana deta hai bhale hi app theek ho, isliye pehle bina liveness ke chalao aur phir dhyan se add karo.

### Readiness traffic ka gate hai

Readiness fail hone par kubelet container ko restart nahi karta, balki pod ko Service ke endpoints se hata deta hai. `kubectl get pods` mein `READY` `0/1` dikhta hai jabki `STATUS` `Running` rehta hai aur `RESTARTS` nahi badhte. Iska matlab process theek hai par abhi requests lene ke liye ready nahi hai—jaise cache load ho raha ho ya koi dependency down ho—aur check pass hote hi pod wapas endpoints mein aa jaata hai.

"Abhi ready nahi" wali condition ke liye kabhi liveness mat lagao, warna restart loop ban jayega. `periodSeconds: 5` aur `failureThreshold: 3` ka matlab hai ki lagbhag pandrah second fail hone ke baad pod traffic se hat jaata hai (tab tak purane endpoint pe traffic aa sakta hai). Bahut chhote numbers se pod flap karega aur bade numbers se kharab pod der tak list mein rahega.

### Startup, HTTP, TCP, aur command

Startup probe slow boot hone wali app ko bachata hai aur jab tak yeh pass na ho, liveness aur readiness start nahi hote. `failureThreshold: 30` aur `periodSeconds: 2` lagbhag ek minute ka boot time dete hain (yeh slow start ka ek sample hai, kisi company ka budget nahi). Startup probe ke bina slow app pehle hi liveness check pe mar jaati hai kyunki `/health` tab tak listen nahi kar raha hota.

`httpGet` container ke port (sample mein `8080`, Service ke `80` par nahi) pe path check karta hai. `tcpSocket` sirf yeh dekhta hai ki port open hai ya nahi, isliye HTTP `500` nahi pakad paata, jabki `exec` container ke andar command chalata hai aur exit code `0` ko success maanta hai. HTTP sample isliye achha hai kyunki `/health` aur `/ready` do alag sawal pooch sakte hain.

`successThreshold` batata hai ki lagatar kitni baar pass hone par probe success maani jaaye: readiness mein kabhi-kabhi `1` se zyada rakhte hain taaki ek lucky `200` turant traffic na khol de, jabki liveness mein yeh `1` rehta hai. `timeoutSeconds` ko hamesha `periodSeconds` se chhota rakho taaki checks overlap na hon, aur yaad rakho ki galat port dene par `500` nahi balki timeout aata hai.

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

Readiness fail pe RESTARTS badhega ya nahi, yeh pehle guess karo.

```output
NAME                        READY   STATUS    RESTARTS   AGE
demo-web-7d9f8b6c4-aaaaa    0/1     Running   0          20s
```

READY `0/1` hai aur RESTARTS `0` hai. Process chal raha hai. `/ready` pass nahi hua, isliye Service is pod ko nahi chunegi. Yeh CrashLoop nahi hai.

Liveness fail pe restart badhta hai.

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
