---
title: "Services ke beech sync aur async"
slug: service-calls
section: spring
description: "Services ke beech sync aur async ko order 12 aur amount 100 se samjho, kyunki payment ka wait aur mail ka event alag faisle hain."
tags: [sync, async, events]
---

## Introduction

Services ke beech sync aur async woh rule hai jo backend interview mein zor se bolna chahiye. Sync call ka matlab hai caller jawab ka wait karta hai. Async event ka matlab hai message baad mein process hota hai aur caller pehle return kar chuka hota hai. Ek tasveer jo madad karti hai: payment counter pe khade ho to receipt ka wait karte ho. Ghar pahunchne ke baad coupon baad mein aa sakta hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Sync call, Sync kab sahi hai, Async event, Kaise chunein. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: event do baar aa sakta hai. Consumer ko same order 12 do baar process karke do mail nahi bhejni chahiye. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Sync call

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Sync call
subtitle: Jaise Flipkart order 12 payment ka wait kare dikhaye
nodes: Call | Wait | Answer
captions: payment | blocks | 100
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de. | focus: 1
step: 3. Answer | Akhiri node Answer pe boundary check karo. Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Sync call tab tak return nahi karti jab tak doosri service jawab na de de. Execution chhoti hai: order 12, amount 100. Order 12 payment 100 ka wait karta hai, phir hi confirm hota hai. Uske baad Sync call woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Sync chain lambi ho to ek dheemi service sabko dheema kar deti hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Sync call kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Caller wait karta hai

:::steps
title: Caller wait karta hai
subtitle: Jaise Flipkart aur Caller wait karta hai
nodes: Call | Wait | Answer
captions: payment | blocks | 100
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de. | focus: 1
step: 3. Answer | Akhiri node Answer pe boundary check karo. Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai. | focus: 2
:::

Caller wait karta hai ka matlab yeh hai. Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Caller wait karta hai poora nahi hota.

Yeh program Caller wait karta hai ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java SyncWaitPay.java run
public class SyncWaitPay {
    public static void main(String[] args) {
        // concept-model waits for payment 100 before it confirms order 12
        int payment = 100;
        boolean waited = true;
        System.out.println("sync order 12 paid " + payment + " waited " + waited);
    }
}
```

**Expected output**

```output
sync order 12 paid 100 waited true
```

### 1.2 User spinner pe hai

:::steps
title: User spinner pe hai
subtitle: Jaise Flipkart aur User spinner pe hai
nodes: Screen | Wait | Truth
captions: spinner | payment | then show
pill: ok | focus
step: 1. Screen | Order 12 aur amount 100 is node Screen pe rakho. Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi. | focus: 0
step: 2. Wait | Ab Wait pe jao aur sample chalao. Order 12 amount 100 ka spinner tab rukta hai jab payment ka sach aa jaye. | focus: 1
step: 3. Truth | Akhiri node Truth pe boundary check karo. Spinner ke peeche 202 dekar paid dikha doge to jhoot ho jayega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ka spinner tab rukta hai jab payment ka sach aa jaye. Is walk ka naam User spinner pe hai hai. Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Spinner ke peeche 202 dekar paid dikha doge to jhoot ho jayega. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. User spinner pe hai ko edge ke bina chhodna nahi chahiye.

## 2. Sync kab sahi hai

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Sync kab sahi hai
subtitle: Jaise Flipkart order 12 bina payment confirm na ho dikhaye
nodes: Pay | Then | Confirm
captions: 100 | answer | order 12
pill: ok | focus
step: 1. Pay | Order 12 aur amount 100 is node Pay pe rakho. Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. | focus: 0
step: 2. Then | Ab Then pe jao aur sample chalao. Order 12 amount 100 ke bina confirm nahi hota. | focus: 1
step: 3. Confirm | Akhiri node Confirm pe boundary check karo. Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai. | focus: 2
:::

Ek hi order ki kahani rakho. Sync tab sahi hai jab agla faisla us jawab pe depend karta ho. Hisaab ya status check zor se bolo. Order 12 tabhi confirm hota hai jab amount 100 pay ho chuka ho. Amount 100 wala yeh concrete line hi Sync kab sahi hai padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Jo faisla baad mein badal sake, use sync rakhne ki zaroorat nahi. Phir success sample dobara bolo: order 12, amount 100, naam Sync kab sahi hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Payment se pehle confirm nahi

:::steps
title: Payment se pehle confirm nahi
subtitle: Jaise Flipkart aur Payment se pehle confirm nahi
nodes: Pay | Then | Confirm
captions: 100 | answer | order 12
pill: ok | focus
step: 1. Pay | Order 12 aur amount 100 is node Pay pe rakho. Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. | focus: 0
step: 2. Then | Ab Then pe jao aur sample chalao. Order 12 amount 100 ke bina confirm nahi hota. | focus: 1
step: 3. Confirm | Akhiri node Confirm pe boundary check karo. Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ke bina confirm nahi hota. Yahi Payment se pehle confirm nahi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai. Amount 100 ko Payment se pehle confirm nahi ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Payment se pehle confirm nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Amount abhi pata hona chahiye

:::steps
title: Amount abhi pata hona chahiye
subtitle: Jaise Flipkart aur Amount abhi pata hona chahiye
nodes: Need | 100 | Branch
captions: decide | known | ship or not
pill: ok | focus
step: 1. Need | Order 12 aur amount 100 is node Need pe rakho. Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi. | focus: 0
step: 2. 100 | Ab 100 pe jao aur sample chalao. Amount 100 pata chale tab order 12 ship branch pe jata hai, warna nahi. | focus: 1
step: 3. Branch | Akhiri node Branch pe boundary check karo. Default amount laga kar aage badhna galat stock aur galat bill dono banata hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Amount 100 pata chale tab order 12 ship branch pe jata hai, warna nahi. Right side pe naam Amount abhi pata hona chahiye likho. Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Default amount laga kar aage badhna galat stock aur galat bill dono banata hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Amount abhi pata hona chahiye samjha rahe ho.

## 3. Async event

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Async event
subtitle: Jaise Flipkart order 12 ka event baad mein mail kare dikhaye
nodes: Commit | Event | 202
captions: row saved | OrderPlaced | accepted
pill: ok | focus
step: 1. Commit | Order 12 aur amount 100 is node Commit pe rakho. Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. | focus: 0
step: 2. Event | Ab Event pe jao aur sample chalao. Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. 202 | Akhiri node 202 pe boundary check karo. Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 place hone pe OrderPlaced event jata hai aur response 202 ho sakta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Async event hai. Event ek message hai jo kehta hai kuch ho chuka. Consumer use baad mein padhta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Event ko database commit se pehle bhejoge to consumer aisi row padhega jo rollback ho chuki hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Async event ko edge ke bina chhodna nahi chahiye.

### 3.1 OrderPlaced

:::steps
title: OrderPlaced
subtitle: Jaise Flipkart aur OrderPlaced
nodes: Commit | Event | 202
captions: row saved | OrderPlaced | accepted
pill: ok | focus
step: 1. Commit | Order 12 aur amount 100 is node Commit pe rakho. Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. | focus: 0
step: 2. Event | Ab Event pe jao aur sample chalao. Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. 202 | Akhiri node 202 pe boundary check karo. Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe. | focus: 2
:::

Reviewer poochta hai ki OrderPlaced ek request pe kya badalta hai. Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. Jawab sample se do, arrow wale diagram se nahi. Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh OrderPlaced ka happy path hai. Phir yeh break lagao: Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe. Dono check boli hui answer mein hone chahiye.

Yeh program OrderPlaced ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java EventAccepted.java run
public class EventAccepted {
    public static void main(String[] args) {
        // concept-model accepts the request and names the later event for order 12
        String event = "OrderPlaced";
        int id = 12;
        System.out.println("202 " + event + " id " + id);
    }
}
```

**Expected output**

```output
202 OrderPlaced id 12
```

### 3.2 Mailer baad mein

:::steps
title: Mailer baad mein
subtitle: Jaise Flipkart aur Mailer baad mein
nodes: Event | Mailer | User
captions: queued | reads | mail after
pill: ok | focus
step: 1. Event | Order 12 aur amount 100 is node Event pe rakho. Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi. | focus: 0
step: 2. Mailer | Ab Mailer pe jao aur sample chalao. Order 12 amount 100 confirm hone ke baad mail jaati hai, response se pehle nahi. | focus: 1
step: 3. User | Akhiri node User pe boundary check karo. Mailer down ho to event queue mein rehna chahiye, response ko fail mat karo. | focus: 2
:::

Rule ko ek baar chala kar seekho. Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 confirm hone ke baad mail jaati hai, response se pehle nahi. Uske baad Mailer baad mein woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Mailer down ho to event queue mein rehna chahiye, response ko fail mat karo. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Mailer baad mein kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Kaise chunein

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could wait for payment when the user is watching and use an event when they are not. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Services ke beech sync aur async sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could wait for payment when the user is watching and use an event when they are not. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Kaise chunein
subtitle: Jaise Flipkart order 12 ke liye sawal poocho dikhaye
nodes: Need now | Sync | Later
captions: decision | wait | event
pill: ok | focus
step: 1. Need now | Order 12 aur amount 100 is node Need now pe rakho. Ek sawal poochne se design clear hota hai. Jo abhi chahiye sync, jo baad mein ho sake event. | focus: 0
step: 2. Sync | Ab Sync pe jao aur sample chalao. Order 12 amount 100 abhi chahiye, isliye payment sync hai. Mail baad mein chal sakti hai. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. Dono ko sync rakhne se system simple dikhta hai lekin ek dheemi mail payment ko rok deti hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki payment sync hai kyunki amount 100 ke bina confirm galat hai. Mail event hai. Right side pe naam Kaise chunein likho. Sawal yeh hai: kya agla faisla is jawab ke bina galat ho jayega? Haan ho to sync. Nahi ho to event. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Duplicate event aayega. Consumer ko same kaam do baar karne se nuksan nahi hona chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Kaise chunein samjha rahe ho.

### 4.1 Ek sawal

:::steps
title: Ek sawal
subtitle: Jaise Flipkart aur Ek sawal
nodes: Need now | Sync | Later
captions: decision | wait | event
pill: ok | focus
step: 1. Need now | Order 12 aur amount 100 is node Need now pe rakho. Ek sawal poochne se design clear hota hai. Jo abhi chahiye sync, jo baad mein ho sake event. | focus: 0
step: 2. Sync | Ab Sync pe jao aur sample chalao. Order 12 amount 100 abhi chahiye, isliye payment sync hai. Mail baad mein chal sakti hai. | focus: 1
step: 3. Later | Akhiri node Later pe boundary check karo. Dono ko sync rakhne se system simple dikhta hai lekin ek dheemi mail payment ko rok deti hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd Ek sawal hai. Ek sawal poochne se design clear hota hai. Jo abhi chahiye sync, jo baad mein ho sake event. Order 12 amount 100 abhi chahiye, isliye payment sync hai. Mail baad mein chal sakti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Dono ko sync rakhne se system simple dikhta hai lekin ek dheemi mail payment ko rok deti hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Ek sawal ko handle karna hai.

### 4.2 Do baar delivery

:::steps
title: Do baar delivery
subtitle: Jaise Flipkart aur Do baar delivery
nodes: Once | Again | Same
captions: event | retry | one effect
pill: ok | focus
step: 1. Once | Order 12 aur amount 100 is node Once pe rakho. Duplicate delivery ka matlab hai wahi event do baar aa jaye. Consumer ko idempotent hona chahiye. | focus: 0
step: 2. Again | Ab Again pe jao aur sample chalao. Order 12 amount 100 ka OrderPlaced do baar aaye to mail ek hi jaani chahiye. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Sirf memory mein dekh kar duplicate hatana restart pe bhool jata hai. Id ko store karo. | focus: 2
:::

Ek hi order ki kahani rakho. Duplicate delivery ka matlab hai wahi event do baar aa jaye. Consumer ko idempotent hona chahiye. Hisaab ya status check zor se bolo. Order 12 amount 100 ka OrderPlaced do baar aaye to mail ek hi jaani chahiye. Amount 100 wala yeh concrete line hi Do baar delivery padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Sirf memory mein dekh kar duplicate hatana restart pe bhool jata hai. Id ko store karo. Phir success sample dobara bolo: order 12, amount 100, naam Do baar delivery. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Waiting means the caller thread does not move on until the response. | Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye.
line: The spinner turns because the user is waiting for the answer the. | Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi.
line: Payment comes before confirm because an order without money is not true. | Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai.
line: The next branch is chosen only when the amount is known A. | Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi.
line: The event name should be past tense, because it reports work that. | Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam.
line: The mailer is a consumer It reads the event and sends mail,. | Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Sync call.** Caller wait karta hai ka matlab yeh hai. Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Sync kab sahi hai.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ke bina confirm nahi hota. Yahi Payment se pehle confirm nahi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Async event.** Reviewer poochta hai ki OrderPlaced ek request pe kya badalta hai. Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. Jawab sample se do, arrow wale diagram se nahi. Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Kaise chunein.** Shabd aur asar alag karo. Shabd Ek sawal hai. Ek sawal poochne se design clear hota hai. Jo abhi chahiye sync, jo baad mein ho sake event. Order 12 amount 100 abhi chahiye, isliye payment sync hai. Mail baad mein chal sakti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Caller wait karta hai ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. Sample: Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de.

1. Inputs likho: order id 12 aur amount 100. Node Call yahi sample hai.
2. Rule lagao: Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye.
3. Sample ka result nikaalo: Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de.
4. Uske baad boundary likho: Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai.

**Edges:** Boundary: Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer User spinner pe hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi. Sample: Order 12 amount 100 ka spinner tab rukta hai jab payment ka sach aa jaye.

1. Inputs likho: order id 12 aur amount 100. Node Screen yahi sample hai.
2. Rule lagao: Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi.
3. Sample ka result nikaalo: Order 12 amount 100 ka spinner tab rukta hai jab payment ka sach aa jaye.
4. Uske baad boundary likho: Spinner ke peeche 202 dekar paid dikha doge to jhoot ho jayega.

**Edges:** Boundary: Spinner ke peeche 202 dekar paid dikha doge to jhoot ho jayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Payment se pehle confirm nahi amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. Sample: Order 12 amount 100 ke bina confirm nahi hota.

1. Inputs likho: order id 12 aur amount 100. Node Pay yahi sample hai.
2. Rule lagao: Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai.
3. Sample ka result nikaalo: Order 12 amount 100 ke bina confirm nahi hota.
4. Uske baad boundary likho: Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai.

**Edges:** Boundary: Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Amount abhi pata hona chahiye ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi. Sample: Amount 100 pata chale tab order 12 ship branch pe jata hai, warna nahi.

1. Inputs likho: order id 12 aur amount 100. Node Need yahi sample hai.
2. Rule lagao: Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi.
3. Sample ka result nikaalo: Amount 100 pata chale tab order 12 ship branch pe jata hai, warna nahi.
4. Uske baad boundary likho: Default amount laga kar aage badhna galat stock aur galat bill dono banata hai.

**Edges:** Boundary: Default amount laga kar aage badhna galat stock aur galat bill dono banata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. OrderPlaced ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. Sample: Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Commit yahi sample hai.
2. Rule lagao: Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam.
3. Sample ka result nikaalo: Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe.

**Edges:** Boundary: Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Mailer baad mein sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi. Sample: Order 12 amount 100 confirm hone ke baad mail jaati hai, response se pehle nahi.

1. Inputs likho: order id 12 aur amount 100. Node Event yahi sample hai.
2. Rule lagao: Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi.
3. Sample ka result nikaalo: Order 12 amount 100 confirm hone ke baad mail jaati hai, response se pehle nahi.
4. Uske baad boundary likho: Mailer down ho to event queue mein rehna chahiye, response ko fail mat karo.

**Edges:** Boundary: Mailer down ho to event queue mein rehna chahiye, response ko fail mat karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Services ke beech sync aur async pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Flipkart ka koi private number mat likhna.

## Q&A

:::qa
Payment se pehle confirm nahi kya hai, ek aisi definition mein jo fresher dohra sake?
---
Confirm se pehle payment isliye chahiye kyunki bina paise ke order sach nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke bina confirm nahi hota. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Payment pending ko confirm dikhana baad mein cancel ki bheed banata hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Amount abhi pata hona chahiye ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Agla branch tabhi chunta hai jab amount pata ho. Andaza kafi nahi. Is sawal ka sample order 12 aur amount 100 hai. Amount 100 pata chale tab order 12 ship branch pe jata hai, warna nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Default amount laga kar aage badhna galat stock aur galat bill dono banata hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team OrderPlaced ki boundary ignore kare to kaun sa bug ship hota hai?
---
Event ka naam past tense hona chahiye, kyunki yeh bata raha hai ho chuka kaam. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke commit ke baad OrderPlaced id 12 ke saath jaata hai aur caller ko 202 milta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Event mein poora order object mat daalo agar amount 100 baad mein badal sakta hai. Id bhejo aur consumer current row padhe. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Mailer baad mein ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Mailer consumer hai. Woh event padh kar mail bhejta hai, user ke request thread pe nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 confirm hone ke baad mail jaati hai, response se pehle nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Mailer down ho to event queue mein rehna chahiye, response ko fail mat karo. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Caller wait karta hai samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Wait ka matlab hai caller ka thread tab tak aage nahi badhta jab tak response na aaye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 sync payment pe paid 100 tabhi likhta hai jab payment jawab de de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Wait ko timeout do. Bina timeout ke caller hamesha ke liye ruk sakta hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
User spinner pe hai ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Spinner isliye ghoomta hai kyunki user usi jawab ka wait kar raha hai jo sync call laayegi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ka spinner tab rukta hai jab payment ka sach aa jaye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Spinner ke peeche 202 dekar paid dikha doge to jhoot ho jayega. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

