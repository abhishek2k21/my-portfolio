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

Asli mail server test mein chalaoge to har run email bhej degi, aur fee network pe depend karegi. Bina mock ke aap `Mailer` ko `null` chhod dete ho aur `fee()` pe test gir jaata hai. Interviewer poochta hai ki `when` aur `verify` alag kya karte hain. Asli job mein mail ka test stub se fee 40 leta hai aur `send("Meera")` verify karta hai, aur yeh page in tests ko start nahi karta.

## Definition

Mockito ek library hai jo interface ka mock banati hai aur uski calls record karti hai. English mein ise mock kehte hain. `@ExtendWith(MockitoExtension.class)` test se pehle mock taiyaar karta hai. `@Mock Mailer mailer` field ko mock se bharta hai. `when(mailer.fee()).thenReturn(40)` fee ka jawab 40 rakhta hai. `verify(mailer).send("Meera")` dekhta hai ki `send` Meera ke saath hui. Library `mockito-junit-jupiter` `5.14.2` hai. `@Test` alag se `junit-jupiter` `5.11.4` se aata hai, kyunki Mockito annotation khud runner nahi hai.

## How it works

### Extension mock ko null nahi rehne deti

`@Mock` akela field ko bhar nahi deta. Koi cheez test se pehle Mockito ko bolti hai ki annotations padho. Woh cheez `MockitoExtension` hai. `@ExtendWith(MockitoExtension.class)` class pe lagta hai, method pe nahi, kyunki saare tests ko wahi setup chahiye. Extension har test se pehle naya mock banati hai. `mailer` `null` nahi rehta. Bina extension ke `mailer.fee()` `NullPointerException` pe girta hai, aur woh fail galat sawal hai. Aap stub nahi, null pakad rahe hote ho.

`Mailer` ek interface hai. `fee` int lautati hai. `send` naam leti hai aur kuch nahi lautati. Mock asli class nahi hai. Woh Mockito ki banayi hui class hai jo calls yaad rakhti hai. Asli SMTP server start nahi hota. Test sirf yeh poochta hai ki aapne fee padi aur Meera ko send kaha.

### when jawab rakhta hai, verify call padhta hai

`when(mailer.fee()).thenReturn(40)` stub hai. Jab test `mailer.fee()` call kare, mock 40 lautata hai. 40 lesson number hai, kisi company ki rate card nahi. Bina `when` ke `fee()` default 0 lautati hai, kyunki int ka default 0 hai. 0 bhi ek number hai. Aap use 40 se alag tabhi pakadte ho jab stub likha ho. `thenReturn` usi call pe lagta hai jo `when` ke andar hai. Doosri method pe yeh stub nahi lagta. `send` ka stub alag hota, aur yahan `send` ka stub hai hi nahi, kyunki `send` kuch lautati nahi. Use `verify` dekhta hai.

`verify(mailer).send("Meera")` kehta hai ki `send` ek baar Meera ke saath hui. Call hui hi nahi, to verify fail hota hai. Call `"Meera"` ki jagah `"Asha"` se hui, to verify fail hota hai, kyunki argument match nahi karta. `verify` count bhi dekh sakta hai. Default ek call hai. Do baar `send` karoge to default verify fail ho sakta hai. Is test mein `send` ek baar hai.

Order yeh hai: pehle stub, phir call, phir verify. Stub ke bina call galat number laati hai. Call ke bina verify ke paas dekhne ko kuch nahi. `assertEquals(40, mailer.fee())` stub ka jawab check karta hai. `verify` side effect check karta hai. Dono alag sawal hain. Fee sahi ho aur send na ho, to pehla assert pass ho sakta hai aur verify fail. Report dono ko alag dikhati hai jab woh alag lines hon.

### pom do libraries jodta hai

`org.mockito:mockito-junit-jupiter:5.14.2` extension aur Mockito core laata hai. `@Test` usme nahi hai. `@Test` `junit-jupiter` `5.11.4` se aata hai, jo pichhli classes mein tha. Dono test scope pe rehti hain. Sirf Mockito lagaoge to `@Test` compile nahi hoga. Sirf JUnit lagaoge to `MockitoExtension` nahi milegi. Version `5.14.2` pin hai taaki `when` aur `verify` ka package same rahe. `org.mockito.Mockito` se static import `when` aur `verify` laata hai. Poora naam har line pe likhoge to stub aur check chhup jaate hain.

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
