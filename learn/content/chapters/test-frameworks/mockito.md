---
title: "Mockito"
slug: mockito
section: test-frameworks
description: "MockitoExtension @Mock Mailer banata hai. when(mailer.fee()).thenReturn(40) stub hai. verify(mailer).send(\"Meera\") call check karta hai."
tags: ["mockito", "mock", "verify"]
code: none
template: concept
---

## Why it matters

Agar aap tests mein asli mail server chalaoge, to har run pe asli emails jayengi aur fee network pe depend karegi; aur agar `Mailer` ko bina mock ke `null` chhod doge, to `fee()` call karte hi test crash ho jayega. Interviews mein `when` aur `verify` ka farq isliye poochha jaata hai kyunki asli job mein mail test `when` se fee `40` stub karta hai aur `verify` se `send("Meera")` call pakadta hai.

## Definition

Mockito ek mocking library hai jo kisi interface ka fake (mock) object banati hai aur uspe hone wali saari calls record karti hai. `@ExtendWith(MockitoExtension.class)` test se pehle `@Mock` fields ko taiyaar karta hai, `when(mailer.fee()).thenReturn(40)` return value stub karta hai, aur `verify(mailer).send("Meera")` check karta hai ki `send` sach mein `"Meera"` ke saath call hui ya nahi.

Iske liye `mockito-junit-jupiter` `5.14.2` ke saath `junit-jupiter` `5.11.4` chahiye hota hai, kyunki `@Test` annotation JUnit se hi aati hai.

## How it works

### Extension mock ko null nahi rehne deti

Sirf `@Mock` likh dene se field apne aap nahi bharti—kisi ko Mockito ko bolna padta hai ki test se pehle annotations scan kare. Class ke upar `@ExtendWith(MockitoExtension.class)` lagane se har test ke pehle `mailer` ka naya mock ban jaata hai aur woh `null` nahi rehta; bina extension ke `mailer.fee()` turant `NullPointerException` dekar gir jayega.

Yahan `Mailer` ek interface hai jisme `fee()` `int` lautata hai aur `send(String)` kuch return nahi karta. Mockito bina kisi asli SMTP server ko start kiye memory mein ek mock object bana deta hai jo calls yaad rakhta hai.

### when jawab rakhta hai, verify call padhta hai

`when(mailer.fee()).thenReturn(40)` ek **stub** hai: jab bhi test `mailer.fee()` call karega, mock `40` lautayega. Bina stub ke `fee()` Java ka default `0` lautata hai, jo galat setup ko chhupa sakta hai. `thenReturn(40)` sirf `fee()` pe lagta hai; `send` kuch return nahi karta isliye use stub karne ke bajaye `verify` se check karte hain.

`verify(mailer).send("Meera")` check karta hai ki `send` ek baar exact `"Meera"` argument ke saath call hui. Agar `send` call hi na ho, `"Asha"` ke saath ho, ya do baar ho jaaye, to `verify` fail ho jaata hai. Hamesha **stub -> call -> verify** ka order rakho: `assertEquals(40, mailer.fee())` return value check karta hai aur `verify` side effect, isliye dono alag sawal hain.

### pom do libraries jodta hai

`org.mockito:mockito-junit-jupiter:5.14.2` Mockito core aur `MockitoExtension` laata hai, jabki `@Test` aur assertions `junit-jupiter` `5.11.4` se aate hain—dono `test` scope mein rehte hain. `org.mockito.Mockito` se `when` aur `verify` ko static import karne se test code saaf aur padhne layak rehta hai.

| | when / thenReturn | verify |
| --- | --- | --- |
| Kya hai | Call ka jawab | Call hui ya nahi |
| Syntax | `when(mailer.fee()).thenReturn(40)` | `verify(mailer).send("Meera")` |
| Kab use karo | Method kuch lautati ho | Method ka side effect dekhna ho |
| Speed ya memory | Ek stub, koi network nahi | Recorded calls padhna |
| Common pitfall | Stub bhool kar 0 ko 40 maan lena | Argument `"Asha"` ko Meera maan lena |

Dono rakho jab test fee bhi padhta hai aur send bhi karta hai. Sirf stub se aap yeh nahi jaante ki `send` hui. Sirf verify se aap fee ka number nahi jaante.

`verify` call ko dubara nahi chalata. Woh pehle se record ki hui call padhta hai. Isliye `send("Meera")` verify se pehle likhi hai. Ulta order ho to record khali rehta hai aur verify fail hota hai, chahe aap agle line pe send kar do. Mock har call ka method naam aur argument rakhta hai. Fee ki do calls, ek stub ke andar `when` ki aur ek `assertEquals` ki, dono record hoti hain. `when` wali call stub lagane ke liye hoti hai. Assert wali call jawab check karti hai. `verify` yahan `fee` ko nahi dekh raha. Woh sirf `send` dekh raha hai. Aap `verify(mailer).fee()` tab likhte jab fee ka hona bhi fact ho. Is test mein fee ka fact number 40 hai, call count nahi.

Extension ke bina `@Mock` likhna annotation ko sajawat bana deta hai. Field null rehti hai. Pehli line `fee()` pe girti hai. Isliye class pe `@ExtendWith` pehle aata hai, field baad mein.

## Example

Test neeche hai. Interface usi file mein hai taaki copy ek jagah rahe.

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MailCheck {
    @Mock
    Mailer mailer;

    @Test
    void feeAndSend() {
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

`when` fee ko 40 deta hai. `assertEquals` wahi 40 maangta hai. `send("Meera")` call hai. `verify` us call ko Meera ke saath dekhta hai.

```xml
<dependency>
  <groupId>org.mockito</groupId>
  <artifactId>mockito-junit-jupiter</artifactId>
  <version>5.14.2</version>
  <scope>test</scope>
</dependency>
```

Neeche wali lines ek lesson sample hain. Verify kya maangta hai, yeh guess karo.

```output
feeAndSend: pass
verify send Meera: pass
```

Dono pass hain, is lesson sample mein. Fee 40 stub se aayi. Send Meera ke saath hui. Yeh kisi company ka mail log nahi hai. `send("Asha")` hota to verify fail hota.

Khud try karo. `when` line hata do aur `assertEquals(40, mailer.fee())` rehne do. `fee()` kya lautati hai?

:::answer
Int ka default 0 hai, isliye fee() 0 lautati hai. assertEquals 40 maangta hai, isliye woh fail hota hai. verify tab bhi send("Meera") dekh sakta hai, kyunki send ka stub zaroori nahi tha. Stub aur verify alag hain. Extension ke bina mailer null rehta.
:::

## Common mistakes

- `@ExtendWith(MockitoExtension.class)` bhoolna, taaki `@Mock` null rahe.
- `when` na likhna aur 0 ko fee 40 maan lena.
- `verify(mailer).send("Meera")` ko `"Asha"` se pass maan lena.
- Sirf stub rakhna aur `send` hui ya nahi yeh na dekhna.
- `mockito-junit-jupiter` `5.14.2` ki jagah version khali chhod dena.

## Summary

- **Extension.** `MockitoExtension` `@Mock Mailer` ko null nahi rehne deti.
- **Stub.** `when(mailer.fee()).thenReturn(40)` fee ka jawab 40 rakhta hai.
- **Assert.** `assertEquals(40, mailer.fee())` us stub ko check karta hai.
- **Verify.** `verify(mailer).send("Meera")` argument ke saath call maangta hai.
- **Library.** `mockito-junit-jupiter` `5.14.2` extension laati hai. `@Test` JUnit se aata hai.

Agla course Performance Testing hai. Wahan load, stress, soak, aur spike ka sawal shuru hota hai.

## Practice

1. `when(mailer.fee()).thenReturn(40)` aur `verify(mailer).send("Meera")` alag kya dekhte hain?

:::answer
when fee ka jawab 40 rakhta hai. assertEquals us number ko check karta hai. verify dekhta hai ki send Meera ke saath hui. Bina when ke int default 0 hota hai. Bina send ke verify fail hota hai. Dono lines alag sawal hain, ek stub aur ek recorded call.
:::

2. `@ExtendWith` hata do to pehli call pe kya hota hai?

:::answer
@Mock field null rehti hai, kyunki koi extension use Mockito se nahi bharti. mailer.fee() NullPointerException pe girti hai. Yeh stub ka fail nahi hai. Class pe MockitoExtension lagao, phir when aur verify chalte hain. Har test se pehle naya mock banta hai.
:::

## Interview Q&A

:::qa
Mockito test mein Mailer ko kaise banata hai?
---
Class pe @ExtendWith(MockitoExtension.class) hota hai. Field pe @Mock Mailer mailer hota hai. Extension har test se pehle mock banati hai, isliye mailer null nahi rehta. Mailer interface hai, asli mail server nahi. when(mailer.fee()).thenReturn(40) jawab rakhta hai. Library mockito-junit-jupiter 5.14.2 hai.
:::

:::qa
when aur verify mein farak kya hai?
---
when stub hai. fee() 40 lautati hai, jo aapne thenReturn mein likha. verify recorded call padhta hai. verify(mailer).send("Meera") tab pass hota hai jab send ek baar Meera ke saath hui ho. Fee sahi ho aur send na ho, to assert pass ho sakta hai aur verify fail. Dono ko alag lines pe rakho.
:::

:::qa
Bina when ke fee() kya lautati hai?
---
Int ka default 0 hai. Mock 0 lautata hai jab aap stub na likho. assertEquals(40, mailer.fee()) tab fail hota hai. 0 ko 40 mat samajhna. thenReturn usi method pe lagta hai jo when ke andar hai. send ka alag stub yahan nahi hai, kyunki send kuch lautati nahi. Use verify dekhta hai.
:::

:::qa
verify "Asha" pe fail kyun hota hai jab send Meera maangta hai?
---
verify argument match karta hai. send("Asha") send("Meera") nahi hai. Test ne jo naam manga, wahi call honi chahiye. Default verify ek call maangta hai. Do baar send bhi default se alag ho sakta hai. Is test mein send ek baar hai aur naam Meera hai. Galat naam ko pass mat likho.
:::
