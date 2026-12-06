---
title: "OpenAPI docs"
slug: api-docs
section: spring
description: "OpenAPI docs ko order 12 aur amount 100 se samjho, kyunki contract path, method, aur required field likhta hai."
tags: [openapi, contract, docs]
---

## Introduction

OpenAPI docs woh rule hai jo backend interview mein zor se bolna chahiye. OpenAPI ek text contract hai jo batata hai kaun sa path, kaun sa method, aur kaun se fields hain. Ek tasveer jo madad karti hai: menu card batata hai dish number 12 ki keemat 100 hai, cook ke dimagh ka andaza nahi. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Contract file, Example aur required, Doc drift, Client use. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: amount required hai. Amount gayab ho to example valid nahi, chahe id 12 sahi ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Contract file

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Contract file
subtitle: Jaise Razorpay order 12 ka path contract mein ho dikhaye
nodes: Path | Method | Example
captions: /orders/{id} | get | 12 and 100
pill: ok | focus
step: 1. Path | Order 12 aur amount 100 is node Path pe rakho. Path resource dikhata hai aur method action. Dono milkar operation hote hain. | focus: 0
step: 2. Method | Ab Method pe jao aur sample chalao. get /orders/{id} ka example id 12 aur amount 100 hai. | focus: 1
step: 3. Example | Akhiri node Example pe boundary check karo. POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao. | focus: 2
:::

Rule ko ek baar chala kar seekho. Contract file woh document hai jise client aur server dono maanen. Yeh wiki paragraph nahi hai. Execution chhoti hai: order 12, amount 100. GET /orders/{id} example id 12 aur amount 100 dikhata hai. Uske baad Contract file woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Contract ke bina client har field try karke seekhta hai aur production pe toot ta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Contract file kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Path aur method

:::steps
title: Path aur method
subtitle: Jaise Razorpay aur Path aur method
nodes: Path | Method | Example
captions: /orders/{id} | get | 12 and 100
pill: ok | focus
step: 1. Path | Order 12 aur amount 100 is node Path pe rakho. Path resource dikhata hai aur method action. Dono milkar operation hote hain. | focus: 0
step: 2. Method | Ab Method pe jao aur sample chalao. get /orders/{id} ka example id 12 aur amount 100 hai. | focus: 1
step: 3. Example | Akhiri node Example pe boundary check karo. POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao. | focus: 2
:::

Path aur method ka matlab yeh hai. Path resource dikhata hai aur method action. Dono milkar operation hote hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. get /orders/{id} ka example id 12 aur amount 100 hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Path aur method poora nahi hota.

Yeh program Path aur method ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java OpenApiExample.java run
public class OpenApiExample {
    public static void main(String[] args) {
        // concept-model prints one documented GET path with example id 12 and amount 100
        String method = "get";
        String path = "/orders/{id}";
        System.out.println(method + " " + path + " example id 12 amount 100");
    }
}
```

**Expected output**

```output
get /orders/{id} example id 12 amount 100
```

### 1.2 Schema

:::steps
title: Schema
subtitle: Jaise Razorpay aur Schema
nodes: Field | Type | Example
captions: amount | integer | 100
pill: ok | focus
step: 1. Field | Order 12 aur amount 100 is node Field pe rakho. Schema field ka type batata hai. Amount integer hai, string nahi. | focus: 0
step: 2. Type | Ab Type pe jao aur sample chalao. Order 12 ke example mein amount 100 number hai, quotes wala text nahi. | focus: 1
step: 3. Example | Akhiri node Example pe boundary check karo. Type galat ho to generated client compile to ho jata hai lekin runtime pe fail hota hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ke example mein amount 100 number hai, quotes wala text nahi. Is walk ka naam Schema hai. Schema field ka type batata hai. Amount integer hai, string nahi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Type galat ho to generated client compile to ho jata hai lekin runtime pe fail hota hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Schema ko edge ke bina chhodna nahi chahiye.

## 2. Example aur required

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Example aur required
subtitle: Jaise Razorpay order 12 ka amount required ho dikhaye
nodes: Id | Amount | Sample
captions: 12 | 100 | one row
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. | focus: 0
step: 2. Amount | Ab Amount pe jao aur sample chalao. Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi. | focus: 1
step: 3. Sample | Akhiri node Sample pe boundary check karo. Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain. | focus: 2
:::

Ek hi order ki kahani rakho. Example ek sample hai. Required ka matlab hai field gayab ho to request invalid hai. Hisaab ya status check zor se bolo. Id 12 ke saath amount missing ho to order 12 invalid hai. Amount 100 hone pe valid hai. Amount 100 wala yeh concrete line hi Example aur required padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Example mein optional field ko required jaisa mat dikhao, warna client hamesha use bhejega. Phir success sample dobara bolo: order 12, amount 100, naam Example aur required. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Example id aur amount

:::steps
title: Example id aur amount
subtitle: Jaise Razorpay aur Example id aur amount
nodes: Id | Amount | Sample
captions: 12 | 100 | one row
pill: ok | focus
step: 1. Id | Order 12 aur amount 100 is node Id pe rakho. Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. | focus: 0
step: 2. Amount | Ab Amount pe jao aur sample chalao. Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi. | focus: 1
step: 3. Sample | Akhiri node Sample pe boundary check karo. Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. Safe walk mein order 12 aur amount 100 hai. Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi. Yahi Example id aur amount hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain. Amount 100 ko Example id aur amount ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

### 2.2 Required field

:::steps
title: Required field
subtitle: Jaise Razorpay aur Required field
nodes: Present | Missing | Result
captions: 100 ok | no amount | invalid
pill: ok | focus
step: 1. Present | Order 12 aur amount 100 is node Present pe rakho. Required field ke bina server ko guess nahi karna chahiye. Use reject karo. | focus: 0
step: 2. Missing | Ab Missing pe jao aur sample chalao. Order 12 ke liye amount missing ho to error missing amount hai, default 100 nahi. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Required ko sirf doc mein likhoge aur code mein check nahi karoge to contract jhoot hoga. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ke liye amount missing ho to error missing amount hai, default 100 nahi. Right side pe naam Required field likho. Required field ke bina server ko guess nahi karna chahiye. Use reject karo. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Required ko sirf doc mein likhoge aur code mein check nahi karoge to contract jhoot hoga. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Required field samjha rahe ho.

Yeh program Required field ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java OpenApiMissing.java run
public class OpenApiMissing {
    public static void main(String[] args) {
        // concept-model marks amount required, so a missing amount fails for order 12
        boolean amountPresent = false;
        System.out.println(amountPresent ? "valid amount 100" : "missing amount for order 12");
    }
}
```

**Expected output**

```output
missing amount for order 12
```

## 3. Doc drift

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Doc drift
subtitle: Jaise Razorpay order 12 ka code badla, doc nahi dikhaye
nodes: Code | Doc | Client
captions: new shape | old shape | breaks
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. | focus: 0
step: 2. Doc | Ab Doc pe jao aur sample chalao. Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai. | focus: 1
step: 3. Client | Akhiri node Client pe boundary check karo. Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Code amount 100 ko string bana de aur doc integer dikhaye, to order 12 ka client toot jayega. Is walk ka naam Doc drift hai. Drift ka matlab hai code aur document alag ho gaye. Client document padh kar galat call banata hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf release ke baad doc update karna bhool jata hai. Doc ko usi change ka hissa banao. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Doc drift ko edge ke bina chhodna nahi chahiye.

### 3.1 Code badla doc nahi

:::steps
title: Code badla doc nahi
subtitle: Jaise Razorpay aur Code badla doc nahi
nodes: Code | Doc | Client
captions: new shape | old shape | breaks
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. | focus: 0
step: 2. Doc | Ab Doc pe jao aur sample chalao. Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai. | focus: 1
step: 3. Client | Akhiri node Client pe boundary check karo. Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho. | focus: 2
:::

Reviewer poochta hai ki Code badla doc nahi ek request pe kya badalta hai. Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. Jawab sample se do, arrow wale diagram se nahi. Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Code badla doc nahi ka happy path hai. Phir yeh break lagao: Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho. Dono check boli hui answer mein hone chahiye.

### 3.2 Code se generate

:::steps
title: Code se generate
subtitle: Jaise Razorpay aur Code se generate
nodes: Code | Tool | File
captions: source | springdoc style | openapi
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho. | focus: 0
step: 2. Tool | Ab Tool pe jao aur sample chalao. Order 12 amount 100 wala example annotation mein ho to file usi se update hoti hai. | focus: 1
step: 3. File | Akhiri node File pe boundary check karo. Generated file ko haath se edit karoge to agli generate use mita degi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 wala example annotation mein ho to file usi se update hoti hai. Uske baad Code se generate woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Generated file ko haath se edit karoge to agli generate use mita degi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Code se generate kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Client use

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ke ek seekhne wale scene mein a system like Razorpay could publish a path, a method, and a required field in an API document. Yeh Razorpay ka private number nahi hai, kyunki andar ka design humein pata nahi, aur OpenAPI docs sirf padhai ka example hai.
en: In a public learning example, a system like Razorpay could publish a path, a method, and a required field in an API document. This is not a private number and not an internal design from Razorpay.
:::

:::steps
title: Client use
subtitle: Jaise Razorpay order 12 ka client contract padhe dikhaye
nodes: Doc | Types | UI
captions: openapi | amount number | form
pill: ok | focus
step: 1. Doc | Order 12 aur amount 100 is node Doc pe rakho. Front end contract se form banata hai. Amount number input hona chahiye, free text nahi. | focus: 0
step: 2. Types | Ab Types pe jao aur sample chalao. Order 12 ke form mein amount 100 number hai, isliye user letters nahi bhej pata. | focus: 1
step: 3. UI | Akhiri node UI pe boundary check karo. Purana cached contract naya server tod deta hai. Version ya date dikhao. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Client order 12 bhejta hai aur amount 100 integer samajhta hai. Right side pe naam Client use likho. Client contract se URL, type, aur required field padhta hai. Galat type runtime pe fail hoti hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Extra field jo doc mein nahi hai, strict server 400 kar sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Client use samjha rahe ho. Naam Client use ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Front end contract padhe

:::steps
title: Front end contract padhe
subtitle: Jaise Razorpay aur Front end contract padhe
nodes: Doc | Types | UI
captions: openapi | amount number | form
pill: ok | focus
step: 1. Doc | Order 12 aur amount 100 is node Doc pe rakho. Front end contract se form banata hai. Amount number input hona chahiye, free text nahi. | focus: 0
step: 2. Types | Ab Types pe jao aur sample chalao. Order 12 ke form mein amount 100 number hai, isliye user letters nahi bhej pata. | focus: 1
step: 3. UI | Akhiri node UI pe boundary check karo. Purana cached contract naya server tod deta hai. Version ya date dikhao. | focus: 2
:::

Shabd aur asar alag karo. Shabd Front end contract padhe hai. Front end contract se form banata hai. Amount number input hona chahiye, free text nahi. Order 12 ke form mein amount 100 number hai, isliye user letters nahi bhej pata. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Purana cached contract naya server tod deta hai. Version ya date dikhao. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Front end contract padhe ko handle karna hai. Naam Front end contract padhe ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Galat type

:::steps
title: Galat type
subtitle: Jaise Razorpay aur Galat type
nodes: Doc | Send | Fail
captions: integer | text 100 | 400
pill: ok | focus
step: 1. Doc | Order 12 aur amount 100 is node Doc pe rakho. Galat type tab hota hai jab client string bheje aur server integer maange. | focus: 0
step: 2. Send | Ab Send pe jao aur sample chalao. Order 12 ke liye amount 100 ko text bhejoge to server 400 de sakta hai. | focus: 1
step: 3. Fail | Akhiri node Fail pe boundary check karo. Client generator purana spec use kare to naye required field ko bhool jayega. | focus: 2
:::

Ek hi order ki kahani rakho. Galat type tab hota hai jab client string bheje aur server integer maange. Hisaab ya status check zor se bolo. Order 12 ke liye amount 100 ko text bhejoge to server 400 de sakta hai. Amount 100 wala yeh concrete line hi Galat type padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Client generator purana spec use kare to naye required field ko bhool jayega. Phir success sample dobara bolo: order 12, amount 100, naam Galat type. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Galat type ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The path shows the resource and the method shows the action Together. | Path resource dikhata hai aur method action. Dono milkar operation hote hain.
line: A schema says the type of a field Amount is an integer,. | Schema field ka type batata hai. Amount integer hai, string nahi.
line: An example should use small numbers so a reader can follow it. | Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake.
line: The server should not guess when a required field is absent Reject. | Required field ke bina server ko guess nahi karna chahiye. Use reject karo.
line: A field removed from code but left in the doc will still. | Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega.
line: Generating means the document is built from annotations in code, not copied. | Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Contract file.** Path aur method ka matlab yeh hai. Path resource dikhata hai aur method action. Dono milkar operation hote hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. get /orders/{id} ka example id 12 aur amount 100 hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Example aur required.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. Safe walk mein order 12 aur amount 100 hai. Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi. Yahi Example id aur amount hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Doc drift.** Reviewer poochta hai ki Code badla doc nahi ek request pe kya badalta hai. Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. Jawab sample se do, arrow wale diagram se nahi. Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Client use.** Shabd aur asar alag karo. Shabd Front end contract padhe hai. Front end contract se form banata hai. Amount number input hona chahiye, free text nahi. Order 12 ke form mein amount 100 number hai, isliye user letters nahi bhej pata. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Path aur method ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Path resource dikhata hai aur method action. Dono milkar operation hote hain. Sample: get /orders/{id} ka example id 12 aur amount 100 hai.

1. Inputs likho: order id 12 aur amount 100. Node Path yahi sample hai.
2. Rule lagao: Path resource dikhata hai aur method action. Dono milkar operation hote hain.
3. Sample ka result nikaalo: get /orders/{id} ka example id 12 aur amount 100 hai.
4. Uske baad boundary likho: POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao.

**Edges:** Boundary: POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Schema ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Schema field ka type batata hai. Amount integer hai, string nahi. Sample: Order 12 ke example mein amount 100 number hai, quotes wala text nahi.

1. Inputs likho: order id 12 aur amount 100. Node Field yahi sample hai.
2. Rule lagao: Schema field ka type batata hai. Amount integer hai, string nahi.
3. Sample ka result nikaalo: Order 12 ke example mein amount 100 number hai, quotes wala text nahi.
4. Uske baad boundary likho: Type galat ho to generated client compile to ho jata hai lekin runtime pe fail hota hai.

**Edges:** Boundary: Type galat ho to generated client compile to ho jata hai lekin runtime pe fail hota hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Example id aur amount amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. Sample: Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi.

1. Inputs likho: order id 12 aur amount 100. Node Id yahi sample hai.
2. Rule lagao: Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake.
3. Sample ka result nikaalo: Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi.
4. Uske baad boundary likho: Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain.

**Edges:** Boundary: Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Required field ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Required field ke bina server ko guess nahi karna chahiye. Use reject karo. Sample: Order 12 ke liye amount missing ho to error missing amount hai, default 100 nahi.

1. Inputs likho: order id 12 aur amount 100. Node Present yahi sample hai.
2. Rule lagao: Required field ke bina server ko guess nahi karna chahiye. Use reject karo.
3. Sample ka result nikaalo: Order 12 ke liye amount missing ho to error missing amount hai, default 100 nahi.
4. Uske baad boundary likho: Required ko sirf doc mein likhoge aur code mein check nahi karoge to contract jhoot hoga.

**Edges:** Boundary: Required ko sirf doc mein likhoge aur code mein check nahi karoge to contract jhoot hoga. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Code badla doc nahi ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. Sample: Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai.

1. Inputs likho: order id 12 aur amount 100. Node Code yahi sample hai.
2. Rule lagao: Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega.
3. Sample ka result nikaalo: Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai.
4. Uske baad boundary likho: Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho.

**Edges:** Boundary: Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Code se generate sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho. Sample: Order 12 amount 100 wala example annotation mein ho to file usi se update hoti hai.

1. Inputs likho: order id 12 aur amount 100. Node Code yahi sample hai.
2. Rule lagao: Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho.
3. Sample ka result nikaalo: Order 12 amount 100 wala example annotation mein ho to file usi se update hoti hai.
4. Uske baad boundary likho: Generated file ko haath se edit karoge to agli generate use mita degi.

**Edges:** Boundary: Generated file ko haath se edit karoge to agli generate use mita degi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

OpenAPI docs pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Razorpay ka koi private number mat likhna.

## Q&A

:::qa
Example id aur amount kya hai, ek aisi definition mein jo fresher dohra sake?
---
Example chhote numbers se hona chahiye taaki reader calculator ke bina padh sake. Is sawal ka sample order 12 aur amount 100 hai. Example id 12 aur amount 100 ek hi order ki kahani hai, do alag samples nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Example mein asli customer ka phone ya email mat daalo. Fake 12 aur 100 kaafi hain. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Required field ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Required field ke bina server ko guess nahi karna chahiye. Use reject karo. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke liye amount missing ho to error missing amount hai, default 100 nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Required ko sirf doc mein likhoge aur code mein check nahi karoge to contract jhoot hoga. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Code badla doc nahi ki boundary ignore kare to kaun sa bug ship hota hai?
---
Jo field code se hat gayi aur doc mein reh gayi, client use bhejta rahega aur server ignore ya 400 karega. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki amount 100 doc mein required hai aur code mein optional ho gayi, to drift ho chuki hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Drift ko review mein tab pakad sakte ho jab doc ka diff bhi pull request mein ho. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Code se generate ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Generate karne ka matlab hai document code ke annotations se bane, haath se copy na ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala example annotation mein ho to file usi se update hoti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Generated file ko haath se edit karoge to agli generate use mita degi. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Path aur method samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Path resource dikhata hai aur method action. Dono milkar operation hote hain. Is sawal ka sample order 12 aur amount 100 hai. get /orders/{id} ka example id 12 aur amount 100 hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. POST aur GET ko ek hi path pe likhoge to dono ko alag operation ki tarah likho, ek mein mat ghulao. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Schema ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Schema field ka type batata hai. Amount integer hai, string nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke example mein amount 100 number hai, quotes wala text nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Type galat ho to generated client compile to ho jata hai lekin runtime pe fail hota hai. Razorpay ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Razorpay could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

