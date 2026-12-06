---
title: Validation
slug: validation
section: spring
description: "Bean validation ko order 12 aur amount 100 se samjho, kyunki galat amount save hone se pehle rukna chahiye."
tags: [validation, bean-validation, input]
---

## Introduction

Validation woh rule hai jo backend interview mein zor se bolna chahiye. Validation ka matlab hai input ko business method se pehle rules se check karna, jaise amount 1 se bada ho. Ek tasveer jo madad karti hai: station pe form tabhi aage badhta hai jab naam aur seat dono bhare hon, khaali form counter ke andar nahi jata. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Bean validation, Amount ke rules, Error messages, Nested aur groups. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: amount 0 id 12 ke saath bhi invalid hai, kyunki id sahi hone se amount sahi nahi ho jata. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Bean validation

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Bean validation
subtitle: Jaise IRCTC order 12 ki amount rule se guzre dikhaye
nodes: Null | Min | Pass
captions: reject empty | at least 1 | 100 ok
pill: ok | focus
step: 1. Null | Order 12 aur amount 100 is node Null pe rakho. NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. | focus: 0
step: 2. Min | Ab Min pe jao aur sample chalao. Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai. | focus: 1
step: 3. Pass | Akhiri node Pass pe boundary check karo. Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Bean validation annotations field pe rules likhti hain, aur Valid lagane pe woh rules call se pehle chalte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 Min 1 rule pass karta hai aur method ke andar jaata hai. Uske baad Bean validation woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Valid bhool gaye to annotations likhi rehti hain lekin kabhi chalti nahi, aur amount 0 save ho jata hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Bean validation kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 NotNull aur Min

:::steps
title: NotNull aur Min
subtitle: Jaise IRCTC aur NotNull aur Min
nodes: Null | Min | Pass
captions: reject empty | at least 1 | 100 ok
pill: ok | focus
step: 1. Null | Order 12 aur amount 100 is node Null pe rakho. NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. | focus: 0
step: 2. Min | Ab Min pe jao aur sample chalao. Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai. | focus: 1
step: 3. Pass | Akhiri node Pass pe boundary check karo. Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai. | focus: 2
:::

NotNull aur Min ka matlab yeh hai. NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se NotNull aur Min poora nahi hota.

### 1.2 Rule kab chalti hai

:::steps
title: Rule kab chalti hai
subtitle: Jaise IRCTC aur Rule kab chalti hai
nodes: Request | Valid | Method
captions: body in | checks | then business
pill: ok | focus
step: 1. Request | Order 12 aur amount 100 is node Request pe rakho. Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai. | focus: 0
step: 2. Valid | Ab Valid pe jao aur sample chalao. Order 12 ki body amount 100 pehle validate hoti hai, phir save method ko milti hai. | focus: 1
step: 3. Method | Akhiri node Method pe boundary check karo. Service method khud validate nahi karti jab tak aap use alag se call na karo. Controller ka Valid kaafi mat samjho har entry ke liye. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki body amount 100 pehle validate hoti hai, phir save method ko milti hai. Is walk ka naam Rule kab chalti hai hai. Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Service method khud validate nahi karti jab tak aap use alag se call na karo. Controller ka Valid kaafi mat samjho har entry ke liye. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Rule kab chalti hai ko edge ke bina chhodna nahi chahiye.

## 2. Amount ke rules

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Amount ke rules
subtitle: Jaise IRCTC order 12 amount 100 pass kare dikhaye
nodes: Input | Rule | Ok
captions: 100 | between bounds | valid
pill: ok | focus
step: 1. Input | Order 12 aur amount 100 is node Input pe rakho. Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. | focus: 0
step: 2. Rule | Ab Rule pe jao aur sample chalao. Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai. | focus: 1
step: 3. Ok | Akhiri node Ok pe boundary check karo. Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Amount rule batati hai kaun si sankhya legal hai. 100 legal hai, 0 nahi, negative nahi. Hisaab ya status check zor se bolo. Order 12 amount 100 valid print hota hai, amount 0 pe message aata hai ki amount kam se kam 1 ho. Amount 100 wala yeh concrete line hi Amount ke rules padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Bahut bada amount, jaise limit se upar, bhi reject hona chahiye, sirf zero nahi. Phir success sample dobara bolo: order 12, amount 100, naam Amount ke rules. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 100 pass hota hai

:::steps
title: 100 pass hota hai
subtitle: Jaise IRCTC aur 100 pass hota hai
nodes: Input | Rule | Ok
captions: 100 | between bounds | valid
pill: ok | focus
step: 1. Input | Order 12 aur amount 100 is node Input pe rakho. Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. | focus: 0
step: 2. Rule | Ab Rule pe jao aur sample chalao. Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai. | focus: 1
step: 3. Ok | Akhiri node Ok pe boundary check karo. Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. Safe walk mein order 12 aur amount 100 hai. Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai. Yahi 100 pass hota hai hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai. Amount 100 ko 100 pass hota hai ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program 100 pass hota hai ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java AmountValid.java run
public class AmountValid {
    public static void main(String[] args) {
        // concept-model accepts amount 100 for order 12 because it sits inside 1 to 100000
        int amount = 100;
        int orderId = 12;
        boolean ok = amount >= 1 && amount <= 100000 && orderId > 0;
        System.out.println(ok ? "valid order 12 amount 100" : "invalid");
    }
}
```

**Expected output**

```output
valid order 12 amount 100
```

### 2.2 0 fail hota hai

:::steps
title: 0 fail hota hai
subtitle: Jaise IRCTC aur 0 fail hota hai
nodes: Zero | Rule | Stop
captions: 0 | min 1 | no save
pill: ok | focus
step: 1. Zero | Order 12 aur amount 100 is node Zero pe rakho. Zero amount ka matlab hai koi payment nahi. Use valid order mat banao. | focus: 0
step: 2. Rule | Ab Rule pe jao aur sample chalao. Order id 12 ho aur amount 0 ho, to message yeh hai ki amount kam se kam 1 hona chahiye. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Client ko 200 aur error text mat do. Validation fail 400 hona chahiye. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order id 12 ho aur amount 0 ho, to message yeh hai ki amount kam se kam 1 hona chahiye. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam 0 fail hota hai likho. Zero amount ka matlab hai koi payment nahi. Use valid order mat banao. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Client ko 200 aur error text mat do. Validation fail 400 hona chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap 0 fail hota hai samjha rahe ho.

Yeh program 0 fail hota hai ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java AmountZero.java run
public class AmountZero {
    public static void main(String[] args) {
        // concept-model rejects amount 0 even though the id 12 is present
        int amount = 0;
        String error = amount < 1 ? "amount must be >= 1" : "ok";
        System.out.println("order 12 " + error);
    }
}
```

**Expected output**

```output
order 12 amount must be >= 1
```

## 3. Error messages

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Error messages
subtitle: Jaise IRCTC order 12 ki field error dikhe dikhaye
nodes: Fail | List | Field
captions: one or more | errors | amount
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. | focus: 0
step: 2. List | Ab List pe jao aur sample chalao. Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ki body mein amount 0 ho to list mein amount ka message aata hai, id ka nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Error messages hai. Field error batati hai kaun sa field fail hua aur kyun. Ek list mein kai fields ho sakti hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf ek generic invalid request likhoge to client ko pata nahi chalega kaun sa field theek karna hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Error messages ko edge ke bina chhodna nahi chahiye.

### 3.1 Field error list

:::steps
title: Field error list
subtitle: Jaise IRCTC aur Field error list
nodes: Fail | List | Field
captions: one or more | errors | amount
pill: ok | focus
step: 1. Fail | Order 12 aur amount 100 is node Fail pe rakho. Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. | focus: 0
step: 2. List | Ab List pe jao aur sample chalao. Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai. | focus: 2
:::

Reviewer poochta hai ki Field error list ek request pe kya badalta hai. Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Field error list ka happy path hai. Phir yeh break lagao: List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai. Dono check boli hui answer mein hone chahiye. Naam Field error list ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Client ko ek message

:::steps
title: Client ko ek message
subtitle: Jaise IRCTC aur Client ko ek message
nodes: Code | Field | Text
captions: stable | amount | readable
pill: ok | focus
step: 1. Code | Order 12 aur amount 100 is node Code pe rakho. Client ko stable code aur insaan wali line chahiye, stack trace nahi. | focus: 0
step: 2. Field | Ab Field pe jao aur sample chalao. Order 12 amount 0 pe message amount must be at least 1 hona chahiye, class ka naam nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Text | Akhiri node Text pe boundary check karo. Message mein SQL ya folder path aaye to woh leak hai, validation text nahi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Client ko stable code aur insaan wali line chahiye, stack trace nahi. Execution chhoti hai: order 12, amount 100. Order 12 amount 0 pe message amount must be at least 1 hona chahiye, class ka naam nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Client ko ek message woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Message mein SQL ya folder path aaye to woh leak hai, validation text nahi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Client ko ek message kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Nested aur groups

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could reject a bad amount before the order is saved. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Validation sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could reject a bad amount before the order is saved. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: Nested aur groups
subtitle: Jaise IRCTC order 12 ka nested address check ho dikhaye
nodes: Outer | Valid | Inner
captions: order | mark both | address
pill: ok | focus
step: 1. Outer | Order 12 aur amount 100 is node Outer pe rakho. Nested ka matlab hai order ke andar address jaisa object. Bahar Valid hone se andar ke rules apne aap nahi chalte. | focus: 0
step: 2. Valid | Ab Valid pe jao aur sample chalao. Order 12 amount 100 sahi ho lekin city khaali ho, to inner Valid ke saath hi city ki error aayegi. | focus: 1
step: 3. Inner | Akhiri node Inner pe boundary check karo. Bina inner Valid ke aap sochoge validation pass hai, aur khaali city save ho jayega. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 create pe amount 100 required hai, update pe shayad sirf status badle aur amount na aaye. Right side pe naam Nested aur groups likho. Nested object tabhi validate hota hai jab us field pe bhi Valid ho. Groups batati hain kaun se rules is call pe hain. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Group bhool kar saare rules har call pe chala doge to update bina amount ke fail ho jayega. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Nested aur groups samjha rahe ho.

### 4.1 Nested object

:::steps
title: Nested object
subtitle: Jaise IRCTC aur Nested object
nodes: Outer | Valid | Inner
captions: order | mark both | address
pill: ok | focus
step: 1. Outer | Order 12 aur amount 100 is node Outer pe rakho. Nested ka matlab hai order ke andar address jaisa object. Bahar Valid hone se andar ke rules apne aap nahi chalte. | focus: 0
step: 2. Valid | Ab Valid pe jao aur sample chalao. Order 12 amount 100 sahi ho lekin city khaali ho, to inner Valid ke saath hi city ki error aayegi. | focus: 1
step: 3. Inner | Akhiri node Inner pe boundary check karo. Bina inner Valid ke aap sochoge validation pass hai, aur khaali city save ho jayega. | focus: 2
:::

Shabd aur asar alag karo. Shabd Nested object hai. Nested ka matlab hai order ke andar address jaisa object. Bahar Valid hone se andar ke rules apne aap nahi chalte. Order 12 amount 100 sahi ho lekin city khaali ho, to inner Valid ke saath hi city ki error aayegi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Bina inner Valid ke aap sochoge validation pass hai, aur khaali city save ho jayega. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Nested object ko handle karna hai. Naam Nested object ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Create pe hi validate

:::steps
title: Create pe hi validate
subtitle: Jaise IRCTC aur Create pe hi validate
nodes: Group | Create | Update
captions: named set | amount required | amount optional
pill: ok | focus
step: 1. Group | Order 12 aur amount 100 is node Group pe rakho. Group rules ka set hai. Create group amount maangta hai, update group nahi maangta. | focus: 0
step: 2. Create | Ab Create pe jao aur sample chalao. Create order 12 amount 100 maangta hai. Update sirf status badalta hai aur amount dubara nahi bhejta. | focus: 1
step: 3. Update | Akhiri node Update pe boundary check karo. Galat group laga doge to amount 100 wala update bhi fail ho sakta hai, ya create bina amount ke pass ho sakta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Group rules ka set hai. Create group amount maangta hai, update group nahi maangta. Hisaab ya status check zor se bolo. Create order 12 amount 100 maangta hai. Update sirf status badalta hai aur amount dubara nahi bhejta. Amount 100 wala yeh concrete line hi Create pe hi validate padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Galat group laga doge to amount 100 wala update bhi fail ho sakta hai, ya create bina amount ke pass ho sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Create pe hi validate. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: NotNull rejects a null reference Min is the lower bound of a. | NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1.
line: The rule runs when the controller parameter is marked Valid Without Valid,. | Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai.
line: The happy path is an amount inside the range 100 is a. | Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai.
line: An amount of zero means no payment Do not turn it into. | Zero amount ka matlab hai koi payment nahi. Use valid order mat banao.
line: The validator checks all fields and builds a list of errors It. | Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi.
line: The client needs a stable code and a human line, not a. | Client ko stable code aur insaan wali line chahiye, stack trace nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Bean validation.** NotNull aur Min ka matlab yeh hai. NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Amount ke rules.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. Safe walk mein order 12 aur amount 100 hai. Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai. Yahi 100 pass hota hai hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Error messages.** Reviewer poochta hai ki Field error list ek request pe kya badalta hai. Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Nested aur groups.** Shabd aur asar alag karo. Shabd Nested object hai. Nested ka matlab hai order ke andar address jaisa object. Bahar Valid hone se andar ke rules apne aap nahi chalte. Order 12 amount 100 sahi ho lekin city khaali ho, to inner Valid ke saath hi city ki error aayegi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. NotNull aur Min ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. Sample: Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai.

1. Inputs likho: order id 12 aur amount 100. Node Null yahi sample hai.
2. Rule lagao: NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1.
3. Sample ka result nikaalo: Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai.
4. Uske baad boundary likho: Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai.

**Edges:** Boundary: Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Rule kab chalti hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai. Sample: Order 12 ki body amount 100 pehle validate hoti hai, phir save method ko milti hai.

1. Inputs likho: order id 12 aur amount 100. Node Request yahi sample hai.
2. Rule lagao: Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai.
3. Sample ka result nikaalo: Order 12 ki body amount 100 pehle validate hoti hai, phir save method ko milti hai.
4. Uske baad boundary likho: Service method khud validate nahi karti jab tak aap use alag se call na karo. Controller ka Valid kaafi mat samjho har entry ke liye.

**Edges:** Boundary: Service method khud validate nahi karti jab tak aap use alag se call na karo. Controller ka Valid kaafi mat samjho har entry ke liye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. 100 pass hota hai amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. Sample: Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai.

1. Inputs likho: order id 12 aur amount 100. Node Input yahi sample hai.
2. Rule lagao: Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai.
3. Sample ka result nikaalo: Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai.
4. Uske baad boundary likho: Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai.

**Edges:** Boundary: Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. 0 fail hota hai ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Zero amount ka matlab hai koi payment nahi. Use valid order mat banao. Sample: Order id 12 ho aur amount 0 ho, to message yeh hai ki amount kam se kam 1 hona chahiye. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Zero yahi sample hai.
2. Rule lagao: Zero amount ka matlab hai koi payment nahi. Use valid order mat banao.
3. Sample ka result nikaalo: Order id 12 ho aur amount 0 ho, to message yeh hai ki amount kam se kam 1 hona chahiye. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Client ko 200 aur error text mat do. Validation fail 400 hona chahiye.

**Edges:** Boundary: Client ko 200 aur error text mat do. Validation fail 400 hona chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Field error list ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. Sample: Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Fail yahi sample hai.
2. Rule lagao: Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi.
3. Sample ka result nikaalo: Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai.
4. Uske baad boundary likho: List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai.

**Edges:** Boundary: List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Client ko ek message sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Client ko stable code aur insaan wali line chahiye, stack trace nahi. Sample: Order 12 amount 0 pe message amount must be at least 1 hona chahiye, class ka naam nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Code yahi sample hai.
2. Rule lagao: Client ko stable code aur insaan wali line chahiye, stack trace nahi.
3. Sample ka result nikaalo: Order 12 amount 0 pe message amount must be at least 1 hona chahiye, class ka naam nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: Message mein SQL ya folder path aaye to woh leak hai, validation text nahi.

**Edges:** Boundary: Message mein SQL ya folder path aaye to woh leak hai, validation text nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Validation pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur IRCTC ka koi private number mat likhna.

## Q&A

:::qa
100 pass hota hai kya hai, ek aisi definition mein jo fresher dohra sake?
---
Happy path yeh hai ki amount range ke andar ho. 100 ek chhota clear example hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 aur amount 100 dono rules pass karte hain: id positive hai aur amount 1 se 100000 ke beech hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Range ke andar hone ka matlab business rule poora ho gaya, aisa mat samjho. Fraud check alag ho sakta hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
0 fail hota hai ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Zero amount ka matlab hai koi payment nahi. Use valid order mat banao. Is sawal ka sample order 12 aur amount 100 hai. Order id 12 ho aur amount 0 ho, to message yeh hai ki amount kam se kam 1 hona chahiye. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Client ko 200 aur error text mat do. Validation fail 400 hona chahiye. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Field error list ki boundary ignore kare to kaun sa bug ship hota hai?
---
Validator saari fields check karta hai aur errors ki list banata hai, pehli galti pe rukna zaroori nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 sahi hai to list khaali rehti hai. Amount 0 pe list mein ek item hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. List ko log mein poora object dump mat karo, kyunki body mein sensitive data ho sakta hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Client ko ek message ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Client ko stable code aur insaan wali line chahiye, stack trace nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 0 pe message amount must be at least 1 hona chahiye, class ka naam nahi. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Message mein SQL ya folder path aaye to woh leak hai, validation text nahi. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
NotNull aur Min samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
NotNull khaali reference rokta hai. Min number ki neeche ki limit hai, jaise amount kam se kam 1. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 Min 1 ko pass karta hai, kyunki 100, 1 se bada hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Min 1 amount 0 ko rokta hai, lekin NotNull amount 0 ko nahi rokta, kyunki 0 null nahi hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Rule kab chalti hai ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Rule tab chalti hai jab controller parameter pe Valid ho. Bina Valid ke method seedha chalu ho jata hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki body amount 100 pehle validate hoti hai, phir save method ko milti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Service method khud validate nahi karti jab tak aap use alag se call na karo. Controller ka Valid kaafi mat samjho har entry ke liye. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

