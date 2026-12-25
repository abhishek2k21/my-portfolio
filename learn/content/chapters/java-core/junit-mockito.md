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

Manual testing ("`main` chalao aur console dekho") codebase badhte hi fail ho jaati hai. Automated unit tests har commit par milliseconds mein regressions pakad lete hain, aur mocks aapko bina asli emails bheje, card charge kiye, ya live database hit kiye service logic test karne dete hain.

Asli job mein yeh yahan dikhega: `src/test/java` mein business rules ke liye JUnit 5 tests likhna, Mockito se downstream HTTP/email clients stub karna, aur PR merge karne se pehle CI mein `mvn -B test` chalana.

## Definition

**JUnit 5** (`junit-jupiter`) Java ka standard unit-testing framework hai, aur **Mockito** (`mockito-junit-jupiter`) fake test doubles (**mocks**) banata hai.
- **`@Test`** method ko JUnit ke chalane ke liye mark karta hai.
- **`assertEquals(expected, actual)`** aur **`assertThrows(ExceptionClass, lambda)`** values aur exceptions verify karte hain.
- **`@Mock`** + **`@ExtendWith(MockitoExtension.class)`** mock inject karte hain; **`when(...).thenReturn(...)`** return values stub karta hai, aur **`verify(...)`** check karta hai ki method call hua ya nahi.

## How it works

### 1. JUnit Assertions (`assertEquals`, `assertThrows`)

`assertEquals(4, 2 + 2)` mein hamesha **expected** value pehle pass karein taaki failure message `"expected: <4> but was: <5>"` padhne mein saaf rahe.
- Exceptions ke liye call ko lambda mein rakhein: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Lambda ke bahar `fee(0)` call karne par `assertThrows` ke pakadne se pehle hi exception throw ho jaati hai.

### 2. Mockito (`@Mock`, `when`, `verify`)

- **`@ExtendWith(MockitoExtension.class)`:** Har test se pehle `@Mock` fields initialize karne ke liye zaroori hai; iske bina `@Mock` `null` rehta hai (`NullPointerException`).
- **Stubbing (`when`):** Jo methods value return karti hain unke liye `when(mailer.fee()).thenReturn(40)` use karein. Unstubbed methods type defaults (`0`, `false`, `null`) deti hain, jo stub bhoolne par business-logic bug lag sakti hain.
- **Verifying (`verify`):** `send(String)` jaise `void` side-effect methods ke liye `verify(mailer).send("Meera")` use karein taaki confirm ho ki woh `"Meera"` ke saath call hua, bina asli mail bheje.

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| Kya hai | Return value ya thrown exception verify karta hai | Fake dependency jo calls record karti hai |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when().thenReturn()`, `verify()` |
| Kab use karo | Pure logic aur validation rules test karne mein | External side effects (email, DB, API) isolate karne mein |
| Common pitfall | Expected aur actual arguments swap karna | `void` method par `when()` lagana, ya `MockitoExtension` bhoolna |

Kaun sa chunein? Pure business logic aur calculations ke liye JUnit assertions use karein; jab test ki jaane wali class external I/O ya side-effecting collaborators par depend kare tab Mockito mocks lagayein.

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

- `FeeMathTest` 2 `@Test` methods chalaata hai aur tab pass hota hai jab `2 + 2 == 4` aur `fee(0)` `IllegalArgumentException` throw kare.

### Khud try karo

`assertEquals(2 + 2, 4)` likhne se failure message mein kya ulta hota hai, aur `when(mailer.send("Meera"))` invalid kyun hai?

:::answer
`2 + 2` pehle rakhne se failure message ulta ho jaata hai aur actual value "expected" ki tarah dikhti hai. `send` `void` return karta hai, isliye `when()` us par return value stub nahi kar sakta—uski jagah `verify(mailer).send("Meera")` use karein.
:::

## Common mistakes

- **`assertEquals` mein expected aur actual swap karna:** Failure messages ulte dikhte hain.
- **`@ExtendWith(MockitoExtension.class)` bhoolna:** `@Mock` fields `null` reh jaati hain (`NullPointerException`).
- **`assertThrows` lambda ke bahar `fee(0)` call karna:** Assertion chalne se pehle hi exception throw ho jaati hai.
- **`void` methods par `when()` lagana:** `when()` sirf non-void methods stub karta hai; `void` calls ke liye `verify()` use karein.
- **Unstubbed `0` ko galat samajhna:** Mockito unstubbed methods ke liye type defaults (`0`, `null`, `false`) return karta hai.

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
