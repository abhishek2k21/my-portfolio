---
title: "Config aur profiles"
slug: config-profiles
section: spring
description: "Config aur profiles ko order 12 aur amount 100 se samjho, kyunki dev aur prod ki setting alag honi chahiye."
tags: [config, profiles, environment]
---

## Introduction

Config aur profiles woh rule hai jo backend interview mein zor se bolna chahiye. Config woh values hain jo code ke bahar rehti hain, aur profile un values ka naam hai jo ek environment ke liye active hoti hain. Ek tasveer jo madad karti hai: ek hi lock hai, lekin ghar ki chabi aur office ki chabi alag pocket mein rehti hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Properties bind, Profiles, Environment override, Secrets. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: prod password ko git mein commit karna sabse bada config bug hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Properties bind

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Properties bind
subtitle: Jaise Paytm order 12 ki tax file se aaye dikhaye
nodes: File | Key | Field
captions: text | tax | int 5
pill: ok | focus
step: 1. File | Order 12 aur amount 100 is node File pe rakho. Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. | focus: 0
step: 2. Key | Ab Key pe jao aur sample chalao. Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo. | focus: 2
:::

Rule ko ek baar chala kar seekho. Property ek key value pair hai. Binding us string ko field ke type mein badal kar object mein bhar deti hai. Execution chhoti hai: order 12, amount 100. Order 12 pe tax key 5 bind hoti hai, amount 100 ka tax 5 banta hai. Uske baad Properties bind woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Galat type, jaise tax ki jagah text, startup pe fail hona chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Properties bind kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Properties bind ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 1.1 Key aur value

:::steps
title: Key aur value
subtitle: Jaise Paytm aur Key aur value
nodes: File | Key | Field
captions: text | tax | int 5
pill: ok | focus
step: 1. File | Order 12 aur amount 100 is node File pe rakho. Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. | focus: 0
step: 2. Key | Ab Key pe jao aur sample chalao. Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo. | focus: 2
:::

Key aur value ka matlab yeh hai. Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Key aur value poora nahi hota.

### 1.2 Type conversion

:::steps
title: Type conversion
subtitle: Jaise Paytm aur Type conversion
nodes: Text | Number | Use
captions: 5 as chars | int 5 | tax math
pill: ok | focus
step: 1. Text | Order 12 aur amount 100 is node Text pe rakho. Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako. | focus: 0
step: 2. Number | Ab Number pe jao aur sample chalao. Order 12 amount 100 ko int tax 5 se multiply karke 5 deta hai, string jod kar 1005 nahi. | focus: 1
step: 3. Use | Akhiri node Use pe boundary check karo. Khali string ko number mein convert karna fail hota hai. Default chup chap 0 mat banao. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ko int tax 5 se multiply karke 5 deta hai, string jod kar 1005 nahi. Is walk ka naam Type conversion hai. Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Khali string ko number mein convert karna fail hota hai. Default chup chap 0 mat banao. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Type conversion ko edge ke bina chhodna nahi chahiye.

Yeh program Type conversion ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java TaxBind.java run
public class TaxBind {
    public static void main(String[] args) {
        // concept-model binds tax 5 and applies it to amount 100
        int taxPercent = 5;
        int amount = 100;
        int tax = amount * taxPercent / 100;
        System.out.println("order 12 tax " + tax);
    }
}
```

**Expected output**

```output
order 12 tax 5
```

## 2. Profiles

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Profiles
subtitle: Jaise Paytm order 12 dev file chune dikhaye
nodes: Name | File | Url
captions: dev | application-dev | db-dev
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. | focus: 0
step: 2. File | Ab File pe jao aur sample chalao. Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai. | focus: 1
step: 3. Url | Akhiri node Url pe boundary check karo. Dono files mein same key ho to profile wali value jeetti hai, base file nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Profile ek naam hai, jaise dev ya prod, jo alag property file active karta hai. Hisaab ya status check zor se bolo. Order 12 jab profile dev ho to db-dev use karta hai aur amount 100 local database pe rehta hai. Amount 100 wala yeh concrete line hi Profiles padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Active profile set na ho to galat file, aksar default, prod secret ke bina ya galat host ke saath chal padti hai. Phir success sample dobara bolo: order 12, amount 100, naam Profiles. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Dev aur prod file

:::steps
title: Dev aur prod file
subtitle: Jaise Paytm aur Dev aur prod file
nodes: Name | File | Url
captions: dev | application-dev | db-dev
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. | focus: 0
step: 2. File | Ab File pe jao aur sample chalao. Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai. | focus: 1
step: 3. Url | Akhiri node Url pe boundary check karo. Dono files mein same key ho to profile wali value jeetti hai, base file nahi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai. Yahi Dev aur prod file hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Dono files mein same key ho to profile wali value jeetti hai, base file nahi. Amount 100 ko Dev aur prod file ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Dev aur prod file ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java ProfilePick.java run
public class ProfilePick {
    public static void main(String[] args) {
        // concept-model picks db-dev unless the profile name is prod
        String profile = "dev";
        String url = profile.equals("prod") ? "db-prod" : "db-dev";
        System.out.println(profile + " " + url + " order 12 amount 100");
    }
}
```

**Expected output**

```output
dev db-dev order 12 amount 100
```

### 2.2 Active profile flag

:::steps
title: Active profile flag
subtitle: Jaise Paytm aur Active profile flag
nodes: Flag | Boot | Pick
captions: name given | reads it | one file
pill: ok | focus
step: 1. Flag | Order 12 aur amount 100 is node Flag pe rakho. Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi. | focus: 0
step: 2. Boot | Ab Boot pe jao aur sample chalao. Order 12 tab db-dev use karta hai jab flag dev ho, aur amount 100 usi choice pe depend karta hai. | focus: 1
step: 3. Pick | Akhiri node Pick pe boundary check karo. Code mein profile ka naam hard-code karoge to test aur prod dono ek hi file pe atak jayenge. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 tab db-dev use karta hai jab flag dev ho, aur amount 100 usi choice pe depend karta hai. Right side pe naam Active profile flag likho. Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Code mein profile ka naam hard-code karoge to test aur prod dono ek hi file pe atak jayenge. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Active profile flag samjha rahe ho.

## 3. Environment override

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Environment override
subtitle: Jaise Paytm order 12 ki port env se aaye dikhaye
nodes: File | Env | Winner
captions: tax 0 | tax 5 | 5 wins
pill: ok | focus
step: 1. File | Order 12 aur amount 100 is node File pe rakho. Override ka matlab hai same key ki env value file value ko hata deti hai. | focus: 0
step: 2. Env | Ab Env pe jao aur sample chalao. File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega. | focus: 1
step: 3. Winner | Akhiri node Winner pe boundary check karo. Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki TAX env 5 ho to amount 100 ka tax 5 hai, chahe file mein kuch aur ho. Is walk ka naam Environment override hai. Environment variable property ko override karti hai. Jo process ke bahar set hai, woh file se upar hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Missing required env pe app ko start hote hi rukna chahiye, pehli request pe nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Environment override ko edge ke bina chhodna nahi chahiye.

### 3.1 File ke upar env

:::steps
title: File ke upar env
subtitle: Jaise Paytm aur File ke upar env
nodes: File | Env | Winner
captions: tax 0 | tax 5 | 5 wins
pill: ok | focus
step: 1. File | Order 12 aur amount 100 is node File pe rakho. Override ka matlab hai same key ki env value file value ko hata deti hai. | focus: 0
step: 2. Env | Ab Env pe jao aur sample chalao. File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega. | focus: 1
step: 3. Winner | Akhiri node Winner pe boundary check karo. Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi. | focus: 2
:::

Reviewer poochta hai ki File ke upar env ek request pe kya badalta hai. Override ka matlab hai same key ki env value file value ko hata deti hai. Jawab sample se do, arrow wale diagram se nahi. File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh File ke upar env ka happy path hai. Phir yeh break lagao: Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi. Dono check boli hui answer mein hone chahiye. Naam File ke upar env ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Missing env

:::steps
title: Missing env
subtitle: Jaise Paytm aur Missing env
nodes: Required | Empty | Stop
captions: must exist | blank | no traffic
pill: ok | focus
step: 1. Required | Order 12 aur amount 100 is node Required pe rakho. Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai. | focus: 0
step: 2. Empty | Ab Empty pe jao aur sample chalao. Order 12 amount 100 tabhi tax lagaye jab TAX maujood ho, khaali hone pe start mat hone do. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Khali string aur missing key alag hain. Khali string ko valid zero mat samjho. | focus: 2
:::

Rule ko ek baar chala kar seekho. Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 tabhi tax lagaye jab TAX maujood ho, khaali hone pe start mat hone do. Uske baad Missing env woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Khali string aur missing key alag hain. Khali string ko valid zero mat samjho. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Missing env kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Secrets

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could switch settings between a dev profile and a prod profile. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Config aur profiles sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could switch settings between a dev profile and a prod profile. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Secrets
subtitle: Jaise Paytm order 12 ka password git se bahar dikhaye
nodes: Repo | Example | Real
captions: public history | fake value | outside
pill: ok | focus
step: 1. Repo | Order 12 aur amount 100 is node Repo pe rakho. Jo ek baar git mein chala gaya, woh history mein rehta hai. Password wahan likhna band karo. | focus: 0
step: 2. Example | Ab Example pe jao aur sample chalao. Order 12 ke example mein password changeme rakho, aur amount 100 wale prod secret ko env pe rakho. | focus: 1
step: 3. Real | Akhiri node Real pe boundary check karo. Baad mein file se password hata dena kaafi nahi, kyunki purana commit use ab bhi dikhata hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka local run default password se chal sakta hai, lekin amount 100 wala prod run env se password leta hai. Right side pe naam Secrets likho. Secret woh value hai jo leak hone pe nuksan kare, jaise password ya token. Woh git mein nahi honi chahiye. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Example file mein asli password likh doge to woh commit ho jata hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Secrets samjha rahe ho. Naam Secrets ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Git mein password nahi

:::steps
title: Git mein password nahi
subtitle: Jaise Paytm aur Git mein password nahi
nodes: Repo | Example | Real
captions: public history | fake value | outside
pill: ok | focus
step: 1. Repo | Order 12 aur amount 100 is node Repo pe rakho. Jo ek baar git mein chala gaya, woh history mein rehta hai. Password wahan likhna band karo. | focus: 0
step: 2. Example | Ab Example pe jao aur sample chalao. Order 12 ke example mein password changeme rakho, aur amount 100 wale prod secret ko env pe rakho. | focus: 1
step: 3. Real | Akhiri node Real pe boundary check karo. Baad mein file se password hata dena kaafi nahi, kyunki purana commit use ab bhi dikhata hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Git mein password nahi hai. Jo ek baar git mein chala gaya, woh history mein rehta hai. Password wahan likhna band karo. Order 12 ke example mein password changeme rakho, aur amount 100 wale prod secret ko env pe rakho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Baad mein file se password hata dena kaafi nahi, kyunki purana commit use ab bhi dikhata hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Git mein password nahi ko handle karna hai.

### 4.2 Local default

:::steps
title: Local default
subtitle: Jaise Paytm aur Local default
nodes: Local | Prod | Source
captions: harmless default | real secret | env or vault
pill: ok | focus
step: 1. Local | Order 12 aur amount 100 is node Local pe rakho. Local default sirf developer machine ke liye hota hai. Prod ko wahi default mat do. | focus: 0
step: 2. Prod | Ab Prod pe jao aur sample chalao. Order 12 local pe amount 100 fake gateway pe ja sakta hai, prod pe asli gateway ka secret alag hota hai. | focus: 1
step: 3. Source | Akhiri node Source pe boundary check karo. Agar prod profile bhi default password use kare, to koi bhi woh password guess kar sakta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Local default sirf developer machine ke liye hota hai. Prod ko wahi default mat do. Hisaab ya status check zor se bolo. Order 12 local pe amount 100 fake gateway pe ja sakta hai, prod pe asli gateway ka secret alag hota hai. Amount 100 wala yeh concrete line hi Local default padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Agar prod profile bhi default password use kare, to koi bhi woh password guess kar sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Local default. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A properties file is text The key name must match the field. | Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati.
line: Conversion means turning the string 5 into the int 5 so you. | Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako.
line: application-dev and application-prod are different files The active profile lays one of. | application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai.
line: The active profile is a flag given when the process starts, not. | Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi.
line: An override means the environment value for the same key replaces the. | Override ka matlab hai same key ki env value file value ko hata deti hai.
line: When required config is missing, startup should fail, or the app takes. | Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Properties bind.** Key aur value ka matlab yeh hai. Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Profiles.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai. Yahi Dev aur prod file hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Environment override.** Reviewer poochta hai ki File ke upar env ek request pe kya badalta hai. Override ka matlab hai same key ki env value file value ko hata deti hai. Jawab sample se do, arrow wale diagram se nahi. File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Secrets.** Shabd aur asar alag karo. Shabd Git mein password nahi hai. Jo ek baar git mein chala gaya, woh history mein rehta hai. Password wahan likhna band karo. Order 12 ke example mein password changeme rakho, aur amount 100 wale prod secret ko env pe rakho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Key aur value ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. Sample: Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai.

1. Inputs likho: order id 12 aur amount 100. Node File yahi sample hai.
2. Rule lagao: Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati.
3. Sample ka result nikaalo: Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai.
4. Uske baad boundary likho: Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo.

**Edges:** Boundary: Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Type conversion ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako. Sample: Order 12 amount 100 ko int tax 5 se multiply karke 5 deta hai, string jod kar 1005 nahi.

1. Inputs likho: order id 12 aur amount 100. Node Text yahi sample hai.
2. Rule lagao: Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako.
3. Sample ka result nikaalo: Order 12 amount 100 ko int tax 5 se multiply karke 5 deta hai, string jod kar 1005 nahi.
4. Uske baad boundary likho: Khali string ko number mein convert karna fail hota hai. Default chup chap 0 mat banao.

**Edges:** Boundary: Khali string ko number mein convert karna fail hota hai. Default chup chap 0 mat banao. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Dev aur prod file amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. Sample: Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai.

1. Inputs likho: order id 12 aur amount 100. Node Name yahi sample hai.
2. Rule lagao: application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai.
3. Sample ka result nikaalo: Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai.
4. Uske baad boundary likho: Dono files mein same key ho to profile wali value jeetti hai, base file nahi.

**Edges:** Boundary: Dono files mein same key ho to profile wali value jeetti hai, base file nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Active profile flag ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi. Sample: Order 12 tab db-dev use karta hai jab flag dev ho, aur amount 100 usi choice pe depend karta hai.

1. Inputs likho: order id 12 aur amount 100. Node Flag yahi sample hai.
2. Rule lagao: Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi.
3. Sample ka result nikaalo: Order 12 tab db-dev use karta hai jab flag dev ho, aur amount 100 usi choice pe depend karta hai.
4. Uske baad boundary likho: Code mein profile ka naam hard-code karoge to test aur prod dono ek hi file pe atak jayenge.

**Edges:** Boundary: Code mein profile ka naam hard-code karoge to test aur prod dono ek hi file pe atak jayenge. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. File ke upar env ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Override ka matlab hai same key ki env value file value ko hata deti hai. Sample: File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega.

1. Inputs likho: order id 12 aur amount 100. Node File yahi sample hai.
2. Rule lagao: Override ka matlab hai same key ki env value file value ko hata deti hai.
3. Sample ka result nikaalo: File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega.
4. Uske baad boundary likho: Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi.

**Edges:** Boundary: Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Missing env sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai. Sample: Order 12 amount 100 tabhi tax lagaye jab TAX maujood ho, khaali hone pe start mat hone do.

1. Inputs likho: order id 12 aur amount 100. Node Required yahi sample hai.
2. Rule lagao: Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai.
3. Sample ka result nikaalo: Order 12 amount 100 tabhi tax lagaye jab TAX maujood ho, khaali hone pe start mat hone do.
4. Uske baad boundary likho: Khali string aur missing key alag hain. Khali string ko valid zero mat samjho.

**Edges:** Boundary: Khali string aur missing key alag hain. Khali string ko valid zero mat samjho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Config aur profiles pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Paytm ka koi private number mat likhna.

## Q&A

:::qa
Dev aur prod file kya hai, ek aisi definition mein jo fresher dohra sake?
---
application-dev aur application-prod alag files hain. Active profile unme se ek ko upar rakhti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 profile dev pe db-dev choosta hai aur amount 100 usi url pe jaata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Dono files mein same key ho to profile wali value jeetti hai, base file nahi. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Active profile flag ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Active profile ek flag hai jo process start hote waqt diya jata hai, code ke andar if se nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 tab db-dev use karta hai jab flag dev ho, aur amount 100 usi choice pe depend karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Code mein profile ka naam hard-code karoge to test aur prod dono ek hi file pe atak jayenge. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team File ke upar env ki boundary ignore kare to kaun sa bug ship hota hai?
---
Override ka matlab hai same key ki env value file value ko hata deti hai. Is sawal ka sample order 12 aur amount 100 hai. File tax 0 kahe aur env 5 de, to order 12 amount 100 pe tax 5 hi lagega. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Galat env naam, jaise TAXES ki jagah TAX, override nahi karega aur purani file value chalegi. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Missing env ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Required config missing ho to startup fail honi chahiye, warna app galat default ke saath traffic le leti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tabhi tax lagaye jab TAX maujood ho, khaali hone pe start mat hone do. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Khali string aur missing key alag hain. Khali string ko valid zero mat samjho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Key aur value samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Properties file text hoti hai. Key ka naam code ke field se match hona chahiye, warna value kahin nahi jaati. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke liye tax=5 amount 100 pe 5 percent lagata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Typo wali key silently ignore ho sakti hai aur tax 0 reh jata hai, isliye startup pe required key check karo. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Type conversion ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Conversion ka matlab hai string 5 ko int 5 banana, taaki aap uspe multiply kar sako. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ko int tax 5 se multiply karke 5 deta hai, string jod kar 1005 nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Khali string ko number mein convert karna fail hota hai. Default chup chap 0 mat banao. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

