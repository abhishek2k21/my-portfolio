---
title: "JUnit aur Mockito"
slug: junit-mockito
section: java-core
description: "Unit test ek result check karta hai aur galat result pe fail hota hai. Mock mail bheje bina send yaad rakhta hai."
tags: ["junit", "mockito", "test"]
code: none
template: concept
---

## Why it matters

Sirf program ke chal jane ka matlab yeh nahi ki har result sahi hi hai. Aaj `2 + 2` chaar aa raha hai, par kal ek line badalne se wahi sum paanch ho sakta hai, aur aapko tab pata chalega jab koi screen par dhyaan se padhega. Unit test ek aisa method hota hai jo ek result ko khud check karta hai aur expected aur actual values alag hone par test fail kar deta hai. Asli job mein: mail bhejne wala code test ke dauran asli email nahi bhejta, kyunki ek mock sirf yeh yaad rakhta hai ki `send` call hua ya nahi.

## Definition

Unit test ek chhota method hai jo ek specific result ko verify karta hai. JUnit `@Test` se test method ko mark karta hai, aur `assertEquals` tab fail hota hai jab expected aur actual values match na karein. Mockito aapko ek fake object (mock) deta hai, jisme `when` return value set karta hai aur `verify` check karta hai ki koi method call hua ya nahi. Dono tools test classpath par rehte hain.

Chhota example: `assertEquals(4, 2 + 2)` pass hota hai, aur `verify(mailer).send("Meera")` tab pass hota hai jab `send` `"Meera"` ke saath call hua ho.

## How it works

### assertEquals expected value pehle maangta hai

`@Test` annotation kisi method ko mark karti hai taaki JUnit use dhoondh kar chala sake; bina `@Test` ke woh ek aam method rehti hai aur test run mein nahi aati. `assertEquals` pehle expected value leta hai aur baad mein actual value, isliye `assertEquals(4, 2 + 2)` dono `4` hone par pass hota hai. Expected value pehle rakhne se failure message seedha rehta hai ("expected 4 but was 5"), jabki order ulta karne par message bhi ulta padhna padta hai. Aankh se `main` ka output dekhna tabhi tak kaam karta hai jab tak aap screen dekh rahe ho—aankh koi galat line chhod sakti hai, lekin assertion khud fail kar deta hai.

`assertThrows` do cheezein leta hai: expected exception ki class, aur ek lambda jisme woh code chalega. `assertThrows(IllegalArgumentException.class, () -> fee(0))` tabhi pass hota hai jab `fee(0)` `IllegalArgumentException` throw kare; agar koi exception na aaye ya koi doosri type aaye, to test fail ho jata hai. `fee` mein `amount < 1` hone par exception throw karna woh business rule hai jise test check kar raha hai, aur lambda isliye hai taaki `assertThrows` code ko sahi waqt par khud chala sake—pehle hi call kar doge to exception assertion tak pahunchegi hi nahi.

### Mock call yaad rakhta hai

`@Mock` ek fake `Mailer` banata hai, aur `@ExtendWith(MockitoExtension.class)` test chalne se pehle us field ko initialize kar deta hai. Bina is extension ke `@Mock` `null` rehta hai aur pehli call par `NullPointerException` aa jata hai; akela annotation field nahi bharta, balki extension wahi kaam karta hai jo `MockitoAnnotations.openMocks` haath se karta.

`when(mailer.fee()).thenReturn(40)` us method ka return value set karta hai jo koi value deta hai: kyunki `fee()` `int` return karta hai, `thenReturn(40)` lagane par `assertEquals(40, mailer.fee())` pass hota hai. `send` `void` hai, isliye uspe `when` nahi lagate; balki `verify(mailer).send("Meera")` check karta hai ki `send` sach mein `"Meera"` argument ke saath call hua ya nahi. Asli mailer message bhej deta, lekin mock kuch nahi bhejta—woh sirf calls ko record karta hai.

Agar aap `fee()` ko stub karna bhool jao, to Mockito `int` ke liye default `0` return kar deta hai. Test mein `40` ki jagah `0` dekh kar lag sakta hai ki fee rule toot gaya, jabki asal mein sirf stub missing tha. Har getter par `verify` mat lagao; `verify` sirf us action ya behaviour par lagao jo zaroori hai, jaise yahan `send("Meera")`.

### pom dono jars test scope mein rakhta hai

JUnit aur Mockito classpath par tab aate hain jab aap unhe `pom.xml` mein `test` scope ke saath likhte ho: `junit-jupiter` `5.11.4` assertions aur `@Test` deta hai, jabki `mockito-junit-jupiter` `5.14.2` `@Mock` aur `MockitoExtension` deta hai. Dono ka scope `test` hone ki wajah se final application jar mein yeh pack nahi hote. In dependencies ke bina imports compile nahi honge. (Maven lifecycle pichhle chapter mein cover ho chuka hai.)

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| Kya hai | Values alag hon to test fail hota hai | Fake call yaad rakhta hai, asli kaam nahi karta |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when`, `thenReturn`, `verify` |
| Kab use karo | Result ek value ho ya exception honi ho | Mailer ko sach mein call nahi karna |
| Speed ya memory | Chhoti call, fail ka status. Asli mail nahi | Asli `send` nahi hota, jo bahar ka kaam hai |
| Common pitfall | Expected aur actual ka order ulta karna | Void `send` pe `when` lagana, ya stub bhool kar `0` padhna |

Kaun sa chunoon? Result number ho ya exception honi ho to JUnit assertion chuno, kyunki fail aankh pe nahi tikta. Mailer ko sach mein call nahi karna ho to Mockito chuno, kyunki `verify` record dekhta hai aur mail nahi jaati.

## Example

`FeeMathTest` `assertEquals` se sum aur `assertThrows` se exception dono check karta hai. Expected value `4` pehle likhi gayi hai, aur `fee(0)` `IllegalArgumentException` throw karta hai.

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

`MailTest` `fee()` ko `40` return karne ke liye stub karta hai aur verify karta hai ki `send("Meera")` call hua, jabki `MockitoExtension` test se pehle `@Mock` field ko initialize kar deta hai.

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

Dono dependencies `pom.xml` mein `<scope>test</scope>` par hain, jahan `mockito-junit-jupiter` extension, `when`, aur `verify` deta hai.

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

Ek passing Surefire run aisa dikhta hai:

```output
Tests run: 2, Failures: 0
```

Yeh summary `FeeMathTest` ke do passing `@Test` methods dikhati hai (`MailTest` ek alag class hai jiska apna test count hota hai). Agar `2 + 2` `4` na ho, `fee(0)` exception na throw kare, ya `send` `"Meera"` ke saath call na ho, to test fail ho jata hai.

Khud try karo: `assertEquals(2 + 2, 4)` likhne se failure message kaise ulta hota hai, aur `when(mailer.send("Meera"))` galat tool kyun hai?

:::answer
Kyunki `assertEquals` pehle expected value maangta hai, `assertEquals(2 + 2, 4)` likhne se actual value expected ki jagah chali jaati hai aur failure message ulta padhna padta hai. Doosri taraf `send` `void` return karta hai, isliye us par `when` nahi lagta—uski call check karne ke liye `verify(mailer).send("Meera")` use karein, aur `when` ko `fee()` jaise value return karne wale methods par lagayein.
:::

## Common mistakes

- `assertEquals` mein expected aur actual arguments ka order ulta likhna, jisse failure message ulta dikhe.
- Test method par `@Test` lagana bhoolna, jisse JUnit use test run mein shaamil hi na kare.
- `assertThrows` lambda ke bahar `fee(0)` call kar dena, jisse exception assertion tak pahunchne se pehle hi test ruk jaaye.
- `@ExtendWith(MockitoExtension.class)` ke bina `@Mock` use karna, jisse field `null` reh jaaye.
- `send` jaise `void` method par `when` lagana, ya stub bhoolne par milne wale default `0` ko asli fee rule ki galti samajh lena.

## Summary

- **Assertions.** `@Test` ek test method ko mark karta hai, aur `assertEquals(4, 2 + 2)` expected aur actual match hone par pass hota hai.
- **Exceptions.** `assertThrows` tabhi pass hota hai jab lambda expected `IllegalArgumentException` throw kare.
- **Mocks.** `MockitoExtension` ke saath `@Mock` ek fake `Mailer` banata hai, aur `when(mailer.fee()).thenReturn(40)` uska return value set karta hai.
- **Verification.** `verify(mailer).send("Meera")` bina asli email bheje check karta hai ki `send` `"Meera"` ke saath call hua.
- **Test scope.** `junit-jupiter` `5.11.4` aur `mockito-junit-jupiter` `5.14.2` `<scope>test</scope>` mein rehte hain, application jar mein pack nahi hote.

Agla chapter Profiling hai, jahan `jcmd` aur `asprof` chalte process ka stack aur flame graph dikhate hain.

## Practice

1. `assertEquals(4, 2 + 2)` pass kyun hota hai, aur expected value pehle kyun likhte hain?

:::answer
`2 + 2` `4` deta hai jo expected `4` se match karta hai, isliye test pass hota hai. Expected value pehle rakhne se failure message seedha rehta hai ("expected 4 but was ..."); order ulta karne par message bhi ulta ho jata hai. Method par `@Test` lagana zaroori hai taaki JUnit use chala sake.
:::

2. `MailTest` asli email kyun nahi bhejta, aur agar aap `fee()` ko stub karna bhool jayein to woh kya return karega?

:::answer
`mailer` ek Mockito mock hai, isliye `send("Meera")` asli mail bhejne ke bajay sirf call record karta hai aur `verify` use check karta hai. `when(mailer.fee()).thenReturn(40)` `fee()` ko `40` return karne ke liye stub karta hai; bina stub ke Mockito `int` ke liye default `0` deta hai, jise fee rule ki galti nahi samajhna chahiye. `MockitoExtension` ke bina `mailer` `null` rehta hai.
:::

## Interview Q&A

:::qa
assertEquals aur assertThrows kya alag-alag check karte hain?
---
`assertEquals` check karta hai ki actual value expected value ke barabar hai ya nahi (`assertEquals(4, 2 + 2)`), jisme expected value pehle aati hai taaki failure message saaf rahe. `assertThrows` check karta hai ki lambda chalane par expected class ki exception aati hai ya nahi—jaise `fee(0)` par `IllegalArgumentException`—aur agar koi exception na aaye ya galat type aaye to test fail ho jata hai.
:::

:::qa
MockitoExtension ke bina @Mock field null kyun rehta hai?
---
`@Mock` sirf field ko mark karta hai, use instantiate nahi karta. `@ExtendWith(MockitoExtension.class)` har test chalne se pehle `@Mock` fields ko initialize karta hai (jaise manually `MockitoAnnotations.openMocks` karta hai). Extension ke bina mock par method call karne par `NullPointerException` aa jata hai.
:::

:::qa
Mockito mein when() aur verify() kab use karte hain?
---
`when(...).thenReturn(...)` un methods par lagta hai jo koi value return karti hain, jaise `when(mailer.fee()).thenReturn(40)` jahan `fee()` `int` return karta hai. Kyunki `send()` `void` hai, us par `when` nahi lag sakta; uski jagah `verify(mailer).send("Meera")` use karke check karte hain ki side-effect method sahi argument ke saath call hua, bina asli email bheje.
:::

:::qa
Stub bhoolne par int method 0 kyun return karta hai, aur ise galat kyun nahi samajhna chahiye?
---
Default taur par Mockito unstubbed methods ke liye type defaults return karta hai (`int` ke liye `0`, `boolean` ke liye `false`, objects ke liye `null`). Agar `assertEquals(40, mailer.fee())` `0` ki wajah se fail ho, to iska matlab aam taur par yeh hota hai ki `when(mailer.fee()).thenReturn(40)` stub missing hai, na ki fee logic mein koi bug hai. `verify` ko har getter par lagane ke bajay `send("Meera")` jaise zaroori side effects par lagayein.
:::
