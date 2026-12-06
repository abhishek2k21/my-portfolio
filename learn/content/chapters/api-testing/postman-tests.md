---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "pm.test ka model: status 200 pass, 500 fail, body mein id=10 pass. Postman script nahi chalti."
tags: [postman, assert, status]
---

## Introduction

Postman test woh chhota assert hai jo response aane ke baad chalta hai. Lesson mein do checks hain. PostmanCheck status 200 ko pass status 200 kehta hai aur 500 ko fail status 500. PostmanBody body id=10;state=PLACED ko pass id 10 kehta hai aur bina id ke fail missing id. Dono concept-model hain. Postman ka script editor nahi khula. PhonePe ka live collect API nahi hai. Yeh classroom payment hai jiska amount 100 aur id 10 hai. Aap request bhejte nahi. Aap status aur body ki string dete ho. Assert wahi string pe hota hai.

Collection ke bina yeh assert ka ghar nahi hota. Ghar request create hai, folder orders. Aap test ka naam bhi behaviour se rakhte ho: status is 200, body has id 10. test1 kharab hai. PhonePe jaisi app pe kai asserts ek request pe ho sakte hain. Aap do alag programs rakhte ho taaki status aur body mix na hon. Ek fail yeh bataye kaun sa toota. UI ke atomic case jaisa. Yahan bhi ek check ek sawal.

## 1. Status check

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Status check
subtitle: Jaise PhonePe 200 aur 500 dikhaye
nodes: Pass | Fail | Home | Word
captions: 200 | 500 | create | line
pill: ok | focus
step: 1. Pass | 200 pass status 200 hai. | focus: 0
step: 2. Fail | 500 fail status 500 hai. | focus: 1
step: 3. Home | Yeh create request ka test hai. | focus: 2
step: 4. Word | Line mein number hai. | focus: 3
:::

### 1.1 Do numbers

:::steps
title: Do numbers
subtitle: Jaise PhonePe aur Do numbers
nodes: Pass | Fail | Home | Word
captions: 200 | 500 | create | line
pill: ok | focus
step: 1. Pass | 200 pass status 200 hai. | focus: 0
step: 2. Fail | 500 fail status 500 hai. | focus: 1
step: 3. Home | Yeh create request ka test hai. | focus: 2
step: 4. Word | Line mein number hai. | focus: 3
:::

PostmanCheck sirf status dekhta hai. 200 expected hai is happy path mein. 500 aaye to fail, aur line mein actual number hai taaki aap family yaad kar sako: 500 server hai. PhonePe jaisa collect 200 de sakta hai. Aap unka code claim nahi karte. Aap 200 ko lesson expected rakhte ho. Agar create 201 expect kare to yeh program galat expected hai. Sample 200 locked hai. Nayi class mein 201 likhna. Purani file mat badalna. Dono lines fixed hain. Koi HTTP call nahi.

Status check body ko ignore karta hai. Isliye doosra program hai. Sirf 200 pass karke error body chhoot sakta hai. Aap dono checks chalao. PhonePe jaisi response mein status theek aur body mein error ho sakta hai. Classroom mein aap dono lines rakhte ho. Report mein likho kaun sa check fail hua. Sirf tests failed 1 likhna kamzor hai. Naam status is 200 fail hua, yeh useful hai. Collection ka request naam bhi likho: create. Bina request ke aap nahi jaante kahan dekho.

pm.test jaisa check model hai. 200 pass hai. 500 fail hai. Postman script nahi chalti.

```java PostmanCheck.java run
public class PostmanCheck {
    static String test(int status) {
        if (status == 200) {
            return "pass status 200";
        }
        return "fail status " + status;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(test(200));
        System.out.println(test(500));
    }
}
```

**Expected output**

```output
pass status 200
fail status 500
```

### 1.2 Body check

:::steps
title: Body check
subtitle: Jaise PhonePe aur Body check
nodes: Has | Miss | Key | Split
captions: id | none | 10 | status
pill: ok | focus
step: 1. Has | id=10 pass id 10 hai. | focus: 0
step: 2. Miss | Bina id fail missing id hai. | focus: 1
step: 3. Key | Sirf id dekha gaya. | focus: 2
step: 4. Split | State alag check ho sakta hai. | focus: 3
:::

PostmanBody contains id=10 dhundhta hai. Pehli string mein id hai, pass. Doosri mein sirf state=PLACED hai, fail missing id. State maujood hone se id ki jagah nahi banti. PhonePe jaisa payment id alag field hai. Aap state ko is check mein pass ki shart mat banao. Alag test: body has state PLACED. Do tests, do fails. Ek string contains do keys ho to bhi do asserts better hain. Ek assert do sawal chhupata hai. UI wala atomic rule yahan bhi hai.

contains loose ho sakta hai. id=10 id=100 mein bhi mil sakta hai agar aap sirf id=1 dhundo. Lesson id=10 theek hai kyunki sample chhota hai. Asli parser baad mein BodyCheck hai, jo key=value todta hai. Postman tests abhi contains se model hain. Aap limit jaan lo. PhonePe ki lambi JSON yahan nahi hai. Aap semicolon body use karte ho taaki bina library ke padh sako. JSON library is chapter ka jar nahi hai. String kaafi hai. Jab key boundary pe ho, parser use karo, contains nahi.

Body mein id=10 ho to pass. Id na ho to fail. Yeh Postman test ka model hai.

```java PostmanBody.java run
public class PostmanBody {
    static String test(String body) {
        if (body.contains("id=10")) {
            return "pass id 10";
        }
        return "fail missing id";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(test("id=10;state=PLACED"));
        System.out.println(test("state=PLACED"));
    }
}
```

**Expected output**

```output
pass id 10
fail missing id
```

## 2. Test ka naam

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Test ka naam
subtitle: Jaise PhonePe behaviour likho dikhaye
nodes: Status | Body | Request | Folder
captions: 200 | id | create | orders
pill: ok | focus
step: 1. Status | Naam status is 200 ho. | focus: 0
step: 2. Body | Naam body has id 10 ho. | focus: 1
step: 3. Request | Request create hai. | focus: 2
step: 4. Folder | Folder orders hai. | focus: 3
:::

### 2.1 Achha naam

:::steps
title: Achha naam
subtitle: Jaise PhonePe aur Achha naam
nodes: Status | Body | Request | Folder
captions: 200 | id | create | orders
pill: ok | focus
step: 1. Status | Naam status is 200 ho. | focus: 0
step: 2. Body | Naam body has id 10 ho. | focus: 1
step: 3. Request | Request create hai. | focus: 2
step: 4. Folder | Folder orders hai. | focus: 3
:::

Naam fail hone pe kaam aata hai. status is 200 padhte hi aap jaante ho kya toota. test1 padh kar kuch nahi. PhonePe jaisi suite mein sau tests ho sakte hain. Naam hi pehli madad hai. Collection ka request naam doosri madad hai. Dono likho. Folder negative ho to naam bhi negative bole: empty amount is 400. Happy path ke naam se negative mat chhupao. Program line pass status 200 already naam jaisa hai. Aap usi style ko apne test ka title banao.

Naam mein secret nahi. Token ka value naam mein nahi. id 10 classroom hai, isliye naam mein chalega. Real customer id nahi. PhonePe ka user id yahan nahi aayega. Agar id dynamic ho to naam mein number mat jodo, key ka naam jodo: body has id. Value alag assert hai. Sample mein value locked hai kyunki output match karna hai. Dynamic id wale project mein contains id=10 kharab ho jayega. Tab variable use karo. Yahan variable ki zaroorat nahi, label hai.

### 2.2 Ek request kai tests

:::steps
title: Ek request kai tests
subtitle: Jaise PhonePe aur Ek request kai tests
nodes: One | Two | Order | Stop
captions: status | body | both | enough
pill: ok | focus
step: 1. One | Pehla test status hai. | focus: 0
step: 2. Two | Doosra test body hai. | focus: 1
step: 3. Order | Status pehle, phir body. | focus: 2
step: 4. Stop | Do kaafi hain is lesson mein. | focus: 3
:::

Ek request pe do tests theek hain. Status pehle chalao. Agar status 500 hai to body ka assert bhool sakta hai, lekin aap use chalaoge tab bhi taaki report mein dono dikhein? Lesson rule: status fail ho to body check skip karo aur likho skipped because status. Skip ko fail mat banao. PhonePe jaisi response 500 pe HTML ho sakti hai, JSON nahi. Body assert phir missing id bolega jo galat story hai. Pehle status. Phir body. Program alag hain isliye aap dono ko alag dekh sakte ho. Runner baad mein skip karega. Abhi aap faisla likho.

Teesra test tab jodna jab teesra sawal ho, jaise time under 800 ms. Use is status test mein mat ghusaana. Performance alag type hai, pehle track se. PhonePe ka latency number yahan nahi. Aap 800 ko lesson mat banao is page pe. Do asserts kaafi hain. Zyada asserts ek request ko UI ke 12 steps jaisa bana dete hain. Split karo. Status ek. Body ek. Time baad mein, alag chapter, alag tool.

## 3. Script nahi

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Script nahi
subtitle: Jaise PhonePe if hi test hai dikhaye
nodes: Editor | If | Out | Same
captions: closed | check | lines | idea
pill: ok | focus
step: 1. Editor | Postman editor band hai. | focus: 0
step: 2. If | if status == 200 pass hai. | focus: 1
step: 3. Out | Output do-do lines hai. | focus: 2
step: 4. Same | Idea pm.test jaisa hai. | focus: 3
:::

### 3.1 Kyun Java

:::steps
title: Kyun Java
subtitle: Jaise PhonePe aur Kyun Java
nodes: Editor | If | Out | Same
captions: closed | check | lines | idea
pill: ok | focus
step: 1. Editor | Postman editor band hai. | focus: 0
step: 2. If | if status == 200 pass hai. | focus: 1
step: 3. Out | Output do-do lines hai. | focus: 2
step: 4. Same | Idea pm.test jaisa hai. | focus: 3
:::

pm.test ek function hota hai jisme aap expect likhte ho. Yahan function ka naam test hai aur expect println hai. PhonePe ke workspace ka script copy nahi karna. Aap if likhte ho. Concept-model comment batata hai ki yeh Postman nahi hai. Output exact hai. Agar aap pm. expect ka JavaScript yahan chhipkaoge to node ise nahi chalayega is file ke andar, kyunki file Java hai. Galat language mat milao. Java if kaafi hai. Jab Postman install ho, tab wahi if unke syntax mein likh lena.

Tests tab pass hain jab aapne unhe chalaya ho. Collection ke saath save kar lene ko run nahi kehte. PhonePe jaisa saved test tab tak green nahi jab tak response na aaye. Yahan response aapne string diya. Woh run hai, save nahi. Interview mein farq bolo. Saved hai mera test. Run hua model. Live nahi chala. Teen alag sentences. Ek mein milane se jhooth ban jata hai.

### 3.2 Data

:::steps
title: Data
subtitle: Jaise PhonePe aur Data
nodes: Status | Body | Both | None
captions: int | string | given | socket
pill: ok | focus
step: 1. Status | Status int hai. | focus: 0
step: 2. Body | Body string hai. | focus: 1
step: 3. Both | Dono aap dete ho. | focus: 2
step: 4. None | Socket nahi khulta. | focus: 3
:::

Data aapke haath mein hai. Isliye test deterministic hai. Live response kal badal sakta hai. Lesson response nahi badalta. PhonePe ka sandbox bhi yahan target nahi. Aap sandbox tab use karoge jab key ho aur course yeh na ho. Is page pe array aur string hain. HeaderCheck baad mein demo-token lega. Abhi status aur body. Dono programs mein koi URL nahi. Grep karke dekh sakte ho. URL nahi hai. Yahi review ka sawal hai assignment mein bhi.

Agar body bahut badi ho to sirf woh hissa assert karo jo rule hai. Poori body equal karna brittle hai. Ek extra space fail kar dega. PhonePe jaisi JSON mein fields ka order badal sakta hai. contains ya key read better hai. Lesson body chhoti hai isliye poori string dekh sakte ho. Habit phir bhi key ki rakho. id ek key hai. state doosri. Alag asserts. Yahi agle REST Assured model mein bhi dikhega, given when then ke naam se, bina library ke.

## 4. Aage library

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Aage library
subtitle: Jaise PhonePe given when then dikhaye
nodes: Given | When | Then | If
captions: setup | call | check | model
pill: ok | focus
step: 1. Given | Given setup hai. | focus: 0
step: 2. When | When call hai. | focus: 1
step: 3. Then | Then check hai. | focus: 2
step: 4. If | Yahan if check karega. | focus: 3
:::

### 4.1 Naam

:::steps
title: Naam
subtitle: Jaise PhonePe aur Naam
nodes: Given | When | Then | If
captions: setup | call | check | model
pill: ok | focus
step: 1. Given | Given setup hai. | focus: 0
step: 2. When | When call hai. | focus: 1
step: 3. Then | Then check hai. | focus: 2
step: 4. If | Yahan if check karega. | focus: 3
:::

REST Assured given when then bolta hai. Given headers aur body. When POST. Then status aur field. Is course mein when call nahi hai. Then wahi if hai jo aapne PostmanCheck mein likha. PhonePe ka client library nahi hai yahan. Amazon wala agla chapter us naam ko model karega. Aap pehle samajh lo ki then ka matlab assert hai. Naam sundar hai. Kaam wahi status aur body hai. Tool badlega. Kaam nahi.

Assignment: nayi class jo 201 pe pass status 201 kare aur 404 pe fail status 404. Doosri method body state=PLACED pe pass aur khali body pe fail. Concept-model. PostmanCheck.java mat badalna. PhonePe URL mat likhna. Output char lines ya do methods ke do-do. Jab match ho, aap REST Assured ke naam ke liye taiyar ho, library ke liye nahi. Library missing rahegi. If rahegi.

### 4.2 Bolna

:::steps
title: Bolna
subtitle: Jaise PhonePe aur Bolna
nodes: Home | Status | Body | Truth
captions: create | 200 | id | model
pill: ok | focus
step: 1. Home | Test create request pe hai. | focus: 0
step: 2. Status | 200 pass, 500 fail. | focus: 1
step: 3. Body | id=10 pass, missing fail. | focus: 2
step: 4. Truth | Script editor nahi khula. | focus: 3
:::

Ek minute: I put asserts on a named request. Status 200 passes and 500 fails. Body id 10 passes and a missing id fails. I did not open Postman. PhonePe is the story. The codes are a lesson. Phir char lines dikhao, do programs ki. Itna kaafi hai. pm.test ka syntax ratta mat maaro jab tak editor na kholo. Idea bolo. Idea yahi hai: ek check, ek sawal, exact output.

Jab editor khule, yahi if unke function mein daal dena. Status pehle. Body baad mein, sirf jab status pass ho. Skip ko fail mat kehna. PhonePe ka sandbox tab, jab key ho. Is page pe key nahi hai. Aap key ke bina bhi tester ho, kyunki aap expected likh sakte ho. Expected likhna tool se pehle aata hai. Yeh poore course ka nit hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Status 200 passes. Status 500 fails. | Status 200 pass hai. 500 fail hai.
line: A missing id is its own fail. | Missing id apni fail hai.
line: I name the test after the check. | Test ka naam check se rakhta hoon.
line: I skip the body check when the status fails. | Status fail ho to body check skip karta hoon.
line: I did not open the Postman editor. | Maine Postman editor nahi khola.
line: One check asks one question. | Ek check ek sawal poochta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Status check.** PostmanCheck sirf status dekhta hai. 200 expected hai is happy path mein. 500 aaye to fail, aur line mein actual number hai taaki aap family yaad kar sako: 500 server hai. PhonePe jaisa collect 200 de sakta hai. Aap unka code claim nahi karte. Aap 200 ko lesson expected rakhte ho. Agar create 201 expect kare to yeh program galat expected hai. Sample 200 locked hai. Nayi class mein 201 likhna. Purani file mat badalna. Dono lines fixed hain. Koi HTTP call nahi.
- **2. Test ka naam.** Naam fail hone pe kaam aata hai. status is 200 padhte hi aap jaante ho kya toota. test1 padh kar kuch nahi. PhonePe jaisi suite mein sau tests ho sakte hain. Naam hi pehli madad hai. Collection ka request naam doosri madad hai. Dono likho. Folder negative ho to naam bhi negative bole: empty amount is 400. Happy path ke naam se negative mat chhupao. Program line pass status 200 already naam jaisa hai. Aap usi style ko apne test ka title banao.
- **3. Script nahi.** pm.test ek function hota hai jisme aap expect likhte ho. Yahan function ka naam test hai aur expect println hai. PhonePe ke workspace ka script copy nahi karna. Aap if likhte ho. Concept-model comment batata hai ki yeh Postman nahi hai. Output exact hai. Agar aap pm. expect ka JavaScript yahan chhipkaoge to node ise nahi chalayega is file ke andar, kyunki file Java hai. Galat language mat milao. Java if kaafi hai. Jab Postman install ho, tab wahi if unke syntax mein likh lena.
- **4. Aage library.** REST Assured given when then bolta hai. Given headers aur body. When POST. Then status aur field. Is course mein when call nahi hai. Then wahi if hai jo aapne PostmanCheck mein likha. PhonePe ka client library nahi hai yahan. Amazon wala agla chapter us naam ko model karega. Aap pehle samajh lo ki then ka matlab assert hai. Naam sundar hai. Kaam wahi status aur body hai. Tool badlega. Kaam nahi.

## Practice Questions

1. PostmanCheck 200 aur 500 pe kya karta hai?

:::answer
**Jawab:** pass status 200 aur fail status 500. Body ignore hai.

1. Expected sample mein 200 locked hai.
2. 201 nayi class mein likho.
3. 500 server family hai.
4. Call nahi hoti.

**Edges:** PhonePe ka code claim nahi hai.
:::

2. PostmanBody id na ho to kya karta hai?

:::answer
**Jawab:** fail missing id. state=PLACED akela pass nahi hai.

1. id aur state alag asserts hain.
2. contains loose ho sakta hai.
3. Parser baad mein aayega.
4. Semicolon body library nahi maangti.

**Edges:** Ek assert do sawal chhupata hai.
:::

3. Status fail pe body check kyun skip karte ho?

:::answer
**Jawab:** 500 pe body HTML ho sakti hai. missing id galat story ban jayegi. Skip alag shabd hai.

1. Skip ko fail mat banao.
2. Status pehle chalao.
3. Request ka naam likho.
4. tests failed 1 kamzor hai.

**Edges:** Naam status is 200 useful hai.
:::

4. Saved test aur run mein farq kya hai?

:::answer
**Jawab:** Save naam hai. Run tab hai jab response check hua. Yahan response string aapne di.

1. Live call nahi hui.
2. Teen sentences alag rakho.
3. Editor nahi khula.
4. Java if kaafi hai.

**Edges:** JavaScript is Java file mein mat chipkao.
:::

5. Poori body equal kyun brittle hai?

:::answer
**Jawab:** Ek space ya field order badalne se fail ho jata hai. Key assert better hai.

1. id ek key hai, state doosri.
2. Lesson body chhoti hai.
3. JSON library jar nahi hai.
4. REST Assured agla naam hai.

**Edges:** Time assert is page ka topic nahi.
:::

6. Test ka naam test1 kyun kharab hai?

:::answer
**Jawab:** Fail pe kuch nahi batata. status is 200 batata hai. Request ka naam bhi likho.

1. Negative ka naam negative bole.
2. Secret naam mein nahi.
3. Dynamic id ho to number mat jodo.
4. Sample mein 10 locked hai.

**Edges:** Folder orders aur request create likho.
:::

## Assignment

Nayi class likho: 201 pe pass status 201, 404 pe fail status 404. Doosri method state=PLACED pe pass aur empty body pe fail. Concept-model, no URL, no Postman import. PostmanCheck.java mat badalna. PhonePe ka endpoint mat likhna. Output match karo.

## Q&A

:::qa
Postman test yahan kya hai?
---
Ek if jo status ya body string pe pass fail print kare. 200 pass, 500 fail. id=10 pass, missing id fail.

Editor nahi khula. PhonePe API nahi chali. Concept-model hai. Request ka naam create hai.
:::

:::qa
Status aur body ek assert kyun nahi?
---
Fail yeh nahi batata kaun sa toota. Do programs hain. Status pehle. Status fail ho to body skip, fail nahi.

500 ki body HTML ho sakti hai. missing id us par galat story hai.
:::

:::qa
contains ki limit kya hai?
---
Chhoti key badi key ke andar mil sakti hai. id=10 theek hai is sample mein. Boundary pe parser use karo.

BodyCheck baad mein key=value todta hai. JSON jar abhi nahi chahiye.
:::

:::qa
Saved aur run ka farq kya hai?
---
Saved naam hai. Run tab hai jab string check hui. Live call teesri baat hai, yahan nahi hui.

Teen sentences alag rakho. Ek mein milana jhooth hai.
:::

:::qa
Test ka naam kaisa hona chahiye?
---
status is 200 ya body has id 10. test1 nahi. Request create aur folder orders ke saath.

Secret naam mein nahi. Dynamic id ho to number hata kar key ka naam rakho.
:::

:::qa
pm.test ka syntax kyun nahi ratte?
---
Editor khula nahi. Idea if hai. Jab tool install ho, wahi if unke function mein daal dena.

JavaScript is Java file mein nahi chalti. Language mat milao.
:::

