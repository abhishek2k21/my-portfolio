---
title: "REST controllers"
slug: rest-apis
section: spring
description: "REST controller ko order 12 aur amount 100 se samjho, kyunki verb, path, aur status code milkar API banate hain."
tags: [rest, controller, status-code]
---

## Introduction

REST controllers woh rule hai jo backend interview mein zor se bolna chahiye. REST controller woh class hai jo HTTP request ko method se jodti hai aur status code ke saath body lautati hai. Ek tasveer jo madad karti hai: counter pe token number 12 diya jata hai, aur cashier batata hai paisa 100 mila ya form adhoora hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Controller aur path, Status codes, Request body, Idempotency. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: same create request do baar aaye to do order ban sakte hain, jab tak idempotency key na ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Controller aur path

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Controller aur path
subtitle: Jaise PhonePe order 12 ka GET method chune dikhaye
nodes: Verb | Path | Method
captions: GET | /orders/12 | handler
pill: ok | focus
step: 1. Verb | Order 12 aur amount 100 is node Verb pe rakho. Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. | focus: 0
step: 2. Path | Ab Path pe jao aur sample chalao. GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai. | focus: 1
step: 3. Method | Akhiri node Method pe boundary check karo. Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Controller class request ka darwaza hai. Path variable url ka hissa hai, jaise id 12. Execution chhoti hai: order 12, amount 100. GET /orders/12 method ko id 12 deta hai aur body amount 100 hoti hai. Uske baad Controller aur path woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Path aur query dono mein id ho to kaun si jeetegi, yeh pehle se decide karo, chup chaap pehli mat lo. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Controller aur path kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Mapping

:::steps
title: Mapping
subtitle: Jaise PhonePe aur Mapping
nodes: Verb | Path | Method
captions: GET | /orders/12 | handler
pill: ok | focus
step: 1. Verb | Order 12 aur amount 100 is node Verb pe rakho. Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. | focus: 0
step: 2. Path | Ab Path pe jao aur sample chalao. GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai. | focus: 1
step: 3. Method | Akhiri node Method pe boundary check karo. Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi. | focus: 2
:::

Mapping ka matlab yeh hai. Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Mapping poora nahi hota.

Yeh program Mapping ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RestGetOrder.java run
public class RestGetOrder {
    public static void main(String[] args) {
        // concept-model of GET /orders/12 returning amount 100
        String method = "GET";
        int id = 12;
        int amount = 100;
        System.out.println(method + " /orders/" + id + " -> " + amount);
    }
}
```

**Expected output**

```output
GET /orders/12 -> 100
```

### 1.2 Path variable

:::steps
title: Path variable
subtitle: Jaise PhonePe aur Path variable
nodes: Url | Id | Lookup
captions: /orders/12 | 12 | one row
pill: ok | focus
step: 1. Url | Order 12 aur amount 100 is node Url pe rakho. Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12. | focus: 0
step: 2. Id | Ab Id pe jao aur sample chalao. Url /orders/12 se id 12 nikalta hai aur us row ka amount 100 body mein jaata hai. | focus: 1
step: 3. Lookup | Akhiri node Lookup pe boundary check karo. Id ko string chhod doge to 12 aur 12abc dono method tak aa sakte hain. Number type galat text ko 400 kar deta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Url /orders/12 se id 12 nikalta hai aur us row ka amount 100 body mein jaata hai. Is walk ka naam Path variable hai. Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Id ko string chhod doge to 12 aur 12abc dono method tak aa sakte hain. Number type galat text ko 400 kar deta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Path variable ko edge ke bina chhodna nahi chahiye.

## 2. Status codes

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Status codes
subtitle: Jaise PhonePe order 12 create pe 201 de dikhaye
nodes: Read | Create | Empty
captions: 200 | 201 | 204
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. | focus: 0
step: 2. Create | Ab Create pe jao aur sample chalao. Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai. | focus: 1
step: 3. Empty | Akhiri node Empty pe boundary check karo. Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya. | focus: 2
:::

Ek hi order ki kahani rakho. Status code batata hai result ki category: success, client ki galti, ya server ki galti. Hisaab ya status check zor se bolo. Order 12 create hone pe 201 aata hai, aur amount 0 pe 400 aata hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Amount 100 wala yeh concrete line hi Status codes padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. 200 har cheez pe lagana client ko sach nahi batata. Missing ko 404 do, bad input ko 400. Phir success sample dobara bolo: order 12, amount 100, naam Status codes. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 200, 201, aur 204

:::steps
title: 200, 201, aur 204
subtitle: Jaise PhonePe aur 200, 201, aur 204
nodes: Read | Create | Empty
captions: 200 | 201 | 204
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. | focus: 0
step: 2. Create | Ab Create pe jao aur sample chalao. Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai. | focus: 1
step: 3. Empty | Akhiri node Empty pe boundary check karo. Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. Safe walk mein order 12 aur amount 100 hai. Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai. Yahi 200, 201, aur 204 hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya. Amount 100 ko 200, 201, aur 204 ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 400 aur 404

:::steps
title: 400 aur 404
subtitle: Jaise PhonePe aur 400 aur 404
nodes: Input | Missing | Code
captions: bad amount | no row | 400 or 404
pill: ok | focus
step: 1. Input | Order 12 aur amount 100 is node Input pe rakho. 400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili. | focus: 0
step: 2. Missing | Ab Missing pe jao aur sample chalao. Amount 0 order 12 create karte waqt 400 deta hai, aur unknown id 404 deti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Code | Akhiri node Code pe boundary check karo. Dono ko 500 mat banao. 500 ka matlab server ko khud nahi pata tha ki yeh ho sakta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Amount 0 order 12 create karte waqt 400 deta hai, aur unknown id 404 deti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam 400 aur 404 likho. 400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Dono ko 500 mat banao. 500 ka matlab server ko khud nahi pata tha ki yeh ho sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap 400 aur 404 samjha rahe ho.

Yeh program 400 aur 404 ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RestCreateStatus.java run
public class RestCreateStatus {
    public static void main(String[] args) {
        // concept-model returns 201 when order 12 is created, 400 when amount is 0
        int createdAmount = 100;
        int badAmount = 0;
        String created = createdAmount > 0 ? "201 id 12" : "400";
        String bad = badAmount > 0 ? "201 id 12" : "400";
        System.out.println(created + " " + bad);
    }
}
```

**Expected output**

```output
201 id 12 400
```

## 3. Request body

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Request body
subtitle: Jaise PhonePe order 12 ki JSON amount padhe dikhaye
nodes: Json | Field | Object
captions: text | amount | java field
pill: ok | focus
step: 1. Json | Order 12 aur amount 100 is node Json pe rakho. JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. | focus: 0
step: 2. Field | Ab Field pe jao aur sample chalao. Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai. | focus: 1
step: 3. Object | Akhiri node Object pe boundary check karo. Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki body amount 100 ko number field mein bharti hai. Is walk ka naam Request body hai. Request body JSON hoti hai jo ek object mein map hoti hai. Field ka naam match hona chahiye. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Unknown field ko chup chaap ignore karoge to client ki typo kabhi dikhegi nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Request body ko edge ke bina chhodna nahi chahiye.

### 3.1 JSON se object

:::steps
title: JSON se object
subtitle: Jaise PhonePe aur JSON se object
nodes: Json | Field | Object
captions: text | amount | java field
pill: ok | focus
step: 1. Json | Order 12 aur amount 100 is node Json pe rakho. JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. | focus: 0
step: 2. Field | Ab Field pe jao aur sample chalao. Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai. | focus: 1
step: 3. Object | Akhiri node Object pe boundary check karo. Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye. | focus: 2
:::

Reviewer poochta hai ki JSON se object ek request pe kya badalta hai. JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. Jawab sample se do, arrow wale diagram se nahi. Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh JSON se object ka happy path hai. Phir yeh break lagao: Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye. Dono check boli hui answer mein hone chahiye. Naam JSON se object ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Unknown field

:::steps
title: Unknown field
subtitle: Jaise PhonePe aur Unknown field
nodes: Extra | Policy | Result
captions: surprise key | fail or ignore | visible choice
pill: ok | focus
step: 1. Extra | Order 12 aur amount 100 is node Extra pe rakho. Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore. | focus: 0
step: 2. Policy | Ab Policy pe jao aur sample chalao. Order 12 ki body mein amount 100 ke saath ammount likha ho to strict mode 400 de. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Ignore mode mein typo wala amount drop ho jata hai aur 0 save ho sakta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore. Execution chhoti hai: order 12, amount 100. Order 12 ki body mein amount 100 ke saath ammount likha ho to strict mode 400 de. Uske baad Unknown field woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Ignore mode mein typo wala amount drop ho jata hai aur 0 save ho sakta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Unknown field kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Idempotency

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could expose order reads and creates over HTTP status codes. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur REST controllers sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could expose order reads and creates over HTTP status codes. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Idempotency
subtitle: Jaise PhonePe order 12 do baar same rahe dikhaye
nodes: POST | PUT | Effect
captions: may create | same id | once
pill: ok | focus
step: 1. POST | Order 12 aur amount 100 is node POST pe rakho. POST naya resource bana sakta hai. PUT diye hue id pe state set karta hai, isliye do baar same result rehta hai. | focus: 0
step: 2. PUT | Ab PUT pe jao aur sample chalao. PUT /orders/12 amount 100 do baar bhejo to row ek hi rehti hai aur amount 100 hi rehta hai. | focus: 1
step: 3. Effect | Akhiri node Effect pe boundary check karo. POST /orders amount 100 do baar, bina key ke, do rows bana sakta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ko same key ke saath do baar create karo to amount 100 wala ek hi row rehna chahiye. Right side pe naam Idempotency likho. Idempotent ka matlab hai same request do baar bhejne pe effect ek hi baar ho. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. POST aksar naya row banata hai, isliye retry do order bana sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Idempotency samjha rahe ho. Naam Idempotency ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 PUT aur POST

:::steps
title: PUT aur POST
subtitle: Jaise PhonePe aur PUT aur POST
nodes: POST | PUT | Effect
captions: may create | same id | once
pill: ok | focus
step: 1. POST | Order 12 aur amount 100 is node POST pe rakho. POST naya resource bana sakta hai. PUT diye hue id pe state set karta hai, isliye do baar same result rehta hai. | focus: 0
step: 2. PUT | Ab PUT pe jao aur sample chalao. PUT /orders/12 amount 100 do baar bhejo to row ek hi rehti hai aur amount 100 hi rehta hai. | focus: 1
step: 3. Effect | Akhiri node Effect pe boundary check karo. POST /orders amount 100 do baar, bina key ke, do rows bana sakta hai. | focus: 2
:::

Shabd aur asar alag karo. Shabd PUT aur POST hai. POST naya resource bana sakta hai. PUT diye hue id pe state set karta hai, isliye do baar same result rehta hai. PUT /orders/12 amount 100 do baar bhejo to row ek hi rehti hai aur amount 100 hi rehta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. POST /orders amount 100 do baar, bina key ke, do rows bana sakta hai. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo PUT aur POST ko handle karna hai. Naam PUT aur POST ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Same key do baar

:::steps
title: Same key do baar
subtitle: Jaise PhonePe aur Same key do baar
nodes: Key | First | Second
captions: client token | creates | returns same
pill: ok | focus
step: 1. Key | Order 12 aur amount 100 is node Key pe rakho. Idempotency key client ki unique token hai. Server pehli baar kaam karta hai aur doosri baar wahi jawab deta hai. | focus: 0
step: 2. First | Ab First pe jao aur sample chalao. Key abc ke saath order 12 amount 100 pehli baar banta hai, doosri baar wahi id 12 milta hai. | focus: 1
step: 3. Second | Akhiri node Second pe boundary check karo. Key ko sirf memory mein rakho aur process restart ho jaye, to doosri call dubara create kar degi. | focus: 2
:::

Ek hi order ki kahani rakho. Idempotency key client ki unique token hai. Server pehli baar kaam karta hai aur doosri baar wahi jawab deta hai. Hisaab ya status check zor se bolo. Key abc ke saath order 12 amount 100 pehli baar banta hai, doosri baar wahi id 12 milta hai. Amount 100 wala yeh concrete line hi Same key do baar padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Key ko sirf memory mein rakho aur process restart ho jaye, to doosri call dubara create kar degi. Phir success sample dobara bolo: order 12, amount 100, naam Same key do baar. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A mapping joins a verb and a path to one method Two. | Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye.
line: A path variable is the changing part of the url between fixed. | Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12.
line: 200 is success for a read or an update, 201 means a. | 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai.
line: 400 means the request shape is wrong 404 means the id shape. | 400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili.
line: JSON is text A mapper puts it into object fields when both. | JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen.
line: An unknown field is a key the class does not have A. | Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Controller aur path.** Mapping ka matlab yeh hai. Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Status codes.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. Safe walk mein order 12 aur amount 100 hai. Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai. Yahi 200, 201, aur 204 hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Request body.** Reviewer poochta hai ki JSON se object ek request pe kya badalta hai. JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. Jawab sample se do, arrow wale diagram se nahi. Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Idempotency.** Shabd aur asar alag karo. Shabd PUT aur POST hai. POST naya resource bana sakta hai. PUT diye hue id pe state set karta hai, isliye do baar same result rehta hai. PUT /orders/12 amount 100 do baar bhejo to row ek hi rehti hai aur amount 100 hi rehta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Mapping ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. Sample: GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai.

1. Inputs likho: order id 12 aur amount 100. Node Verb yahi sample hai.
2. Rule lagao: Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye.
3. Sample ka result nikaalo: GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai.
4. Uske baad boundary likho: Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi.

**Edges:** Boundary: Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Path variable ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12. Sample: Url /orders/12 se id 12 nikalta hai aur us row ka amount 100 body mein jaata hai.

1. Inputs likho: order id 12 aur amount 100. Node Url yahi sample hai.
2. Rule lagao: Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12.
3. Sample ka result nikaalo: Url /orders/12 se id 12 nikalta hai aur us row ka amount 100 body mein jaata hai.
4. Uske baad boundary likho: Id ko string chhod doge to 12 aur 12abc dono method tak aa sakte hain. Number type galat text ko 400 kar deta hai.

**Edges:** Boundary: Id ko string chhod doge to 12 aur 12abc dono method tak aa sakte hain. Number type galat text ko 400 kar deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. 200, 201, aur 204 amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. Sample: Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Read yahi sample hai.
2. Rule lagao: 200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai.
3. Sample ka result nikaalo: Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai.
4. Uske baad boundary likho: Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya.

**Edges:** Boundary: Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. 400 aur 404 ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: 400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili. Sample: Amount 0 order 12 create karte waqt 400 deta hai, aur unknown id 404 deti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Input yahi sample hai.
2. Rule lagao: 400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili.
3. Sample ka result nikaalo: Amount 0 order 12 create karte waqt 400 deta hai, aur unknown id 404 deti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Dono ko 500 mat banao. 500 ka matlab server ko khud nahi pata tha ki yeh ho sakta hai.

**Edges:** Boundary: Dono ko 500 mat banao. 500 ka matlab server ko khud nahi pata tha ki yeh ho sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. JSON se object ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. Sample: Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai.

1. Inputs likho: order id 12 aur amount 100. Node Json yahi sample hai.
2. Rule lagao: JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen.
3. Sample ka result nikaalo: Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai.
4. Uske baad boundary likho: Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye.

**Edges:** Boundary: Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Unknown field sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore. Sample: Order 12 ki body mein amount 100 ke saath ammount likha ho to strict mode 400 de.

1. Inputs likho: order id 12 aur amount 100. Node Extra yahi sample hai.
2. Rule lagao: Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore.
3. Sample ka result nikaalo: Order 12 ki body mein amount 100 ke saath ammount likha ho to strict mode 400 de.
4. Uske baad boundary likho: Ignore mode mein typo wala amount drop ho jata hai aur 0 save ho sakta hai.

**Edges:** Boundary: Ignore mode mein typo wala amount drop ho jata hai aur 0 save ho sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

REST controllers pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur PhonePe ka koi private number mat likhna.

## Q&A

:::qa
200, 201, aur 204 kya hai, ek aisi definition mein jo fresher dohra sake?
---
200 read ya update ke success ke liye hai, 201 naya resource bana hai, 204 success hai lekin body khaali hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 create hone pe 201 id 12 deta hai, aur amount 100 body mein ho sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Create pe 200 de doge to client soch sakta hai ki naya id nahi bana, sirf purana data aaya. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
400 aur 404 ko order 12 aur amount 100 pe kaise dry-run karoge?
---
400 ka matlab request ki shape galat hai. 404 ka matlab id sahi shape ki hai lekin row nahi mili. Is sawal ka sample order 12 aur amount 100 hai. Amount 0 order 12 create karte waqt 400 deta hai, aur unknown id 404 deti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Dono ko 500 mat banao. 500 ka matlab server ko khud nahi pata tha ki yeh ho sakta hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team JSON se object ki boundary ignore kare to kaun sa bug ship hota hai?
---
JSON text hai. Mapper use object ki field mein karta hai jab naam aur type dono milen. Is sawal ka sample order 12 aur amount 100 hai. Body mein amount 100 likha ho to order 12 ke object ki amount field 100 ban jati hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Amount ko string bhejoge to number field fail ho sakti hai aur 400 aana chahiye. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Unknown field ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Unknown field woh key hai jo class mein nahi hai. Policy yeh decide karti hai ki fail karna hai ya ignore. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki body mein amount 100 ke saath ammount likha ho to strict mode 400 de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ignore mode mein typo wala amount drop ho jata hai aur 0 save ho sakta hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Mapping samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Mapping verb aur path ko ek method se jodti hai. Do methods same verb aur path pe nahi hone chahiye. Is sawal ka sample order 12 aur amount 100 hai. GET /orders/12 order 12 dhundhta hai aur amount 100 return karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Same path pe do GET ho to startup pe conflict aana chahiye, pehli request pe random method nahi. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Path variable ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Path variable url ke fixed hisson ke beech ka badalta hissa hai, jaise orders ke baad ka 12. Is sawal ka sample order 12 aur amount 100 hai. Url /orders/12 se id 12 nikalta hai aur us row ka amount 100 body mein jaata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Id ko string chhod doge to 12 aur 12abc dono method tak aa sakte hain. Number type galat text ko 400 kar deta hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

