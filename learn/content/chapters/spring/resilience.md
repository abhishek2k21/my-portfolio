---
title: "Resilience: timeout, retry, circuit breaker"
slug: resilience
section: spring
description: "Timeout, retry, aur circuit breaker ko order 12 aur amount 100 se samjho, kyunki dheemi dependency poori service ko nahi rokni chahiye."
tags: [timeout, retry, circuit-breaker]
---

## Introduction

Resilience: timeout, retry, circuit breaker woh rule hai jo backend interview mein zor se bolna chahiye. Resilience ka matlab hai dependency fail ho to aapki service poori tarah na ruke, aur user ko clear failure ya limited fallback mile. Ek tasveer jo madad karti hai: door ki ghanti do baar bajao, teesri baar koi na khole to ghar ke bahar khade mat raho. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Timeout, Retry, Circuit breaker, Fallback. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: payment jaise unsafe call ko blind retry mat karo, warna amount 100 do baar kat sakta hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Timeout

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Timeout
subtitle: Jaise Swiggy order 12 hamesha wait na kare dikhaye
nodes: Call | Budget | Stop
captions: out | 300 ms | give up
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. | focus: 0
step: 2. Budget | Ab Budget pe jao aur sample chalao. Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno. | focus: 2
:::

Rule ko ek baar chala kar seekho. Timeout woh budget hai jitni der ek call ruk sakti hai. Uske baad aap fail maante ho. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 ki call 300 milliseconds ke baad ruk jati hai. Uske baad Timeout woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Timeout ke baad server ne kaam kar liya ho sakta hai. Client ko pata nahi hota. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Timeout kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Hamesha wait mat karo

:::steps
title: Hamesha wait mat karo
subtitle: Jaise Swiggy aur Hamesha wait mat karo
nodes: Call | Budget | Stop
captions: out | 300 ms | give up
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. | focus: 0
step: 2. Budget | Ab Budget pe jao aur sample chalao. Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno. | focus: 2
:::

Hamesha wait mat karo ka matlab yeh hai. Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Hamesha wait mat karo poora nahi hota.

### 1.2 Budget likho

:::steps
title: Budget likho
subtitle: Jaise Swiggy aur Budget likho
nodes: Connect | Read | Total
captions: short | short | sum
pill: ok | focus
step: 1. Connect | Order 12 aur amount 100 is node Connect pe rakho. Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye. | focus: 0
step: 2. Read | Ab Read pe jao aur sample chalao. Order 12 amount 100 ki call ka total budget likha hua hona chahiye, code mein magic number chhupa nahi. | focus: 1
step: 3. Total | Akhiri node Total pe boundary check karo. Sirf connect timeout lagaoge to server se jud to jaoge lekin response ka wait infinite reh sakta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ki call ka total budget likha hua hona chahiye, code mein magic number chhupa nahi. Is walk ka naam Budget likho hai. Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf connect timeout lagaoge to server se jud to jaoge lekin response ka wait infinite reh sakta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Budget likho ko edge ke bina chhodna nahi chahiye.

## 2. Retry

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Retry
subtitle: Jaise Swiggy order 12 ki safe read do baar fail phir ok dikhaye
nodes: Fail | Fail | Ok
captions: try 1 | try 2 | try 3
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. | focus: 0
step: 2. Fail | Ab Fail pe jao aur sample chalao. Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai. | focus: 1
step: 3. Ok | Akhiri node Ok pe boundary check karo. Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge. | focus: 2
:::

Ek hi order ki kahani rakho. Retry wahi call dubara karta hai. Yeh tabhi safe hai jab doosri baar ka effect pehli baar jaisa ho. Hisaab ya status check zor se bolo. Order 12 ki read do baar fail hoti hai aur teesri baar amount 100 ke saath ok hoti hai. Amount 100 wala yeh concrete line hi Retry padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Payment retry bina idempotency key ke do charge bana sakti hai. Phir success sample dobara bolo: order 12, amount 100, naam Retry. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Retry ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.1 Safe GET retry

:::steps
title: Safe GET retry
subtitle: Jaise Swiggy aur Safe GET retry
nodes: Fail | Fail | Ok
captions: try 1 | try 2 | try 3
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. | focus: 0
step: 2. Fail | Ab Fail pe jao aur sample chalao. Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai. | focus: 1
step: 3. Ok | Akhiri node Ok pe boundary check karo. Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. Safe walk mein order 12 aur amount 100 hai. Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai. Yahi Safe GET retry hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge. Amount 100 ko Safe GET retry ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Safe GET retry ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Safe GET retry ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RetryThenOk.java run
public class RetryThenOk {
    public static void main(String[] args) {
        // concept-model fails twice and succeeds on try 3 for a safe read of order 12
        int tries = 0;
        boolean ok = false;
        while (tries < 3 && !ok) {
            tries += 1;
            ok = tries == 3;
        }
        System.out.println("tries " + tries + " " + (ok ? "ok amount 100" : "fail"));
    }
}
```

**Expected output**

```output
tries 3 ok amount 100
```

### 2.2 Payment blind retry nahi

:::steps
title: Payment blind retry nahi
subtitle: Jaise Swiggy aur Payment blind retry nahi
nodes: Pay | Timeout | Risk
captions: charge 100 | unknown | double
pill: ok | focus
step: 1. Pay | Order 12 aur amount 100 is node Pay pe rakho. Payment retry tabhi karo jab server same key pe doosri charge na kaate. | focus: 0
step: 2. Timeout | Ab Timeout pe jao aur sample chalao. Order 12 amount 100 ki pehli call timeout ho aur aap dubara bhejo, to 200 kat sakte hain. | focus: 1
step: 3. Risk | Akhiri node Risk pe boundary check karo. Unknown result ko success maan kar retry chhod dena bhi galat hai. Status alag se poocho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ki pehli call timeout ho aur aap dubara bhejo, to 200 kat sakte hain. Right side pe naam Payment blind retry nahi likho. Payment retry tabhi karo jab server same key pe doosri charge na kaate. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Unknown result ko success maan kar retry chhod dena bhi galat hai. Status alag se poocho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Payment blind retry nahi samjha rahe ho.

## 3. Circuit breaker

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Circuit breaker
subtitle: Jaise Swiggy order 12 skip jab circuit open ho dikhaye
nodes: Fail | Count | Open
captions: errors | 3 | stop calling
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. | focus: 0
step: 2. Count | Ab Count pe jao aur sample chalao. Teen failures ke baad order 12 amount 100 ki call skip hoti hai. | focus: 1
step: 3. Open | Akhiri node Open pe boundary check karo. Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Teen failures ke baad order 12 ki agli call skip hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Circuit breaker hai. Circuit breaker fail count dekhta hai. Limit ke baad woh thodi der call skip karta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Open circuit ko hamesha ke liye band mat chhodna. Ek trial call se dekho dependency wapas aayi ya nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Circuit breaker ko edge ke bina chhodna nahi chahiye.

### 3.1 Failures ke baad open

:::steps
title: Failures ke baad open
subtitle: Jaise Swiggy aur Failures ke baad open
nodes: Fail | Count | Open
captions: errors | 3 | stop calling
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. | focus: 0
step: 2. Count | Ab Count pe jao aur sample chalao. Teen failures ke baad order 12 amount 100 ki call skip hoti hai. | focus: 1
step: 3. Open | Akhiri node Open pe boundary check karo. Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai. | focus: 2
:::

Reviewer poochta hai ki Failures ke baad open ek request pe kya badalta hai. Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. Jawab sample se do, arrow wale diagram se nahi. Teen failures ke baad order 12 amount 100 ki call skip hoti hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Failures ke baad open ka happy path hai. Phir yeh break lagao: Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai. Dono check boli hui answer mein hone chahiye.

Yeh program Failures ke baad open ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CircuitSkip.java run
public class CircuitSkip {
    public static void main(String[] args) {
        // concept-model opens after 3 failures and skips the call for order 12
        int failures = 3;
        boolean open = failures >= 3;
        System.out.println(open ? "open skip order 12" : "closed call order 12");
    }
}
```

**Expected output**

```output
open skip order 12
```

### 3.2 Agli call skip

:::steps
title: Agli call skip
subtitle: Jaise Swiggy aur Agli call skip
nodes: Open | Skip | Fast
captions: breaker | no network | fail quick
pill: ok | focus
step: 1. Open | Order 12 aur amount 100 is node Open pe rakho. Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai. | focus: 0
step: 2. Skip | Ab Skip pe jao aur sample chalao. Order 12 open hone pe amount 100 ke liye network call nahi jaati. | focus: 1
step: 3. Fast | Akhiri node Fast pe boundary check karo. Skip ko success mat dikhana. User ko pata chalna chahiye ki dependency available nahi hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai. Execution chhoti hai: order 12, amount 100. Order 12 open hone pe amount 100 ke liye network call nahi jaati. Uske baad Agli call skip woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Skip ko success mat dikhana. User ko pata chalna chahiye ki dependency available nahi hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Agli call skip kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Fallback

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Resilience: timeout, retry, circuit breaker sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could stop calling a failing dependency after a timeout and a few retries. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Fallback
subtitle: Jaise Swiggy order 12 ka degraded jawab dikhaye
nodes: Fail | Fallback | Label
captions: call down | weaker data | say so
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Degraded ka matlab hai user ko kam data do, lekin yeh mat kaho ki sab theek hai. | focus: 0
step: 2. Fallback | Ab Fallback pe jao aur sample chalao. Order 12 ki suggestion list khali ho sakti hai jab service down ho, amount 100 wala paid flag nahi. | focus: 1
step: 3. Label | Akhiri node Label pe boundary check karo. Degraded page pe label lagao taaki support ko pata chale yeh asli empty nahi hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki recommendation gir sakti hai, lekin amount 100 ki payment success fallback nahi ho sakti. Right side pe naam Fallback likho. Fallback woh jawab hai jo asli call ke bajaye dete ho. Woh clearly kam hona chahiye, jhoot nahi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Fallback jo hamesha khali list de, use monitor karo, warna aap andhe ho jaoge ki asli service mari hui hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Fallback samjha rahe ho.

### 4.1 Degraded answer

:::steps
title: Degraded answer
subtitle: Jaise Swiggy aur Degraded answer
nodes: Fail | Fallback | Label
captions: call down | weaker data | say so
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Degraded ka matlab hai user ko kam data do, lekin yeh mat kaho ki sab theek hai. | focus: 0
step: 2. Fallback | Ab Fallback pe jao aur sample chalao. Order 12 ki suggestion list khali ho sakti hai jab service down ho, amount 100 wala paid flag nahi. | focus: 1
step: 3. Label | Akhiri node Label pe boundary check karo. Degraded page pe label lagao taaki support ko pata chale yeh asli empty nahi hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Degraded answer hai. Degraded ka matlab hai user ko kam data do, lekin yeh mat kaho ki sab theek hai. Order 12 ki suggestion list khali ho sakti hai jab service down ho, amount 100 wala paid flag nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Degraded page pe label lagao taaki support ko pata chale yeh asli empty nahi hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Degraded answer ko handle karna hai. Naam Degraded answer ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Paisa error ko success mat chhupao

:::steps
title: Paisa error ko success mat chhupao
subtitle: Jaise Swiggy aur Paisa error ko success mat chhupao
nodes: Pay | Fail | Show
captions: 100 | not ok | error
pill: ok | focus
step: 1. Pay | Order 12 aur amount 100 is node Pay pe rakho. Paise ki failure ko success fallback se chhupana galat charge ya galat refund banata hai. | focus: 0
step: 2. Fail | Ab Fail pe jao aur sample chalao. Order 12 amount 100 fail ho to user ko error dikhao, paid dikhao mat. | focus: 1
step: 3. Show | Akhiri node Show pe boundary check karo. Fallback sirf un cheezon pe rakho jinka galat hona nuksan kam kare, jyada nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Paise ki failure ko success fallback se chhupana galat charge ya galat refund banata hai. Hisaab ya status check zor se bolo. Order 12 amount 100 fail ho to user ko error dikhao, paid dikhao mat. Amount 100 wala yeh concrete line hi Paisa error ko success mat chhupao padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Fallback sirf un cheezon pe rakho jinka galat hona nuksan kam kare, jyada nahi. Phir success sample dobara bolo: order 12, amount 100, naam Paisa error ko success mat chhupao. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Without a timeout one stuck thread eats the pool and new requests. | Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain.
line: Connect timeout and read timeout are different The total budget should account. | Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye.
line: You can retry a GET that only reads, because the second time. | GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta.
line: Retry a payment only when the server will not cut a second. | Payment retry tabhi karo jab server same key pe doosri charge na kaate.
line: Open means we will not send the call now, because recent calls. | Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain.
line: The benefit of a skip is that you do not wait for. | Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Timeout.** Hamesha wait mat karo ka matlab yeh hai. Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Retry.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. Safe walk mein order 12 aur amount 100 hai. Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai. Yahi Safe GET retry hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Circuit breaker.** Reviewer poochta hai ki Failures ke baad open ek request pe kya badalta hai. Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. Jawab sample se do, arrow wale diagram se nahi. Teen failures ke baad order 12 amount 100 ki call skip hoti hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Fallback.** Shabd aur asar alag karo. Shabd Degraded answer hai. Degraded ka matlab hai user ko kam data do, lekin yeh mat kaho ki sab theek hai. Order 12 ki suggestion list khali ho sakti hai jab service down ho, amount 100 wala paid flag nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Hamesha wait mat karo ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. Sample: Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai.

1. Inputs likho: order id 12 aur amount 100. Node Call yahi sample hai.
2. Rule lagao: Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain.
3. Sample ka result nikaalo: Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai.
4. Uske baad boundary likho: Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno.

**Edges:** Boundary: Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Budget likho ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye. Sample: Order 12 amount 100 ki call ka total budget likha hua hona chahiye, code mein magic number chhupa nahi.

1. Inputs likho: order id 12 aur amount 100. Node Connect yahi sample hai.
2. Rule lagao: Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye.
3. Sample ka result nikaalo: Order 12 amount 100 ki call ka total budget likha hua hona chahiye, code mein magic number chhupa nahi.
4. Uske baad boundary likho: Sirf connect timeout lagaoge to server se jud to jaoge lekin response ka wait infinite reh sakta hai.

**Edges:** Boundary: Sirf connect timeout lagaoge to server se jud to jaoge lekin response ka wait infinite reh sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Safe GET retry amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. Sample: Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai.

1. Inputs likho: order id 12 aur amount 100. Node Fail yahi sample hai.
2. Rule lagao: GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta.
3. Sample ka result nikaalo: Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai.
4. Uske baad boundary likho: Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge.

**Edges:** Boundary: Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Payment blind retry nahi ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Payment retry tabhi karo jab server same key pe doosri charge na kaate. Sample: Order 12 amount 100 ki pehli call timeout ho aur aap dubara bhejo, to 200 kat sakte hain.

1. Inputs likho: order id 12 aur amount 100. Node Pay yahi sample hai.
2. Rule lagao: Payment retry tabhi karo jab server same key pe doosri charge na kaate.
3. Sample ka result nikaalo: Order 12 amount 100 ki pehli call timeout ho aur aap dubara bhejo, to 200 kat sakte hain.
4. Uske baad boundary likho: Unknown result ko success maan kar retry chhod dena bhi galat hai. Status alag se poocho.

**Edges:** Boundary: Unknown result ko success maan kar retry chhod dena bhi galat hai. Status alag se poocho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Failures ke baad open ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. Sample: Teen failures ke baad order 12 amount 100 ki call skip hoti hai.

1. Inputs likho: order id 12 aur amount 100. Node Fail yahi sample hai.
2. Rule lagao: Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain.
3. Sample ka result nikaalo: Teen failures ke baad order 12 amount 100 ki call skip hoti hai.
4. Uske baad boundary likho: Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai.

**Edges:** Boundary: Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Agli call skip sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai. Sample: Order 12 open hone pe amount 100 ke liye network call nahi jaati.

1. Inputs likho: order id 12 aur amount 100. Node Open yahi sample hai.
2. Rule lagao: Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai.
3. Sample ka result nikaalo: Order 12 open hone pe amount 100 ke liye network call nahi jaati.
4. Uske baad boundary likho: Skip ko success mat dikhana. User ko pata chalna chahiye ki dependency available nahi hai.

**Edges:** Boundary: Skip ko success mat dikhana. User ko pata chalna chahiye ki dependency available nahi hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Resilience: timeout, retry, circuit breaker pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Swiggy ka koi private number mat likhna.

## Q&A

:::qa
Safe GET retry kya hai, ek aisi definition mein jo fresher dohra sake?
---
GET jo sirf padhe use retry kar sakte ho, kyunki doosri baar data dobara nahi banta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki read try 3 pe ok hoti hai aur amount 100 milta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Retry ke beech thoda wait rakho, warna aap hi dependency ko aur bimaar kar doge. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Payment blind retry nahi ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Payment retry tabhi karo jab server same key pe doosri charge na kaate. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki pehli call timeout ho aur aap dubara bhejo, to 200 kat sakte hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Unknown result ko success maan kar retry chhod dena bhi galat hai. Status alag se poocho. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Failures ke baad open ki boundary ignore kare to kaun sa bug ship hota hai?
---
Open ka matlab hai ab hum call nahi bhejenge, kyunki pichhli calls fail ho chuki hain. Is sawal ka sample order 12 aur amount 100 hai. Teen failures ke baad order 12 amount 100 ki call skip hoti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Count ko process restart pe bhool jana circuit ko band kar deta hai aur storm phir shuru ho jata hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agli call skip ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Skip ka fayda yeh hai ki aap dheeme timeout ka wait nahi karte. Failure jaldi milta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 open hone pe amount 100 ke liye network call nahi jaati. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Skip ko success mat dikhana. User ko pata chalna chahiye ki dependency available nahi hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Hamesha wait mat karo samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Bina timeout ke ek atka hua thread pool ko kha jata hai aur nayi requests bhi ruk jati hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke liye wait ka budget 300 milliseconds hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Bahut chhota timeout healthy service ko bhi fail dikha deta hai. Number ko measurement se chuno. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Budget likho ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Connect timeout aur read timeout alag hote hain. Total budget unka hisaab hona chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki call ka total budget likha hua hona chahiye, code mein magic number chhupa nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf connect timeout lagaoge to server se jud to jaoge lekin response ka wait infinite reh sakta hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

