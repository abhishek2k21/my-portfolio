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

Ek hi test method mein do checks rakhne par pehla failure doosre ko chhupa deta hai, aur report mein sirf ek hi naam dikhta hai. Isse bhi bura, agar doosra test pehle test ke result pe tika ho to execution order badalte hi woh toot jaata hai. Interviews mein `@Test` ka kaam aur tests ki independence poochhi jaati hai, kyunki asli job mein refund aur fee checks ko alag methods mein rakhne se red line turant batati hai ki kaun sa rule toota.

## Definition

JUnit 5 mein test ek aisa method hai jise `@Test` annotation se mark kiya jaata hai taaki test runner use dhoondh kar chala sake. Har `@Test` method apna ek independent fact check karta hai aur doosre test ke chhode hue result pe kabhi depend nahi karta.

Chhota example: `addsToFour` `assertEquals(4, 2 + 2)` check karta hai aur `addsZero` `assertEquals(2, 2 + 0)` check karta hai—yeh dono alag `@Test` methods hain jo `junit-jupiter` `5.11.4` library pe chalte hain.

## How it works

### @Test runner ko method dikhata hai

Bina `@Test` annotation ke ek `void` method sirf ek normal Java method hai—JUnit use test nahi maanta kyunki ek class mein constructors aur helper methods bhi ho sakte hain. `org.junit.jupiter.api.Test` se `@Test` import karke hum runner ko batate hain ki yeh method ek test case hai, aur `org.junit.jupiter.api.Assertions.assertEquals` mein pehle expected (`4`) aur phir actual (`2 + 2`) pass karte hain. Match hone par method pass hota hai, aur mismatch hone par report us method ka naam dikha kar fail karti hai.

Class aur method ke naam saaf hone chahiye: `AddCheck` mein sirf addition checks rakho (login checks nahi), aur `addsToFour` jaisa naam rakho taaki bina body khole samajh aa jaaye ki kya check ho raha hai—`test1` jaisa naam nahi.

### Doosra test pehle wale pe nahi tikta

`addsZero` apne values khud rakhta hai aur `addsToFour` ki kisi shared field ko nahi padhta. JUnit 5 har test se pehle class ka naya object banata hai taaki ek test ka state doosre test mein leak na ho, aur execution order bhi fixed nahi hota jab tak aap khud na maango. Chahe `addsZero` pehle chale ya `addsToFour`, dono apne aap pass hone chahiye; jo test kisi aur test ke pehle chalne pe depend kare woh design se hi toota hua hai.

Ek hi method mein do `assertEquals` rakhne se pehla failure poore method ko rok deta hai aur doosra assert kabhi chalta hi nahi, jabki do alag `@Test` methods report mein do saaf results dete hain.

### pom par library aati hai

`org.junit.jupiter:junit-jupiter:5.11.4` ek aggregator dependency hai jo API, test engine, aur parameterized support sab ek saath laati hai. `<scope>test</scope>` rakhne se yeh test code production JAR mein nahi jaata, aur `5.11.4` version pin karne se har build mein API same rehti hai. Surefire is dependency ko test classpath pe dekh kar engine ke zariye saare `@Test` methods chala deta hai.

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
