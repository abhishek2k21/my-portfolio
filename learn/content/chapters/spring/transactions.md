---
title: Transactions
slug: transactions
section: spring
description: "Transaction ko order 12 aur amount 100 se samjho, kyunki order aur payment dono saath commit ya rollback hote hain."
tags: [transaction, commit, rollback]
---

## Introduction

Transactions woh rule hai jo backend interview mein zor se bolna chahiye. Transaction ka matlab hai kai database writes ek group mein hain: ya to sab commit, ya sab rollback. Ek tasveer jo madad karti hai: cash box aur receipt book dono ek saath update hote hain. Ek ho aur doosra na ho, to hisaab toot jata hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Commit aur rollback, Transactional boundary, Paisa wala example, Isolation ka idea. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: same class ke andar se transactional method call karoge to proxy skip ho sakti hai aur transaction start nahi hogi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Commit aur rollback

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Commit aur rollback
subtitle: Jaise Razorpay order 12 payment match kare dikhaye
nodes: Order | Payment | Commit
captions: 100 | 100 | both stay
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Commit tab hota hai jab dono writes ek transaction mein success ho jayein. | focus: 0
step: 2. Payment | Ab Payment pe jao aur sample chalao. Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai. | focus: 1
step: 3. Commit | Akhiri node Commit pe boundary check karo. Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Commit ka matlab hai group ke saare changes pakke ho gaye. Rollback ka matlab hai group ke saare changes hat gaye. Execution chhoti hai: order 12, amount 100. Order amount 100 aur payment 100 hon to commit order 12 hota hai. Uske baad Commit aur rollback woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Beech mein crash ho aur commit na hua ho, to aadha write nahi rehna chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Commit aur rollback kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Dono rows commit

:::steps
title: Dono rows commit
subtitle: Jaise Razorpay aur Dono rows commit
nodes: Order | Payment | Commit
captions: 100 | 100 | both stay
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Commit tab hota hai jab dono writes ek transaction mein success ho jayein. | focus: 0
step: 2. Payment | Ab Payment pe jao aur sample chalao. Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai. | focus: 1
step: 3. Commit | Akhiri node Commit pe boundary check karo. Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega. | focus: 2
:::

Dono rows commit ka matlab yeh hai. Commit tab hota hai jab dono writes ek transaction mein success ho jayein. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Dono rows commit poora nahi hota.

Yeh program Dono rows commit ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java TxBothRows.java run
public class TxBothRows {
    public static void main(String[] args) {
        // concept-model commits when the payment matches amount 100
        int orderAmount = 100;
        int payment = 100;
        System.out.println(orderAmount == payment ? "commit order 12" : "rollback order 12");
    }
}
```

**Expected output**

```output
commit order 12
```

### 1.2 Short payment rollback

:::steps
title: Short payment rollback
subtitle: Jaise Razorpay aur Short payment rollback
nodes: Order | Pay | Rollback
captions: 100 | 90 | both gone
pill: ok | focus
step: 1. Order | Order 12 aur amount 100 is node Order pe rakho. Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho. | focus: 0
step: 2. Pay | Ab Pay pe jao aur sample chalao. Order 12 amount 100 hai aur payment 90 hai, isliye rollback hota hai aur order row nahi rehti. | focus: 1
step: 3. Rollback | Akhiri node Rollback pe boundary check karo. Sirf payment row delete kar dena rollback nahi hai agar order row pehle hi commit ho chuki ho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 hai aur payment 90 hai, isliye rollback hota hai aur order row nahi rehti. Is walk ka naam Short payment rollback hai. Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf payment row delete kar dena rollback nahi hai agar order row pehle hi commit ho chuki ho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Short payment rollback ko edge ke bina chhodna nahi chahiye.

Yeh program Short payment rollback ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java TxShortPay.java run
public class TxShortPay {
    public static void main(String[] args) {
        // concept-model rolls back when the payment is 90 and the order amount is 100
        int orderAmount = 100;
        int payment = 90;
        System.out.println(payment == orderAmount ? "commit order 12" : "rollback order 12");
    }
}
```

**Expected output**

```output
rollback order 12
```

## 2. Transactional boundary

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Transactional boundary
subtitle: Jaise Razorpay order 12 ek method mein do writes dikhaye
nodes: Start | Write | End
captions: open tx | order and pay | commit
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. | focus: 0
step: 2. Write | Ab Write pe jao aur sample chalao. Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain. | focus: 1
step: 3. End | Akhiri node End pe boundary check karo. Do alag methods bina shared transaction ke do commit bana deti hain. | focus: 2
:::

Ek hi order ki kahani rakho. Boundary woh method hai jiske shuru hone pe transaction khulti hai aur khatam hone pe commit ya rollback hoti hai. Hisaab ya status check zor se bolo. Order 12 ki service method order row aur payment row dono ko amount 100 ke saath ek boundary mein likhti hai. Amount 100 wala yeh concrete line hi Transactional boundary padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Andar ki method ko bahar se nahi, this se call karoge to annotation kaam nahi karti. Phir success sample dobara bolo: order 12, amount 100, naam Transactional boundary. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Ek method do writes

:::steps
title: Ek method do writes
subtitle: Jaise Razorpay aur Ek method do writes
nodes: Start | Write | End
captions: open tx | order and pay | commit
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. | focus: 0
step: 2. Write | Ab Write pe jao aur sample chalao. Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain. | focus: 1
step: 3. End | Akhiri node End pe boundary check karo. Do alag methods bina shared transaction ke do commit bana deti hain. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain. Yahi Ek method do writes hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Do alag methods bina shared transaction ke do commit bana deti hain. Amount 100 ko Ek method do writes ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Ek method do writes ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Self invocation

:::steps
title: Self invocation
subtitle: Jaise Razorpay aur Self invocation
nodes: Outside | This | Proxy
captions: starts tx | skips tx | no boundary
pill: ok | focus
step: 1. Outside | Order 12 aur amount 100 is node Outside pe rakho. Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai. | focus: 0
step: 2. This | Ab This pe jao aur sample chalao. Order 12 amount 100 wali inner method this se chali to transaction start nahi hogi aur aadha write reh sakta hai. | focus: 1
step: 3. Proxy | Akhiri node Proxy pe boundary check karo. Is bug ko test se pakdo: exception ke baad row count 0 hona chahiye, 1 nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 wali inner method this se chali to transaction start nahi hogi aur aadha write reh sakta hai. Right side pe naam Self invocation likho. Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Is bug ko test se pakdo: exception ke baad row count 0 hona chahiye, 1 nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Self invocation samjha rahe ho.

## 3. Paisa wala example

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Paisa wala example
subtitle: Jaise Razorpay order 12 ka 100 aur payment 100 dikhaye
nodes: Need | Paid | Keep
captions: 100 | 100 | commit
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. | focus: 0
step: 2. Paid | Ab Paid pe jao aur sample chalao. Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai. | focus: 1
step: 3. Keep | Akhiri node Keep pe boundary check karo. Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Amount 100 aur payment 100 commit hai. Payment 90 rollback hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Paisa wala example hai. Paise wale writes ko ek transaction mein rakho. Order bina payment ke, ya payment bina order ke, galat hisaab hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Rollback ke baad bhi email bhej di ho to user ko success dikhega jab database mein row nahi hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Paisa wala example ko edge ke bina chhodna nahi chahiye.

### 3.1 Barabar amount

:::steps
title: Barabar amount
subtitle: Jaise Razorpay aur Barabar amount
nodes: Need | Paid | Keep
captions: 100 | 100 | commit
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. | focus: 0
step: 2. Paid | Ab Paid pe jao aur sample chalao. Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai. | focus: 1
step: 3. Keep | Akhiri node Keep pe boundary check karo. Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho. | focus: 2
:::

Reviewer poochta hai ki Barabar amount ek request pe kya badalta hai. Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Barabar amount ka happy path hai. Phir yeh break lagao: Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho. Dono check boli hui answer mein hone chahiye.

### 3.2 Kam payment

:::steps
title: Kam payment
subtitle: Jaise Razorpay aur Kam payment
nodes: Need | Paid | Undo
captions: 100 | 90 | rollback
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo. | focus: 0
step: 2. Paid | Ab Paid pe jao aur sample chalao. Amount 100 ke against payment 90 aaye to rollback order 12 hota hai. | focus: 1
step: 3. Undo | Akhiri node Undo pe boundary check karo. User ko pehle success screen dikha kar baad mein rollback karna jhoot hai. Pehle database, phir screen. | focus: 2
:::

Rule ko ek baar chala kar seekho. Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo. Execution chhoti hai: order 12, amount 100. Amount 100 ke against payment 90 aaye to rollback order 12 hota hai. Uske baad Kam payment woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. User ko pehle success screen dikha kar baad mein rollback karna jhoot hai. Pehle database, phir screen. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Kam payment kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Isolation ka idea

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could commit two money writes together or roll both back. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Transactions sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could commit two money writes together or roll both back. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Isolation ka idea
subtitle: Jaise Razorpay order 12 doosri transaction ka adhura na dekhe dikhaye
nodes: Write | Other | Rollback
captions: uncommitted 100 | reads it | value vanishes
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. Dirty read tab hota hai jab doosri transaction aapka bina commit ka amount padh le. | focus: 0
step: 2. Other | Ab Other pe jao aur sample chalao. Order 12 amount 100 abhi open transaction mein hai. Doosri request 100 padh le aur phir aap rollback kar do, to usne jhoot padha. | focus: 1
step: 3. Rollback | Akhiri node Rollback pe boundary check karo. Reports ko dirty read pe mat chalana, kyunki total baad mein gayab ho sakta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 abhi commit nahi hua, to doosri request use na padhe. Right side pe naam Isolation ka idea likho. Isolation batati hai ek transaction doosri ke adhure changes kitna dekh sakti hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Dirty read ka matlab hai doosri transaction ka rollback hone wala data padh liya. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Isolation ka idea samjha rahe ho.

### 4.1 Dirty read

:::steps
title: Dirty read
subtitle: Jaise Razorpay aur Dirty read
nodes: Write | Other | Rollback
captions: uncommitted 100 | reads it | value vanishes
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. Dirty read tab hota hai jab doosri transaction aapka bina commit ka amount padh le. | focus: 0
step: 2. Other | Ab Other pe jao aur sample chalao. Order 12 amount 100 abhi open transaction mein hai. Doosri request 100 padh le aur phir aap rollback kar do, to usne jhoot padha. | focus: 1
step: 3. Rollback | Akhiri node Rollback pe boundary check karo. Reports ko dirty read pe mat chalana, kyunki total baad mein gayab ho sakta hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Dirty read hai. Dirty read tab hota hai jab doosri transaction aapka bina commit ka amount padh le. Order 12 amount 100 abhi open transaction mein hai. Doosri request 100 padh le aur phir aap rollback kar do, to usne jhoot padha. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Reports ko dirty read pe mat chalana, kyunki total baad mein gayab ho sakta hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Dirty read ko handle karna hai. Naam Dirty read ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Read committed

:::steps
title: Read committed
subtitle: Jaise Razorpay aur Read committed
nodes: Commit | Reader | Stable
captions: then visible | sees final | no dirty
pill: ok | focus
step: 1. Commit | Order 12 aur amount 100 is node Commit pe rakho. Read committed ka matlab hai reader sirf commit ho chuka data dekhta hai, adhura nahi. | focus: 0
step: 2. Reader | Ab Reader pe jao aur sample chalao. Order 12 amount 100 tab doosri request ko dikhega jab commit ho chuka ho, usse pehle nahi. | focus: 1
step: 3. Stable | Akhiri node Stable pe boundary check karo. Read committed phantoms ko poora nahi rokta. Do baar count karoge to beech mein naya row aa sakta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Read committed ka matlab hai reader sirf commit ho chuka data dekhta hai, adhura nahi. Hisaab ya status check zor se bolo. Order 12 amount 100 tab doosri request ko dikhega jab commit ho chuka ho, usse pehle nahi. Amount 100 wala yeh concrete line hi Read committed padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Read committed phantoms ko poora nahi rokta. Do baar count karoge to beech mein naya row aa sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Read committed. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Commit happens when both writes succeed inside one transaction. | Commit tab hota hai jab dono writes ek transaction mein success ho jayein.
line: Rollback happens when a rule inside the group breaks, such as a. | Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho.
line: Both writes should live in the method that carries the transactional annotation,. | Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho.
line: Self invocation means a class calls its own method through this The. | Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai.
line: Equal amounts mean the payment gave what the order asked Only then. | Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye.
line: A short payment means the group failed Do not leave the order. | Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Commit aur rollback.** Dono rows commit ka matlab yeh hai. Commit tab hota hai jab dono writes ek transaction mein success ho jayein. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Transactional boundary.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain. Yahi Ek method do writes hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Paisa wala example.** Reviewer poochta hai ki Barabar amount ek request pe kya badalta hai. Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Isolation ka idea.** Shabd aur asar alag karo. Shabd Dirty read hai. Dirty read tab hota hai jab doosri transaction aapka bina commit ka amount padh le. Order 12 amount 100 abhi open transaction mein hai. Doosri request 100 padh le aur phir aap rollback kar do, to usne jhoot padha. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Dono rows commit ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Commit tab hota hai jab dono writes ek transaction mein success ho jayein. Sample: Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Order yahi sample hai.
2. Rule lagao: Commit tab hota hai jab dono writes ek transaction mein success ho jayein.
3. Sample ka result nikaalo: Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai.
4. Uske baad boundary likho: Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega.

**Edges:** Boundary: Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Short payment rollback ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho. Sample: Order 12 amount 100 hai aur payment 90 hai, isliye rollback hota hai aur order row nahi rehti.

1. Inputs likho: order id 12 aur amount 100. Node Order yahi sample hai.
2. Rule lagao: Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho.
3. Sample ka result nikaalo: Order 12 amount 100 hai aur payment 90 hai, isliye rollback hota hai aur order row nahi rehti.
4. Uske baad boundary likho: Sirf payment row delete kar dena rollback nahi hai agar order row pehle hi commit ho chuki ho.

**Edges:** Boundary: Sirf payment row delete kar dena rollback nahi hai agar order row pehle hi commit ho chuki ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Ek method do writes amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. Sample: Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain.

1. Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.
2. Rule lagao: Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho.
3. Sample ka result nikaalo: Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain.
4. Uske baad boundary likho: Do alag methods bina shared transaction ke do commit bana deti hain.

**Edges:** Boundary: Do alag methods bina shared transaction ke do commit bana deti hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Self invocation ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai. Sample: Order 12 amount 100 wali inner method this se chali to transaction start nahi hogi aur aadha write reh sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Outside yahi sample hai.
2. Rule lagao: Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai.
3. Sample ka result nikaalo: Order 12 amount 100 wali inner method this se chali to transaction start nahi hogi aur aadha write reh sakta hai.
4. Uske baad boundary likho: Is bug ko test se pakdo: exception ke baad row count 0 hona chahiye, 1 nahi.

**Edges:** Boundary: Is bug ko test se pakdo: exception ke baad row count 0 hona chahiye, 1 nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Barabar amount ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. Sample: Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Need yahi sample hai.
2. Rule lagao: Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye.
3. Sample ka result nikaalo: Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai.
4. Uske baad boundary likho: Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho.

**Edges:** Boundary: Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Kam payment sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo. Sample: Amount 100 ke against payment 90 aaye to rollback order 12 hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Need yahi sample hai.
2. Rule lagao: Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo.
3. Sample ka result nikaalo: Amount 100 ke against payment 90 aaye to rollback order 12 hota hai.
4. Uske baad boundary likho: User ko pehle success screen dikha kar baad mein rollback karna jhoot hai. Pehle database, phir screen.

**Edges:** Boundary: User ko pehle success screen dikha kar baad mein rollback karna jhoot hai. Pehle database, phir screen. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Transactions pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Razorpay ka koi private number mat likhna.

## Q&A

:::qa
Ek method do writes kya hai, ek aisi definition mein jo fresher dohra sake?
---
Dono writes usi method mein hon jiske upar transactional annotation ho, taaki ek hi boundary ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki order row aur payment row usi method mein likhi jati hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Do alag methods bina shared transaction ke do commit bana deti hain. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Self invocation ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Self invocation ka matlab hai class apni hi method ko this se call kare. Proxy beech mein nahi aati, isliye annotation skip ho jati hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wali inner method this se chali to transaction start nahi hogi aur aadha write reh sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Is bug ko test se pakdo: exception ke baad row count 0 hona chahiye, 1 nahi. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Barabar amount ki boundary ignore kare to kaun sa bug ship hota hai?
---
Barabar amount ka matlab hai jo order maangta hai wahi payment ne diya. Tabhi dono rows rehni chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 aur payment 100 match karte hain, isliye commit order 12 hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Match ko float se mat karo. Paise ko integer paise mein rakho, 0.1 aur 0.2 wale error se bacho. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Kam payment ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Kam payment ka matlab hai group fail. Order row ko akela commit mat chhodo. Is sawal ka sample order 12 aur amount 100 hai. Amount 100 ke against payment 90 aaye to rollback order 12 hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. User ko pehle success screen dikha kar baad mein rollback karna jhoot hai. Pehle database, phir screen. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Dono rows commit samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Commit tab hota hai jab dono writes ek transaction mein success ho jayein. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka amount 100 aur payment 100 barabar hain, isliye commit hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek write commit ho chuka ho aur doosra alag connection pe ho, to rollback use nahi mita payega. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Short payment rollback ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Rollback tab hota hai jab group ke andar koi rule toot jaye, jaise payment amount se kam ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 hai aur payment 90 hai, isliye rollback hota hai aur order row nahi rehti. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf payment row delete kar dena rollback nahi hai agar order row pehle hi commit ho chuki ho. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

