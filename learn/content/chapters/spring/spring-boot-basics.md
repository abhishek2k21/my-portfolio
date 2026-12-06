---
title: "Spring Boot starter aur embedded server"
slug: spring-boot-basics
section: spring
description: "Spring Boot starter aur embedded server ko order 12 aur amount 100 se samjho, kyunki app ek hi process mein boot hoti hai."
tags: [spring-boot, starter, embedded-server]
---

## Introduction

Spring Boot starter aur embedded server woh rule hai jo backend interview mein zor se bolna chahiye. Starter ek curated bundle hai jo related jars le aata hai, aur embedded server ka matlab hai Tomcat jaisa server alag install kiye bina usi process mein chalta hai. Ek tasveer jo madad karti hai: ek packed tiffin mein chawal, sabzi, aur chamach saath aate hain, alag se dukaan dhoondni nahi padti. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Boot kya jodta hai, Embedded server, Main class, Pehla route. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: galat port ya galat path pe order 12 404 ya bind error dega, silent success nahi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Boot kya jodta hai

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Boot kya jodta hai
subtitle: Jaise Flipkart order 12 starter ke saath boot ho dikhaye
nodes: Need | Starter | Jars
captions: web app | one dependency | many jars
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. | focus: 0
step: 2. Starter | Ab Starter pe jao aur sample chalao. Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai. | focus: 1
step: 3. Jars | Akhiri node Jars pe boundary check karo. Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao. | focus: 2
:::

Rule ko ek baar chala kar seekho. Boot plain Spring se yeh jodta hai ki common setup classpath dekh kar default laga deta hai, jise auto-configuration kehte hain. Execution chhoti hai: order 12, amount 100. Order 12 wali app starter se web jars leti hai aur port 8080 pe amount 100 ka route ready karti hai. Uske baad Boot kya jodta hai woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Agar starter missing ho to auto-config server start nahi karegi, aur aapko lagta hai code theek hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Boot kya jodta hai kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Starter bundle

:::steps
title: Starter bundle
subtitle: Jaise Flipkart aur Starter bundle
nodes: Need | Starter | Jars
captions: web app | one dependency | many jars
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. | focus: 0
step: 2. Starter | Ab Starter pe jao aur sample chalao. Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai. | focus: 1
step: 3. Jars | Akhiri node Jars pe boundary check karo. Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao. | focus: 2
:::

Starter bundle ka matlab yeh hai. Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Starter bundle poora nahi hota.

Yeh program Starter bundle ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java BootPortBind.java run
public class BootPortBind {
    public static void main(String[] args) {
        // concept-model of a starter that listens on 8080 for order 12
        int port = 8080;
        System.out.println("listen " + port + " GET /orders/12 amount 100");
    }
}
```

**Expected output**

```output
listen 8080 GET /orders/12 amount 100
```

### 1.2 Auto-configuration

:::steps
title: Auto-configuration
subtitle: Jaise Flipkart aur Auto-configuration
nodes: Classpath | Condition | Default
captions: jars present | class found | bean created
pill: ok | focus
step: 1. Classpath | Order 12 aur amount 100 is node Classpath pe rakho. Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho. | focus: 0
step: 2. Condition | Ab Condition pe jao aur sample chalao. Order 12 ki app mein web jar hai, isliye server bean banta hai aur amount 100 wala route bind ho sakta hai. | focus: 1
step: 3. Default | Akhiri node Default pe boundary check karo. Agar aap khud wahi bean bana doge, to Boot ka default hatt sakta hai aur aapka bean jeetega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki app mein web jar hai, isliye server bean banta hai aur amount 100 wala route bind ho sakta hai. Is walk ka naam Auto-configuration hai. Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Agar aap khud wahi bean bana doge, to Boot ka default hatt sakta hai aur aapka bean jeetega. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Auto-configuration ko edge ke bina chhodna nahi chahiye.

## 2. Embedded server

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Embedded server
subtitle: Jaise Flipkart order 12 usi process mein sunai de dikhaye
nodes: Process | Port | Request
captions: one jvm | 8080 | order 12
pill: ok | focus
step: 1. Process | Order 12 aur amount 100 is node Process pe rakho. Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai. | focus: 1
step: 3. Request | Akhiri node Request pe boundary check karo. Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta. | focus: 2
:::

Ek hi order ki kahani rakho. Embedded server alag machine pe install nahi hota. Woh aapki Java process ke andar listen karta hai. Hisaab ya status check zor se bolo. Order 12 ka GET port 8080 pe aata hai aur body mein amount 100 jaata hai. Amount 100 wala yeh concrete line hi Embedded server padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Port pehle se busy ho to process start hote hi fail hota hai, request ke baad nahi. Phir success sample dobara bolo: order 12, amount 100, naam Embedded server. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Process ke andar server

:::steps
title: Process ke andar server
subtitle: Jaise Flipkart aur Process ke andar server
nodes: Process | Port | Request
captions: one jvm | 8080 | order 12
pill: ok | focus
step: 1. Process | Order 12 aur amount 100 is node Process pe rakho. Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai. | focus: 1
step: 3. Request | Akhiri node Request pe boundary check karo. Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai. Yahi Process ke andar server hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta. Amount 100 ko Process ke andar server ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Path aur 404

:::steps
title: Path aur 404
subtitle: Jaise Flipkart aur Path aur 404
nodes: Path | Match | Status
captions: /orders/12 | exact | 200 or 404
pill: ok | focus
step: 1. Path | Order 12 aur amount 100 is node Path pe rakho. Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag. | focus: 0
step: 2. Match | Ab Match pe jao aur sample chalao. GET /orders/12 amount 100 ke saath 200 deta hai, aur /orders/99 404 deta hai. | focus: 1
step: 3. Status | Akhiri node Status pe boundary check karo. Trailing slash ya galat case kabhi match nahi hota, isliye client aur server ka path ek jaisa hona chahiye. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. GET /orders/12 amount 100 ke saath 200 deta hai, aur /orders/99 404 deta hai. Right side pe naam Path aur 404 likho. Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Trailing slash ya galat case kabhi match nahi hota, isliye client aur server ka path ek jaisa hona chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Path aur 404 samjha rahe ho.

Yeh program Path aur 404 ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java BootRouteMatch.java run
public class BootRouteMatch {
    public static void main(String[] args) {
        // concept-model maps one path to 200 and a wrong path to 404
        String path = "/orders/12";
        String other = "/orders/99";
        String first = path.equals("/orders/12") ? "200 amount 100" : "404";
        String second = other.equals("/orders/12") ? "200 amount 100" : "404";
        System.out.println(first + " " + second);
    }
}
```

**Expected output**

```output
200 amount 100 404
```

## 3. Main class

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Main class
subtitle: Jaise Flipkart order 12 scan se bean bane dikhaye
nodes: Config | Auto | Scan
captions: your beans | defaults | packages
pill: ok | focus
step: 1. Config | Order 12 aur amount 100 is node Config pe rakho. Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. | focus: 0
step: 2. Auto | Ab Auto pe jao aur sample chalao. Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai. | focus: 1
step: 3. Scan | Akhiri node Scan pe boundary check karo. Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka controller tabhi milta hai jab woh main class ke package ke andar ya neeche ho, aur amount 100 wala method map ho. Is walk ka naam Main class hai. SpringBootApplication teen kaam ek saath lagata hai: configuration, auto-config, aur component scan. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Scan ke bahar padi class bean nahi banti, isliye route 404 rehta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Main class ko edge ke bina chhodna nahi chahiye.

### 3.1 Teen annotations ek saath

:::steps
title: Teen annotations ek saath
subtitle: Jaise Flipkart aur Teen annotations ek saath
nodes: Config | Auto | Scan
captions: your beans | defaults | packages
pill: ok | focus
step: 1. Config | Order 12 aur amount 100 is node Config pe rakho. Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. | focus: 0
step: 2. Auto | Ab Auto pe jao aur sample chalao. Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai. | focus: 1
step: 3. Scan | Akhiri node Scan pe boundary check karo. Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain. | focus: 2
:::

Reviewer poochta hai ki Teen annotations ek saath ek request pe kya badalta hai. Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Teen annotations ek saath ka happy path hai. Phir yeh break lagao: Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain. Dono check boli hui answer mein hone chahiye.

### 3.2 Startup pe kya hota hai

:::steps
title: Startup pe kya hota hai
subtitle: Jaise Flipkart aur Startup pe kya hota hai
nodes: Main | Refresh | Listen
captions: entry | beans built | port open
pill: ok | focus
step: 1. Main | Order 12 aur amount 100 is node Main pe rakho. Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai. | focus: 0
step: 2. Refresh | Ab Refresh pe jao aur sample chalao. Jab tak refresh khatam na ho, order 12 amount 100 serve nahi hota, chahe main return kar chuka ho. | focus: 1
step: 3. Listen | Akhiri node Listen pe boundary check karo. Bean creation mein exception aaye to port open nahi hota. Aadha server up nahi chhodna chahiye. | focus: 2
:::

Rule ko ek baar chala kar seekho. Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai. Execution chhoti hai: order 12, amount 100. Jab tak refresh khatam na ho, order 12 amount 100 serve nahi hota, chahe main return kar chuka ho. Uske baad Startup pe kya hota hai woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Bean creation mein exception aaye to port open nahi hota. Aadha server up nahi chhodna chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Startup pe kya hota hai kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Pehla route

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Pehla route
subtitle: Jaise Flipkart order 12 ka GET body de dikhaye
nodes: GET | Id | Body
captions: verb | 12 | 100
pill: ok | focus
step: 1. GET | Order 12 aur amount 100 is node GET pe rakho. GET read ke liye hota hai. Woh body mein maujood order ka amount dikhata hai, naya row nahi banata. | focus: 0
step: 2. Id | Ab Id pe jao aur sample chalao. Order 12 ka GET amount 100 return karta hai aur database mein naya row nahi likhta. | focus: 1
step: 3. Body | Akhiri node Body pe boundary check karo. GET pe side effect rakhoge to refresh ya retry dubara paisa kaat sakta hai, isliye GET ko safe rakho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. GET /orders/12 body mein amount 100 deta hai jab id mil jaye. Right side pe naam Pehla route likho. Pehla route ek method hai jo HTTP verb aur path se juda hai, aur body return karta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Path variable missing ho ya type galat ho to 400 aana chahiye, khaali 200 nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Pehla route samjha rahe ho.

### 4.1 GET body

:::steps
title: GET body
subtitle: Jaise Flipkart aur GET body
nodes: GET | Id | Body
captions: verb | 12 | 100
pill: ok | focus
step: 1. GET | Order 12 aur amount 100 is node GET pe rakho. GET read ke liye hota hai. Woh body mein maujood order ka amount dikhata hai, naya row nahi banata. | focus: 0
step: 2. Id | Ab Id pe jao aur sample chalao. Order 12 ka GET amount 100 return karta hai aur database mein naya row nahi likhta. | focus: 1
step: 3. Body | Akhiri node Body pe boundary check karo. GET pe side effect rakhoge to refresh ya retry dubara paisa kaat sakta hai, isliye GET ko safe rakho. | focus: 2
:::

Shabd aur asar alag karo. Shabd GET body hai. GET read ke liye hota hai. Woh body mein maujood order ka amount dikhata hai, naya row nahi banata. Order 12 ka GET amount 100 return karta hai aur database mein naya row nahi likhta. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. GET pe side effect rakhoge to refresh ya retry dubara paisa kaat sakta hai, isliye GET ko safe rakho. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo GET body ko handle karna hai.

### 4.2 Galat path

:::steps
title: Galat path
subtitle: Jaise Flipkart aur Galat path
nodes: Client | Path | 404
captions: typed url | no match | not found
pill: ok | focus
step: 1. Client | Order 12 aur amount 100 is node Client pe rakho. 404 ka matlab route mila hi nahi. 400 ka matlab route mila lekin input galat tha. | focus: 0
step: 2. Path | Ab Path pe jao aur sample chalao. Order 12 sahi path pe amount 100 deta hai, aur /order/12 jaise galat path pe 404 aata hai. | focus: 1
step: 3. 404 | Akhiri node 404 pe boundary check karo. Client ko 200 aur empty body dekar missing order chhupana galat hai, kyunki caller sochta hai success hui. | focus: 2
:::

Ek hi order ki kahani rakho. 404 ka matlab route mila hi nahi. 400 ka matlab route mila lekin input galat tha. Hisaab ya status check zor se bolo. Order 12 sahi path pe amount 100 deta hai, aur /order/12 jaise galat path pe 404 aata hai. Amount 100 wala yeh concrete line hi Galat path padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Client ko 200 aur empty body dekar missing order chhupana galat hai, kyunki caller sochta hai success hui. Phir success sample dobara bolo: order 12, amount 100, naam Galat path. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A starter is one dependency that brings many jars together, so you. | Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin.
line: Auto-configuration means Boot creates a default bean only when a certain class. | Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho.
line: An embedded server means the HTTP listener lives in the same JVM. | Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi.
line: A route matches only when both the method and the path agree. | Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag.
line: The main annotation marks a configuration, turns auto-config on, and scans packages. | Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai.
line: At startup main refreshes the context: beans are built, and then the. | Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Boot kya jodta hai.** Starter bundle ka matlab yeh hai. Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Embedded server.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai. Yahi Process ke andar server hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Main class.** Reviewer poochta hai ki Teen annotations ek saath ek request pe kya badalta hai. Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Pehla route.** Shabd aur asar alag karo. Shabd GET body hai. GET read ke liye hota hai. Woh body mein maujood order ka amount dikhata hai, naya row nahi banata. Order 12 ka GET amount 100 return karta hai aur database mein naya row nahi likhta. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Starter bundle ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. Sample: Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai.

1. Inputs likho: order id 12 aur amount 100. Node Need yahi sample hai.
2. Rule lagao: Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin.
3. Sample ka result nikaalo: Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai.
4. Uske baad boundary likho: Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao.

**Edges:** Boundary: Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Auto-configuration ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho. Sample: Order 12 ki app mein web jar hai, isliye server bean banta hai aur amount 100 wala route bind ho sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Classpath yahi sample hai.
2. Rule lagao: Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho.
3. Sample ka result nikaalo: Order 12 ki app mein web jar hai, isliye server bean banta hai aur amount 100 wala route bind ho sakta hai.
4. Uske baad boundary likho: Agar aap khud wahi bean bana doge, to Boot ka default hatt sakta hai aur aapka bean jeetega.

**Edges:** Boundary: Agar aap khud wahi bean bana doge, to Boot ka default hatt sakta hai aur aapka bean jeetega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Process ke andar server amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. Sample: Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai.

1. Inputs likho: order id 12 aur amount 100. Node Process yahi sample hai.
2. Rule lagao: Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi.
3. Sample ka result nikaalo: Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai.
4. Uske baad boundary likho: Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta.

**Edges:** Boundary: Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Path aur 404 ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag. Sample: GET /orders/12 amount 100 ke saath 200 deta hai, aur /orders/99 404 deta hai.

1. Inputs likho: order id 12 aur amount 100. Node Path yahi sample hai.
2. Rule lagao: Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag.
3. Sample ka result nikaalo: GET /orders/12 amount 100 ke saath 200 deta hai, aur /orders/99 404 deta hai.
4. Uske baad boundary likho: Trailing slash ya galat case kabhi match nahi hota, isliye client aur server ka path ek jaisa hona chahiye.

**Edges:** Boundary: Trailing slash ya galat case kabhi match nahi hota, isliye client aur server ka path ek jaisa hona chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Teen annotations ek saath ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. Sample: Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Config yahi sample hai.
2. Rule lagao: Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai.
3. Sample ka result nikaalo: Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai.
4. Uske baad boundary likho: Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain.

**Edges:** Boundary: Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Startup pe kya hota hai sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai. Sample: Jab tak refresh khatam na ho, order 12 amount 100 serve nahi hota, chahe main return kar chuka ho.

1. Inputs likho: order id 12 aur amount 100. Node Main yahi sample hai.
2. Rule lagao: Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai.
3. Sample ka result nikaalo: Jab tak refresh khatam na ho, order 12 amount 100 serve nahi hota, chahe main return kar chuka ho.
4. Uske baad boundary likho: Bean creation mein exception aaye to port open nahi hota. Aadha server up nahi chhodna chahiye.

**Edges:** Boundary: Bean creation mein exception aaye to port open nahi hota. Aadha server up nahi chhodna chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Spring Boot starter aur embedded server pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Flipkart ka koi private number mat likhna.

## Q&A

:::qa
Process ke andar server kya hai, ek aisi definition mein jo fresher dohra sake?
---
Embedded server ka matlab hai HTTP listener usi JVM mein hai jisme aapka code hai, doosri install ki zaroorat nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tab dikhta hai jab request usi process ke port 8080 pe pahunchti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Process kill karoge to server bhi mar jata hai. Alag server process peeche nahi chhodta. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Path aur 404 ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Route tab match hota hai jab method aur path dono milen. Galat path 404 hai, amount galat hone se alag. Is sawal ka sample order 12 aur amount 100 hai. GET /orders/12 amount 100 ke saath 200 deta hai, aur /orders/99 404 deta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Trailing slash ya galat case kabhi match nahi hota, isliye client aur server ka path ek jaisa hona chahiye. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Teen annotations ek saath ki boundary ignore kare to kaun sa bug ship hota hai?
---
Main annotation configuration banati hai, auto-config on karti hai, aur neeche ke packages scan karti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka controller scan mein aata hai, isliye amount 100 wala mapping startup pe register hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar main class bahut niche ke package mein ho, to upar ki classes scan se bahar reh jati hain. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Startup pe kya hota hai ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Startup pe main context refresh karta hai: bean bante hain, phir server listen karna shuru karta hai. Is sawal ka sample order 12 aur amount 100 hai. Jab tak refresh khatam na ho, order 12 amount 100 serve nahi hota, chahe main return kar chuka ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Bean creation mein exception aaye to port open nahi hota. Aadha server up nahi chhodna chahiye. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Starter bundle samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Starter ek dependency hai jo kai jars ek saath laati hai, taaki aap har jar ka version khud na chunoin. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke web starter ke baad app GET /orders/12 pe amount 100 lauta sakti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Extra starter jo aap use nahi karte woh bhi auto-config chala sakta hai, isliye unused starter hatao. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Auto-configuration ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Auto-configuration ka matlab hai Boot tabhi default bean banata hai jab classpath pe koi class maujood ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki app mein web jar hai, isliye server bean banta hai aur amount 100 wala route bind ho sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar aap khud wahi bean bana doge, to Boot ka default hatt sakta hai aur aapka bean jeetega. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

