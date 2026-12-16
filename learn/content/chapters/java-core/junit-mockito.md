---
title: "JUnit aur Mockito"
slug: junit-mockito
section: java-core
description: "Unit test ek chhota program hai jo ek result check karta hai aur galat result pe fail kehta hai."
tags: ["junit", "mockito", "test"]
code: java
template: concept
---

## Why it matters

Program chal gaya, iska matlab har result sahi hai, yeh wada nahi. Aaj `2 + 2` chaar hai. Kal koi line badal de to wahi sum paanch ho sakta hai, aur aapko tab pata chale jab koi aur dekh le. Unit test woh chhota program hai jo ek result check karta hai aur galat result pe fail kehta hai. Asli job mein mail bhejne wala code test ke dauran asli mail nahi bhejta, kyunki fake sirf yeh yaad rakhta hai ki `send` hua ya nahi.

## Definition

Unit test ek chhota program hai jo ek result check karta hai. English mein isko unit test kehte hain. Result sahi ho to test pass kehta hai. Result galat ho to test fail kehta hai. Poora application chalana zaroori nahi. Ek hisse ko call karo aur uska ek jawab dekho.

Chhota example: `2 + 2` hai. Jawab `4` hai, isliye pehla program `pass` print karta hai. Agar sum `4` na hota to wahi program `fail` print karta. Yahi check hai. Is page pe JUnit import nahi hota, kyunki yahan sirf JDK hai.

## How it works

### Aankh se padhna aur assertion

`main` chala kar line padhna ek check hai jab aap screen dekh rahe ho. Aankh ek galat line chhod sakti hai. JUnit wohi check khud fail kar deta hai jab values alag hon. `@Test` woh annotation hai jo method ko mark karti hai, taaki JUnit use chala sake. `Assertions.assertEquals` expected value pehle leta hai aur actual value baad mein. `Assertions.assertEquals(4, 2 + 2)` tab pass hai jab dono `4` hon. Order isliye expected pehle hai kyunki fail message yeh batata hai ki aap kya chahte the aur kya mila. Ulta order message ko ulta padhwa deta hai.

Is page ka pehla program wahi idea `if` se dikhata hai. Sum `4` ho to `pass`. Warna `fail`. Output `pass` hai, kyunki `2 + 2` abhi `4` hai. JUnit yahan import nahi hota. Import likhoge to yeh page compile nahi karega, kyunki classpath pe JUnit ka jar nahi hai.

### Fake call ginata hai

Mockito ek fake object deta hai. `Mockito.when` us method ka return set karta hai jo value deti hai. `verify` yeh check karta hai ki method call hui. `send` value nahi deta, isliye `when` us void call ka return set nahi karta. `verify` us call ko dekhta hai. Asli mailer message bhej deta. Test ko message nahi bhejna chahiye. Fake sirf count rakhta hai aur kuch nahi karta.

Doosra program `Mailer` khud count rakhta hai. Ek object pe `send` ek baar hota hai, isliye print `1` hai. Doosra object alag hai aur `send` kabhi nahi hota. Count `0` hai, isliye print `miss` hai. `miss` is page ka shabd hai us fail ke liye jahan call honi chahiye thi aur nahi hui. Dono objects alag isliye hain kyunki ek hi object pe pehla `send` doosre check ko `0` nahi rehne deta. Naya fake `0` se shuru hota hai.

Neeche ki lines example text hain. Yeh `.java` file nahi hai, aur yeh page inhe compile nahi karta.

```text
@Test
Assertions.assertEquals(4, 2 + 2);
Mockito.when(mailer.calls()).thenReturn(1);
verify(mailer).send();
```

`@Test` method mark karta hai. `Assertions.assertEquals` sum check karta hai. `Mockito.when` return set karta hai. `verify` `send` ki call dekhta hai. Programs yeh lines nahi chalate. Woh `pass`, `1`, aur `miss` khud print karte hain, taaki JDK akela kaafi rahe.

| | Aankh wala main | JUnit assertion | Mockito fake |
| --- | --- | --- | --- |
| Kya hai | Aap print padhte ho | Tool values alag hon to fail karta hai | Fake call yaad rakhta hai, asli kaam nahi karta |
| Syntax | `if` aur `println` | `@Test`, `Assertions.assertEquals` | `Mockito.when`, `verify` |
| Kab use karo | Idea is page pe dikhana ho | Result ek value ho jo check ho sake | Mailer ko sach mein call nahi karna |
| Speed ya memory | Ek process, koi extra jar nahi | Wahi chhoti call, aur fail ka status | Asli send nahi hota, jo slow aur bahar ka kaam hai |
| Common pitfall | Galat line aankh se chhoot jaana | Expected aur actual ka order ulta karna | Void `send` pe `when` lagana, ya har call verify karna |

Kaun sa chunoon? Result number ho to JUnit assertion chuno, kyunki fail aankh pe nahi tikta. Mailer ko sach mein call nahi karna ho to Mockito fake chuno. Is page ka `main` sirf idea dikhata hai, kyunki yahan woh tools import nahi hote.

## Example

`2 + 2` hai. Output se pehle guess karo: line `pass` hogi ya `fail`?

```java AddCheck.java run
public class AddCheck {
    public static void main(String[] args) {
        // pass when two plus two is four, fail when it is not
        int sum = 2 + 2;
        if (sum == 4) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
pass
```

`sum` `4` hai, isliye `if` `pass` print karta hai. `else` is run mein nahi chalta. Sum `5` hota to print `fail` hota. Yahi unit test ka matlab hai: ek result, aur galat ho to `fail`. Aap line padh rahe ho. JUnit mein `Assertions.assertEquals(4, sum)` yeh fail khud karta, aur `@Test` method ko mark karta. Woh lines upar text fence mein hain, is program mein nahi.

Ek mailer pe `send` hota hai, doosre pe nahi. Output se pehle guess karo: pehli line kya hogi, aur doosri `miss` hogi ya koi number?

```java MailCount.java run
public class MailCount {
    public static void main(String[] args) {
        // one mailer is sent once; the other is never sent
        Mailer sent = new Mailer();
        sent.send();
        System.out.println(sent.calls());
        Mailer quiet = new Mailer();
        if (quiet.calls() == 0) {
            System.out.println("miss");
        } else {
            System.out.println(quiet.calls());
        }
    }
}

class Mailer {
    private int calls;

    void send() {
        calls = calls + 1;
    }

    int calls() {
        return calls;
    }
}
```

**Expected output**

```output
1
miss
```

`sent.send()` count ko `0` se `1` karta hai. Pehli line `1` hai. `quiet` naya object hai. Uska count `0` rehta hai, isliye doosri line `miss` hai. `verify(mailer).send()` asli tool mein yahi sawal poochta hai: call hui ya nahi. Yahan program count print karta hai. `Mockito.when` tab kaam aata jab method value de. `send` value nahi deta.

Khud try karo. Pehle object pe `send` do baar ho to pehli line kya hogi, aur `quiet` phir kya print karega?

:::answer
Pehli line `2` hogi, kyunki har `send` count mein `1` jodta hai. `quiet` phir bhi `miss` print karega, kyunki woh doosra object hai aur uspe `send` nahi hua. Ek hi object share karoge to doosra check `0` nahi dekhega. Naya fake isliye alag banta hai.
:::

## Common mistakes

- Print ko aankh se padh kar use poori test suite keh dena. Aankh galat line chhod sakti hai.
- Is page ke program mein JUnit ya Mockito import karna. Yahan woh jar nahi hai, compile rukega.
- `Assertions.assertEquals` mein actual pehle likhna. Expected pehle aata hai, warna fail message ulta hai.
- Void `send` pe `Mockito.when` lagana. Return set `when` karta hai, call `verify` dekhta hai.
- Ek hi `Mailer` dono checks ko dena, isliye `miss` wala case pehli `send` dekh leta hai.

## Summary

- **Ek result.** Unit test ek result check karta hai aur galat ho to `fail` kehta hai, poora app nahi chalata.
- **pass.** `2 + 2` chaar hai, isliye pehla program `pass` print karta hai.
- **Asli naam.** `@Test` method mark karta hai, `Assertions.assertEquals` values check karta hai, aur yeh page unhe import nahi karta.
- **Fake.** `Mockito.when` return set karta hai, `verify` call dekhta hai, aur `Mailer` yahan khud count rakhta hai.
- **Do objects.** Ek `send` `1` deta hai, doosra object `miss` deta hai, kyunki uspe call nahi hui.

Agla chapter Profiling hai, jahan sample batata hai kaun si method ne time liya.

## Practice

1. `AddCheck` `pass` kyun print karta hai, aur sum `5` hota to kya print hota?

:::answer
`2 + 2` `4` hai, isliye `if` `pass` print karta hai. Sum `5` hota to `else` `fail` print karta. Yahi unit test hai: ek result, aur galat ho to fail. JUnit mein yahi kaam `Assertions.assertEquals(4, sum)` karta hai, aur `@Test` method mark karta hai. Woh lines is page pe compile nahi hoti.
:::

2. `MailCount` ki do lines kya hain, aur doosra object `0` print karne ki jagah `miss` kyun kehta hai?

:::answer
Lines `1` aur `miss` hain. Pehle object pe `send` ek baar hua, isliye count `1` hai. Doosra object naya hai aur `send` nahi hua, isliye count `0` hai. Program `0` ki jagah `miss` print karta hai, kyunki call honi chahiye thi aur nahi hui. `verify` asli tool mein yahi sawal fail karta hai.
:::

## Interview Q&A

:::qa
Unit test kya hai, aur yeh poora application chalane se alag kaise hai?
---
Unit test ek chhota program hai jo ek result check karta hai. Result galat ho to woh fail kehta hai. Poora application chalane ki zaroorat nahi, aur screen aankh se padhne ki bhi nahi. Is page pe 2 + 2 pass print karta hai, aur galat sum fail print karta. JUnit mein @Test method mark karta hai aur Assertions.assertEquals values check karta hai. Yeh page unhe import nahi karta.
:::

:::qa
Assertions.assertEquals mein expected pehle kyun hai?
---
Assertions.assertEquals pehla argument expected hai aur doosra actual. Fail message tab yeh batata hai ki aap kya chahte the aur kya mila. Order ulta ho to message ulta padhta hai, aur aap bug galat jagah dhoondte ho. Is page ka if wahi check hai: sum 4 ho to pass, warna fail. Annotation @Test us method ko mark karti hai jise JUnit chalata hai.
:::

:::qa
Mockito.when aur verify alag kya karte hain?
---
Mockito.when us method ka return set karta hai jo value deti hai. verify yeh check karta hai ki call hui. send value nahi deta, isliye when us void call ka return set nahi karta. verify(mailer).send call dekhta hai. Is page ka Mailer khud count rakhta hai. Ek send 1 print karta hai, aur jis object pe send nahi hua woh miss print karta hai.
:::

:::qa
Test asli mailer ko kyun nahi bulata?
---
Asli send message bhej deta hai. Test ko message nahi bhejna chahiye, kyunki har run asli message chhod degi. Fake sirf yeh yaad rakhta hai ki send hua ya nahi, aur kuch nahi karta. Do alag Mailer objects isliye hain taaki pehli send doosre check ka count 0 na bigade. Naya fake 0 se shuru hota hai.
:::
