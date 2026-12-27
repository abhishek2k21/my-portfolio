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

### AAA pattern, JUnit assertions, aur `assertThrows` lambda

Har unit test ko **AAA (Arrange–Act–Assert)** pattern mein likho: **Arrange** mein inputs aur stubs set karo, **Act** mein test hone wali method call karo, aur **Assert** mein return value ya interaction verify karo. Is teen-step structure se test failures mahinon baad bhi turant samajh aa jaati hain.

`assertEquals(4, 2 + 2)` mein argument order par dhyaan do: **expected** value hamesha pehle aati hai aur **actual** expression baad mein. Agar aapne inhe palat diya aur test fail hua, to JUnit ulta message dikhayega (`"expected: <5> but was: <4>"`), aur aap galat bug dhoondhne lagoge.

Exception check karne ke liye `Executable` lambda pass karna zaroori hai: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Lambda kyun? Kyunki `assertThrows` ka doosra parameter `Executable` functional interface maangta hai (`void execute() throws Throwable`). Bina `() ->` ke seedha `assertThrows(IllegalArgumentException.class, fee(0))` likhne par code **compile hi nahi hota** (type mismatch error aata hai, kyunki Java ko `Executable` chahiye, `fee(0)` ka `int` ya `void` return type nahi).

### Mockito ke `@Mock`, strict stubs, `verify`, aur `spy` ko trace karein

Sirf `@Mock Mailer mailer;` likhna kaafi nahi hai—`@Mock` bas ek marker hai, iske bina `mailer` `null` rehta hai aur `NullPointerException` aata hai. Test class par `@ExtendWith(MockitoExtension.class)` lagane se har `@Test` se pehle saare `@Mock` fields initialize hote hain **aur** default mein **strict stubbing** chalu rehti hai: agar aapne koi `when(...)` stub likha jo test mein kabhi use hi nahi hua, to Mockito `UnnecessaryStubbingException` throw karta hai, aur agar stubbed method ko alag arguments se call kiya jaaye, to `PotentialStubbingProblem` aata hai—taaki dead ya mismatched stubs bugs na chhupayein.

Test doubles taiyaar hone ke baad sahi tool chunein:
- **`when(...).thenReturn(...)` se stubbing:** `@Mock` ki value-returning methods, jaise `when(mailer.fee()).thenReturn(40)`, ka jawab pehle se tay karein. Unstubbed methods smart defaults deti hain (numbers ke liye `0`, `boolean` ke liye `false`, `List`/`Set`/`Map` ke liye empty collections, `Optional` ke liye `Optional.empty()`, aur baaki objects ke liye `null`).
- **`verify(...)` se verification:** `send` `void` return karta hai isliye `when(mailer.send("Meera"))` nahi chalega. **Act** mein call chalne dein aur **Assert** mein `verify(mailer).send("Meera")` check karein.
- **`Mockito.spy(...)` se partial mocking:** `@Mock` har method fake karta hai, jabki **`spy`** ek asli object ko wrap karta hai taaki unstubbed methods asli code chalayein. Spy ko stub karte waqt `when(spy.baseFee()).thenReturn(10)` ke bajay **`doReturn(10).when(spy).baseFee()`** use karein—kyunki `when(spy.baseFee())` mein Java pehle *asli* `baseFee()` chala deta hai (jisse side effect ya exception aa sakti hai), jabki `doReturn(...).when(spy)` bina asli method chalaye safely stub karta hai.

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

Ab `MailTest` strict stubs (`@ExtendWith(MockitoExtension.class)`) aur **Arrange–Act–Assert** ke saath full `@Mock` aur `doReturn(...).when(...)` wala partial `Mockito.spy` dono dikhata hai.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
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
        // Arrange
        when(mailer.fee()).thenReturn(40);
        // Act
        int charged = mailer.fee();
        mailer.send("Meera");
        // Assert
        assertEquals(40, charged);
        verify(mailer).send("Meera");
    }

    @Test
    void spyOverridesOnlyStubbedMethod() {
        // Arrange: spy wraps a real FeeCalculator; doReturn avoids calling real baseFee()
        FeeCalculator spyCalc = spy(new FeeCalculator());
        doReturn(10).when(spyCalc).baseFee();
        // Act
        int total = spyCalc.totalWithTax(5);
        // Assert: real totalWithTax ran, using stubbed baseFee() = 10
        assertEquals(15, total);
    }
}

interface Mailer {
    int fee();
    void send(String name);
}

class FeeCalculator {
    int baseFee() {
        throw new IllegalStateException("hits live pricing table");
    }

    int totalWithTax(int tax) {
        return baseFee() + tax;
    }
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
Tests run: 4, Failures: 0
```

Test suite chalane par upar dikhaye gaye chaaron `@Test` methods (`FeeMathTest` mein 2 aur `MailTest` mein 2) zero failures ke saath pass hote hain.

### Khud try karo

`assertEquals(2 + 2, 4)` likhne se failure message mein kya ulta hota hai, aur `when(mailer.send("Meera"))` invalid kyun hai?

:::answer
`2 + 2` pehle rakhne se failure message ulta ho jaata hai aur actual value "expected" ki tarah dikhti hai. `send` `void` return karta hai, isliye `when()` us par return value stub nahi kar sakta—uski jagah `verify(mailer).send("Meera")` use karein.
:::

## Common mistakes

- `assertEquals(expected, actual)` mein `expected` aur `actual` ko palat dena, jisse failure messages ulte print hote hain.
- Test class par `@ExtendWith(MockitoExtension.class)` lagana bhool jaana, jisse `@Mock` fields `null` reh kar `NullPointerException` deti hain.
- `assertThrows` mein `() -> fee(0)` lambda ke bajay seedha `fee(0)` pass karna, jo type mismatch ke kaaran compile hi nahi hota kyunki `assertThrows` ko `Executable` chahiye.
- `Mockito.spy` par `doReturn(...).when(spy).method()` ke bajay `when(spy.method()).thenReturn(...)` likhna, jisse stubbing se pehle asli method chal jaati hai.
- Mock se aane wale `0` ya `null` ko code ka bug samajh lena, jabki aap sirf `when(...).thenReturn(...)` lagana bhool gaye the.

## Summary

- `@Test` methods ko **AAA (Arrange–Act–Assert)** mein likhein aur `assertEquals(expected, actual)` mein expected value pehle rakhein.
- `assertThrows(IllegalArgumentException.class, () -> fee(0))` ko `Executable` lambda chahiye; seedha `fee(0)` likhna compile-time type error deta hai.
- `@ExtendWith(MockitoExtension.class)` `@Mock` fields initialize karta hai aur **strict stubs** enforce karta hai (unused stubs par `UnnecessaryStubbingException` aur galat arguments ke saath call par `PotentialStubbingProblem`).
- `when(...).thenReturn(...)` return values stub karta hai, jabki `verify(mailer).send("Meera")` side-effect calls check karta hai.
- `Mockito.spy` partial mocking ke liye asli object wrap karta hai—asli method chalne se bachane ke liye `doReturn(...).when(spy)` use karein.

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
MockitoExtension ke bina @Mock field null kyun rehta hai, aur strict stubs kya hain?
---
`@Mock` sirf field ko mark karta hai; `@ExtendWith(MockitoExtension.class)` har test se pehle mocks inject karta hai aur default mein strict stubbing chalu rakhta hai, jo unused stubs par `UnnecessaryStubbingException` aur stubbed method ko galat arguments se call karne par `PotentialStubbingProblem` throw karke test fail kar deta hai.
:::

:::qa
Mockito.spy @Mock se kaise alag hai, aur spy ke saath doReturn().when(spy) kyun behtar hai?
---
`@Mock` har method fake karta hai, jabki `Mockito.spy` asli object ko wrap karta hai taaki unstubbed methods asli code chalayein. `doReturn(val).when(spy).method()` isliye safer hai kyunki `when(spy.method())` stub karne se pehle asli method call kar deta hai.
:::

:::qa
Mockito mock par unstubbed method call karne se kya hota hai?
---
Mockito smart defaults return karta hai: numbers ke liye `0`, `boolean` ke liye `false`, `List`/`Set`/`Map` ke liye empty collections (`[]`, `{}`), `Optional` ke liye `Optional.empty()`, aur baaki objects ke liye `null`. Agar test mein achanak default value dikhe, to check karein ki aap `when(...).thenReturn(...)` stub lagana to nahi bhool gaye.
:::

### Interview me ye bolo:

- "Unit tests ko AAA (*Arrange, Act, Assert*) mein likhte hain—JUnit 5 assertions check karta hai aur Mockito DB/API dependencies ko mock karta hai."
- "`assertThrows` mein `() ->` lambda dena zaroori hai kyunki direct method call dene par `Executable` type mismatch se code compile hi nahi hota."
- "`MockitoExtension` strict stubs enforce karke unused stubs (`UnnecessaryStubbingException`) aur wrong-argument stub calls (`PotentialStubbingProblem`) pakadta hai, aur partial mock `spy` par real call rokne ke liye `doReturn(...).when(spy)` lagate hain."
