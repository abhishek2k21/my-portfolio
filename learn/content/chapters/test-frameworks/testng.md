---
title: "TestNG"
slug: testng
section: test-frameworks
description: "TestNG method pe @Test(priority = 1, groups = \"smoke\") lagta hai. Priority order number hai. Group JUnit ke @Tag jaisa selection hai."
tags: ["testng", "priority", "groups"]
code: none
template: concept
---

## Why it matters

Agar smoke suite mein sirf do methods chalane hon aur phir bhi poori slow suite chal jaaye, to har push pe faltu time kharch hota hai; aur bina order number ke aap method ke naam se order guess karte ho jo rename karte hi badal jaata hai. Interviews mein TestNG ke `priority` aur `groups` ke saath JUnit ke `@Tag` ka comparison poochha jaata hai, kyunki asli job mein smoke group chhota aur tez rehta hai jabki slow tests alag chalte hain.

## Definition

TestNG ek Java testing framework hai jo aapko `@Test` ke saath hi execution order (`priority`) aur selection label (`groups`) likhne deta hai. Chhota example: `homeStatus` pe `@Test(priority = 1, groups = "smoke")` aur `cardStatus` pe `@Test(priority = 2, groups = "smoke")` dono ko `"smoke"` group mein rakhta hai aur `homeStatus` ko pehle chalata hai. JUnit 5 mein yahi group selection `@Tag("smoke")` se hota hai, par bina kisi priority number ke.

## How it works

### Priority ek order number hai

Chhota `priority` number pehle chalta hai (`priority = 1` `priority = 2` se pehle), chahe method ka naam kuch bhi ho—isliye method rename karne par bhi order nahi badalta jab tak number wahi hai. Default priority `0` hoti hai, aur agar do methods ko same number mil jaaye to TestNG unka aapas ka order guarantee nahi karta.

`priority` ka use flow ka natural order dikhane ke liye karo (jaise home pehle aur card baad mein), kabhi ek test se doosre test mein data bhejne ke liye nahi—`homeStatus` apna `statusOf("home")` khud call karta hai aur `cardStatus` pe depend nahi karta.

### Group ek naam hai jise chun sakte ho

`groups = "smoke"` method pe ek label lagata hai taaki aap sirf fast smoke tests chala sako aur slow tests ko skip kar sako. Ek method pe ek se zyada groups (`groups = {"smoke", "home"}`) bhi lag sakte hain, bas khali string mat rakho warna woh kisi filter mein nahi aayega. `test` scope mein `org.testng:testng:7.10.2` pin karne se Maven Surefire TestNG suite ko bharose ke saath chalata hai.

### JUnit tag order nahi lagata

JUnit 5 mein `@Tag("smoke")` bhi ek selection label hai jise Maven Surefire filter kar sakta hai, par woh priority number nahi deta kyunki JUnit tests ko order-independent rakhta hai. Saath hi dono frameworks ke beech switch karte waqt `assertEquals` ke arguments ka order dhyan rakho: TestNG ka `Assert.assertEquals(actual, expected)` pehle **actual** rakhta hai (`Assert.assertEquals(statusOf("home"), 200)`), jabki JUnit ka `assertEquals(expected, actual)` pehle **expected** rakhta hai—galat order se failure message ulta padhta hai.

| | TestNG @Test | JUnit @Tag |
| --- | --- | --- |
| Kya hai | Order number aur group | Sirf selection ka label |
| Syntax | `@Test(priority = 1, groups = "smoke")` | `@Test` aur `@Tag("smoke")` |
| Kab use karo | Order bhi chahiye ho | Sirf smoke subset chahiye ho |
| Speed ya memory | Chhota group, kam methods | Wahi idea, priority ke bina |
| Common pitfall | Priority se data pass karna | Tag ko order number samajh lena |

Group chahiye aur order nahi, to JUnit `@Tag` kaafi hai. Order number bhi chahiye, to TestNG `priority` usi `@Test` pe likho.

`statusOf` har page ke liye 200 lautata hai, is lesson mein. Woh network call nahi hai. Woh number hai jisse assert ka shape dikhe. Asli page baad mein apna status degi. Yahan fact yeh hai ki annotation method pe lagta hai aur assert us method ke andar hai.

## Example

TestNG class neeche hai. Dono methods smoke hain. Priority alag hai.

```java
import org.testng.Assert;
import org.testng.annotations.Test;

public class SmokeChecks {
    @Test(priority = 1, groups = "smoke")
    public void homeStatus() {
        Assert.assertEquals(statusOf("home"), 200);
    }

    @Test(priority = 2, groups = "smoke")
    public void cardStatus() {
        Assert.assertEquals(statusOf("card"), 200);
    }

    static int statusOf(String page) {
        return 200;
    }
}
```

`homeStatus` pehle chalta hai kyunki priority 1 hai. `cardStatus` baad mein chalta hai kyunki priority 2 hai. Dono `statusOf` se 200 lete hain aur use expected 200 se milate hain. TestNG mein actual pehle hai.

JUnit wahi selection tag se karta hai, order ke bina.

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class HomeTag {
    @Test
    @Tag("smoke")
    void homeStatus() {
        assertEquals(200, statusOf("home"));
    }

    static int statusOf(String page) {
        return 200;
    }
}
```

Yahan expected 200 pehle hai, kyunki yeh JUnit hai. `@Tag("smoke")` method ko smoke subset mein rakhta hai. Priority yahan hai hi nahi.

Dependency yeh hai.

```xml
<dependency>
  <groupId>org.testng</groupId>
  <artifactId>testng</artifactId>
  <version>7.10.2</version>
  <scope>test</scope>
</dependency>
```

Neeche wali lines ek lesson sample hain. Pehle kaun sa method hai, yeh guess karo.

```output
homeStatus priority 1 smoke: pass
cardStatus priority 2 smoke: pass
```

Pehle `homeStatus` hai, phir `cardStatus`. Dono pass hain kyunki `statusOf` 200 deta hai. Yeh kisi company ki suite timing nahi hai. Group filter sirf smoke rakhe to yeh do methods us run mein aate hain.

Khud try karo. `cardStatus` ki priority 2 ki jagah 0 kar do. Kaun sa method pehle aata hai?

:::answer
0, 1 se chhota hai, isliye cardStatus pehle aata hai aur homeStatus baad mein. Naam card home se pehle aata hai ya nahi, yeh order nahi hai. Order number hai. Group smoke dono pe rehta hai. Data ek se doosre method mein pass nahi hota.
:::

## Common mistakes

- Priority ko data chhupane ka taala bana dena.
- TestNG ke `assertEquals` mein JUnit wala expected-pehle order likh dena.
- Group khali chhod dena aur samajhna ki method smoke mein hai.
- `@Tag` ko order number samajh lena.
- `testng` ka version pin na karna.

## Summary

- **Priority.** Chhota number pehle chalta hai. 1 home hai aur 2 card hai.
- **Group.** `groups = "smoke"` method ko smoke subset mein rakhta hai.
- **Apna data.** Har method `statusOf` khud call karta hai. Doosri field nahi padhta.
- **JUnit tag.** `@Tag("smoke")` selection hai. Woh priority nahi lagata.
- **Assert order.** TestNG actual pehle likhta hai. JUnit expected pehle likhta hai.

Agla chapter Mockito hai. Wahan `@Mock Mailer` ki `fee` 40 lautati hai aur `verify` `send("Meera")` dekhta hai.

## Practice

1. `priority = 1` aur `groups = "smoke"` ek hi annotation pe alag kya karte hain?

:::answer
priority order number hai. 1, 2 se pehle chalta hai. groups selection ka naam hai. smoke filter us method ko run mein rakhta hai. Dono @Test ke andar likhe jaate hain. Number same ho to order promise nahi hota. Khali group filter se match nahi hota.
:::

2. JUnit `@Tag("smoke")` TestNG priority kyun nahi hai?

:::answer
Tag sirf subset ka label hai. JUnit method ko order number nahi deta, kyunki tests ko independent rehna chahiye. TestNG priority tab likhte ho jab product ka order sach ho. Tag se aap smoke chun sakte ho, home ko card se pehle nahi chala sakte. Assert ka order bhi alag hai: JUnit expected pehle rakhta hai.
:::

## Interview Q&A

:::qa
TestNG ka priority aur groups kya hain?
---
priority ek order number hai. Chhota number pehle chalta hai, isliye priority 1 wala homeStatus priority 2 wale cardStatus se pehle aata hai. groups ek label hai, jaise smoke. Aap sirf us label wale methods chala sakte ho. Dono ek hi @Test pe likhe jaate hain. Number method ke naam se nahi banta.
:::

:::qa
JUnit @Tag TestNG group se kahan milta hai aur kahan nahi?
---
Dono selection ke naam hain. @Tag("smoke") method ko smoke subset mein rakhta hai, jaise groups = "smoke". JUnit us tag se order nahi lagata. TestNG priority alag number hai jo order maangta hai. Order tab likho jab product ka order sach ho. Fact ko us number pe mat tikao, kyunki doosra method apna data khud rakhta hai.
:::

:::qa
TestNG aur JUnit mein assertEquals ka order alag kyun hai?
---
TestNG Assert.assertEquals pehle actual leta hai, phir expected. Assert.assertEquals(statusOf("home"), 200) mein call actual hai aur 200 expected hai. JUnit assertEquals(200, statusOf("home")) expected pehle rakhta hai. Order ulta ho to failure ka message sahi aur galat ko badal deta hai. Jab dono frameworks padho, har call ka order usi library se padho.
:::

:::qa
Same priority pe do smoke methods ka order kya hota hai?
---
TestNG same number pe aapas ka order promise nahi karta. Default priority 0 hoti hai. Is class mein 1 aur 2 alag hain, isliye home pehle aur card baad mein hai. Aap naam ke alphabet pe bharosa mat karo. Group dono ko smoke mein rakhta hai, par group order nahi hai. Order sirf priority number hai.
:::
