---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "Status exact match aur body ko key se padhna. Yeh seedha Java hai, library ka natak nahi. Network nahi."
tags: [status, body, parser]
---

## Introduction

Status aur body dono chahiye. StatusMatch actual aur expected number compare karta hai: 201 pe pass 201, 400 jab 201 chahiye ho to fail expected 201 actual 400. BodyCheck string id=10;state=PLACED ko todta hai. id 10, state PLACED, name missing. Yeh concept-model nahi hai. Yeh seedha Java hai. Koi REST Assured ka naam nahi. Koi socket nahi. Flipkart ka order JSON nahi hai. Yeh classroom body hai. Aap key aur value alag dekhte ho. Parser chhota hai aur deterministic hai.

Fresher poori body ko ek string se equal kar deta hai. Ek space fail kar deta hai. Key read behtar hai. Flipkart jaisi response mein fields ka order badal sakta hai. Aapka parser order pe depend nahi karta, key pe karta hai. name missing isliye hai kyunki key hai hi nahi. Missing ko khali value se alag samjho. Khali value amount= ho sakti hai. Missing ka matlab key gayab. Dono bugs alag hain. Program missing print karta hai jab key na mile.

## 1. Key se padho

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Key se padho
subtitle: Jaise Flipkart id state name dikhaye
nodes: Id | State | Name | Split
captions: 10 | PLACED | missing | semi
pill: ok | focus
step: 1. Id | id 10 print hota hai. | focus: 0
step: 2. State | state PLACED print hota hai. | focus: 1
step: 3. Name | name missing print hota hai. | focus: 2
step: 4. Split | Semicolon parts todta hai. | focus: 3
:::

### 1.1 Teen keys

:::steps
title: Teen keys
subtitle: Jaise Flipkart aur Teen keys
nodes: Id | State | Name | Split
captions: 10 | PLACED | missing | semi
pill: ok | focus
step: 1. Id | id 10 print hota hai. | focus: 0
step: 2. State | state PLACED print hota hai. | focus: 1
step: 3. Name | name missing print hota hai. | focus: 2
step: 4. Split | Semicolon parts todta hai. | focus: 3
:::

BodyCheck body ko semicolon pe todta hai, phir har part ko pehle = pe. Key left hai, value right. id=10 se id aur 10. state=PLACED se state aur PLACED. name ke liye koi part nahi, isliye missing. Flipkart jaisa JSON curly braces use karta hoga. Aap abhi semicolon seekhte ho taaki logic dikhe bina parser library ke. Jab JSON aaye, split ka character badlega, loop same rahega: key dhundo, value lo, na mile to missing. Yahi skill hai. Library us loop ko chhupa deti hai. Aap loop dekh chuke ho.

Pehla equals isliye hai kyunki value mein = ho sakta hai. Aap poori string ko do = pe mat todo. Index of pehla hai. Flipkart jaisi signed value mein = aa sakta hai. Classroom value abhi simple hai. Habit sahi rakho. Empty value aur missing alag hain. amount= ke baad khaali hona empty hai, jo agle negative chapter mein hai. name missing hai kyunki amount= jaisa token hai hi nahi. Report mein likho missing key name, not empty name. Shabd galat ho to developer galat fix karega.

Body string ko key se padhta hai. Network nahi. id aur state milte hain, name missing hai.

```java BodyCheck.java run
public class BodyCheck {
    static String read(String body, String key) {
        String[] parts = body.split(";");
        for (String part : parts) {
            int eq = part.indexOf('=');
            if (eq > 0 && part.substring(0, eq).equals(key)) {
                return part.substring(eq + 1);
            }
        }
        return "missing";
    }

    public static void main(String[] args) {
        // Lesson body. No HTTP call.
        String body = "id=10;state=PLACED";
        System.out.println("id " + read(body, "id"));
        System.out.println("state " + read(body, "state"));
        System.out.println("name " + read(body, "name"));
    }
}
```

**Expected output**

```output
id 10
state PLACED
name missing
```

### 1.2 Status match

:::steps
title: Status match
subtitle: Jaise Flipkart aur Status match
nodes: Same | Diff | Line | Family
captions: 201 | 400 | words | group
pill: ok | focus
step: 1. Same | 201 aur 201 pass 201 hai. | focus: 0
step: 2. Diff | 400 aur 201 fail line hai. | focus: 1
step: 3. Line | Line mein expected aur actual dono hain. | focus: 2
step: 4. Family | 400 client hai, 201 success. | focus: 3
:::

StatusMatch judge method do integers leta hai. Barabar hon to pass aur number. Na hon to fail expected X actual Y. Dono numbers line mein hain. Aap family yaad karke padhte ho: 400 client, 201 success. Flipkart jaisa create 201 de sakta hai. Aap 400 ko payload bug samajhte ho jab tak body na kahe ki server ne 500 diya. Yahan actual 400 hai, isliye client. Program family print nahi karta. Woh exact compare karta hai. Aap family ko report mein khud likhte ho. Do layers: program exact, aap family.

Expected aap likhte ho, actual response se aata hai. Is lesson mein actual bhi aap dete ho kyunki koi response nahi aaya. Flipkart ke server se 400 nahi aaya. Aapne 400 pass kiya method ko. Yeh test ka unit hai. Integration tab hogi jab sachcha response aaye, aur woh is page pe nahi hai. Unit yahan useful hai kyunki aap message ka format dekhte ho. fail expected 201 actual 400 padh kar koi bhi samajh jata hai. Sirf fail padh kar nahi. Format hi quality hai.

Actual status expected se match ho to pass. 400 jab 201 chahiye ho to fail. Koi call nahi.

```java StatusMatch.java run
public class StatusMatch {
    static String judge(int actual, int expected) {
        if (actual == expected) {
            return "pass " + actual;
        }
        return "fail expected " + expected + " actual " + actual;
    }

    public static void main(String[] args) {
        // Two lesson checks. No socket.
        System.out.println(judge(201, 201));
        System.out.println(judge(400, 201));
    }
}
```

**Expected output**

```output
pass 201
fail expected 201 actual 400
```

## 2. Dono saath

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Dono saath
subtitle: Jaise Flipkart status aur key dikhaye
nodes: Status | Key | Value | Stop
captions: code | name | text | skip
pill: ok | focus
step: 1. Status | Pehle status match. | focus: 0
step: 2. Key | Phir key maujood hai ya nahi. | focus: 1
step: 3. Value | Phir value expected hai ya nahi. | focus: 2
step: 4. Stop | Status fail pe body skip. | focus: 3
:::

### 2.1 Order of checks

:::steps
title: Order of checks
subtitle: Jaise Flipkart aur Order of checks
nodes: Status | Key | Value | Stop
captions: code | name | text | skip
pill: ok | focus
step: 1. Status | Pehle status match. | focus: 0
step: 2. Key | Phir key maujood hai ya nahi. | focus: 1
step: 3. Value | Phir value expected hai ya nahi. | focus: 2
step: 4. Stop | Status fail pe body skip. | focus: 3
:::

Order: status, phir key, phir value. Status 400 ho to body ka HTML missing key jaisa dikhega. Aap skip likho. Postman chapter yahi kehta tha. Flipkart jaisi 500 page HTML hoti hogi. Aap use JSON mat samjho. StatusMatch pehle chalao. Pass ho to BodyCheck. Name missing tab meaningful hai jab status 200 ya 201 ho. Warna missing ek jhoothi kahani hai. Report mein likho skipped body because status 400. Skip fail nahi hai.

Value check tab karo jab key mil jaye. state PLACED expected ho aur aaye PAID, to fail value, missing nahi. BodyCheck abhi value return karta hai, compare nahi. Aap compare apne note mein karte ho ya nayi class mein. Flipkart ka state machine aapka nahi hai. Classroom expected PLACED hai. Agar read PLACED de to pass value. Agar PAID de to fail expected PLACED actual PAID. Format status wale jaisa rakho taaki log ek style padhen. Do styles suite ko dheela karte hain.

### 2.2 Brittleness

:::steps
title: Brittleness
subtitle: Jaise Flipkart aur Brittleness
nodes: Whole | Key | Space | Order
captions: equal | read | bad | ok
pill: ok | focus
step: 1. Whole | Poori body equal brittle hai. | focus: 0
step: 2. Key | Key read order se free hai. | focus: 1
step: 3. Space | Extra space alag case hai. | focus: 2
step: 4. Order | state pehle ho to bhi id milta hai. | focus: 3
:::

Agar body state=PLACED;id=10 ho, parser phir bhi id 10 dega kyunki woh har part dekhta hai. Poori string equal is order pe fail ho jata. Flipkart JSON keys kisi bhi order mein aa sakte hain. Aapka loop theek hai. Extra space id=10 ke aage ho to equals match na ho. Classroom body mein space nahi hai. Aap jaante ho ki space ek bug ho sakta hai. Trim tab lagao jab contract space allow kare. Bina contract ke trim chhupa deta hai. Sample mein trim nahi hai. Output exact keys deta hai.

Duplicate key ho to pehla jeet-ta hai, kyunki loop return kar deta hai. Do id hon to pehla. Flipkart response mein duplicate nahi hona chahiye. Agar ho to woh alag bug hai. Aapka parser use chup chap pehle se chala dega. Aap test mein duplicate daal kar dekh sakte ho, nayi class mein. Sample mein duplicate nahi hai. Output teen lines locked hain. Nayi class mein do id rakho aur likho first wins, aur ek assert likho ki duplicate hona khud fail hona chahiye. Do alag checks.

## 3. Report format

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Report format
subtitle: Jaise Flipkart expected actual dikhaye
nodes: Pass | Fail | Skip | Build
captions: word | both | why | id
pill: ok | focus
step: 1. Pass | pass aur number ya value. | focus: 0
step: 2. Fail | fail expected aur actual. | focus: 1
step: 3. Skip | skip ka reason. | focus: 2
step: 4. Build | lesson-42 notebook mein. | focus: 3
:::

### 3.1 Ek style

:::steps
title: Ek style
subtitle: Jaise Flipkart aur Ek style
nodes: Pass | Fail | Skip | Build
captions: word | both | why | id
pill: ok | focus
step: 1. Pass | pass aur number ya value. | focus: 0
step: 2. Fail | fail expected aur actual. | focus: 1
step: 3. Skip | skip ka reason. | focus: 2
step: 4. Build | lesson-42 notebook mein. | focus: 3
:::

Style ek rakho. pass 201. fail expected 201 actual 400. skipped body because status 400. Build lesson-42 notebook mein, program mein nahi, taaki output chhota rahe. Flipkart ka build number nahi. Log ek style padh kar tez hote hain. Do styles mein woh translate karte rehte hain. Aap team ko ek format do. Yahan format program ka hai. Aap usi ko apne notes mein copy karo. Naya adjective mat jodo. OK ki jagah pass. BAD ki jagah fail. Do shabd poori track mein kaafi hain.

Body ki line bhi isi style mein ho. pass state PLACED. fail expected PLACED actual PAID. missing key name alag hai kyunki actual hai hi nahi. Use fail missing name likho, expected PLACED mat likho name ke liye. Galat expected galat fix. Flipkart ke field names aapke classroom keys hain: id, state. amount baad mein contract mein aayega. Abhi do keys aur ek missing. Teen lines BodyCheck ki yahi hain. Unhe report ki teen rows samjho.

### 3.2 Kya nahi

:::steps
title: Kya nahi
subtitle: Jaise Flipkart aur Kya nahi
nodes: Card | Html | Whole | Host
captions: no | skip | brittle | no
pill: ok | focus
step: 1. Card | Card number report mein nahi. | focus: 0
step: 2. Html | HTML body ko JSON mat kaho. | focus: 1
step: 3. Whole | Poori body paste mat karo. | focus: 2
step: 4. Host | Live host line mein nahi. | focus: 3
:::

Report chhoti rakho. Relevant key aur status. Poori Flipkart response paste karna secret aur noise dono la sakta hai. Classroom body chhoti hai isliye program use poora rakhta hai. Aap real response mein sirf failing key rakho. Card, address, phone hatao. Host mat likho. lesson path likho. Yeh safety hai. Parser aapko poori body dikha sakta hai kyunki woh aapka code hai. Log wali report mein poori body nahi jaati. Do audiences. Code aur log alag hain.

HTML aaye to status pe ruk jao. BodyCheck HTML pe missing hi dega, jo jhooth hai. Aap pehle content type ya pehle character dekho. { ya id= ho to parser. < ho to skip. Flipkart ki error page < se shuru ho sakti hai. Classroom body < se shuru nahi hoti. Assignment mein ek HTML string dekar dikhao ki parser missing kehta hai, aur note likho yeh jhooth hai kyunki status 500 tha. Nayi class. Purane output mein HTML mat daalna.

## 4. Aage header

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Aage header
subtitle: Jaise Flipkart naam aur token dikhaye
nodes: Name | Value | Empty | Wrong
captions: auth | demo | fail | fail
pill: ok | focus
step: 1. Name | Authorization sahi naam hai. | focus: 0
step: 2. Value | demo-token pass hai. | focus: 1
step: 3. Empty | Khali value fail hai. | focus: 2
step: 4. Wrong | Galat naam fail hai. | focus: 3
:::

### 4.1 Kya aayega

:::steps
title: Kya aayega
subtitle: Jaise Flipkart aur Kya aayega
nodes: Name | Value | Empty | Wrong
captions: auth | demo | fail | fail
pill: ok | focus
step: 1. Name | Authorization sahi naam hai. | focus: 0
step: 2. Value | demo-token pass hai. | focus: 1
step: 3. Empty | Khali value fail hai. | focus: 2
step: 4. Wrong | Galat naam fail hai. | focus: 3
:::

Agle chapter mein header hai. Status aur body ke baad header isliye kyunki 401 aksar header se hota hai, body se nahi. Flipkart jaisi API token maangti hogi. Aap demo-token use karoge. Real key nahi. Parser yahan header nahi padhta. Alag program padhega. Aap order yaad rakho: status, body, header jab 401 ho. 401 pe body skip, header check. 201 pe header assume mat karo pass. Header ka apna assert hai.

Assignment: nayi class jo body state=PAID;id=10 se state aur id print kare, aur name missing. Saath mein status 200 expected 200 pass aur 404 expected 200 fail. Concept-model mat likhna, yeh seedha Java hai. URL mat likhna. Flipkart JSON mat paste karna. BodyCheck.java mat badalna. Output aap likho. Jab match ho, aap key read aur status compare dono kar chuke hoge, library ke bina.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Flipkart aur Yaad
nodes: Exact | Key | Skip | No
captions: code | name | html | socket
pill: ok | focus
step: 1. Exact | Expected aur actual dono likho. | focus: 0
step: 2. Key | Key se padho, poori body se nahi. | focus: 1
step: 3. Skip | Status fail pe body skip. | focus: 2
step: 4. No | Socket nahi. | focus: 3
:::

Yaad rakhne ki char lines. Expected aur actual ek style mein. Key se padho. Status fail pe body mat padho. Socket mat kholo. Flipkart ka server is chaar mein nahi aata. Aapka classroom string aata hai. Char lines bol ke aap is chapter ko band kar sakte ho. Parser chhota hai. Chhota parser samajh aata hai. Bada library tab jab chhota wala aapke muh se nikal sake.

Header agla chhota parser hai, naam aur value ka. Phir negative teen rows. Phir contract ki missing keys. Sab seedha Java, jab tak aap tool ka naam na lo. Flipkart story rahegi, API nahi. Aap story aur code ka farq bolte rahoge. Yahi fresher ko senior se alag karta hai: exact line, no live call, no invented host.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I read the body by key, not as one big string. | Body ko key se padhta hoon, ek badi string ki tarah nahi.
line: fail expected 201 actual 400 is a clear line. | fail expected 201 actual 400 seedhi line hai.
line: I skip the body when the status is not success. | Status success na ho to body skip karta hoon.
line: Missing means the key is gone. | Missing ka matlab key gayab hai.
line: This parser is direct Java, not a library act. | Yeh parser seedha Java hai, library ka natak nahi.
line: I do not paste a live response into the report. | Live response report mein paste nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Key se padho.** BodyCheck body ko semicolon pe todta hai, phir har part ko pehle = pe. Key left hai, value right. id=10 se id aur 10. state=PLACED se state aur PLACED. name ke liye koi part nahi, isliye missing. Flipkart jaisa JSON curly braces use karta hoga. Aap abhi semicolon seekhte ho taaki logic dikhe bina parser library ke. Jab JSON aaye, split ka character badlega, loop same rahega: key dhundo, value lo, na mile to missing. Yahi skill hai. Library us loop ko chhupa deti hai. Aap loop dekh chuke ho.
- **2. Dono saath.** Order: status, phir key, phir value. Status 400 ho to body ka HTML missing key jaisa dikhega. Aap skip likho. Postman chapter yahi kehta tha. Flipkart jaisi 500 page HTML hoti hogi. Aap use JSON mat samjho. StatusMatch pehle chalao. Pass ho to BodyCheck. Name missing tab meaningful hai jab status 200 ya 201 ho. Warna missing ek jhoothi kahani hai. Report mein likho skipped body because status 400. Skip fail nahi hai.
- **3. Report format.** Style ek rakho. pass 201. fail expected 201 actual 400. skipped body because status 400. Build lesson-42 notebook mein, program mein nahi, taaki output chhota rahe. Flipkart ka build number nahi. Log ek style padh kar tez hote hain. Do styles mein woh translate karte rehte hain. Aap team ko ek format do. Yahan format program ka hai. Aap usi ko apne notes mein copy karo. Naya adjective mat jodo. OK ki jagah pass. BAD ki jagah fail. Do shabd poori track mein kaafi hain.
- **4. Aage header.** Agle chapter mein header hai. Status aur body ke baad header isliye kyunki 401 aksar header se hota hai, body se nahi. Flipkart jaisi API token maangti hogi. Aap demo-token use karoge. Real key nahi. Parser yahan header nahi padhta. Alag program padhega. Aap order yaad rakho: status, body, header jab 401 ho. 401 pe body skip, header check. 201 pe header assume mat karo pass. Header ka apna assert hai.

## Practice Questions

1. BodyCheck teen keys pe kya deta hai?

:::answer
**Jawab:** id 10, state PLACED, name missing.

1. Semicolon pe split hota hai.
2. Pehla equals use hota hai.
3. Order badle to bhi id milta hai.
4. Yeh concept-model nahi hai.

**Edges:** Flipkart JSON nahi hai.
:::

2. StatusMatch 400 aur 201 pe kya karta hai?

:::answer
**Jawab:** fail expected 201 actual 400. 201 aur 201 pe pass 201.

1. Family aap khud likhte ho.
2. 400 client hai.
3. Server se yeh 400 nahi aaya.
4. Format hi quality hai.

**Edges:** Sirf fail kamzor hai.
:::

3. Status 400 pe body kyun nahi padhte?

:::answer
**Jawab:** HTML missing key jaisa dikhega. Skip likho. Skip fail nahi hai.

1. 500 page bhi HTML ho sakti hai.
2. Pehle status, phir body.
3. < se shuru ho to skip.
4. Purane output mein HTML mat daalo.

**Edges:** missing tab meaningful hai jab status success ho.
:::

4. Poori body equal kyun nahi?

:::answer
**Jawab:** Order aur space se toot jata hai. Key read order se free hai.

1. state pehle ho to bhi id milta hai.
2. Trim bina contract ke chhupata hai.
3. Duplicate pe pehla jeetta hai.
4. Duplicate khud ek bug ho sakta hai.

**Edges:** Nayi class mein duplicate dikhao.
:::

5. missing aur empty mein farq kya hai?

:::answer
**Jawab:** missing ka matlab key gayab. empty ka matlab amount= ke baad khaali.

1. name missing hai is sample mein.
2. Report mein galat shabd galat fix hai.
3. Negative chapter empty dikhayega.
4. Dono bugs alag hain.

**Edges:** fail missing name likho, expected PLACED name pe nahi.
:::

6. Report mein poori body kyun nahi paste karte?

:::answer
**Jawab:** Secret aur noise. Sirf failing key. Host nahi. Card nahi.

1. Code aur log alag audiences hain.
2. Classroom body chhoti hai isliye program use rakhta hai.
3. lesson path likho.
4. Flipkart response paste mat karo.

**Edges:** Build notebook mein hai.
:::

## Assignment

Nayi class likho jo state=PAID;id=10 se state aur id print kare aur name missing. Status 200 expected 200 pe pass aur 404 expected 200 pe fail. Seedha Java, concept-model comment nahi, koi URL nahi. BodyCheck.java mat badalna. Flipkart JSON paste mat karna.

## Q&A

:::qa
Body ko key se kyun padhte ho?
---
Poori string equal order aur space se toot ti hai. Loop har part dekhta hai. id 10 aur state PLACED milte hain, name missing.

Yeh seedha Java hai, library ka natak nahi. Flipkart JSON nahi hai. Socket nahi hai.
:::

:::qa
Status line ka format kya hai?
---
pass 201 jab barabar ho. fail expected 201 actual 400 jab na ho. Dono numbers line mein hain.

Family aap report mein jodte ho. Program sirf exact compare karta hai. Bare fail kamzor hai.
:::

:::qa
Status fail pe body kyun skip hai?
---
HTML missing key jaisi jhoothi kahani banata hai. skipped body because status 400 likho. Skip fail nahi.

500 page bhi HTML ho sakti hai. Pehle status, phir parser.
:::

:::qa
missing aur empty alag kyun hain?
---
missing key gayab hai. empty value khaali hai. Galat shabd galat fix karwata hai.

name is sample mein missing hai. amount= empty baad ke chapter ka hai.
:::

:::qa
Duplicate key pe parser kya karta hai?
---
Pehla return kar deta hai. Duplicate khud bug ho sakta hai. Sample mein duplicate nahi hai.

Nayi class mein do id rakh kar alag assert likho. Purani teen lines mat todna.
:::

:::qa
Report mein poori body kyun nahi?
---
Secret aur noise. Failing key aur status kaafi hain. Card aur host hatao.

Code poori body dekh sakta hai. Log nahi. Do audiences hain.
:::

