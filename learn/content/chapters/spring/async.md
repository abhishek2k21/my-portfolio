---
title: "Async kaam"
slug: async
section: spring
description: "Async ko order 12 aur amount 100 se samjho, kyunki caller ko turant jawab milta hai aur dheema kaam worker pe hota hai."
tags: [async, executor, accepted]
---

## Introduction

Async kaam woh rule hai jo backend interview mein zor se bolna chahiye. Async ka matlab hai method caller ke thread se alag worker pe chale, aur caller ko turant control wapas mile. Ek tasveer jo madad karti hai: counter token de deta hai, receipt baad mein print hoti hai, line wahi nahi rukti. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Async ka idea, Pool, Result, Kya async na karein. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: bina shutdown ya bounded pool ke worker badhte rahenge aur process ya to atak jayega ya memory khatam karega. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Async ka idea

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: Async ka idea
subtitle: Jaise WhatsApp order 12 ki mail alag worker pe jaye dikhaye
nodes: Call | Queue | Return
captions: submit | worker later | caller free
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai. | focus: 1
step: 3. Return | Akhiri node Return pe boundary check karo. Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam. | focus: 2
:::

Rule ko ek baar chala kar seekho. Async annotation method ko worker pe bhejti hai. Caller return kar chuka hota hai jab kaam abhi chal raha ho. Execution chhoti hai: order 12, amount 100. Order 12 ki mail amount 100 worker pe jaati hai, aur caller ko turant 202 mil sakta hai. Uske baad Async ka idea woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Exception worker pe aaye to caller use apne try catch mein nahi dekhega jab tak future na ho. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Async ka idea kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Caller ko wapas

:::steps
title: Caller ko wapas
subtitle: Jaise WhatsApp aur Caller ko wapas
nodes: Call | Queue | Return
captions: submit | worker later | caller free
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai. | focus: 1
step: 3. Return | Akhiri node Return pe boundary check karo. Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam. | focus: 2
:::

Caller ko wapas ka matlab yeh hai. Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Caller ko wapas poora nahi hota.

### 1.2 Doosre thread pe kaam

:::steps
title: Doosre thread pe kaam
subtitle: Jaise WhatsApp aur Doosre thread pe kaam
nodes: Worker | Mail | Done
captions: pool thread | sends | later
pill: ok | focus
step: 1. Worker | Order 12 aur amount 100 is node Worker pe rakho. Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo. | focus: 0
step: 2. Mail | Ab Mail pe jao aur sample chalao. Order 12 ki mail amount 100 worker ke andar print karti hai, main thread usse pehle return kar sakta hai. | focus: 1
step: 3. Done | Akhiri node Done pe boundary check karo. Request scope wala bean worker pe nahi milega, kyunki woh scope caller thread se judi hoti hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki mail amount 100 worker ke andar print karti hai, main thread usse pehle return kar sakta hai. Is walk ka naam Doosre thread pe kaam hai. Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Request scope wala bean worker pe nahi milega, kyunki woh scope caller thread se judi hoti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Doosre thread pe kaam ko edge ke bina chhodna nahi chahiye.

## 2. Pool

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: Pool
subtitle: Jaise WhatsApp order 12 ek bounded worker use kare dikhaye
nodes: Size | Queue | Reject
captions: fixed workers | wait | or fail fast
pill: ok | focus
step: 1. Size | Order 12 aur amount 100 is node Size pe rakho. Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai. | focus: 1
step: 3. Reject | Akhiri node Reject pe boundary check karo. Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo. | focus: 2
:::

Ek hi order ki kahani rakho. Pool pehle se bane workers hain. Unbounded default har task pe naya thread bana sakta hai. Hisaab ya status check zor se bolo. Order 12 ki mail ek single worker pe amount 100 ke saath chalti hai aur shutdown ke baad program rukta hai. Amount 100 wala yeh concrete line hi Pool padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Pool full ho to naya task reject ya queue hota hai. Chup chaap infinite thread mat banao. Phir success sample dobara bolo: order 12, amount 100, naam Pool. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Bounded pool

:::steps
title: Bounded pool
subtitle: Jaise WhatsApp aur Bounded pool
nodes: Size | Queue | Reject
captions: fixed workers | wait | or fail fast
pill: ok | focus
step: 1. Size | Order 12 aur amount 100 is node Size pe rakho. Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. | focus: 0
step: 2. Queue | Ab Queue pe jao aur sample chalao. Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai. | focus: 1
step: 3. Reject | Akhiri node Reject pe boundary check karo. Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai. Yahi Bounded pool hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo. Amount 100 ko Bounded pool ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Naam wala pool

:::steps
title: Naam wala pool
subtitle: Jaise WhatsApp aur Naam wala pool
nodes: Name | Mail | Pay
captions: separate | slow ok | do not share
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke. | focus: 0
step: 2. Mail | Ab Mail pe jao aur sample chalao. Order 12 ki mail apne pool pe amount 100 ke saath jaati hai, payment ka pool alag rehta hai. | focus: 1
step: 3. Pay | Akhiri node Pay pe boundary check karo. Ek hi common pool pe mail aur payment rakhoge to dheemi mail payment ko late kar degi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki mail apne pool pe amount 100 ke saath jaati hai, payment ka pool alag rehta hai. Right side pe naam Naam wala pool likho. Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Ek hi common pool pe mail aur payment rakhoge to dheemi mail payment ko late kar degi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Naam wala pool samjha rahe ho.

Yeh program Naam wala pool ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java AsyncMailWait.java run
public class AsyncMailWait {
    public static void main(String[] args) throws Exception {
        // concept-model runs the mail task on one worker and waits so the program can finish
        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();
        java.util.concurrent.Future<Integer> future = pool.submit(() -> 100);
        int amount = future.get();
        pool.shutdown();
        System.out.println("order 12 mailed amount " + amount);
    }
}
```

**Expected output**

```output
order 12 mailed amount 100
```

## 3. Result

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: Result
subtitle: Jaise WhatsApp order 12 ko 202 mile dikhaye
nodes: Accept | 202 | Later
captions: queued | response | mail runs
pill: ok | focus
step: 1. Accept | Order 12 aur amount 100 is node Accept pe rakho. 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. | focus: 0
step: 2. 202 | Ab 202 pe jao aur sample chalao. Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 accept hote hi 202 milta hai, mail amount 100 baad mein jaati hai. Is walk ka naam Result hai. 202 ka matlab kaam accept ho gaya, complete nahi hua. Baad ki failure alag se batani padti hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. 202 ke baad failure chhup jaye to user sochta hai mail chali gayi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Result ko edge ke bina chhodna nahi chahiye.

### 3.1 202 accepted

:::steps
title: 202 accepted
subtitle: Jaise WhatsApp aur 202 accepted
nodes: Accept | 202 | Later
captions: queued | response | mail runs
pill: ok | focus
step: 1. Accept | Order 12 aur amount 100 is node Accept pe rakho. 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. | focus: 0
step: 2. 202 | Ab 202 pe jao aur sample chalao. Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga. | focus: 2
:::

Reviewer poochta hai ki 202 accepted ek request pe kya badalta hai. 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh 202 accepted ka happy path hai. Phir yeh break lagao: 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga. Dono check boli hui answer mein hone chahiye. Naam 202 accepted ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program 202 accepted ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java AsyncAccepted.java run
public class AsyncAccepted {
    public static void main(String[] args) {
        // concept-model returns 202 for order 12 while the slow mail job is not on this line
        boolean accepted = true;
        System.out.println(accepted ? "202 order 12" : "500 order 12");
    }
}
```

**Expected output**

```output
202 order 12
```

### 3.2 Baad mein failure

:::steps
title: Baad mein failure
subtitle: Jaise WhatsApp aur Baad mein failure
nodes: Worker | Error | Visible
captions: throws | not in http | need a place
pill: ok | focus
step: 1. Worker | Order 12 aur amount 100 is node Worker pe rakho. Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai. | focus: 0
step: 2. Error | Ab Error pe jao aur sample chalao. Order 12 amount 100 ki mail fail ho to 202 pehle hi ja chuka hota hai. Status kahin aur likho. | focus: 1
step: 3. Visible | Akhiri node Visible pe boundary check karo. Sirf log likh kar bhool jana user ko andha rakhata hai. Ek status row ya retry queue rakho. | focus: 2
:::

Rule ko ek baar chala kar seekho. Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 ki mail fail ho to 202 pehle hi ja chuka hota hai. Status kahin aur likho. Uske baad Baad mein failure woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Sirf log likh kar bhool jana user ko andha rakhata hai. Ek status row ya retry queue rakho. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Baad mein failure kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Kya async na karein

:::company
name: WhatsApp
url: https://www.whatsapp.com/
hi: WhatsApp ke ek seekhne wale scene mein a system like WhatsApp could accept work now and finish the slow part on a worker. Yeh WhatsApp ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Async kaam sirf padhai ka example hai.
en: In a public learning example, a system like WhatsApp could accept work now and finish the slow part on a worker. This is not a private number and not an internal design from WhatsApp.
:::

:::steps
title: Kya async na karein
subtitle: Jaise WhatsApp order 12 ka payment sync rahe dikhaye
nodes: User | Wait | Result
captions: on screen | need answer | paid or not
pill: ok | focus
step: 1. User | Order 12 aur amount 100 is node User pe rakho. User jis result ka wait kar raha hai woh sync rehna chahiye, taaki screen sach bole. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 amount 100 ki payment ka jawab abhi chahiye, 202 se kaam nahi chalega. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Timeout phir bhi lagao. Sync ka matlab hamesha ke liye wait karna nahi hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki payment amount 100 ka result abhi chahiye. Mail baad mein ho sakti hai. Right side pe naam Kya async na karein likho. Jo jawab user abhi screen pe dekh raha hai, use async mat banao. Jo baad mein ho sakta hai, use banao. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Async payment pe user ko success dikh jata hai aur paisa baad mein fail hota hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Kya async na karein samjha rahe ho.

### 4.1 Payment jo user dekh raha hai

:::steps
title: Payment jo user dekh raha hai
subtitle: Jaise WhatsApp aur Payment jo user dekh raha hai
nodes: User | Wait | Result
captions: on screen | need answer | paid or not
pill: ok | focus
step: 1. User | Order 12 aur amount 100 is node User pe rakho. User jis result ka wait kar raha hai woh sync rehna chahiye, taaki screen sach bole. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 amount 100 ki payment ka jawab abhi chahiye, 202 se kaam nahi chalega. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Timeout phir bhi lagao. Sync ka matlab hamesha ke liye wait karna nahi hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Payment jo user dekh raha hai hai. User jis result ka wait kar raha hai woh sync rehna chahiye, taaki screen sach bole. Order 12 amount 100 ki payment ka jawab abhi chahiye, 202 se kaam nahi chalega. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Timeout phir bhi lagao. Sync ka matlab hamesha ke liye wait karna nahi hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Payment jo user dekh raha hai ko handle karna hai.

### 4.2 Mail jo wait kar sakti hai

:::steps
title: Mail jo wait kar sakti hai
subtitle: Jaise WhatsApp aur Mail jo wait kar sakti hai
nodes: Mail | Later | Ok
captions: not on screen | worker | 202 fine
pill: ok | focus
step: 1. Mail | Order 12 aur amount 100 is node Mail pe rakho. Mail, receipt copy, ya analytics baad mein ho sakte hain. User ka next click unpe rukta nahi. | focus: 0
step: 2. Later | Ab Later pe jao aur sample chalao. Order 12 amount 100 confirm hone ke baad mail async chal sakti hai. | focus: 1
step: 3. Ok | Akhiri node Ok pe boundary check karo. Mail ko itna late mat karo ki user do baar order kar de. Status dikhana phir bhi zaroori hai. | focus: 2
:::

Ek hi order ki kahani rakho. Mail, receipt copy, ya analytics baad mein ho sakte hain. User ka next click unpe rukta nahi. Hisaab ya status check zor se bolo. Order 12 amount 100 confirm hone ke baad mail async chal sakti hai. Amount 100 wala yeh concrete line hi Mail jo wait kar sakti hai padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Mail ko itna late mat karo ki user do baar order kar de. Status dikhana phir bhi zaroori hai. Phir success sample dobara bolo: order 12, amount 100, naam Mail jo wait kar sakti hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Giving control back to the caller is the point of async The. | Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta.
line: The work happens on another thread Shared mutable data is not safe. | Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo.
line: A bounded pool means the worker count is fixed Extra work waits. | Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai.
line: A named pool gives different work its own workers, so a crowd. | Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke.
line: 202 tells the client the request is queued It is not a. | 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai.
line: A later failure does not enter the HTTP response, because the response. | Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Async ka idea.** Caller ko wapas ka matlab yeh hai. Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Pool.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai. Yahi Bounded pool hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Result.** Reviewer poochta hai ki 202 accepted ek request pe kya badalta hai. 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Kya async na karein.** Shabd aur asar alag karo. Shabd Payment jo user dekh raha hai hai. User jis result ka wait kar raha hai woh sync rehna chahiye, taaki screen sach bole. Order 12 amount 100 ki payment ka jawab abhi chahiye, 202 se kaam nahi chalega. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Caller ko wapas ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. Sample: Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai.

1. Inputs likho: order id 12 aur amount 100. Node Call yahi sample hai.
2. Rule lagao: Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta.
3. Sample ka result nikaalo: Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai.
4. Uske baad boundary likho: Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam.

**Edges:** Boundary: Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Doosre thread pe kaam ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo. Sample: Order 12 ki mail amount 100 worker ke andar print karti hai, main thread usse pehle return kar sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Worker yahi sample hai.
2. Rule lagao: Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo.
3. Sample ka result nikaalo: Order 12 ki mail amount 100 worker ke andar print karti hai, main thread usse pehle return kar sakta hai.
4. Uske baad boundary likho: Request scope wala bean worker pe nahi milega, kyunki woh scope caller thread se judi hoti hai.

**Edges:** Boundary: Request scope wala bean worker pe nahi milega, kyunki woh scope caller thread se judi hoti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Bounded pool amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. Sample: Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai.

1. Inputs likho: order id 12 aur amount 100. Node Size yahi sample hai.
2. Rule lagao: Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai.
3. Sample ka result nikaalo: Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai.
4. Uske baad boundary likho: Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo.

**Edges:** Boundary: Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Naam wala pool ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke. Sample: Order 12 ki mail apne pool pe amount 100 ke saath jaati hai, payment ka pool alag rehta hai.

1. Inputs likho: order id 12 aur amount 100. Node Name yahi sample hai.
2. Rule lagao: Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke.
3. Sample ka result nikaalo: Order 12 ki mail apne pool pe amount 100 ke saath jaati hai, payment ka pool alag rehta hai.
4. Uske baad boundary likho: Ek hi common pool pe mail aur payment rakhoge to dheemi mail payment ko late kar degi.

**Edges:** Boundary: Ek hi common pool pe mail aur payment rakhoge to dheemi mail payment ko late kar degi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. 202 accepted ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. Sample: Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho.

1. Inputs likho: order id 12 aur amount 100. Node Accept yahi sample hai.
2. Rule lagao: 202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai.
3. Sample ka result nikaalo: Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho.
4. Uske baad boundary likho: 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga.

**Edges:** Boundary: 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Baad mein failure sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai. Sample: Order 12 amount 100 ki mail fail ho to 202 pehle hi ja chuka hota hai. Status kahin aur likho.

1. Inputs likho: order id 12 aur amount 100. Node Worker yahi sample hai.
2. Rule lagao: Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai.
3. Sample ka result nikaalo: Order 12 amount 100 ki mail fail ho to 202 pehle hi ja chuka hota hai. Status kahin aur likho.
4. Uske baad boundary likho: Sirf log likh kar bhool jana user ko andha rakhata hai. Ek status row ya retry queue rakho.

**Edges:** Boundary: Sirf log likh kar bhool jana user ko andha rakhata hai. Ek status row ya retry queue rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Async kaam pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur WhatsApp ka koi private number mat likhna.

## Q&A

:::qa
Bounded pool kya hai, ek aisi definition mein jo fresher dohra sake?
---
Bounded pool ka matlab hai workers ki ginti fixed hai. Usse zyada kaam queue mein ya reject hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai, doosra task usi worker ke free hone ka wait karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Queue unlimited ho to memory phir bhi khatam ho sakti hai. Queue ka size bhi cap karo. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Naam wala pool ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Naam wala pool alag kaam ko alag workers deta hai, taaki mail ki bheed payment ko na roke. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki mail apne pool pe amount 100 ke saath jaati hai, payment ka pool alag rehta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek hi common pool pe mail aur payment rakhoge to dheemi mail payment ko late kar degi. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team 202 accepted ki boundary ignore kare to kaun sa bug ship hota hai?
---
202 client ko yeh kehta hai ki request queue mein hai. Yeh 200 complete nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke liye 202 tab aata hai jab mail baad mein bhejni ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. 201 aur 202 ko mix mat karo. 201 resource ban gaya. 202 kaam baad mein hoga. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Baad mein failure ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Baad ki failure HTTP response mein nahi aati kyunki response ja chuka hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki mail fail ho to 202 pehle hi ja chuka hota hai. Status kahin aur likho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf log likh kar bhool jana user ko andha rakhata hai. Ek status row ya retry queue rakho. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Caller ko wapas samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Caller ko wapas control dena hi async ka maksad hai. Woh worker ke khatam hone ka wait nahi karta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki request mail ke khatam hone se pehle return ho sakti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar caller phir bhi future.get kare, to woh sync ban jata hai aur async ka fayda khatam. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Doosre thread pe kaam ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Kaam doosre thread pe hota hai. Shared mutable data us thread tak safe nahi hai jab tak aap use protect na karo. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki mail amount 100 worker ke andar print karti hai, main thread usse pehle return kar sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Request scope wala bean worker pe nahi milega, kyunki woh scope caller thread se judi hoti hai. WhatsApp ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like WhatsApp could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

