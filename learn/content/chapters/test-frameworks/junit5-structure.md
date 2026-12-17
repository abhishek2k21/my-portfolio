---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "JUnit 5 mein har fact ek @Test method hai. addsToFour aur addsZero ek doosre ka result nahi padhte. Dependency junit-jupiter 5.11.4 hai."
tags: ["junit", "test", "method"]
code: none
template: concept
---

## Why it matters

Do facts ek method mein hon to pehli failure doosre fact ko chhupa deti hai, aur report ek hi naam dikhati hai. Doosra test pehle wale ke result pe tike to order badalte hi woh toot jaata hai. Interviewer poochta hai ki `@Test` kya mark karta hai aur tests ek doosre pe kyun nahi tikte. Asli job mein refund ka check aur fee ka check do methods rehte hain, taaki red line toote hue fact ka naam bole, aur yeh page in tests ko start nahi karta.

## Definition

JUnit 5 mein ek test ek method hai jise `@Test` mark karta hai. English mein ise test method kehte hain. Runner un methods ko dhoondh kar call karta hai. Har method ek fact check karta hai aur apne numbers khud rakhta hai. Doosra method pehle wale ka result nahi padhta. Chhota example: `addsToFour` kehta hai ki `assertEquals(4, 2 + 2)` sahi hai, aur `addsZero` kehta hai ki `assertEquals(2, 2 + 0)` sahi hai. Dono alag `@Test` hain. Library `junit-jupiter` `5.11.4` hai.

## How it works

### @Test runner ko method dikhata hai

Bina annotation ke ek `void` method sirf ek method hai. JUnit use test nahi maanta, kyunki runner har method ko test nahi bana sakta. Constructor, helper, aur test ek hi class mein rehte hain. `@Test` woh mark hai jo kehta hai ki yeh method ek fact hai. Import `org.junit.jupiter.api.Test` se aata hai. `assertEquals` `org.junit.jupiter.api.Assertions` se aata hai. Dono isliye alag hain kyunki mark aur compare do kaam hain. `assertEquals` pehle expected rakhta hai, phir actual. `assertEquals(4, 2 + 2)` ka matlab expected 4 hai aur actual `2 + 2` hai. Barabar hon to method pass hota hai. Alag hon to method fail hota hai aur report method ka naam dikhati hai.

Class ka naam subject bolta hai. `AddCheck` jodne ke checks rakhta hai. Login ke checks isi class mein mat daalo. Reader class ke naam se folder dhoondhta hai. Method ka naam fact bolta hai. `addsToFour` padhte hi pata chalta hai ki jod 4 honi chahiye. `test1` aisa naam hai jo body kholne pe majboor karta hai. Report mein wahi naam aata hai jo aap method pe rakhte ho.

### Doosra test pehle wale pe nahi tikta

`addsZero` apne literals khud rakhta hai. Woh `addsToFour` ki field nahi padhta, kyunki koi shared field hai hi nahi. JUnit 5 har test se pehle class ka naya object banata hai, taaki ek test ki field doosre test mein na bache. Is class mein fields hain hi nahi, isliye naya object bhi khaali hai. Fayda yeh hai ki aap baad mein field jodoge to bhi default rule share nahi karta. Order fixed nahi hai jab tak aap order maango nahi. `addsZero` pehle chale ya `addsToFour` pehle chale, dono ka assert apna hai. Jo test sirf tab pass ho jab doosra pehle chale, woh test toota hua hai. Aap order isliye maangoge taaki log padh sakein, yeh alag baat hai. Fact ko us order ki zaroorat nahi honi chahiye.

Ek method mein do `assertEquals` likhoge to pehla fail poori method ko fail kar deta hai aur doosra assert chalta hi nahi. Report ek hi naam dikhati hai. Do methods do naam dete hain. Isliye naya fact naya `@Test` hai, purane method mein ek aur line nahi.

### pom par library aati hai

`org.junit.jupiter:junit-jupiter:5.11.4` aggregator hai. Woh API, engine, aur params ek saath laata hai. Scope `test` hai, kyunki yeh code production jar mein nahi jaana chahiye. Surefire  is dependency ko test classpath pe dekh kar `@Test` methods chalata hai. Version `5.11.4` isliye likha hai taaki aaj aur kal same API rahe. Version khali chhodoge to build kisi aur release pe chal sakti hai aur import toot sakta hai. Engine runner hai. API annotations hain. Aap engine ko test mein import nahi karte. Aap `@Test` import karte ho.

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.4</version>
  <scope>test</scope>
</dependency>
```

Lifecycle methods, jaise har test se pehle setup, is do checks ke liye zaroori nahi hain. Dono methods seedhe hain. Jab setup sach mein chahiye, tab aap use baad mein jodoge. Yahan helper nahi hai, kyunki `2 + 2` aur `2 + 0` khud apna fact hain.

| | Alag @Test | Ek method mein do asserts |
| --- | --- | --- |
| Kya hai | Ek fact, ek method | Do facts, ek naam |
| Syntax | `@Test void addsToFour()` | Do `assertEquals` ek hi method mein |
| Kab use karo | Report ko fact ka naam chahiye | Sirf tab jab doosra fact pehle ke bina bekaar ho |
| Speed ya memory | Do chhote calls | Pehli failure baaki ko rok deti hai |
| Common pitfall | Doosre test ko pehle ki field padhna dena | `test1` jaisa naam rakhna |

Alag `@Test` chuno, kyunki fail ka naam usi fact ka hona chahiye jo toota. Ek method do sawal chhupa leta hai.

## Example

Class neeche hai. Dono methods `@Test` hain. Doosra pehle wale ka result nahi padhta.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AddCheck {
    @Test
    void addsToFour() {
        assertEquals(4, 2 + 2);
    }

    @Test
    void addsZero() {
        assertEquals(2, 2 + 0);
    }
}
```

`addsToFour` expected 4 ko `2 + 2` se compare karta hai. `addsZero` expected 2 ko `2 + 0` se compare karta hai. Dono ke numbers method ke andar hain. Koi static field nahi hai.

Neeche wali lines ek lesson sample hain. Doosra naam kya hai, yeh guess karo.

```output
addsZero: pass
addsToFour: pass
```

Sample mein `addsZero` pehle hai. Phir bhi pass hai, kyunki usne `addsToFour` ka result nahi padha. `addsToFour` bhi pass hai. Order ulta ho to bhi dono facts apne assert pe khade rehte hain. Yeh kisi company ki test report nahi hai.

Khud try karo. `addsZero` ke andar `addsToFour` ka result padhne ke liye ek shared field laga do. Order badalne pe kya bigadta hai?

:::answer
Field tabhi set hoti hai jab addsToFour pehle chale. addsZero pehle chale to field khali ya purani rehti hai aur assert galat number se compare karta hai. Alag method ka fayda tab hai jab har method apne numbers khud rakhe. JUnit har test pe naya object isliye banata hai taaki field share na ho.
:::

## Common mistakes

- Do facts ko ek hi `@Test` mein daalna, taaki pehli failure doosre ko chhupa de.
- Doosre test ko pehle test ki field padhne dena.
- Method ka naam `test1` rakhna, jisse report fact na bole.
- `assertEquals` mein actual pehle aur expected baad mein likh dena.
- `junit-jupiter` ka version khali chhod dena.

## Summary

- **@Test.** Annotation runner ko batata hai ki yeh method ek fact hai.
- **Ek fact.** `addsToFour` sirf `assertEquals(4, 2 + 2)` check karta hai.
- **Akele.** `addsZero` pehle wale ka result nahi padhta, isliye order use nahi todta.
- **Naam.** Method ka naam report mein aata hai, isliye naam fact bolta hai.
- **Library.** `junit-jupiter` `5.11.4` test scope pe annotations aur engine laati hai.

Agla chapter Assertions hai. Wahan `assertEquals` expected aur actual ko compare karta hai, aur `assertThrows` exception ka type maangta hai.

## Practice

1. `addsToFour` aur `addsZero` ek hi method mein hon aur pehla assert fail ho jaaye. Report kya dikhati hai?

:::answer
Report ek hi method ka naam dikhati hai. Doosra assert chalta hi nahi, kyunki pehli failure method ko wahi rok deti hai. Kaun sa jod toota, yeh alag line pe nahi aata. Dono facts alag @Test methods hone chahiye, taaki har ek apna pass ya fail laaye.
:::

2. `pom.xml` mein `junit-jupiter` ka version `5.11.4` kyun likhte hain?

:::answer
Version pin karne se aaj aur kal same API milti hai. junit-jupiter aggregator API, engine, aur params laata hai. Scope test hai, taaki yeh code production jar mein na jaaye. Version khali ho to build kisi aur release pe chal sakti hai. @Test usi API se aata hai.
:::

## Interview Q&A

:::qa
JUnit 5 mein ek test kya hota hai?
---
Ek test ek method hai jise @Test mark karta hai. Runner un methods ko dhoondh kar call karta hai. addsToFour sirf yeh check karta hai ki 2 + 2 expected 4 ke barabar hai. addsZero alag method hai aur 2 + 0 ko expected 2 se compare karta hai. Dono apne numbers khud rakhte hain. Library junit-jupiter 5.11.4 hai.
:::

:::qa
Doosra test pehle wale pe kyun nahi tikna chahiye?
---
JUnit methods ko kisi bhi order mein chala sakta hai jab tak aap order maango nahi. Jo test sirf tab pass ho jab doosra pehle chale, woh order badalte hi toot jaata hai. Is class mein koi shared field nahi hai. Har test se pehle naya object banta hai, taaki field bache to bhi share na ho. Fact ko order ki zaroorat nahi honi chahiye.
:::

:::qa
assertEquals ke arguments kis order mein hote hain?
---
Pehle expected, phir actual. assertEquals(4, 2 + 2) mein 4 woh number hai jo aap maangte ho, aur 2 + 2 woh hai jo code nikalta hai. Order ulta ho to failure ka message expected aur actual ko aapas mein badal deta hai. Padhne wala galat number ko sahi samajh baithta hai. Isliye expected hamesha pehli jagah hai.
:::

:::qa
Method ka naam test1 kyun nahi rakhte?
---
Report wahi naam dikhati hai jo method ka hai. addsToFour padhte hi fact samajh aa jaata hai. test1 aisa naam hai jo body kholne pe majboor karta hai, aur fail ki line yeh nahi kehti ki kaun sa jod toota. Class ka naam subject rakhta hai, jaise AddCheck. Login ke checks usi class mein nahi aate.
:::
