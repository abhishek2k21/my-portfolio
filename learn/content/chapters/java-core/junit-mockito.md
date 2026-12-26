---
title: "JUnit aur Mockito"
slug: junit-mockito
section: java-core
description: "JUnit @Test assertions se return values aur exceptions verify karta hai; Mockito bina asli side effects ke dependencies stub aur calls verify karta hai."
tags: ["junit", "mockito", "test"]
code: none
template: concept
---

## Why it matters

Shuruat mein hum sab "testing" ke naam par `main` chala kar console mein `System.out.println` dekh lete hain. Par jaise hi project mein 15–20 classes aati hain, har chhote change ke baad haath se 50 edge cases check karna namumkin ho jaata hai. Aur socho agar aapka method asli email bhejta ho, payment card charge karta ho, ya live database hit karta ho—har test run par woh sab chalana bilkul nahi chahenge.

JUnit aapko har commit par milliseconds mein chalne wale automated pass/fail checks deta hai, aur Mockito un slow ya side-effect karne wali dependencies ko controllable fakes se replace kar deta hai.

## Definition

**JUnit 5** (`junit-jupiter`) Java ka standard unit-testing framework hai, aur **Mockito** (`mockito-junit-jupiter`) ek mocking library hai jo fake test doubles (**mocks**) banati hai.

Aap test methods par **`@Test`** lagate ho, return values **`assertEquals(expected, actual)`** se check karte ho, aur exceptions **`assertThrows(ExceptionClass, lambda)`** se. Jab koi class `Mailer` jaisi external dependency par depend kare, to **`@Mock`** aur **`@ExtendWith(MockitoExtension.class)`** ek fake object inject karte hain jahan **`when(...).thenReturn(...)`** return values set karta hai aur **`verify(...)`** check karta hai ki method call hua ya nahi.

## How it works

### JUnit assertions aur `assertThrows` lambda ka raaz

`assertEquals(4, 2 + 2)` mein argument order par dhyaan do: **expected** value hamesha pehle aati hai aur **actual** expression baad mein. Agar aapne inhe palat diya aur test fail hua, to JUnit ulta message dikhayega (`"expected: <5> but was: <4>"`), aur aap galat bug dhoondhne lagoge.

Exception check karne ke liye call ko lambda mein rakhna zaroori hai: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Lambda kyun? Kyunki agar aapne bina `() ->` ke `fee(0)` likh diya, to Java `assertThrows` shuru hone se *pehle* hi `fee(0)` chala dega aur exception pakadne ke bajay test khud crash ho jayega.

### Mockito ke `@Mock`, `when`, aur `verify` ko trace karein

Sirf `@Mock Mailer mailer;` likhna kaafi nahi hai—`@Mock` bas ek marker hai, iske bina `mailer` `null` rehta hai aur turant `NullPointerException` aata hai. Test class par `@ExtendWith(MockitoExtension.class)` lagane se JUnit har `@Test` se pehle Mockito ko saare `@Mock` fields banane aur inject karne deta hai.

Mock ban jaane ke baad aap do kaam karte ho:
- **`when(...).thenReturn(...)` se stubbing:** Jo methods value return karti hain, jaise `when(mailer.fee()).thenReturn(40)`, unka jawab aap pehle se fix kar dete ho. Agar kisi method ko stub karna bhool gaye, to Mockito crash nahi hota—woh chupchap default value (`0`, `false`, ya `null`) de deta hai, isliye test mein achanak `0` dikhe to samjho `when(...)` chhoot gaya hai.
- **`verify(...)` se verification:** Aap `when(mailer.send("Meera"))` nahi likh sakte kyunki `send` `void` return karta hai—wahan koi return value hai hi nahi. Uske bajay code ko `mailer.send("Meera")` chalane do aur phir `verify(mailer).send("Meera")` se pakka karo ki call `"Meera"` ke saath hui, bina ek bhi asli email bheje.

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| Kya hai | Return value ya thrown exception verify karta hai | Fake dependency jo calls record karti hai |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when().thenReturn()`, `verify()` |
| Kab use karo | Pure logic aur validation rules test karne mein | External side effects (email, DB, API) isolate karne mein |
| Common pitfall | Expected aur actual arguments swap karna | `void` method par `when()` lagana, ya `MockitoExtension` bhoolna |

Pure calculations aur validation rules ke liye sirf JUnit assertions kaafi hain; jab test ki jaane wali class bahar ke collaborators (email, DB, HTTP) se baat kare tab Mockito mocks lagayein.

## Example

Pehle `FeeMathTest` `assertEquals` se calculation aur `assertThrows` se error rule verify karta hai.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class FeeMathTest {
    @Test
    void twoPlusTwoIsFour() {
        // expected value comes first, then the actual sum
        assertEquals(4, 2 + 2);
    }

    @Test
    void zeroIsRejected() {
        // assertThrows passes only when fee throws that type
        assertThrows(IllegalArgumentException.class, () -> fee(0));
    }

    static int fee(int amount) {
        if (amount < 1) {
            throw new IllegalArgumentException("fee");
        }
        return amount;
    }
}
```

Ab `MailTest` `mailer.fee()` ko `40` return karne ke liye stub karta hai aur verify karta hai ki `send("Meera")` call hua, bina asli email bheje.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class MailTest {
    @Mock
    Mailer mailer;

    @Test
    void sendRecordsTheName() {
        // the mock returns 40, and verify checks send was called with Meera
        when(mailer.fee()).thenReturn(40);
        assertEquals(40, mailer.fee());
        mailer.send("Meera");
        verify(mailer).send("Meera");
    }
}

interface Mailer {
    int fee();
    void send(String name);
}
```

Dono dependencies ko `pom.xml` mein `<scope>test</scope>` mein rakhein:

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.4</version>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.mockito</groupId>
  <artifactId>mockito-junit-jupiter</artifactId>
  <version>5.14.2</version>
  <scope>test</scope>
</dependency>
```

**Expected output**

```output
Tests run: 2, Failures: 0
```

`FeeMathTest` 2 `@Test` methods chalaata hai aur tab pass hota hai jab `2 + 2 == 4` aur `fee(0)` `IllegalArgumentException` throw kare.

### Khud try karo

`assertEquals(2 + 2, 4)` likhne se failure message mein kya ulta hota hai, aur `when(mailer.send("Meera"))` invalid kyun hai?

:::answer
`2 + 2` pehle rakhne se failure message ulta ho jaata hai aur actual value "expected" ki tarah dikhti hai. `send` `void` return karta hai, isliye `when()` us par return value stub nahi kar sakta—uski jagah `verify(mailer).send("Meera")` use karein.
:::

## Common mistakes

- `assertEquals(expected, actual)` mein `expected` aur `actual` ko palat dena, jisse failure messages ulte print hote hain.
- Test class par `@ExtendWith(MockitoExtension.class)` lagana bhool jaana, jisse `@Mock` fields `null` reh kar `NullPointerException` deti hain.
- `assertThrows` ke andar `() -> fee(0)` lambda ke bajay seedha `fee(0)` call kar dena.
- `void` method par `verify(...)` ke bajay `when(...)` lagane ki koshish karna.
- Mock se aane wale `0` ya `null` ko code ka bug samajh lena, jabki aap sirf `when(...).thenReturn(...)` lagana bhool gaye the.

## Summary

- `@Test` JUnit 5 test methods mark karta hai; `assertEquals(expected, actual)` expected ko pehle rakh kar values check karta hai.
- `assertThrows(IllegalArgumentException.class, () -> fee(0))` verify karta hai ki lambda expected exception throw kare.
- `@ExtendWith(MockitoExtension.class)` har test se pehle `@Mock` fields initialize karta hai.
- `when(mailer.fee()).thenReturn(40)` return values stub karta hai, jabki `verify(mailer).send("Meera")` `void` side effects check karta hai.
- `junit-jupiter` (`5.11.4`) aur `mockito-junit-jupiter` (`5.14.2`) dono `<scope>test</scope>` mein rehte hain.

Aage `Profiling` CPU aur memory bottlenecks diagnose karne ke liye `jps`, `jcmd`, JFR, aur `asprof` flame graphs cover karta hai.

## Practice

1. `assertEquals(4, 2 + 2)` pass kyun hota hai, aur `4` pehle kyun aata hai?

:::answer
`2 + 2` `4` ke barabar hai. Expected value (`4`) pehle pass karne se failure messages sahi rehte hain (`expected: <4> but was: <...>`).
:::

2. `MailTest` asli email kyun nahi bhejta, aur agar aap `when(...)` bhool jayein to `mailer.fee()` kya return karega?

:::answer
`mailer` ek Mockito `@Mock` hai, isliye `send("Meera")` sirf `verify()` ke liye invocation record karta hai. `when(mailer.fee()).thenReturn(40)` ke bina Mockito `int` ke liye default `0` return karta hai.
:::

## Interview Q&A

:::qa
assertEquals aur assertThrows mein kya farak hai?
---
`assertEquals(expected, actual)` verify karta hai ki returned value expected se match kare, jabki `assertThrows(ExceptionClass, () -> ...)` lambda chalaata hai aur expected exception type throw na hone par fail ho jaata hai.
:::

:::qa
MockitoExtension ke bina @Mock field null kyun rehta hai?
---
`@Mock` sirf field ko mark karta hai. `@ExtendWith(MockitoExtension.class)` (ya `MockitoAnnotations.openMocks`) har test chalne se pehle mock ko instantiate aur inject karta hai.
:::

:::qa
Mockito mein when() vs verify() kab use karte hain?
---
Non-void methods (`fee()`) par return values stub karne ke liye `when(...).thenReturn(...)` use karein, aur `void` ya side-effecting method (`send("Meera")`) expected arguments ke saath call hua ya nahi yeh check karne ke liye `verify(...)` use karein.
:::

:::qa
Mockito mock par unstubbed method call karne se kya hota hai?
---
Mockito type ki default value return karta hai (`int` ke liye `0`, `boolean` ke liye `false`, objects ke liye `null`). Agar test mein achanak `0` dikhe, to check karein ki aap `when(...).thenReturn(...)` stub lagana to nahi bhool gaye.
:::
