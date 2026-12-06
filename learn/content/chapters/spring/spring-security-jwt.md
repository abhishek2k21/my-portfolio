---
title: "Spring Security aur JWT"
slug: spring-security-jwt
section: spring
description: "Spring Security aur JWT ko order 12 aur amount 100 se samjho, kyunki pehle token check hota hai, phir role."
tags: [security, jwt, authorization]
---

## Introduction

Spring Security aur JWT woh rule hai jo backend interview mein zor se bolna chahiye. Security filter request ko method tak pahunchne se pehle rok sakta hai. JWT teen hisson ka token hai: header, payload, aur signature. Ek tasveer jo madad karti hai: gate pe pehle id card dekha jata hai, phir yeh dekha jata hai ki card wale ko room 12 ki permission hai ya nahi. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Authentication aur authorization, Filter chain, JWT ka shape, 401 aur 403. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: token na ho to 401 hai, token ho lekin role galat ho to 403 hai. Dono ek nahi hain. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Authentication aur authorization

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: Authentication aur authorization
subtitle: Jaise Google order 12 se pehle kaun aur kya dikhaye
nodes: Token | User | Identity
captions: presented | parsed | known
pill: ok | focus
step: 1. Token | Order 12 aur amount 100 is node Token pe rakho. Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. | focus: 0
step: 2. User | Ab User pe jao aur sample chalao. Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta. | focus: 1
step: 3. Identity | Akhiri node Identity pe boundary check karo. Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Authentication identity hai. Authorization permission hai. Pehle kaun, phir kya allowed hai. Execution chhoti hai: order 12, amount 100. USER order 12 padh sakta hai. GUEST amount 100 wahi route pe nahi padh sakta. Uske baad Authentication aur authorization woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Login page dikha kar 403 dena galat hai jab user pehle se logged in hai lekin role kam hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Authentication aur authorization kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Aap kaun ho

:::steps
title: Aap kaun ho
subtitle: Jaise Google aur Aap kaun ho
nodes: Token | User | Identity
captions: presented | parsed | known
pill: ok | focus
step: 1. Token | Order 12 aur amount 100 is node Token pe rakho. Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. | focus: 0
step: 2. User | Ab User pe jao aur sample chalao. Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta. | focus: 1
step: 3. Identity | Akhiri node Identity pe boundary check karo. Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai. | focus: 2
:::

Aap kaun ho ka matlab yeh hai. Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Aap kaun ho poora nahi hota.

### 1.2 Aap kya kar sakte ho

:::steps
title: Aap kya kar sakte ho
subtitle: Jaise Google aur Aap kya kar sakte ho
nodes: Role | Rule | Allow
captions: USER | read order | 200
pill: ok | focus
step: 1. Role | Order 12 aur amount 100 is node Role pe rakho. Authorization ka matlab hai is identity ko is action ki permission hai ya nahi. | focus: 0
step: 2. Rule | Ab Rule pe jao aur sample chalao. Role USER order 12 amount 100 padh sakta hai. Role GUEST ko 403 milta hai. | focus: 1
step: 3. Allow | Akhiri node Allow pe boundary check karo. Admin hone ka matlab har order ka amount dekhna zaroori nahi. Rule ko action se jodo, sirf login se nahi. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Role USER order 12 amount 100 padh sakta hai. Role GUEST ko 403 milta hai. Is walk ka naam Aap kya kar sakte ho hai. Authorization ka matlab hai is identity ko is action ki permission hai ya nahi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Admin hone ka matlab har order ka amount dekhna zaroori nahi. Rule ko action se jodo, sirf login se nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Aap kya kar sakte ho ko edge ke bina chhodna nahi chahiye.

Yeh program Aap kya kar sakte ho ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java JwtRoleCheck.java run
public class JwtRoleCheck {
    public static void main(String[] args) {
        // concept-model allows USER to read order 12 and rejects GUEST
        String user = "USER";
        String guest = "GUEST";
        String allow = (user.equals("USER") || user.equals("ADMIN")) ? "200 order 12" : "403";
        String deny = (guest.equals("USER") || guest.equals("ADMIN")) ? "200 order 12" : "403";
        System.out.println(allow + " " + deny);
    }
}
```

**Expected output**

```output
200 order 12 403
```

## 2. Filter chain

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: Filter chain
subtitle: Jaise Google order 12 filters se guzre dikhaye
nodes: Enter | Filter | Method
captions: http | check | controller
pill: ok | focus
step: 1. Enter | Order 12 aur amount 100 is node Enter pe rakho. Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. | focus: 0
step: 2. Filter | Ab Filter pe jao aur sample chalao. Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho. | focus: 1
step: 3. Method | Akhiri node Method pe boundary check karo. Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo. | focus: 2
:::

Ek hi order ki kahani rakho. Filter chain ordered list hai. Har filter request ko aage badha sakti hai ya rok sakti hai. Hisaab ya status check zor se bolo. Order 12 amount 100 tab method tak jata hai jab token filter aur role filter dono pass ho jayein. Amount 100 wala yeh concrete line hi Filter chain padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Filter ka order galat ho to role check token se pehle chal jata hai aur user null hota hai. Phir success sample dobara bolo: order 12, amount 100, naam Filter chain. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Request filters se guzarti hai

:::steps
title: Request filters se guzarti hai
subtitle: Jaise Google aur Request filters se guzarti hai
nodes: Enter | Filter | Method
captions: http | check | controller
pill: ok | focus
step: 1. Enter | Order 12 aur amount 100 is node Enter pe rakho. Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. | focus: 0
step: 2. Filter | Ab Filter pe jao aur sample chalao. Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho. | focus: 1
step: 3. Method | Akhiri node Method pe boundary check karo. Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho. Yahi Request filters se guzarti hai hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo. Amount 100 ko Request filters se guzarti hai ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Failure pe rukna

:::steps
title: Failure pe rukna
subtitle: Jaise Google aur Failure pe rukna
nodes: Check | Fail | Status
captions: token or role | stop | 401 or 403
pill: ok | focus
step: 1. Check | Order 12 aur amount 100 is node Check pe rakho. Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota. | focus: 0
step: 2. Fail | Ab Fail pe jao aur sample chalao. Order 12 amount 100 wala method tab nahi chalta jab token khali ho. | focus: 1
step: 3. Status | Akhiri node Status pe boundary check karo. Filter ke baad bhi controller mein dubara security check bhoolna galat hai agar data row level pe alag ho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 wala method tab nahi chalta jab token khali ho. Right side pe naam Failure pe rukna likho. Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Filter ke baad bhi controller mein dubara security check bhoolna galat hai agar data row level pe alag ho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Failure pe rukna samjha rahe ho.

## 3. JWT ka shape

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: JWT ka shape
subtitle: Jaise Google order 12 ka token teen hisson ka ho dikhaye
nodes: Header | Payload | Signature
captions: alg | claims | check
pill: ok | focus
step: 1. Header | Order 12 aur amount 100 is node Header pe rakho. Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. | focus: 0
step: 2. Payload | Ab Payload pe jao aur sample chalao. Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho. | focus: 1
step: 3. Signature | Akhiri node Signature pe boundary check karo. Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 padhne se pehle signature check hota hai. Amount 100 payload ka secret nahi hai. Is walk ka naam JWT ka shape hai. JWT header, payload, aur signature ka hota hai. Signature yeh sabit karta hai ki payload badli nahi gayi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Payload base64 hai, encrypted nahi. Jo bhi usme likhoge client padh sakta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. JWT ka shape ko edge ke bina chhodna nahi chahiye.

### 3.1 Teen hisse

:::steps
title: Teen hisse
subtitle: Jaise Google aur Teen hisse
nodes: Header | Payload | Signature
captions: alg | claims | check
pill: ok | focus
step: 1. Header | Order 12 aur amount 100 is node Header pe rakho. Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. | focus: 0
step: 2. Payload | Ab Payload pe jao aur sample chalao. Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho. | focus: 1
step: 3. Signature | Akhiri node Signature pe boundary check karo. Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai. | focus: 2
:::

Reviewer poochta hai ki Teen hisse ek request pe kya badalta hai. Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Teen hisse ka happy path hai. Phir yeh break lagao: Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai. Dono check boli hui answer mein hone chahiye. Naam Teen hisse ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Secret token mein nahi

:::steps
title: Secret token mein nahi
subtitle: Jaise Google aur Secret token mein nahi
nodes: Secret | Sign | Payload
captions: server only | makes signature | no password
pill: ok | focus
step: 1. Secret | Order 12 aur amount 100 is node Secret pe rakho. Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega. | focus: 0
step: 2. Sign | Ab Sign pe jao aur sample chalao. Order 12 aur amount 100 claims ho sakte hain, lekin database password claim nahi ho sakta. | focus: 1
step: 3. Payload | Akhiri node Payload pe boundary check karo. Token ko log mein poora mat likho. Signature bhi leak ho to attacker use dubara bhej sakta hai jab tak expire na ho. | focus: 2
:::

Rule ko ek baar chala kar seekho. Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega. Execution chhoti hai: order 12, amount 100. Order 12 aur amount 100 claims ho sakte hain, lekin database password claim nahi ho sakta. Uske baad Secret token mein nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Token ko log mein poora mat likho. Signature bhi leak ho to attacker use dubara bhej sakta hai jab tak expire na ho. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Secret token mein nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. 401 aur 403

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: 401 aur 403
subtitle: Jaise Google order 12 bina token 401 dikhaye
nodes: Empty | Filter | 401
captions: no token | stops | unauthorized
pill: ok | focus
step: 1. Empty | Order 12 aur amount 100 is node Empty pe rakho. 401 tab bhejo jab token hai hi nahi, ya expire ho chuka hai, ya signature galat hai. | focus: 0
step: 2. Filter | Ab Filter pe jao aur sample chalao. Khali token pe order 12 amount 100 nahi padha jata, response 401 missing token hota hai. | focus: 1
step: 3. 401 | Akhiri node 401 pe boundary check karo. 401 ke body mein yeh mat likho ki user exist nahi karta, warna aap username ki list de doge. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Khali token order 12 pe 401 deta hai. GUEST role 403 deta hai. Amount 100 dono mein nahi milta. Right side pe naam 401 aur 403 likho. 401 ka matlab identity nahi mili. 403 ka matlab identity mili lekin action mana hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Dono ko 404 kar doge to client ko pata nahi chalega login karna hai ya permission maangni hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap 401 aur 403 samjha rahe ho.

### 4.1 Token missing 401

:::steps
title: Token missing 401
subtitle: Jaise Google aur Token missing 401
nodes: Empty | Filter | 401
captions: no token | stops | unauthorized
pill: ok | focus
step: 1. Empty | Order 12 aur amount 100 is node Empty pe rakho. 401 tab bhejo jab token hai hi nahi, ya expire ho chuka hai, ya signature galat hai. | focus: 0
step: 2. Filter | Ab Filter pe jao aur sample chalao. Khali token pe order 12 amount 100 nahi padha jata, response 401 missing token hota hai. | focus: 1
step: 3. 401 | Akhiri node 401 pe boundary check karo. 401 ke body mein yeh mat likho ki user exist nahi karta, warna aap username ki list de doge. | focus: 2
:::

Shabd aur asar alag karo. Shabd Token missing 401 hai. 401 tab bhejo jab token hai hi nahi, ya expire ho chuka hai, ya signature galat hai. Khali token pe order 12 amount 100 nahi padha jata, response 401 missing token hota hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. 401 ke body mein yeh mat likho ki user exist nahi karta, warna aap username ki list de doge. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Token missing 401 ko handle karna hai.

Yeh program Token missing 401 ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java JwtNoToken.java run
public class JwtNoToken {
    public static void main(String[] args) {
        // concept-model rejects an empty token before amount 100 is read
        String token = "";
        System.out.println(token.isEmpty() ? "401 missing token order 12" : "200 amount 100");
    }
}
```

**Expected output**

```output
401 missing token order 12
```

### 4.2 Galat role 403

:::steps
title: Galat role 403
subtitle: Jaise Google aur Galat role 403
nodes: User | Role | 403
captions: known | too weak | forbidden
pill: ok | focus
step: 1. User | Order 12 aur amount 100 is node User pe rakho. 403 tab hai jab server ko pata hai kaun ho, lekin yeh kaam allowed nahi. | focus: 0
step: 2. Role | Ab Role pe jao aur sample chalao. GUEST order 12 amount 100 nahi padh sakta, isliye 403 aata hai, 401 nahi. | focus: 1
step: 3. 403 | Akhiri node 403 pe boundary check karo. 403 ko retry se theek nahi karte. Role badlo ya request mat bhejo. | focus: 2
:::

Ek hi order ki kahani rakho. 403 tab hai jab server ko pata hai kaun ho, lekin yeh kaam allowed nahi. Hisaab ya status check zor se bolo. GUEST order 12 amount 100 nahi padh sakta, isliye 403 aata hai, 401 nahi. Amount 100 wala yeh concrete line hi Galat role 403 padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. 403 ko retry se theek nahi karte. Role badlo ya request mat bhejo. Phir success sample dobara bolo: order 12, amount 100, naam Galat role 403. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Authentication means the server now believes which user this request belongs to. | Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai.
line: Authorization means this identity is or is not allowed to do this. | Authorization ka matlab hai is identity ko is action ki permission hai ya nahi.
line: Every request walks the chain from the top The method is at. | Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai.
line: On failure the filter writes the response and does not continue the. | Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota.
line: The three parts are joined by dots The header names the algorithm,. | Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai.
line: The secret stays only on the server It does not go in. | Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Authentication aur authorization.** Aap kaun ho ka matlab yeh hai. Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Filter chain.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho. Yahi Request filters se guzarti hai hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. JWT ka shape.** Reviewer poochta hai ki Teen hisse ek request pe kya badalta hai. Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. 401 aur 403.** Shabd aur asar alag karo. Shabd Token missing 401 hai. 401 tab bhejo jab token hai hi nahi, ya expire ho chuka hai, ya signature galat hai. Khali token pe order 12 amount 100 nahi padha jata, response 401 missing token hota hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Aap kaun ho ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. Sample: Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta.

1. Inputs likho: order id 12 aur amount 100. Node Token yahi sample hai.
2. Rule lagao: Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai.
3. Sample ka result nikaalo: Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta.
4. Uske baad boundary likho: Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai.

**Edges:** Boundary: Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Aap kya kar sakte ho ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Authorization ka matlab hai is identity ko is action ki permission hai ya nahi. Sample: Role USER order 12 amount 100 padh sakta hai. Role GUEST ko 403 milta hai.

1. Inputs likho: order id 12 aur amount 100. Node Role yahi sample hai.
2. Rule lagao: Authorization ka matlab hai is identity ko is action ki permission hai ya nahi.
3. Sample ka result nikaalo: Role USER order 12 amount 100 padh sakta hai. Role GUEST ko 403 milta hai.
4. Uske baad boundary likho: Admin hone ka matlab har order ka amount dekhna zaroori nahi. Rule ko action se jodo, sirf login se nahi.

**Edges:** Boundary: Admin hone ka matlab har order ka amount dekhna zaroori nahi. Rule ko action se jodo, sirf login se nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Request filters se guzarti hai amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. Sample: Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho.

1. Inputs likho: order id 12 aur amount 100. Node Enter yahi sample hai.
2. Rule lagao: Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai.
3. Sample ka result nikaalo: Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho.
4. Uske baad boundary likho: Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo.

**Edges:** Boundary: Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Failure pe rukna ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota. Sample: Order 12 amount 100 wala method tab nahi chalta jab token khali ho.

1. Inputs likho: order id 12 aur amount 100. Node Check yahi sample hai.
2. Rule lagao: Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota.
3. Sample ka result nikaalo: Order 12 amount 100 wala method tab nahi chalta jab token khali ho.
4. Uske baad boundary likho: Filter ke baad bhi controller mein dubara security check bhoolna galat hai agar data row level pe alag ho.

**Edges:** Boundary: Filter ke baad bhi controller mein dubara security check bhoolna galat hai agar data row level pe alag ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Teen hisse ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. Sample: Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho.

1. Inputs likho: order id 12 aur amount 100. Node Header yahi sample hai.
2. Rule lagao: Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai.
3. Sample ka result nikaalo: Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho.
4. Uske baad boundary likho: Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai.

**Edges:** Boundary: Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Secret token mein nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega. Sample: Order 12 aur amount 100 claims ho sakte hain, lekin database password claim nahi ho sakta.

1. Inputs likho: order id 12 aur amount 100. Node Secret yahi sample hai.
2. Rule lagao: Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega.
3. Sample ka result nikaalo: Order 12 aur amount 100 claims ho sakte hain, lekin database password claim nahi ho sakta.
4. Uske baad boundary likho: Token ko log mein poora mat likho. Signature bhi leak ho to attacker use dubara bhej sakta hai jab tak expire na ho.

**Edges:** Boundary: Token ko log mein poora mat likho. Signature bhi leak ho to attacker use dubara bhej sakta hai jab tak expire na ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Spring Security aur JWT pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Google ka koi private number mat likhna.

## Q&A

:::qa
Request filters se guzarti hai kya hai, ek aisi definition mein jo fresher dohra sake?
---
Har request chain mein upar se neeche jaati hai. Method sabse aakhir mein hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki request amount 100 tab controller dekhti hai jab pehle wale filters ne use rok na diya ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Health url ko chain ke bahar rakhna alag rule hai. Use order api ke rule se mix mat karo. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Failure pe rukna ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Failure pe filter response likh kar chain ko aage nahi badhati. Controller call nahi hota. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala method tab nahi chalta jab token khali ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Filter ke baad bhi controller mein dubara security check bhoolna galat hai agar data row level pe alag ho. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Teen hisse ki boundary ignore kare to kaun sa bug ship hota hai?
---
Teen parts dot se jude hote hain. Header algorithm batata hai, payload claims, signature secret se banti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka access tabhi milta hai jab teen parts hon aur signature amount 100 wali request se pehle verify ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Algorithm none allow karoge to signature khatam ho jati hai aur koi bhi payload bana leta hai. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Secret token mein nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Secret sirf server pe rehta hai. Woh payload mein nahi jaata, warna jo token padhe woh secret padh lega. Is sawal ka sample order 12 aur amount 100 hai. Order 12 aur amount 100 claims ho sakte hain, lekin database password claim nahi ho sakta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Token ko log mein poora mat likho. Signature bhi leak ho to attacker use dubara bhej sakta hai jab tak expire na ho. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Aap kaun ho samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Authentication ka matlab hai server ko yakeen ho gaya ki yeh request kis user ki hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 tabhi aage badhta hai jab token se user nikal aaye, amount 100 usse pehle nahi dikhta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf user id body mein bhej dena authentication nahi hai, kyunki koi bhi id 12 likh sakta hai. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Aap kya kar sakte ho ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Authorization ka matlab hai is identity ko is action ki permission hai ya nahi. Is sawal ka sample order 12 aur amount 100 hai. Role USER order 12 amount 100 padh sakta hai. Role GUEST ko 403 milta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Admin hone ka matlab har order ka amount dekhna zaroori nahi. Rule ko action se jodo, sirf login se nahi. Google ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Google could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

