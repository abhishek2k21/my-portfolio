---
title: "Microservices, Feign, WebClient, discovery"
slug: microservices
section: spring
description: "Microservices ko order 12 aur amount 100 se samjho, kyunki order aur payment alag services hain aur client timeout ke saath call karta hai."
tags: [microservices, webclient, discovery]
---

## Introduction

Microservices, Feign, WebClient, discovery woh rule hai jo backend interview mein zor se bolna chahiye. Microservice ek alag deploy hone wali service hai jo ek business kaam karti hai aur apna data khud rakhti hai. Ek tasveer jo madad karti hai: ek counter sirf order leta hai, doosra counter sirf payment leta hai, dono ek hi desk ke andar nahi baithe. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Business se split, HTTP client, Discovery, Data ownership. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: shared database pe dono services likhein to split jhoot ho jata hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Business se split

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Business se split
subtitle: Jaise LinkedIn order 12 alag, payment alag dikhaye
nodes: Order | Pay | Call
captions: owns row | owns charge | http
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. | focus: 0
step: 2. Pay | Ab Pay pe jao aur sample chalao. Order 12 amount 100 order service se payment ko bheja jata hai. | focus: 1
step: 3. Call | Akhiri node Call pe boundary check karo. Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta. | focus: 2
:::

Rule ko ek baar chala kar seekho. Split business capability pe hota hai, random class pe nahi. Order aur payment alag reasons se badalte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 order service mein rehta hai, charge payment service se poocha jata hai. Uske baad Business se split woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Har class ko service bana doge to network calls ki bheed ho jayegi aur ek hi team ke andar latency badh jayegi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Business se split kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Order aur payment

:::steps
title: Order aur payment
subtitle: Jaise LinkedIn aur Order aur payment
nodes: Order | Pay | Call
captions: owns row | owns charge | http
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. | focus: 0
step: 2. Pay | Ab Pay pe jao aur sample chalao. Order 12 amount 100 order service se payment ko bheja jata hai. | focus: 1
step: 3. Call | Akhiri node Call pe boundary check karo. Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta. | focus: 2
:::

Order aur payment ka matlab yeh hai. Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 order service se payment ko bheja jata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Order aur payment poora nahi hota.

### 1.2 Random class nahi

:::steps
title: Random class nahi
subtitle: Jaise LinkedIn aur Random class nahi
nodes: Capability | Team | Deploy
captions: one job | can own it | one service
pill: ok | focus
step: 1. Capability | Order 12 aur amount 100 is node Capability pe rakho. Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho. | focus: 0
step: 2. Team | Ab Team pe jao aur sample chalao. Order 12 amount 100 ke tax helper ko alag service mat banao agar woh sirf ek method hai. | focus: 1
step: 3. Deploy | Akhiri node Deploy pe boundary check karo. Bahut chhoti services network failure ko har method pe le aati hain. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ke tax helper ko alag service mat banao agar woh sirf ek method hai. Is walk ka naam Random class nahi hai. Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Bahut chhoti services network failure ko har method pe le aati hain. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Random class nahi ko edge ke bina chhodna nahi chahiye.

## 2. HTTP client

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: HTTP client
subtitle: Jaise LinkedIn order 12 payment ko timeout ke saath call kare dikhaye
nodes: Name | Path | Amount
captions: payment | charge | 100
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. | focus: 0
step: 2. Path | Ab Path pe jao aur sample chalao. Order 12 amount 100 payment service ko GET se bheja jata hai. | focus: 1
step: 3. Amount | Akhiri node Amount pe boundary check karo. Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain. | focus: 2
:::

Ek hi order ki kahani rakho. Feign aur WebClient dono HTTP clients hain. Feign interface se call dikhata hai. WebClient request ko compose karta hai. Hisaab ya status check zor se bolo. GET payment order 12 amount 100 timeout 300 milliseconds ke saath jaata hai. Amount 100 wala yeh concrete line hi HTTP client padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Timeout na ho to ek dheema payment poore order service ko rok deta hai. Phir success sample dobara bolo: order 12, amount 100, naam HTTP client. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Client call

:::steps
title: Client call
subtitle: Jaise LinkedIn aur Client call
nodes: Name | Path | Amount
captions: payment | charge | 100
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. | focus: 0
step: 2. Path | Ab Path pe jao aur sample chalao. Order 12 amount 100 payment service ko GET se bheja jata hai. | focus: 1
step: 3. Amount | Akhiri node Amount pe boundary check karo. Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 payment service ko GET se bheja jata hai. Yahi Client call hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain. Amount 100 ko Client call ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Client call ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java PayClientCall.java run
public class PayClientCall {
    public static void main(String[] args) {
        // concept-model of a client calling payment for order 12 with a timeout budget
        String service = "payment";
        int amount = 100;
        int timeoutMs = 300;
        System.out.println("GET " + service + " order 12 amount " + amount + " timeoutMs " + timeoutMs);
    }
}
```

**Expected output**

```output
GET payment order 12 amount 100 timeoutMs 300
```

### 2.2 Timeout zaroori hai

:::steps
title: Timeout zaroori hai
subtitle: Jaise LinkedIn aur Timeout zaroori hai
nodes: Budget | Wait | Stop
captions: 300 ms | not forever | fail
pill: ok | focus
step: 1. Budget | Order 12 aur amount 100 is node Budget pe rakho. Timeout woh upper limit hai jitni der aap doosri service ka wait karoge. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 amount 100 ki call 300 milliseconds se zyada nahi rukti. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Timeout ke baad payment ho chuki ho sakti hai. Retry se doosri charge mat kaatna. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ki call 300 milliseconds se zyada nahi rukti. Right side pe naam Timeout zaroori hai likho. Timeout woh upper limit hai jitni der aap doosri service ka wait karoge. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Timeout ke baad payment ho chuki ho sakti hai. Retry se doosri charge mat kaatna. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Timeout zaroori hai samjha rahe ho.

## 3. Discovery

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Discovery
subtitle: Jaise LinkedIn order 12 healthy host chune dikhaye
nodes: Name | Hosts | List
captions: payment | pay-a pay-b | lookup
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. | focus: 0
step: 2. Hosts | Ab Hosts pe jao aur sample chalao. Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai. | focus: 1
step: 3. List | Akhiri node List pe boundary check karo. Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. pay-a down hai, pay-b up hai, isliye order 12 pay-b se jaata hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Discovery hai. Discovery ek registry hai jisme services apna host register karti hain. Client naam se healthy instance chunta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Registry purani ho to client ek dead host ko healthy maan sakta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Discovery ko edge ke bina chhodna nahi chahiye.

### 3.1 Registry

:::steps
title: Registry
subtitle: Jaise LinkedIn aur Registry
nodes: Name | Hosts | List
captions: payment | pay-a pay-b | lookup
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. | focus: 0
step: 2. Hosts | Ab Hosts pe jao aur sample chalao. Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai. | focus: 1
step: 3. List | Akhiri node List pe boundary check karo. Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo. | focus: 2
:::

Reviewer poochta hai ki Registry ek request pe kya badalta hai. Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. Jawab sample se do, arrow wale diagram se nahi. Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Registry ka happy path hai. Phir yeh break lagao: Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo. Dono check boli hui answer mein hone chahiye. Naam Registry ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Healthy instance

:::steps
title: Healthy instance
subtitle: Jaise LinkedIn aur Healthy instance
nodes: Down | Up | Pick
captions: pay-a | pay-b | pay-b
pill: ok | focus
step: 1. Down | Order 12 aur amount 100 is node Down pe rakho. Healthy ka matlab hai registry ya health check us host ko up maan raha hai. | focus: 0
step: 2. Up | Ab Up pe jao aur sample chalao. Order 12 pay-a ko skip karta hai kyunki woh down hai, aur pay-b choosta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Pick | Akhiri node Pick pe boundary check karo. Sirf list ka pehla host lo aur health mat dekho, to down host pe request waste hogi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Healthy ka matlab hai registry ya health check us host ko up maan raha hai. Execution chhoti hai: order 12, amount 100. Order 12 pay-a ko skip karta hai kyunki woh down hai, aur pay-b choosta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Healthy instance woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Sirf list ka pehla host lo aur health mat dekho, to down host pe request waste hogi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Healthy instance kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program Healthy instance ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java PickHealthyHost.java run
public class PickHealthyHost {
    public static void main(String[] args) {
        // concept-model skips a down host and picks the first healthy one
        String[] hosts = {"pay-a", "pay-b"};
        boolean[] up = {false, true};
        String chosen = "none";
        for (int i = 0; i < hosts.length; i++) {
            if (up[i]) {
                chosen = hosts[i];
                break;
            }
        }
        System.out.println("order 12 via " + chosen);
    }
}
```

**Expected output**

```output
order 12 via pay-b
```

## 4. Data ownership

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Data ownership
subtitle: Jaise LinkedIn order 12 apni table, payment apni dikhaye
nodes: Order | Table | Pay
captions: service | orders | other table
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Ownership ka matlab hai schema change usi team ke deploy ke saath aata hai. | focus: 0
step: 2. Table | Ab Table pe jao aur sample chalao. Order 12 amount 100 wali column order service ke deploy se badalti hai, payment team se nahi. | focus: 1
step: 3. Pay | Akhiri node Pay pe boundary check karo. Doosri service ko column chahiye to API do, table ka password nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 order table mein hai. Payment apni charge table mein hai. Right side pe naam Data ownership likho. Har service apni tables ki malik hai. Doosri service seedha un tables mein nahi likhti. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Shared database pe direct write se transaction boundary aur deploy boundary dono toot te hain. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Data ownership samjha rahe ho.

### 4.1 Apni tables

:::steps
title: Apni tables
subtitle: Jaise LinkedIn aur Apni tables
nodes: Order | Table | Pay
captions: service | orders | other table
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Ownership ka matlab hai schema change usi team ke deploy ke saath aata hai. | focus: 0
step: 2. Table | Ab Table pe jao aur sample chalao. Order 12 amount 100 wali column order service ke deploy se badalti hai, payment team se nahi. | focus: 1
step: 3. Pay | Akhiri node Pay pe boundary check karo. Doosri service ko column chahiye to API do, table ka password nahi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Apni tables hai. Ownership ka matlab hai schema change usi team ke deploy ke saath aata hai. Order 12 amount 100 wali column order service ke deploy se badalti hai, payment team se nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Doosri service ko column chahiye to API do, table ka password nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Apni tables ko handle karna hai. Naam Apni tables ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Shared database mat likho

:::steps
title: Shared database mat likho
subtitle: Jaise LinkedIn aur Shared database mat likho
nodes: Two apps | One table | Coupling
captions: both write | orders | stuck together
pill: ok | focus
step: 1. Two apps | Order 12 aur amount 100 is node Two apps pe rakho. Shared write ka matlab hai do services ek hi table pe depend karti hain aur alag deploy safe nahi rehta. | focus: 0
step: 2. One table | Ab One table pe jao aur sample chalao. Order 12 amount 100 ko payment service seedha update kare to order service ki validation skip ho jati hai. | focus: 1
step: 3. Coupling | Akhiri node Coupling pe boundary check karo. Read replica alag baat hai. Likhne ka raasta ek hi service ke paas rakho. | focus: 2
:::

Ek hi order ki kahani rakho. Shared write ka matlab hai do services ek hi table pe depend karti hain aur alag deploy safe nahi rehta. Hisaab ya status check zor se bolo. Order 12 amount 100 ko payment service seedha update kare to order service ki validation skip ho jati hai. Amount 100 wala yeh concrete line hi Shared database mat likho padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Read replica alag baat hai. Likhne ka raasta ek hi service ke paas rakho. Phir success sample dobara bolo: order 12, amount 100, naam Shared database mat likho. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The order service owns the order The payment service owns the money. | Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai.
line: A service should be big enough for one team to understand, and. | Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho.
line: A client call builds the URL of another service and reads the. | Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai.
line: A timeout is the upper bound on how long you will wait. | Timeout woh upper limit hai jitni der aap doosri service ka wait karoge.
line: A registry joins a name to a list of hosts Do not. | Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho.
line: Healthy means the registry or a health check currently treats that host. | Healthy ka matlab hai registry ya health check us host ko up maan raha hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Business se split.** Order aur payment ka matlab yeh hai. Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 order service se payment ko bheja jata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. HTTP client.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 payment service ko GET se bheja jata hai. Yahi Client call hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Discovery.** Reviewer poochta hai ki Registry ek request pe kya badalta hai. Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. Jawab sample se do, arrow wale diagram se nahi. Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Data ownership.** Shabd aur asar alag karo. Shabd Apni tables hai. Ownership ka matlab hai schema change usi team ke deploy ke saath aata hai. Order 12 amount 100 wali column order service ke deploy se badalti hai, payment team se nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Order aur payment ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. Sample: Order 12 amount 100 order service se payment ko bheja jata hai.

1. Inputs likho: order id 12 aur amount 100. Node Order yahi sample hai.
2. Rule lagao: Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai.
3. Sample ka result nikaalo: Order 12 amount 100 order service se payment ko bheja jata hai.
4. Uske baad boundary likho: Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta.

**Edges:** Boundary: Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Random class nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho. Sample: Order 12 amount 100 ke tax helper ko alag service mat banao agar woh sirf ek method hai.

1. Inputs likho: order id 12 aur amount 100. Node Capability yahi sample hai.
2. Rule lagao: Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho.
3. Sample ka result nikaalo: Order 12 amount 100 ke tax helper ko alag service mat banao agar woh sirf ek method hai.
4. Uske baad boundary likho: Bahut chhoti services network failure ko har method pe le aati hain.

**Edges:** Boundary: Bahut chhoti services network failure ko har method pe le aati hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Client call amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. Sample: Order 12 amount 100 payment service ko GET se bheja jata hai.

1. Inputs likho: order id 12 aur amount 100. Node Name yahi sample hai.
2. Rule lagao: Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai.
3. Sample ka result nikaalo: Order 12 amount 100 payment service ko GET se bheja jata hai.
4. Uske baad boundary likho: Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain.

**Edges:** Boundary: Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Timeout zaroori hai ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Timeout woh upper limit hai jitni der aap doosri service ka wait karoge. Sample: Order 12 amount 100 ki call 300 milliseconds se zyada nahi rukti.

1. Inputs likho: order id 12 aur amount 100. Node Budget yahi sample hai.
2. Rule lagao: Timeout woh upper limit hai jitni der aap doosri service ka wait karoge.
3. Sample ka result nikaalo: Order 12 amount 100 ki call 300 milliseconds se zyada nahi rukti.
4. Uske baad boundary likho: Timeout ke baad payment ho chuki ho sakti hai. Retry se doosri charge mat kaatna.

**Edges:** Boundary: Timeout ke baad payment ho chuki ho sakti hai. Retry se doosri charge mat kaatna. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Registry ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. Sample: Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai.

1. Inputs likho: order id 12 aur amount 100. Node Name yahi sample hai.
2. Rule lagao: Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho.
3. Sample ka result nikaalo: Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai.
4. Uske baad boundary likho: Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo.

**Edges:** Boundary: Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Healthy instance sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Healthy ka matlab hai registry ya health check us host ko up maan raha hai. Sample: Order 12 pay-a ko skip karta hai kyunki woh down hai, aur pay-b choosta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Down yahi sample hai.
2. Rule lagao: Healthy ka matlab hai registry ya health check us host ko up maan raha hai.
3. Sample ka result nikaalo: Order 12 pay-a ko skip karta hai kyunki woh down hai, aur pay-b choosta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Sirf list ka pehla host lo aur health mat dekho, to down host pe request waste hogi.

**Edges:** Boundary: Sirf list ka pehla host lo aur health mat dekho, to down host pe request waste hogi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Microservices, Feign, WebClient, discovery pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur LinkedIn ka koi private number mat likhna.

## Q&A

:::qa
Client call kya hai, ek aisi definition mein jo fresher dohra sake?
---
Client call doosri service ka URL banati hai aur response padhti hai. Yeh local method call nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 payment service ko GET se bheja jata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Local method ki tarah exception expect mat karo. Network pe timeout, 500, aur connection reset alag hain. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Timeout zaroori hai ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Timeout woh upper limit hai jitni der aap doosri service ka wait karoge. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki call 300 milliseconds se zyada nahi rukti. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Timeout ke baad payment ho chuki ho sakti hai. Retry se doosri charge mat kaatna. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Registry ki boundary ignore kare to kaun sa bug ship hota hai?
---
Registry naam ko hosts ki list se jodti hai. IP ko code mein mat likho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 payment naam se hosts dhundhta hai, amount 100 uske baad call pe jata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Khali list pe call mat chalao. Turant fail karo, hamesha wait mat karo. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Healthy instance ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Healthy ka matlab hai registry ya health check us host ko up maan raha hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pay-a ko skip karta hai kyunki woh down hai, aur pay-b choosta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf list ka pehla host lo aur health mat dekho, to down host pe request waste hogi. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Order aur payment samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Order service order rakhti hai. Payment service paise rakhti hai. Beech mein HTTP call hoti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 order service se payment ko bheja jata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Dono ko ek hi table mein rakhoge to alag deploy ka fayda nahi milta. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Random class nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Service itni badi honi chahiye ki ek team use samajh sake, aur itni chhoti ki ek reason se change ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke tax helper ko alag service mat banao agar woh sirf ek method hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Bahut chhoti services network failure ko har method pe le aati hain. LinkedIn ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like LinkedIn could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

