---
title: "Deployment: jar aur env"
slug: deployment
section: spring
description: "Jar aur environment deployment ko order 12 aur amount 100 se samjho, kyunki process ek jar se start hota hai aur port env se aata hai."
tags: [jar, environment, deploy]
---

## Introduction

Deployment: jar aur env woh rule hai jo backend interview mein zor se bolna chahiye. Deployment ka matlab hai banaya hua jar kisi machine pe chalana, aur config code mein nahi, environment mein rakhna. Ek tasveer jo madad karti hai: ek dabba jisme poori dukaan hai, aur bahar ka board batata hai aaj ka rate kya hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Runnable jar, Environment, Prod profile, Health on the host. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: dev password prod jar ke saath chala jaye to woh sabse sasta aur sabse bada incident hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Runnable jar

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Runnable jar
subtitle: Jaise Amazon order 12 ek jar se chale dikhaye
nodes: Build | Jar | Run
captions: package | one file | java -jar
pill: ok | focus
step: 1. Build | Order 12 aur amount 100 is node Build pe rakho. Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. | focus: 0
step: 2. Jar | Ab Jar pe jao aur sample chalao. Order 12 amount 100 usi process se aata hai jo is jar se start hua. | focus: 1
step: 3. Run | Akhiri node Run pe boundary check karo. Do alag jars ek hi port pe start karoge to doosra bind fail karega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Runnable jar woh file hai jise java -jar se start karte ho. Uske andar classes aur libraries hoti hain. Execution chhoti hai: order 12, amount 100. Order 12 wali app ka jar teen hisson mein socha ja sakta hai: app.jar, classes, aur lib. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Runnable jar woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Sirf classes ka folder copy karke libraries chhod doge to process start hote hi class not found dega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Runnable jar kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Ek jar

:::steps
title: Ek jar
subtitle: Jaise Amazon aur Ek jar
nodes: Build | Jar | Run
captions: package | one file | java -jar
pill: ok | focus
step: 1. Build | Order 12 aur amount 100 is node Build pe rakho. Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. | focus: 0
step: 2. Jar | Ab Jar pe jao aur sample chalao. Order 12 amount 100 usi process se aata hai jo is jar se start hua. | focus: 1
step: 3. Run | Akhiri node Run pe boundary check karo. Do alag jars ek hi port pe start karoge to doosra bind fail karega. | focus: 2
:::

Ek jar ka matlab yeh hai. Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 usi process se aata hai jo is jar se start hua. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Do alag jars ek hi port pe start karoge to doosra bind fail karega. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Ek jar poora nahi hota.

### 1.2 Jar ke andar

:::steps
title: Jar ke andar
subtitle: Jaise Amazon aur Jar ke andar
nodes: App | Classes | Lib
captions: app.jar | your code | dependencies
pill: ok | focus
step: 1. App | Order 12 aur amount 100 is node App pe rakho. Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye. | focus: 0
step: 2. Classes | Ab Classes pe jao aur sample chalao. Order 12 ka code classes mein hai, amount 100 calculate karne wali library lib mein ho sakti hai. | focus: 1
step: 3. Lib | Akhiri node Lib pe boundary check karo. Lib ko bahar nikal kar alag version laga doge to jo test hua tha woh nahi chalega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka code classes mein hai, amount 100 calculate karne wali library lib mein ho sakti hai. Is walk ka naam Jar ke andar hai. Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Lib ko bahar nikal kar alag version laga doge to jo test hua tha woh nahi chalega. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Jar ke andar ko edge ke bina chhodna nahi chahiye.

Yeh program Jar ke andar ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java BootJarParts.java run
public class BootJarParts {
    public static void main(String[] args) {
        // concept-model lists three pieces you expect inside a boot jar
        String[] parts = {"app.jar", "BOOT-INF/classes", "BOOT-INF/lib"};
        System.out.println(String.join(" ", parts));
    }
}
```

**Expected output**

```output
app.jar BOOT-INF/classes BOOT-INF/lib
```

## 2. Environment

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Environment
subtitle: Jaise Amazon order 12 ki port aur tax env se aaye dikhaye
nodes: PORT | TAX | Result
captions: 8080 | 5 | tax 5
pill: ok | focus
step: 1. PORT | Order 12 aur amount 100 is node PORT pe rakho. Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. | focus: 0
step: 2. TAX | Ab TAX pe jao aur sample chalao. Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye. | focus: 2
:::

Ek hi order ki kahani rakho. Environment process ke bahar ki values hain. Code har machine pe same rehta hai, values badalti hain. Hisaab ya status check zor se bolo. PORT 8080 aur TAX 5 se order 12 amount 100 pe tax 5 banta hai. Amount 100 wala yeh concrete line hi Environment padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Machine pe manually file edit karke config rakhoge to agli deploy use mita degi ya bhool jayegi. Phir success sample dobara bolo: order 12, amount 100, naam Environment. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Port aur tax

:::steps
title: Port aur tax
subtitle: Jaise Amazon aur Port aur tax
nodes: PORT | TAX | Result
captions: 8080 | 5 | tax 5
pill: ok | focus
step: 1. PORT | Order 12 aur amount 100 is node PORT pe rakho. Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. | focus: 0
step: 2. TAX | Ab TAX pe jao aur sample chalao. Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai. Yahi Port aur tax hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye. Amount 100 ko Port aur tax ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Port aur tax ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java EnvPortTax.java run
public class EnvPortTax {
    public static void main(String[] args) {
        // concept-model reads PORT and TAX from a map instead of hard-coding them in the method
        java.util.Map<String, String> env = new java.util.HashMap<>();
        env.put("PORT", "8080");
        env.put("TAX", "5");
        int port = Integer.parseInt(env.get("PORT"));
        int tax = Integer.parseInt(env.get("TAX"));
        int amount = 100;
        System.out.println("port " + port + " tax " + (amount * tax / 100) + " order 12");
    }
}
```

**Expected output**

```output
port 8080 tax 5 order 12
```

### 2.2 Code aur config alag

:::steps
title: Code aur config alag
subtitle: Jaise Amazon aur Code aur config alag
nodes: Build | Env | Same jar
captions: once | per machine | many places
pill: ok | focus
step: 1. Build | Order 12 aur amount 100 is node Build pe rakho. Ek hi jar kai machines pe chal sakta hai jab config env se aaye. | focus: 0
step: 2. Env | Ab Env pe jao aur sample chalao. Order 12 amount 100 wala jar dev aur prod dono pe wahi hai, TAX value alag hai. | focus: 1
step: 3. Same jar | Akhiri node Same jar pe boundary check karo. Config ko jar ke andar bake karoge to secret bhi usi artifact mein chala jayega. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 wala jar dev aur prod dono pe wahi hai, TAX value alag hai. Right side pe naam Code aur config alag likho. Ek hi jar kai machines pe chal sakta hai jab config env se aaye. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Config ko jar ke andar bake karoge to secret bhi usi artifact mein chala jayega. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Code aur config alag samjha rahe ho.

## 3. Prod profile

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Prod profile
subtitle: Jaise Amazon order 12 prod profile se chale dikhaye
nodes: Flag | File | Host
captions: prod | prod values | real
pill: ok | focus
step: 1. Flag | Order 12 aur amount 100 is node Flag pe rakho. Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. | focus: 0
step: 2. File | Ab File pe jao aur sample chalao. Order 12 amount 100 prod flag ke saath asli rate use karta hai. | focus: 1
step: 3. Host | Akhiri node Host pe boundary check karo. Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 prod pe amount 100 asli gateway se jata hai, dev gateway se nahi. Is walk ka naam Prod profile hai. Prod profile woh file ya flag hai jo production values choose karti hai. Dev password usme nahi hota. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Profile flag bhool gaye to prod host dev file se start ho sakta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Prod profile ko edge ke bina chhodna nahi chahiye.

### 3.1 Prod flag

:::steps
title: Prod flag
subtitle: Jaise Amazon aur Prod flag
nodes: Flag | File | Host
captions: prod | prod values | real
pill: ok | focus
step: 1. Flag | Order 12 aur amount 100 is node Flag pe rakho. Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. | focus: 0
step: 2. File | Ab File pe jao aur sample chalao. Order 12 amount 100 prod flag ke saath asli rate use karta hai. | focus: 1
step: 3. Host | Akhiri node Host pe boundary check karo. Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega. | focus: 2
:::

Reviewer poochta hai ki Prod flag ek request pe kya badalta hai. Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 prod flag ke saath asli rate use karta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Prod flag ka happy path hai. Phir yeh break lagao: Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega. Dono check boli hui answer mein hone chahiye. Naam Prod flag ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Dev password prod mein nahi

:::steps
title: Dev password prod mein nahi
subtitle: Jaise Amazon aur Dev password prod mein nahi
nodes: Dev | Prod | Secret
captions: changeme | real | from env
pill: ok | focus
step: 1. Dev | Order 12 aur amount 100 is node Dev pe rakho. Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai. | focus: 0
step: 2. Prod | Ab Prod pe jao aur sample chalao. Order 12 amount 100 wali prod service ka password env se aana chahiye, jar se nahi. | focus: 1
step: 3. Secret | Akhiri node Secret pe boundary check karo. Example file ko prod profile ka naam de doge to log use asli samajh kar commit kar denge. | focus: 2
:::

Rule ko ek baar chala kar seekho. Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 wali prod service ka password env se aana chahiye, jar se nahi. Uske baad Dev password prod mein nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Example file ko prod profile ka naam de doge to log use asli samajh kar commit kar denge. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Dev password prod mein nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Health on the host

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Health on the host
subtitle: Jaise Amazon order 12 up hai ya ready hai dikhaye
nodes: Jvm | Port | Up
captions: running | bound | alive
pill: ok | focus
step: 1. Jvm | Order 12 aur amount 100 is node Jvm pe rakho. Up ka matlab process crash nahi hua. Isse yeh nahi pata ki dependency theek hai. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 ka jar chal raha hai aur port 8080 bound hai, yeh up hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Up | Akhiri node Up pe boundary check karo. Deadlock ya full thread pool mein process up reh sakta hai aur phir bhi request na le. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka process port pe sun raha hai, lekin amount 100 ki database ready na ho to ready nahi hai. Right side pe naam Health on the host likho. Process up hone ka matlab hai JVM zinda hai. Ready hone ka matlab hai traffic lene layak hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Sirf process up dekh kar traffic bhejoge to pehli requests fail hongi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Health on the host samjha rahe ho.

### 4.1 Process up

:::steps
title: Process up
subtitle: Jaise Amazon aur Process up
nodes: Jvm | Port | Up
captions: running | bound | alive
pill: ok | focus
step: 1. Jvm | Order 12 aur amount 100 is node Jvm pe rakho. Up ka matlab process crash nahi hua. Isse yeh nahi pata ki dependency theek hai. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 ka jar chal raha hai aur port 8080 bound hai, yeh up hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Up | Akhiri node Up pe boundary check karo. Deadlock ya full thread pool mein process up reh sakta hai aur phir bhi request na le. | focus: 2
:::

Shabd aur asar alag karo. Shabd Process up hai. Up ka matlab process crash nahi hua. Isse yeh nahi pata ki dependency theek hai. Order 12 ka jar chal raha hai aur port 8080 bound hai, yeh up hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Deadlock ya full thread pool mein process up reh sakta hai aur phir bhi request na le. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Process up ko handle karna hai. Naam Process up ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Ready aur live

:::steps
title: Ready aur live
subtitle: Jaise Amazon aur Ready aur live
nodes: Live | Ready | Traffic
captions: process | deps ok | send now
pill: ok | focus
step: 1. Live | Order 12 aur amount 100 is node Live pe rakho. Live check process ko restart karne ke liye hota hai. Ready check traffic bhejne ke liye hota hai. | focus: 0
step: 2. Ready | Ab Ready pe jao aur sample chalao. Order 12 tab ready hai jab amount 100 wali database query chhoti si pass ho jaye. | focus: 1
step: 3. Traffic | Akhiri node Traffic pe boundary check karo. Ready ko itna bhari bana doge ki woh khud timeout ho, to load balancer galat restart karega. | focus: 2
:::

Ek hi order ki kahani rakho. Live check process ko restart karne ke liye hota hai. Ready check traffic bhejne ke liye hota hai. Hisaab ya status check zor se bolo. Order 12 tab ready hai jab amount 100 wali database query chhoti si pass ho jaye. Amount 100 wala yeh concrete line hi Ready aur live padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Ready ko itna bhari bana doge ki woh khud timeout ho, to load balancer galat restart karega. Phir success sample dobara bolo: order 12, amount 100, naam Ready aur live. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: One jar means the deploy unit is one file The machine does. | Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi.
line: Inside a Boot jar, classes hold your code and lib holds dependencies. | Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye.
line: The port says where the process listens Tax says what percent applies. | Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega.
line: The same jar can run on many machines when config comes from. | Ek hi jar kai machines pe chal sakta hai jab config env se aaye.
line: The prod flag is supplied when the process starts Do not pick. | Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno.
line: A dev password is weak on purpose Leaving it in prod is. | Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Runnable jar.** Ek jar ka matlab yeh hai. Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 usi process se aata hai jo is jar se start hua. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Environment.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai. Yahi Port aur tax hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Prod profile.** Reviewer poochta hai ki Prod flag ek request pe kya badalta hai. Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 prod flag ke saath asli rate use karta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Health on the host.** Shabd aur asar alag karo. Shabd Process up hai. Up ka matlab process crash nahi hua. Isse yeh nahi pata ki dependency theek hai. Order 12 ka jar chal raha hai aur port 8080 bound hai, yeh up hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Ek jar ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. Sample: Order 12 amount 100 usi process se aata hai jo is jar se start hua.

1. Inputs likho: order id 12 aur amount 100. Node Build yahi sample hai.
2. Rule lagao: Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi.
3. Sample ka result nikaalo: Order 12 amount 100 usi process se aata hai jo is jar se start hua.
4. Uske baad boundary likho: Do alag jars ek hi port pe start karoge to doosra bind fail karega.

**Edges:** Boundary: Do alag jars ek hi port pe start karoge to doosra bind fail karega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Jar ke andar ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye. Sample: Order 12 ka code classes mein hai, amount 100 calculate karne wali library lib mein ho sakti hai.

1. Inputs likho: order id 12 aur amount 100. Node App yahi sample hai.
2. Rule lagao: Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye.
3. Sample ka result nikaalo: Order 12 ka code classes mein hai, amount 100 calculate karne wali library lib mein ho sakti hai.
4. Uske baad boundary likho: Lib ko bahar nikal kar alag version laga doge to jo test hua tha woh nahi chalega.

**Edges:** Boundary: Lib ko bahar nikal kar alag version laga doge to jo test hua tha woh nahi chalega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Port aur tax amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. Sample: Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai.

1. Inputs likho: order id 12 aur amount 100. Node PORT yahi sample hai.
2. Rule lagao: Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega.
3. Sample ka result nikaalo: Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai.
4. Uske baad boundary likho: Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye.

**Edges:** Boundary: Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Code aur config alag ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Ek hi jar kai machines pe chal sakta hai jab config env se aaye. Sample: Order 12 amount 100 wala jar dev aur prod dono pe wahi hai, TAX value alag hai.

1. Inputs likho: order id 12 aur amount 100. Node Build yahi sample hai.
2. Rule lagao: Ek hi jar kai machines pe chal sakta hai jab config env se aaye.
3. Sample ka result nikaalo: Order 12 amount 100 wala jar dev aur prod dono pe wahi hai, TAX value alag hai.
4. Uske baad boundary likho: Config ko jar ke andar bake karoge to secret bhi usi artifact mein chala jayega.

**Edges:** Boundary: Config ko jar ke andar bake karoge to secret bhi usi artifact mein chala jayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Prod flag ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. Sample: Order 12 amount 100 prod flag ke saath asli rate use karta hai.

1. Inputs likho: order id 12 aur amount 100. Node Flag yahi sample hai.
2. Rule lagao: Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno.
3. Sample ka result nikaalo: Order 12 amount 100 prod flag ke saath asli rate use karta hai.
4. Uske baad boundary likho: Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega.

**Edges:** Boundary: Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Dev password prod mein nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai. Sample: Order 12 amount 100 wali prod service ka password env se aana chahiye, jar se nahi.

1. Inputs likho: order id 12 aur amount 100. Node Dev yahi sample hai.
2. Rule lagao: Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai.
3. Sample ka result nikaalo: Order 12 amount 100 wali prod service ka password env se aana chahiye, jar se nahi.
4. Uske baad boundary likho: Example file ko prod profile ka naam de doge to log use asli samajh kar commit kar denge.

**Edges:** Boundary: Example file ko prod profile ka naam de doge to log use asli samajh kar commit kar denge. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Deployment: jar aur env pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Amazon ka koi private number mat likhna.

## Q&A

:::qa
Port aur tax kya hai, ek aisi definition mein jo fresher dohra sake?
---
Port batata hai process kahan sunega. Tax batata hai amount pe kitna percent lagega. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 pe TAX 5 se tax 5 banta hai aur port 8080 hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Port ko code mein 8080 likh doge to doosri machine pe change ke liye naya build chahiye. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Code aur config alag ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Ek hi jar kai machines pe chal sakta hai jab config env se aaye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala jar dev aur prod dono pe wahi hai, TAX value alag hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Config ko jar ke andar bake karoge to secret bhi usi artifact mein chala jayega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Prod flag ki boundary ignore kare to kaun sa bug ship hota hai?
---
Prod flag process start karte waqt milta hai. Code mein if host name se profile mat chuno. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 prod flag ke saath asli rate use karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Flag galat ho aur app start ho jaye to health up dikhega lekin galat database pe likhega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Dev password prod mein nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Dev password jaan bujh kar kamzor hota hai. Prod pe wahi rakhna khula darwaza hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wali prod service ka password env se aana chahiye, jar se nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Example file ko prod profile ka naam de doge to log use asli samajh kar commit kar denge. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Ek jar samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Ek jar ka matlab hai deploy unit ek file hai. Machine pe alag se server install karne ki zaroorat nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 usi process se aata hai jo is jar se start hua. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Do alag jars ek hi port pe start karoge to doosra bind fail karega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Jar ke andar ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Boot jar ke andar classes aapke code ke liye hoti hain aur lib dependencies ke liye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka code classes mein hai, amount 100 calculate karne wali library lib mein ho sakti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Lib ko bahar nikal kar alag version laga doge to jo test hua tha woh nahi chalega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

