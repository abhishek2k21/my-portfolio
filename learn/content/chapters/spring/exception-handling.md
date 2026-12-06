---
title: "Exception handling"
slug: exception-handling
section: spring
description: "API exception handling ko order 12 aur amount 100 se samjho, kyunki har failure ko stable status aur body milni chahiye."
tags: [exceptions, controller-advice, error-body]
---

## Introduction

Exception handling woh rule hai jo backend interview mein zor se bolna chahiye. Exception handling ka matlab hai method ke andar ke failure ko ek jagah pakad kar client ke liye status aur chhoti body banana. Ek tasveer jo madad karti hai: gari na mile to counter seedha yeh nahi kehta ki engine ka drawing dikhao, woh kehta hai cab nahi mili. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Request ke andar exception, Status mapping, Error body, Unexpected 500. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: unexpected bug 500 hona chahiye aur log mein detail, response mein SQL nahi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Request ke andar exception

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Request ke andar exception
subtitle: Jaise Ola order 12 ki miss advice tak jaye dikhaye
nodes: Find | Miss | Throw
captions: lookup 12 | no row | exception
pill: ok | focus
step: 1. Find | Order 12 aur amount 100 is node Find pe rakho. Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. | focus: 0
step: 2. Miss | Ab Miss pe jao aur sample chalao. Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota. | focus: 1
step: 3. Throw | Akhiri node Throw pe boundary check karo. Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Controller exception phenk sakta hai. Advice, ek alag class, use pakad kar response banati hai. Execution chhoti hai: order 12, amount 100. Order 12 missing ho to method exception phenkti hai aur advice 404 banati hai, amount 100 yahan aata hi nahi. Uske baad Request ke andar exception woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Har method mein alag try catch se body copy ho jati hai aur ek jagah format badalna mushkil ho jata hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Request ke andar exception kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Controller throw karta hai

:::steps
title: Controller throw karta hai
subtitle: Jaise Ola aur Controller throw karta hai
nodes: Find | Miss | Throw
captions: lookup 12 | no row | exception
pill: ok | focus
step: 1. Find | Order 12 aur amount 100 is node Find pe rakho. Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. | focus: 0
step: 2. Miss | Ab Miss pe jao aur sample chalao. Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota. | focus: 1
step: 3. Throw | Akhiri node Throw pe boundary check karo. Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega. | focus: 2
:::

Controller throw karta hai ka matlab yeh hai. Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Controller throw karta hai poora nahi hota.

### 1.2 Advice pakadti hai

:::steps
title: Advice pakadti hai
subtitle: Jaise Ola aur Advice pakadti hai
nodes: Throw | Advice | Body
captions: domain error | one handler | status
pill: ok | focus
step: 1. Throw | Order 12 aur amount 100 is node Throw pe rakho. Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai. | focus: 0
step: 2. Advice | Ab Advice pe jao aur sample chalao. Order 12 ki missing exception advice tak jaati hai aur response 404 ORDER_MISSING hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Body | Akhiri node Body pe boundary check karo. Advice mein Exception ko sabse upar pakad loge to specific 404 wala handler kabhi nahi chalega. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki missing exception advice tak jaati hai aur response 404 ORDER_MISSING hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Advice pakadti hai hai. Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Advice mein Exception ko sabse upar pakad loge to specific 404 wala handler kabhi nahi chalega. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Advice pakadti hai ko edge ke bina chhodna nahi chahiye.

## 2. Status mapping

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Status mapping
subtitle: Jaise Ola order 12 missing 404 ban jaye dikhaye
nodes: Id | Miss | 404
captions: 12 | no row | not found
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. | focus: 0
step: 2. Miss | Ab Miss pe jao aur sample chalao. Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata. | focus: 1
step: 3. 404 | Akhiri node 404 pe boundary check karo. 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Mapping yeh table hai ki kaun si exception kaun sa status banegi. Not found 404 hai, bad input 400 hai. Hisaab ya status check zor se bolo. Order 12 missing pe 404 aata hai. Amount 100 rule tootne pe 400 aata hai. Amount 100 wala yeh concrete line hi Status mapping padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Dono ko 500 kar doge to client retry karega ya user ko galat message dikhayega. Phir success sample dobara bolo: order 12, amount 100, naam Status mapping. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Not found se 404

:::steps
title: Not found se 404
subtitle: Jaise Ola aur Not found se 404
nodes: Id | Miss | 404
captions: 12 | no row | not found
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. | focus: 0
step: 2. Miss | Ab Miss pe jao aur sample chalao. Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata. | focus: 1
step: 3. 404 | Akhiri node 404 pe boundary check karo. 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata. Yahi Not found se 404 hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi. Amount 100 ko Not found se 404 ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Not found se 404 ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java MissingOrderStatus.java run
public class MissingOrderStatus {
    public static void main(String[] args) {
        // concept-model maps a missing order 12 to status 404
        int id = 12;
        boolean found = false;
        if (!found) {
            System.out.println("404 ORDER_MISSING id " + id);
        } else {
            System.out.println("200 amount 100");
        }
    }
}
```

**Expected output**

```output
404 ORDER_MISSING id 12
```

### 2.2 Bad input se 400

:::steps
title: Bad input se 400
subtitle: Jaise Ola aur Bad input se 400
nodes: Body | Rule | 400
captions: amount bad | rejected | client fix
pill: ok | focus
step: 1. Body | Order 12 aur amount 100 is node Body pe rakho. 400 tab hai jab client apni body theek karke dobara bhej sakta hai. | focus: 0
step: 2. Rule | Ab Rule pe jao aur sample chalao. Amount 100 limit se bahar ho to 400 aata hai, order 12 save nahi hota. | focus: 1
step: 3. 400 | Akhiri node 400 pe boundary check karo. 400 pe server ko retry se koi fayda nahi, kyunki wahi body phir fail hogi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Amount 100 limit se bahar ho to 400 aata hai, order 12 save nahi hota. Right side pe naam Bad input se 400 likho. 400 tab hai jab client apni body theek karke dobara bhej sakta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. 400 pe server ko retry se koi fayda nahi, kyunki wahi body phir fail hogi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Bad input se 400 samjha rahe ho.

## 3. Error body

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Error body
subtitle: Jaise Ola order 12 ki error body chhoti ho dikhaye
nodes: Code | Message | Id
captions: LIMIT | short text | 12
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. | focus: 0
step: 2. Message | Ab Message pe jao aur sample chalao. Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake. | focus: 1
step: 3. Id | Akhiri node Id pe boundary check karo. Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 limit pe fail ho to body code LIMIT aur amount 100 dikhati hai. Is walk ka naam Error body hai. Error body mein stable code aur short message hota hai. Stack trace, SQL, aur password nahi hote. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Har exception ka alag shape ho to client ek parser nahi likh pata. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Error body ko edge ke bina chhodna nahi chahiye.

### 3.1 Code aur message

:::steps
title: Code aur message
subtitle: Jaise Ola aur Code aur message
nodes: Code | Message | Id
captions: LIMIT | short text | 12
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. | focus: 0
step: 2. Message | Ab Message pe jao aur sample chalao. Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake. | focus: 1
step: 3. Id | Akhiri node Id pe boundary check karo. Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do. | focus: 2
:::

Reviewer poochta hai ki Code aur message ek request pe kya badalta hai. Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Code aur message ka happy path hai. Phir yeh break lagao: Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do. Dono check boli hui answer mein hone chahiye. Naam Code aur message ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 SQL leak nahi

:::steps
title: SQL leak nahi
subtitle: Jaise Ola aur SQL leak nahi
nodes: Log | Client | Safe
captions: full detail | small body | no query
pill: ok | focus
step: 1. Log | Order 12 aur amount 100 is node Log pe rakho. Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo. | focus: 0
step: 2. Client | Ab Client pe jao aur sample chalao. Order 12 amount 100 fail hone pe client ko code LIMIT dikhe, poori SQL line nahi. | focus: 1
step: 3. Safe | Akhiri node Safe pe boundary check karo. Exception ka message seedha response mein daalna aksar leak hai, kyunki driver SQL wahi message mein daalta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 fail hone pe client ko code LIMIT dikhe, poori SQL line nahi. Uske baad SQL leak nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Exception ka message seedha response mein daalna aksar leak hai, kyunki driver SQL wahi message mein daalta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe SQL leak nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program SQL leak nahi ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java ErrorJsonBody.java run
public class ErrorJsonBody {
    public static void main(String[] args) {
        // concept-model builds a small error body and does not include a stack trace
        String code = "LIMIT";
        int amount = 100;
        System.out.println("code " + code + " amount " + amount + " order 12");
    }
}
```

**Expected output**

```output
code LIMIT amount 100 order 12
```

## 4. Unexpected 500

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could map a missing order to a stable error body. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Exception handling sirf padhai ka example hai.
en: In a public learning example, a system like Ola could map a missing order to a stable error body. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Unexpected 500
subtitle: Jaise Ola order 12 ka bug 500 ban jaye dikhaye
nodes: Bug | Catch | 500
captions: unplanned | advice | server error
pill: ok | focus
step: 1. Bug | Order 12 aur amount 100 is node Bug pe rakho. 500 ka matlab server apna wada poora nahi kar paya. Yeh client ki body ki galti nahi hai. | focus: 0
step: 2. Catch | Ab Catch pe jao aur sample chalao. Order 12 amount 100 process karte waqt unexpected exception 500 ban jati hai. | focus: 1
step: 3. 500 | Akhiri node 500 pe boundary check karo. 500 pe client ko turant same body retry karne ko mat kaho, pehle log dekho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ke beech null pointer aaye to client ko 500 milta hai, stack nahi. Right side pe naam Unexpected 500 likho. Jo exception aapne sochi nahi thi woh 500 hai. Client ko generic message do, detail log mein rakho. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. 500 ko 200 mein wrap karna monitoring ko andha kar deta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Unexpected 500 samjha rahe ho. Naam Unexpected 500 ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 500 ka matlab

:::steps
title: 500 ka matlab
subtitle: Jaise Ola aur 500 ka matlab
nodes: Bug | Catch | 500
captions: unplanned | advice | server error
pill: ok | focus
step: 1. Bug | Order 12 aur amount 100 is node Bug pe rakho. 500 ka matlab server apna wada poora nahi kar paya. Yeh client ki body ki galti nahi hai. | focus: 0
step: 2. Catch | Ab Catch pe jao aur sample chalao. Order 12 amount 100 process karte waqt unexpected exception 500 ban jati hai. | focus: 1
step: 3. 500 | Akhiri node 500 pe boundary check karo. 500 pe client ko turant same body retry karne ko mat kaho, pehle log dekho. | focus: 2
:::

Shabd aur asar alag karo. Shabd 500 ka matlab hai. 500 ka matlab server apna wada poora nahi kar paya. Yeh client ki body ki galti nahi hai. Order 12 amount 100 process karte waqt unexpected exception 500 ban jati hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. 500 pe client ko turant same body retry karne ko mat kaho, pehle log dekho. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo 500 ka matlab ko handle karna hai. Naam 500 ka matlab ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Log aur response

:::steps
title: Log aur response
subtitle: Jaise Ola aur Log aur response
nodes: Log | Body | User
captions: stack | generic | no secret
pill: ok | focus
step: 1. Log | Order 12 aur amount 100 is node Log pe rakho. Log engineer ke liye hai. Response user aur client ke liye hai. Dono mein same text mat daalo. | focus: 0
step: 2. Body | Ab Body pe jao aur sample chalao. Order 12 ki failure ka stack log mein hai, aur client ko sirf generic 500 aur amount 100 ka reference milta hai. | focus: 1
step: 3. User | Akhiri node User pe boundary check karo. Response mein server ka path ya library version likhoge to attacker ko map mil jata hai. | focus: 2
:::

Ek hi order ki kahani rakho. Log engineer ke liye hai. Response user aur client ke liye hai. Dono mein same text mat daalo. Hisaab ya status check zor se bolo. Order 12 ki failure ka stack log mein hai, aur client ko sirf generic 500 aur amount 100 ka reference milta hai. Amount 100 wala yeh concrete line hi Log aur response padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Response mein server ka path ya library version likhoge to attacker ko map mil jata hai. Phir success sample dobara bolo: order 12, amount 100, naam Log aur response. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The business method should not build a status code It throws a. | Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing.
line: Controller advice is the class that turns exceptions from many controllers into. | Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai.
line: 404 is for a valid id with no row That can be. | 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai.
line: 400 means the client can fix the body and send it again. | 400 tab hai jab client apni body theek karke dobara bhej sakta hai.
line: The code is for a machine, and the message is for a. | Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye.
line: You can keep the query in the log Do not send the. | Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Request ke andar exception.** Controller throw karta hai ka matlab yeh hai. Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Status mapping.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata. Yahi Not found se 404 hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Error body.** Reviewer poochta hai ki Code aur message ek request pe kya badalta hai. Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Unexpected 500.** Shabd aur asar alag karo. Shabd 500 ka matlab hai. 500 ka matlab server apna wada poora nahi kar paya. Yeh client ki body ki galti nahi hai. Order 12 amount 100 process karte waqt unexpected exception 500 ban jati hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Controller throw karta hai ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. Sample: Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota.

1. Inputs likho: order id 12 aur amount 100. Node Find yahi sample hai.
2. Rule lagao: Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing.
3. Sample ka result nikaalo: Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota.
4. Uske baad boundary likho: Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega.

**Edges:** Boundary: Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Advice pakadti hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai. Sample: Order 12 ki missing exception advice tak jaati hai aur response 404 ORDER_MISSING hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Throw yahi sample hai.
2. Rule lagao: Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai.
3. Sample ka result nikaalo: Order 12 ki missing exception advice tak jaati hai aur response 404 ORDER_MISSING hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Advice mein Exception ko sabse upar pakad loge to specific 404 wala handler kabhi nahi chalega.

**Edges:** Boundary: Advice mein Exception ko sabse upar pakad loge to specific 404 wala handler kabhi nahi chalega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Not found se 404 amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. Sample: Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata.

1. Inputs likho: order id 12 aur amount 100. Node Id yahi sample hai.
2. Rule lagao: 404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai.
3. Sample ka result nikaalo: Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata.
4. Uske baad boundary likho: 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi.

**Edges:** Boundary: 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Bad input se 400 ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: 400 tab hai jab client apni body theek karke dobara bhej sakta hai. Sample: Amount 100 limit se bahar ho to 400 aata hai, order 12 save nahi hota.

1. Inputs likho: order id 12 aur amount 100. Node Body yahi sample hai.
2. Rule lagao: 400 tab hai jab client apni body theek karke dobara bhej sakta hai.
3. Sample ka result nikaalo: Amount 100 limit se bahar ho to 400 aata hai, order 12 save nahi hota.
4. Uske baad boundary likho: 400 pe server ko retry se koi fayda nahi, kyunki wahi body phir fail hogi.

**Edges:** Boundary: 400 pe server ko retry se koi fayda nahi, kyunki wahi body phir fail hogi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Code aur message ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. Sample: Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake.

1. Inputs likho: order id 12 aur amount 100. Node Code yahi sample hai.
2. Rule lagao: Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye.
3. Sample ka result nikaalo: Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake.
4. Uske baad boundary likho: Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do.

**Edges:** Boundary: Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko SQL leak nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo. Sample: Order 12 amount 100 fail hone pe client ko code LIMIT dikhe, poori SQL line nahi.

1. Inputs likho: order id 12 aur amount 100. Node Log yahi sample hai.
2. Rule lagao: Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo.
3. Sample ka result nikaalo: Order 12 amount 100 fail hone pe client ko code LIMIT dikhe, poori SQL line nahi.
4. Uske baad boundary likho: Exception ka message seedha response mein daalna aksar leak hai, kyunki driver SQL wahi message mein daalta hai.

**Edges:** Boundary: Exception ka message seedha response mein daalna aksar leak hai, kyunki driver SQL wahi message mein daalta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Exception handling pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Ola ka koi private number mat likhna.

## Q&A

:::qa
Not found se 404 kya hai, ek aisi definition mein jo fresher dohra sake?
---
404 tab hai jab id valid ho lekin row na ho. Yeh client ki typing error se alag ho sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 database mein nahi hai, isliye status 404 hai aur amount 100 body mein nahi aata. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. 404 aur 401 ko mix mat karo. 401 ka matlab login nahi hai, row missing nahi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Bad input se 400 ko order 12 aur amount 100 pe kaise dry-run karoge?
---
400 tab hai jab client apni body theek karke dobara bhej sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Amount 100 limit se bahar ho to 400 aata hai, order 12 save nahi hota. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. 400 pe server ko retry se koi fayda nahi, kyunki wahi body phir fail hogi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Code aur message ki boundary ignore kare to kaun sa bug ship hota hai?
---
Code machine ke liye hota hai, message insaan ke liye. Code kabhi mat badlo bina client ko bataye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 pe code LIMIT rehta hai, taaki client us code pe apna text dikha sake. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Message ko translate kar sakte ho, lekin code LIMIT ko sentence mat bana do. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
SQL leak nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Log mein query rakh sakte ho. Client ki body mein table ka naam aur query mat bhejo. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 fail hone pe client ko code LIMIT dikhe, poori SQL line nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Exception ka message seedha response mein daalna aksar leak hai, kyunki driver SQL wahi message mein daalta hai. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Controller throw karta hai samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Business method ko status code nahi banana chahiye. Woh domain exception phenkegi, jaise order missing. Is sawal ka sample order 12 aur amount 100 hai. Order 12 na mile to exception mein id 12 hoti hai, amount 100 return nahi hota. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Null return karke aage badhoge to caller 200 samajh lega aur missing order chhup jayega. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Advice pakadti hai ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Controller advice woh class hai jo kai controllers ki exception ek format mein badalti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki missing exception advice tak jaati hai aur response 404 ORDER_MISSING hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Advice mein Exception ko sabse upar pakad loge to specific 404 wala handler kabhi nahi chalega. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

