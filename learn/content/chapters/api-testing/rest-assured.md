---
title: "REST Assured as a Model"
slug: rest-assured
section: api-testing
description: "given, when, then ka naam. Library nahi chalti. Status 200 aur state PLACED if se pass hote hain."
tags: [rest-assured, given-when-then]
---

## Introduction

REST Assured ek Java library hai jo HTTP test ko given, when, then mein likhti hai. Given setup hai. When call hai. Then assert hai. Is machine pe woh jar nahi hai, isliye RestAssuredModel concept-model hai. Woh status 200 aur body state=PLACED ko if se check karke pass status 200 and state PLACED print karta hai. RestField 201 aur field id pe pass created id deta hai, 200 pe fail status 200, aur field name pe fail missing id. Yeh Amazon ka order API nahi hai. Yeh classroom create hai. Koi request nahi jaati.

Fresher given when then ko magic samajhta hai. Woh teen sentences hain. Given mein aap body amount=100 rakhte ho. When mein aap POST ka naam likhte ho, call nahi karte. Then mein aap wahi check chalate ho jo Postman test mein tha. Amazon jaisi API in teen ko use karti hogi. Aap unka client code claim nahi karte. Aap naam seekhte ho aur if se wahi kaam dikhate ho. Import io.restassured mat likhna. Compile toot jayega. Comment concept-model yahi batata hai.

## 1. Teen shabd

### 1.1 Given when then

RestAssuredModel ek hi happy path print karta hai. Status 200 hai aur body mein state=PLACED hai, isliye pass. Agar koi ek shart toote to else fail print hota, is sample mein nahi hota. Aap dono shart ek if mein dekh sakte ho. Yeh atomic nahi hai. Yeh jaan boojh kar mila hua hai taaki aap dekho library ek chain mein kai checks likhti hai. Amazon jaisa order response state rakhta hoga. Aap PLACED ko classroom state rakhte ho. Fail wala split RestField mein hai, taaki aap alag checks bhi dekh sako. Dono programs ek chapter mein hain.

Chain ka khatra yahi hai ki fail sirf fail kehta hai, kaun si shart tooti yeh nahi. Isliye doosra program alag returns deta hai. Aap production test mein chain ko chhota rakho ya message mein shart ka naam likho. Amazon jaisi team detailed message rakhti hogi. Aap claim nahi karte. Aap lesson mein RestField ka style prefer karte ho jab debug karna ho, aur RestAssuredModel ka style jab happy path ek line mein dikhana ho. Dono valid hain. Sample ka happy path locked hai. Use mat todna.

Yeh REST Assured nahi hai. Status 200 aur state PLACED ko if se check karke pass print karta hai.

```java RestAssuredModel.java run
public class RestAssuredModel {
    public static void main(String[] args) {
        // concept-model
        int status = 200;
        String body = "id=10;state=PLACED";
        if (status == 200 && body.contains("state=PLACED")) {
            System.out.println("pass status 200 and state PLACED");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
pass status 200 and state PLACED
```

### 1.2 Alag fails

RestField pehle status dekhta hai. 201 nahi to fail status aur actual number. 201 hai aur field id nahi to fail missing id. Dono theek hon to pass created id. Teen calls, teen lines. 200 is sample mein fail hai kyunki expected create 201 hai. Family success hone ke baad bhi exact code fail ho sakta hai. HTTP chapter yahi kehta tha. Amazon jaisa create 201 de sakta hai. Aap unka code lock nahi karte. Aap lesson 201 lock karte ho. Program concept-model hai kyunki yeh then ka natak hai, real client nahi.

Field ka naam id hai, value nahi. RestField value check nahi karta. Woh sirf key ka naam leta hai. Value BodyCheck karega, jo library ka natak nahi hai. Yahan aap concept alag rakhte ho. Amazon ki order id lambi hoti hogi. Aap id shabd se kaam chalate ho. Agar value bhi chahiye to alag assert, alag line. Ek method mein status, key, aur value teeno ghusaoge to phir se ek fail teen sawal chhupa dega. Do programs is chapter mein yeh boundary dikhate hain.

201 aur field id pass hai. Galat status ya galat field fail hai. Library call nahi hai.

```java RestField.java run
public class RestField {
    static String check(int status, String field) {
        if (status != 201) {
            return "fail status " + status;
        }
        if (!field.equals("id")) {
            return "fail missing id";
        }
        return "pass created id";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(check(201, "id"));
        System.out.println(check(200, "id"));
        System.out.println(check(201, "name"));
    }
}
```

**Expected output**

```output
pass created id
fail status 200
fail missing id
```

## 2. Library kyun nahi

### 2.1 Compile

Course ka CI Selenium, Postman, aur REST Assured ko start nahi karta. Isliye import mat likho. Amazon ke internal test jar ka naam bhi mat likho. Aap if likhte ho jo same decision print kare. Jab aap apna Maven project banao, tab official dependency version docs se lo. Yahan version invent karna jhooth hai. Concept-model comment reader ko batata hai ki yeh natak hai. Natak ka output phir bhi exact hai. Aap use match karte ho. Match hi aapka test hai, library nahi.

given when then ko comments mein likh sakte ho, code ke upar. Given body. When POST name only. Then if. Amazon ke tutorial se copy karke runnable mat samjho. Runnable tab hai jab jar path pe ho. Yahan nahi hai. Comment honest hai. Aap interview mein bhi yahi bolo. Maine REST Assured chalaya, yeh tab bolo jab project mein test green ho. Is page pe bolo: I modeled given when then with an if. Sachchhi line aapko bachati hai.

### 2.2 Chain aur split

Aap style choose karte ho. Demo ke liye ek line. Debug ke liye alag fails. Amazon jaisi review mein debug style tez madad karta hai. Aap unki review claim nahi karte. Aap classroom mein RestField ko roz ka style banao. RestAssuredModel ko whiteboard ka style. Dono ko ek file mein mat mila dena assignment mein. Do sawal, do classes. Purane outputs locked hain. Nayi class ka naya output aap likho. Concept-model dono mein hoga jab tak aap library ka naam lete ho.

JUnit agle track mein aayega. Then wahan assertEquals ban sakta hai, phir bhi concept-model, kyunki JUnit jar bhi yahan nahi hai jab tak aap use alag se na laao. Amazon ka surefire report nahi hai is page pe. Aap println ko assert ki tarah padhte ho. pass aur fail shabd wahi kaam karte hain. Jab jar aaye, shabd same rakhna, body badal dena. Naam stable, tool replace. Yahi poora SDET track ka design hai.

## 3. Body parser alag hai

### 3.1 Agle program

Agla chapter body ko key se padhega, library ka natak kiye bina. BodyCheck concept-model nahi hai kyunki woh sirf string todta hai. REST Assured then us string ko chhupa leta. Aap pehle string khud todna seekho. Amazon ki JSON lambi ho sakti hai. Aap semicolon lesson se shuru karte ho. Jab aap JSON library lao, tab bhi key ka naam same rahega: id, state, amount. Parser badlega. Keys nahi. Isliye abhi keys yaad karo.

StatusMatch bhi agle chapter mein hai aur woh bhi real Java hai. Actual aur expected number. REST Assured then ke neeche yahi comparison hota hai. Aap use alag dekhoge taaki library ka chain aapko andha na kare. Amazon jaisa client comparison chhupa deta hai. Aap classroom mein comparison kholte ho. Khula comparison fail ko seedha banata hai. Chhupa comparison sirf red dikhata hai. Red ka reason aapke paas hona chahiye.

### 3.2 Headers baad mein

given mein header bhi aata hai. Use is chapter mein nahi ghusaaya kyunki secret ka rule alag chapter maangta hai. Amazon ki signed request yahan nahi hai. Aap demo-token baad mein dekhenge. Abhi given ka matlab body string hai. Itna kaafi hai. Header aane pe bhi call nahi hogi. Sirf naam aur value ka if. 401 ek status naam hoga, socket ka jawab nahi. Yeh line har API chapter mein dohrao. Call nahi.

Negative cases bhi alag chapter hain. given when then unhe bhi likh sakta hai: given empty amount, when POST, then 400. Aap unhe happy path ki chain mein mat daalo. Amazon jaisa order form kai galat inputs rakhta hoga. Aap teen classroom negatives baad mein likhoge. Abhi happy path aur field split kaafi hain. Ek chapter ek skill. Chain samajh aayi. Split samajh aaya. Parser agla hai.

## 4. Sach bolna

### 4.1 Interview

Interview line: given is the body, when is the name of the call I did not make, then is the assert. I printed pass when status was 200 and state was PLACED. I also split fails for 201 versus the wrong status and the wrong field. I did not import REST Assured. Amazon is the story. Phir RestField ki teen lines dikhao. Itna kaafi hai. Tutorial ka code mat likho jo compile na ho. Woh aapko pakad lega.

Agar woh project maangein jahan library sach mein chali ho, to kaho is course ne model sikhaya aur project abhi alag se banana hai. Amazon ka interview bhi yeh sun sakta hai. Jhooth se behtar yeh plan hai. Aap Maven mein dependency tab add karoge jab aap test key aur local stub rakh sako. Stub bhi network nahi, local rule. Yahan stub bhi nahi, seedha data. Seedha data se aap rule dekhte ho. Rule dekhna library chalane se pehle aata hai.

### 4.2 Assignment

Assignment: nayi class jo 200 aur state=CANCELLED pe fail state print kare, aur 200 aur state=PLACED pe pass. Alag se status 500 pe fail status 500. Concept-model. RestAssuredModel.java mat badalna. Amazon ka order id mat banayo. Teen lines. Aap dekhoge ki state PLACED ke alawa koi state fail hai jab tak aap use allow na karo. Allow list chhoti rakho. UNKNOWN ko chup chap pass mat karo.

Is chapter ke baad aap library ka naam jaante ho aur uske bina check chala sakte ho. Agle chapter mein parser real Java hai, comment concept-model nahi, kyunki woh library ka natak nahi karta. Amazon ka JSON nahi, lesson string. Farq yaad rakho. Natak tab jab aap tool ka naam lo. Seedha code tab jab aap sirf string ya number compare karo. Dono is track mein hain. Dono ke output exact hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Given is the setup. When is the call I did not make. Then is the assert. | Given setup hai. When woh call hai jo maine nahi ki. Then assert hai.
line: I did not import REST Assured. | Maine REST Assured import nahi kiya.
line: 201 is the expected create code in this lesson. | Is lesson mein 201 expected create code hai.
line: A single fail word hides which check broke. | Ek fail shabd chhupa deta hai kaun sa check toota.
line: I will say I modeled it until a project test is green. | Jab tak project test green na ho, main model hi kahunga.
line: The keys stay even if the parser changes. | Parser badle to bhi keys rehti hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen shabd.** RestAssuredModel ek hi happy path print karta hai. Status 200 hai aur body mein state=PLACED hai, isliye pass. Agar koi ek shart toote to else fail print hota, is sample mein nahi hota. Aap dono shart ek if mein dekh sakte ho. Yeh atomic nahi hai. Yeh jaan boojh kar mila hua hai taaki aap dekho library ek chain mein kai checks likhti hai. Amazon jaisa order response state rakhta hoga. Aap PLACED ko classroom state rakhte ho. Fail wala split RestField mein hai, taaki aap alag checks bhi dekh sako. Dono programs ek chapter mein hain.
- **2. Library kyun nahi.** Course ka CI Selenium, Postman, aur REST Assured ko start nahi karta. Isliye import mat likho. Amazon ke internal test jar ka naam bhi mat likho. Aap if likhte ho jo same decision print kare. Jab aap apna Maven project banao, tab official dependency version docs se lo. Yahan version invent karna jhooth hai. Concept-model comment reader ko batata hai ki yeh natak hai. Natak ka output phir bhi exact hai. Aap use match karte ho. Match hi aapka test hai, library nahi.
- **3. Body parser alag hai.** Agla chapter body ko key se padhega, library ka natak kiye bina. BodyCheck concept-model nahi hai kyunki woh sirf string todta hai. REST Assured then us string ko chhupa leta. Aap pehle string khud todna seekho. Amazon ki JSON lambi ho sakti hai. Aap semicolon lesson se shuru karte ho. Jab aap JSON library lao, tab bhi key ka naam same rahega: id, state, amount. Parser badlega. Keys nahi. Isliye abhi keys yaad karo.
- **4. Sach bolna.** Interview line: given is the body, when is the name of the call I did not make, then is the assert. I printed pass when status was 200 and state was PLACED. I also split fails for 201 versus the wrong status and the wrong field. I did not import REST Assured. Amazon is the story. Phir RestField ki teen lines dikhao. Itna kaafi hai. Tutorial ka code mat likho jo compile na ho. Woh aapko pakad lega.
- **5. Edge.** Chain ka fail sirf fail keh sakta hai.

## Practice Questions

1. given, when, then ka matlab kya hai?

:::answer
**Jawab:** Given setup, when call ka naam, then assert. Yahan call nahi hoti.

1. Body classroom string hai.
2. Import compile tod dega.
3. Amazon API claim nahi hai.
4. concept-model comment hai.

**Edges:** Version invent mat karo.
:::

2. RestAssuredModel kya print karta hai?

:::answer
**Jawab:** pass status 200 and state PLACED. Ek happy path.

1. Dono shartein ek if mein hain.
2. Fail branch is sample mein nahi chalti.
3. Debug ke liye split better hai.
4. Output locked hai.

**Edges:** Chain ka fail sirf fail keh sakta hai.
:::

3. RestField 200 ko kyun fail kehta hai?

:::answer
**Jawab:** Expected create 201 hai. Family success hai, exact code nahi.

1. field name pe fail missing id.
2. field id aur 201 pe pass.
3. Value is program mein nahi hai.
4. Teen lines teen reasons hain.

**Edges:** HTTP chapter yahi kehta tha.
:::

4. Library import kyun nahi karte?

:::answer
**Jawab:** Jar path pe nahi hai. Compile tootega. if kaafi hai.

1. Amazon ka internal jar naam mat likho.
2. Docs se version tab lo jab project ho.
3. Comment honest hai.
4. Tutorial ko runnable mat samjho.

**Edges:** Sach: I modeled it with an if.
:::

5. BodyCheck concept-model kyun nahi hai?

:::answer
**Jawab:** Woh library ka naam nahi leta. Woh string todta hai. Seedha Java hai.

1. Keys id state amount rahengi.
2. Parser badlega, keys nahi.
3. StatusMatch bhi seedha comparison hai.
4. Chain aapko andha na kare.

**Edges:** Red ka reason aapke paas hona chahiye.
:::

6. UNKNOWN state ko pass kyun nahi karte?

:::answer
**Jawab:** Allow list chhoti honi chahiye. Jo allow na ho fail hai.

1. PLACED lesson allow hai.
2. CANCELLED assignment mein fail ho sakta hai.
3. Nayi class mein likho.
4. Purana happy path mat todna.

**Edges:** Chup chap pass mat karo.
:::

## Assignment

Nayi class: 200 aur PLACED pe pass, 200 aur CANCELLED pe fail state, 500 pe fail status 500. Concept-model comment. Koi import nahi, koi URL nahi. RestAssuredModel.java mat badalna. Amazon order id mat likhna. Teen lines ka output khud likho.

## Q&A

:::qa
REST Assured ke teen shabd kya karte hain?
---
Given setup hai, when call ka naam hai, then assert hai. Is page pe call nahi hoti. if assert karta hai.

Jar nahi hai. Import mat likho. Amazon ka API nahi hai. concept-model comment hai.
:::

:::qa
Ek line wala pass debug mein kyun kamzor hai?
---
fail sirf fail kehta hai. Kaun si shart tooti, pata nahi. RestField alag lines deta hai.

Happy path ke liye ek line theek hai. Roz ke test mein split better hai.
:::

:::qa
201 aur 200 dono success hain, phir fail kyun?
---
Expected exact code 201 hai. Family pehla filter hai. Exact code doosra. RestField 200 ko fail status 200 kehta hai.

Yeh HTTP chapter ka hi rule hai. Amazon ka code lock nahi karte.
:::

:::qa
Aapne library chalayi?
---
Nahi. Maine if se model kiya. Jab project mein test green ho tab bolunga ki library chali.

Tutorial jo compile na ho use whiteboard pe nahi likhta. Version docs se lunga.
:::

:::qa
Field ki value is program mein kyun nahi?
---
Woh key ka naam check karta hai. Value BodyCheck ka kaam hai, jo library ka natak nahi. Alag concept, alag program.

Ek method mein teen sawal mat ghusaao. Fail ka reason seedha rehna chahiye.
:::

:::qa
Negative case is chain mein kyun nahi?
---
Happy path aur negative alag chapters hain. Empty amount then 400 alag case hai.

Amazon form kai galat inputs rakh sakta hai. Teen classroom negatives baad mein aayenge. Ek chapter ek skill.
:::

