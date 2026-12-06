---
title: "Testing: JUnit, Mockito, MockMvc, Testcontainers"
slug: testing
section: spring
description: "JUnit, Mockito, MockMvc, aur Testcontainers ko order 12 aur amount 100 se samjho, kyunki har layer ka test alag hota hai."
tags: [junit, mockito, mockmvc, testcontainers]
---

## Introduction

Testing: JUnit, Mockito, MockMvc, Testcontainers woh rule hai jo backend interview mein zor se bolna chahiye. Test ek chhota program hai jo expected result se actual result compare karta hai. Alag tools alag layer ke liye hain. Ek tasveer jo madad karti hai: parcel ka wazan 100 pehle dummy scale pe check hota hai, phir asli machine pe. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: JUnit, Mockito, MockMvc, Testcontainers ka idea. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: sirf stub se SQL bug nahi pakda jata. Query ke liye asli database chahiye. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. JUnit

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: JUnit
subtitle: Jaise Amazon order 12 ka assert pass ho dikhaye
nodes: Arrange | Act | Assert
captions: setup | call | check
pill: ok | focus
step: 1. Arrange | Order 12 aur amount 100 is node Arrange pe rakho. Test method teen hisse hain: arrange data, act se call, assert se check. | focus: 0
step: 2. Act | Ab Act pe jao aur sample chalao. Arrange order 12, act se amount maango, assert karo ki 100 aaya. | focus: 1
step: 3. Assert | Akhiri node Assert pe boundary check karo. Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho. | focus: 2
:::

Rule ko ek baar chala kar seekho. JUnit test method chalaata hai. Assertion expected aur actual ko compare karti hai aur fail pe test red karti hai. Execution chhoti hai: order 12, amount 100. Order 12 ka expected amount 100 hai. Actual bhi 100 ho to test pass hota hai. Uske baad JUnit woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Assertion na ho to test green reh sakta hai chahe method kuch na kare. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe JUnit kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Test method

:::steps
title: Test method
subtitle: Jaise Amazon aur Test method
nodes: Arrange | Act | Assert
captions: setup | call | check
pill: ok | focus
step: 1. Arrange | Order 12 aur amount 100 is node Arrange pe rakho. Test method teen hisse hain: arrange data, act se call, assert se check. | focus: 0
step: 2. Act | Ab Act pe jao aur sample chalao. Arrange order 12, act se amount maango, assert karo ki 100 aaya. | focus: 1
step: 3. Assert | Akhiri node Assert pe boundary check karo. Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho. | focus: 2
:::

Test method ka matlab yeh hai. Test method teen hisse hain: arrange data, act se call, assert se check. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Arrange order 12, act se amount maango, assert karo ki 100 aaya. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Test method poora nahi hota.

### 1.2 Assert equals

:::steps
title: Assert equals
subtitle: Jaise Amazon aur Assert equals
nodes: Expected | Actual | Pass
captions: 100 | 100 | green
pill: ok | focus
step: 1. Expected | Order 12 aur amount 100 is node Expected pe rakho. Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho. | focus: 0
step: 2. Actual | Ab Actual pe jao aur sample chalao. Order 12 ke liye expected 100 aur actual 100 ho to pass hota hai. | focus: 1
step: 3. Pass | Akhiri node Pass pe boundary check karo. True assert jo hamesha true ho, jaise 1 barabar 1, amount 100 ko check nahi karta. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ke liye expected 100 aur actual 100 ho to pass hota hai. Is walk ka naam Assert equals hai. Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. True assert jo hamesha true ho, jaise 1 barabar 1, amount 100 ko check nahi karta. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Assert equals ko edge ke bina chhodna nahi chahiye.

## 2. Mockito

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Mockito
subtitle: Jaise Amazon order 12 ka stub 100 de dikhaye
nodes: Fake | When | Return
captions: repo | id 12 | 100
pill: ok | focus
step: 1. Fake | Order 12 aur amount 100 is node Fake pe rakho. Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. | focus: 0
step: 2. When | Ab When pe jao aur sample chalao. Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai. | focus: 1
step: 3. Return | Akhiri node Return pe boundary check karo. Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega. | focus: 2
:::

Ek hi order ki kahani rakho. Mockito ek fake collaborator banata hai. Stub fixed jawab deta hai. Verify dekhta hai method call hui ya nahi. Hisaab ya status check zor se bolo. Stub order 12 pe amount 100 deta hai, test pass hota hai, database call nahi hoti. Amount 100 wala yeh concrete line hi Mockito padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Stub jo kuch bhi return kare, aur verify na ho, to galat method call chhup jati hai. Phir success sample dobara bolo: order 12, amount 100, naam Mockito. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Repository stub

:::steps
title: Repository stub
subtitle: Jaise Amazon aur Repository stub
nodes: Fake | When | Return
captions: repo | id 12 | 100
pill: ok | focus
step: 1. Fake | Order 12 aur amount 100 is node Fake pe rakho. Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. | focus: 0
step: 2. When | Ab When pe jao aur sample chalao. Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai. | focus: 1
step: 3. Return | Akhiri node Return pe boundary check karo. Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. Safe walk mein order 12 aur amount 100 hai. Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai. Yahi Repository stub hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega. Amount 100 ko Repository stub ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Repository stub ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Repository stub ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java StubReturn.java run
public class StubReturn {
    public static void main(String[] args) {
        // concept-model of a stub that returns amount 100 for order 12
        int stubbed = 100;
        int actual = stubbed;
        System.out.println(actual == 100 ? "pass order 12" : "fail order 12");
    }
}
```

**Expected output**

```output
pass order 12
```

### 2.2 Call verify

:::steps
title: Call verify
subtitle: Jaise Amazon aur Call verify
nodes: Call | Verify | Times
captions: save once | check | 1
pill: ok | focus
step: 1. Call | Order 12 aur amount 100 is node Call pe rakho. Verify yeh check karta hai ki collaborator ki method kitni baar chali. | focus: 0
step: 2. Verify | Ab Verify pe jao aur sample chalao. Order 12 amount 100 save ek baar hona chahiye, do baar nahi. | focus: 1
step: 3. Times | Akhiri node Times pe boundary check karo. Verify ke bina stub sirf return karta hai. Aap yeh nahi jaan paoge ki save hui bhi ya nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 save ek baar hona chahiye, do baar nahi. Right side pe naam Call verify likho. Verify yeh check karta hai ki collaborator ki method kitni baar chali. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Verify ke bina stub sirf return karta hai. Aap yeh nahi jaan paoge ki save hui bhi ya nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Call verify samjha rahe ho.

## 3. MockMvc

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: MockMvc
subtitle: Jaise Amazon order 12 ka HTTP 200 ho dikhaye
nodes: Request | Controller | Result
captions: GET /orders/12 | method | mvc result
pill: ok | focus
step: 1. Request | Order 12 aur amount 100 is node Request pe rakho. Perform request banata hai aur controller tak le jata hai, socket khole bina. | focus: 0
step: 2. Controller | Ab Controller pe jao aur sample chalao. GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. GET order 12 pe status 200 aur body amount 100 expect hota hai. Is walk ka naam MockMvc hai. MockMvc server start kiye bina controller ko HTTP request bhejta hai aur status aur body assert karta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf status check karke body chhod doge to amount 0 bhi green test de sakta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. MockMvc ko edge ke bina chhodna nahi chahiye.

### 3.1 GET perform

:::steps
title: GET perform
subtitle: Jaise Amazon aur GET perform
nodes: Request | Controller | Result
captions: GET /orders/12 | method | mvc result
pill: ok | focus
step: 1. Request | Order 12 aur amount 100 is node Request pe rakho. Perform request banata hai aur controller tak le jata hai, socket khole bina. | focus: 0
step: 2. Controller | Ab Controller pe jao aur sample chalao. GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai. | focus: 2
:::

Reviewer poochta hai ki GET perform ek request pe kya badalta hai. Perform request banata hai aur controller tak le jata hai, socket khole bina. Jawab sample se do, arrow wale diagram se nahi. GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh GET perform ka happy path hai. Phir yeh break lagao: Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai. Dono check boli hui answer mein hone chahiye. Naam GET perform ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Status aur body

:::steps
title: Status aur body
subtitle: Jaise Amazon aur Status aur body
nodes: Status | Body | Pass
captions: 200 | 100 | both
pill: ok | focus
step: 1. Status | Order 12 aur amount 100 is node Status pe rakho. Status aur body dono assert karo. Ek ke bina doosra adhoora hai. | focus: 0
step: 2. Body | Ab Body pe jao aur sample chalao. Status 200 aur body amount 100 dono match karein to pass hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. | focus: 1
step: 3. Pass | Akhiri node Pass pe boundary check karo. 200 aur body 0 ko pass mat likho. Woh bug ko green bana dega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Status aur body dono assert karo. Ek ke bina doosra adhoora hai. Execution chhoti hai: order 12, amount 100. Status 200 aur body amount 100 dono match karein to pass hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Status aur body woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. 200 aur body 0 ko pass mat likho. Woh bug ko green bana dega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Status aur body kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

Yeh program Status aur body ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java StatusAssert.java run
public class StatusAssert {
    public static void main(String[] args) {
        // concept-model asserts status 200 and body amount 100
        int status = 200;
        int body = 100;
        boolean pass = status == 200 && body == 100;
        System.out.println(pass ? "pass status 200 amount 100" : "fail");
    }
}
```

**Expected output**

```output
pass status 200 amount 100
```

## 4. Testcontainers ka idea

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could test a controller with a stub and a status assertion. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Testing: JUnit, Mockito, MockMvc, Testcontainers sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could test a controller with a stub and a status assertion. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Testcontainers ka idea
subtitle: Jaise Amazon order 12 asli database pe chale dikhaye
nodes: Image | Port | Query
captions: db image | random | real sql
pill: ok | focus
step: 1. Image | Order 12 aur amount 100 is node Image pe rakho. Asli database ka matlab hai wahi engine jo production use karti hai, sirf chhota data. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 amount 100 insert karke wahi select chalao jo app chalati hai. | focus: 1
step: 3. Query | Akhiri node Query pe boundary check karo. H2 pe pass hone wali query production engine pe fail ho sakti hai, isliye engine match karo. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 wali query us container pe chalti hai, in-memory fake grammar pe nahi. Right side pe naam Testcontainers ka idea likho. Testcontainers test ke dauran ek asli database container start karta hai aur baad mein use hata deta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Docker na ho to yeh test skip ya fail hoga. CI mein Docker hona chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Testcontainers ka idea samjha rahe ho.

### 4.1 Asli database

:::steps
title: Asli database
subtitle: Jaise Amazon aur Asli database
nodes: Image | Port | Query
captions: db image | random | real sql
pill: ok | focus
step: 1. Image | Order 12 aur amount 100 is node Image pe rakho. Asli database ka matlab hai wahi engine jo production use karti hai, sirf chhota data. | focus: 0
step: 2. Port | Ab Port pe jao aur sample chalao. Order 12 amount 100 insert karke wahi select chalao jo app chalati hai. | focus: 1
step: 3. Query | Akhiri node Query pe boundary check karo. H2 pe pass hone wali query production engine pe fail ho sakti hai, isliye engine match karo. | focus: 2
:::

Shabd aur asar alag karo. Shabd Asli database hai. Asli database ka matlab hai wahi engine jo production use karti hai, sirf chhota data. Order 12 amount 100 insert karke wahi select chalao jo app chalati hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. H2 pe pass hone wali query production engine pe fail ho sakti hai, isliye engine match karo. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Asli database ko handle karna hai. Naam Asli database ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Fake SQL ke liye kam hai

:::steps
title: Fake SQL ke liye kam hai
subtitle: Jaise Amazon aur Fake SQL ke liye kam hai
nodes: Stub | Sql | Miss
captions: returns 100 | never runs | bug hidden
pill: ok | focus
step: 1. Stub | Order 12 aur amount 100 is node Stub pe rakho. Repository stub SQL chalaata hi nahi. Galat column name stub mein green rehta hai. | focus: 0
step: 2. Sql | Ab Sql pe jao aur sample chalao. Stub order 12 pe amount 100 dega chahe column amount ho ya amt. Container wali query amt pe fail hogi. | focus: 1
step: 3. Miss | Akhiri node Miss pe boundary check karo. Har test ko container mat banao. SQL wale tests ko banao, baaki ko stub pe rakho taaki suite tez rahe. | focus: 2
:::

Ek hi order ki kahani rakho. Repository stub SQL chalaata hi nahi. Galat column name stub mein green rehta hai. Hisaab ya status check zor se bolo. Stub order 12 pe amount 100 dega chahe column amount ho ya amt. Container wali query amt pe fail hogi. Amount 100 wala yeh concrete line hi Fake SQL ke liye kam hai padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Har test ko container mat banao. SQL wale tests ko banao, baaki ko stub pe rakho taaki suite tez rahe. Phir success sample dobara bolo: order 12, amount 100, naam Fake SQL ke liye kam hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A test method has three parts: arrange the data, act by calling,. | Test method teen hisse hain: arrange data, act se call, assert se check.
line: Assert equals passes when both values are equal Put the expected value. | Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho.
line: A stub means when this method runs with this argument, return this. | Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do.
line: Verify checks how many times a collaborator method ran. | Verify yeh check karta hai ki collaborator ki method kitni baar chali.
line: Perform builds the request and takes it to the controller without opening. | Perform request banata hai aur controller tak le jata hai, socket khole bina.
line: Assert both the status and the body One without the other is. | Status aur body dono assert karo. Ek ke bina doosra adhoora hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. JUnit.** Test method ka matlab yeh hai. Test method teen hisse hain: arrange data, act se call, assert se check. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Arrange order 12, act se amount maango, assert karo ki 100 aaya. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Mockito.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. Safe walk mein order 12 aur amount 100 hai. Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai. Yahi Repository stub hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. MockMvc.** Reviewer poochta hai ki GET perform ek request pe kya badalta hai. Perform request banata hai aur controller tak le jata hai, socket khole bina. Jawab sample se do, arrow wale diagram se nahi. GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Testcontainers ka idea.** Shabd aur asar alag karo. Shabd Asli database hai. Asli database ka matlab hai wahi engine jo production use karti hai, sirf chhota data. Order 12 amount 100 insert karke wahi select chalao jo app chalati hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Test method ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Test method teen hisse hain: arrange data, act se call, assert se check. Sample: Arrange order 12, act se amount maango, assert karo ki 100 aaya.

1. Inputs likho: order id 12 aur amount 100. Node Arrange yahi sample hai.
2. Rule lagao: Test method teen hisse hain: arrange data, act se call, assert se check.
3. Sample ka result nikaalo: Arrange order 12, act se amount maango, assert karo ki 100 aaya.
4. Uske baad boundary likho: Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho.

**Edges:** Boundary: Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Assert equals ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho. Sample: Order 12 ke liye expected 100 aur actual 100 ho to pass hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Expected yahi sample hai.
2. Rule lagao: Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho.
3. Sample ka result nikaalo: Order 12 ke liye expected 100 aur actual 100 ho to pass hota hai.
4. Uske baad boundary likho: True assert jo hamesha true ho, jaise 1 barabar 1, amount 100 ko check nahi karta.

**Edges:** Boundary: True assert jo hamesha true ho, jaise 1 barabar 1, amount 100 ko check nahi karta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Repository stub amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. Sample: Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Fake yahi sample hai.
2. Rule lagao: Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do.
3. Sample ka result nikaalo: Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai.
4. Uske baad boundary likho: Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega.

**Edges:** Boundary: Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Call verify ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Verify yeh check karta hai ki collaborator ki method kitni baar chali. Sample: Order 12 amount 100 save ek baar hona chahiye, do baar nahi.

1. Inputs likho: order id 12 aur amount 100. Node Call yahi sample hai.
2. Rule lagao: Verify yeh check karta hai ki collaborator ki method kitni baar chali.
3. Sample ka result nikaalo: Order 12 amount 100 save ek baar hona chahiye, do baar nahi.
4. Uske baad boundary likho: Verify ke bina stub sirf return karta hai. Aap yeh nahi jaan paoge ki save hui bhi ya nahi.

**Edges:** Boundary: Verify ke bina stub sirf return karta hai. Aap yeh nahi jaan paoge ki save hui bhi ya nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. GET perform ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Perform request banata hai aur controller tak le jata hai, socket khole bina. Sample: GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai.

1. Inputs likho: order id 12 aur amount 100. Node Request yahi sample hai.
2. Rule lagao: Perform request banata hai aur controller tak le jata hai, socket khole bina.
3. Sample ka result nikaalo: GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai.
4. Uske baad boundary likho: Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai.

**Edges:** Boundary: Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Status aur body sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Status aur body dono assert karo. Ek ke bina doosra adhoora hai. Sample: Status 200 aur body amount 100 dono match karein to pass hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.

1. Inputs likho: order id 12 aur amount 100. Node Status yahi sample hai.
2. Rule lagao: Status aur body dono assert karo. Ek ke bina doosra adhoora hai.
3. Sample ka result nikaalo: Status 200 aur body amount 100 dono match karein to pass hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.
4. Uske baad boundary likho: 200 aur body 0 ko pass mat likho. Woh bug ko green bana dega.

**Edges:** Boundary: 200 aur body 0 ko pass mat likho. Woh bug ko green bana dega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Testing: JUnit, Mockito, MockMvc, Testcontainers pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Amazon ka koi private number mat likhna.

## Q&A

:::qa
Repository stub kya hai, ek aisi definition mein jo fresher dohra sake?
---
Stub ka matlab hai jab yeh method is argument se chale, tab yeh fixed value do. Is sawal ka sample order 12 aur amount 100 hai. Id 12 pe stub amount 100 deta hai, isliye order 12 ka test pass hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Argument matcher bahut loose ho to id 99 bhi 100 de dega aur test jhoot bolega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Call verify ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Verify yeh check karta hai ki collaborator ki method kitni baar chali. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 save ek baar hona chahiye, do baar nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Verify ke bina stub sirf return karta hai. Aap yeh nahi jaan paoge ki save hui bhi ya nahi. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team GET perform ki boundary ignore kare to kaun sa bug ship hota hai?
---
Perform request banata hai aur controller tak le jata hai, socket khole bina. Is sawal ka sample order 12 aur amount 100 hai. GET /orders/12 order 12 ke handler tak jata hai jahan amount 100 ready hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Asli port 8080 pe call karna MockMvc nahi hai. Woh integration test alag hai. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Status aur body ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Status aur body dono assert karo. Ek ke bina doosra adhoora hai. Is sawal ka sample order 12 aur amount 100 hai. Status 200 aur body amount 100 dono match karein to pass hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. 200 aur body 0 ko pass mat likho. Woh bug ko green bana dega. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Test method samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Test method teen hisse hain: arrange data, act se call, assert se check. Is sawal ka sample order 12 aur amount 100 hai. Arrange order 12, act se amount maango, assert karo ki 100 aaya. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek test mein paanch asserts alag bugs ko ek hi failure mein mila dete hain. Ek behavior ek test rakho. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Assert equals ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Assert equals tab pass hota hai jab dono values barabar hon. Message mein expected pehle likho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke liye expected 100 aur actual 100 ho to pass hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. True assert jo hamesha true ho, jaise 1 barabar 1, amount 100 ko check nahi karta. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

