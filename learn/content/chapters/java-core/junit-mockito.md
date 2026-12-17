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

Program chal gaya, iska matlab har result sahi hai, yeh wada nahi. Aaj `2 + 2` chaar hai. Kal koi line badal de to wahi sum paanch ho sakta hai, aur aapko tab pata chale jab koi screen padhe. Unit test woh method hai jo ek result check karta hai aur values alag hon to fail kehta hai. Asli job mein mail bhejne wala code test ke dauran asli mail nahi bhejta, kyunki mock sirf yeh yaad rakhta hai ki `send` hua ya nahi.

## Definition

Unit test ek chhota method hai jo ek result check karta hai. English mein ise unit test kehte hain. JUnit `@Test` se method mark karta hai aur `assertEquals` tab fail karta hai jab expected aur actual alag hon. Mockito ek fake mailer deta hai. `when` return set karta hai, aur `verify` call ko dekhta hai. Chhota example: `assertEquals(4, 2 + 2)` pass hai, aur `verify(mailer).send("Meera")` tab pass hai jab `send` us naam se hui ho.

## How it works

### assertEquals expected pehle maangta hai

`@Test` annotation method ko mark karti hai, taaki JUnit use dhundh kar chala sake. Bina is mark ke method ek ordinary method rehti hai aur test run mein nahi aati. `assertEquals` expected value pehle leta hai aur actual value baad mein. `assertEquals(4, 2 + 2)` tab pass hai jab dono `4` hon. Order isliye expected pehle hai kyunki fail message yeh batata hai ki aap kya chahte the aur kya mila. Ulta order message ko ulta padhwa deta hai. Aankh se `main` padhna ek check hai jab aap screen dekh rahe ho. Aankh ek galat line chhod sakti hai. Assertion khud fail karti hai.

`assertThrows` do cheezein leta hai: exception ka class, aur woh code jo chalna hai. `assertThrows(IllegalArgumentException.class, () -> fee(0))` tab pass hai jab `fee(0)` usi type ki exception phenke. Exception na aaye to test fail hota hai. Doosri type aaye to bhi fail hota hai. `fee` amount `1` se chhota ho to `IllegalArgumentException` phenkti hai aur message `fee` rakhti hai. Yeh `if` test ka counter nahi hai. Yeh woh rule hai jise test check karta hai. Lambda isliye hai kyunki assertion ko code tab chalana hai jab woh khud taiyaar ho, pehle nahi. Pehle chala doge to exception test tak pahunchti hi nahi.

### Mock call yaad rakhta hai

`@Mock` ek fake `Mailer` banata hai. `@ExtendWith(MockitoExtension.class)` test se pehle us field ko bhar deta hai. Bina extension ke `@Mock` null rehta hai aur pehli call `NullPointerException` pe girti hai. Annotation akeli field nahi bharti. Extension wahi kaam karti hai jo `MockitoAnnotations.openMocks` haath se karta.

`when(mailer.fee()).thenReturn(40)` us method ka return set karta hai jo value deti hai. `fee` `int` deti hai, isliye `thenReturn(40)` jaayaz hai. `assertEquals(40, mailer.fee())` stub ko check karta hai. `send` value nahi deti. `when` us void call ka return set nahi karta. `verify(mailer).send("Meera")` dekhta hai ki `send` us argument se hui. Argument alag ho to verify fail hota hai. Asli mailer message bhej deta. Mock kuch nahi bhejta. Woh invocation record karta hai.

Stub bhool jao to `fee` default `0` deti hai, kyunki unstubbed `int` zero hota hai. Test phir `40` ki jagah `0` dekh sakta hai aur aap maan lete ho ki fee rule toota. Rule nahi toota. Stub gayab tha. `verify` har getter pe mat lagao. Us call pe lagao jo behaviour hai, yahan `send("Meera")`.

### pom dono jars test pe rakhta hai

JUnit aur Mockito classpath pe tab aate hain jab build file unhe test scope mein likhe. `junit-jupiter` `5.11.4` assertions aur `@Test` deta hai. `mockito-junit-jupiter` `5.14.2` `@Mock` aur `MockitoExtension` deta hai. Dono ka scope `test` hai, isliye application jar inhe pack nahi karti. Bina in coordinates ke import compile nahi hota. Yeh page Maven lifecycle dobara nahi padhta. Woh pichhle chapter mein hai. Yahan snippet sirf itna hai ki in do classes ko kaun si dependency chahiye.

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
