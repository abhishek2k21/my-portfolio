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

`FeeMathTest` sum aur exception dono check karta hai. Expected `4` pehle hai. `fee(0)` `IllegalArgumentException` phenkti hai.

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

`MailTest` stub `40` rakhta hai aur `send("Meera")` verify karta hai. Extension `@Mock` ko null nahi rehne deti.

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

Dono dependencies test scope pe hain. `mockito-junit-jupiter` extension aur `when` aur `verify` laata hai.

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

Neeche ki line ek sample hai.

```output
Tests run: 2, Failures: 0
```

Yeh Surefire ki ek passing summary hai. `FeeMathTest` ke do methods us ginti mein baithte hain jab dono assertions pass hon. `MailTest` alag class hai aur apni ginti rakhti hai. Fail tab aata hai jab sum `4` na ho, jab `fee(0)` exception na phenke, ya jab `send` `"Meera"` se na hui ho.

Khud try karo. `assertEquals(2 + 2, 4)` fail message ko kya ulta karta hai, aur `when(mailer.send("Meera"))` kyun galat tool hai?

:::answer
Expected pehle hona chahiye. `assertEquals(2 + 2, 4)` actual ko expected ki jagah rakh deta hai, isliye fail message ulat jaata hai. `send` void hai. `when` uska return set nahi karta. `verify(mailer).send("Meera")` us call ko dekhta hai. Stub `fee` pe lagta hai, kyunki `fee` `int` deti hai.
:::

## Common mistakes

- Expected aur actual ka order ulta likhna, phir fail message ulta padhna.
- `@Test` bhoolna, taaki method test run mein aaye hi nahi.
- `assertThrows` se pehle `fee(0)` chala dena, taaki exception test tak pahunche hi nahi.
- `@Mock` bina `MockitoExtension` ke chhodna, phir field null reh jaaye.
- Void `send` pe `when` lagana, ya stub bhool kar default `0` ko fee ka rule samajhna.

## Summary

- **Ek result.** `@Test` method ek check hai, aur `assertEquals(4, 2 + 2)` tab pass hai jab dono `4` hon.
- **Exception.** `assertThrows` tab pass hai jab `fee(0)` `IllegalArgumentException` phenke, aur tab fail hai jab woh na phenke.
- **Mock.** `@Mock` aur `MockitoExtension` fake `Mailer` banate hain. `when(mailer.fee()).thenReturn(40)` return set karta hai.
- **verify.** `verify(mailer).send("Meera")` us call ko dekhta hai. Mock asli mail nahi bhejta.
- **pom.** `junit-jupiter` `5.11.4` aur `mockito-junit-jupiter` `5.14.2` test scope pe hain, application jar mein nahi.

Agla chapter Profiling hai, jahan `jcmd` aur `asprof` chalte process ka stack aur flame graph dikhate hain.

## Practice

1. `assertEquals(4, 2 + 2)` pass kyun hai, aur expected pehle kyun likhte hain?

:::answer
`2 + 2` `4` hai, isliye expected aur actual milte hain aur test pass hota hai. Expected pehle isliye hai kyunki fail message batata hai ki aap kya chahte the aur kya mila. Ulta order us message ko ulta kar deta hai. `@Test` method ko mark karti hai, warna JUnit use chalata hi nahi.
:::

2. `MailTest` asli mail kyun nahi bhejta, aur stub ke bina `fee` kya deti hai?

:::answer
`mailer` mock hai. `send` invocation record karta hai aur message nahi bhejta. `verify` dekhta hai ki call `"Meera"` se hui. `when` `fee` ko `40` deta hai, isliye `assertEquals` pass hota hai. Stub bhool jao to unstubbed `int` `0` hota hai. Woh `0` fee ka rule nahi hai. Extension ke bina `@Mock` null rehta hai.
:::

## Interview Q&A

:::qa
assertEquals aur assertThrows alag kya check karte hain?
---
assertEquals expected aur actual ko milata hai. assertEquals(4, 2 + 2) tab pass hai jab sum 4 ho. Order expected pehle hai, taaki fail message seedha rahe. assertThrows tab pass hai jab lambda us class ki exception phenke. fee(0) IllegalArgumentException phenkti hai, isliye zeroIsRejected pass hota hai. Exception na aaye ya doosri type aaye to test fail hota hai. Lambda code ko assertion ke andar chalati hai.
:::

:::qa
@Mock bina extension ke kyun null rehta hai?
---
@Mock field ko mark karta hai. Woh use bharta nahi. MockitoExtension test se pehle openMocks jaisa kaam karti hai aur fake Mailer bana deti hai. Bina @ExtendWith ke pehli call NullPointerException pe girti hai. mockito-junit-jupiter 5.14.2 yeh extension laata hai. Scope test hai, isliye yeh jar application jar mein pack nahi hoti.
:::

:::qa
when aur verify mein kaun si call kahan jaati hai?
---
when(mailer.fee()).thenReturn(40) us method pe lagta hai jo value deti hai. fee int deti hai, isliye return 40 jaayaz hai. send void hai, isliye when uspe nahi lagta. verify(mailer).send("Meera") dekhta hai ki woh call us argument se hui. Argument alag ho to verify fail hota hai. Mock mail nahi bhejta. Woh record rakhta hai.
:::

:::qa
Stub bhoolne pe fee 0 kyun dikhti hai?
---
Unstubbed int method 0 deti hai. Test assertEquals(40, mailer.fee()) pe fail hota hai, aur woh fail fee ke rule ka nahi hota. Stub gayab tha. when fee pe likho, phir 40 milta hai. verify har getter pe mat lagao. Use send pe lagao, kyunki wahi behaviour hai jo mailer se chahiye. Asli send test mein nahi hona chahiye.
:::
