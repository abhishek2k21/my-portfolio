---
title: "Assertions"
slug: assertions
section: test-frameworks
description: "Assertion expected aur actual ko compare karta hai. Sahi check pass kehta hai. Galat check fail: expected 5 got 4 kehta hai, aur main rukta nahi."
tags: ["assert", "junit", "expected"]
code: java
template: concept
---

## Why it matters

`System.out.println(2 + 2)` sirf 4 dikhata hai. Aap khud decide karte ho ki 4 sahi hai ya koi galat number chhoot gaya. Kal aankh 5 ko chhod sakti hai, kyunki print mein expected number hai hi nahi. Interviewer poochta hai ki message dono numbers kyun kehta hai aur exception `main` se bahar kyun nahi jaati. Asli job mein fee ka check `fail: expected 40 got 0` likhta hai, taaki red line khud bug report ho.

## Definition

Assertion woh check hai jo aapke expected value ko actual value se compare karta hai. Alag hon to check fail hota hai aur message dono numbers ka naam leta hai. English mein ise assertion kehte hain. JUnit mein `assertEquals` yahi karta hai. `assertThrows` yeh expect karta hai ki call exception de. Is page pe method word `pass` ya `fail` lautaata hai, taaki `main` beech mein na mare.

Chhota example: expected 4 aur actual `2 + 2` pe `pass`. Expected 5 aur actual 4 pe `fail: expected 5 got 4`. Dono lines print hoti hain.

## How it works

### Expected pehle, actual baad mein

Expected woh number hai jo rule kehta hai. Actual woh number hai jo code ne diya. JUnit ka `assertEquals(4, 2 + 2)` expected ko pehle rakhta hai. Hamara method bhi pehle expected leta hai, phir actual. Wajah yeh hai ki padhne wala pehle rule dekhe, phir jo hua. Ulta likhoge to message `expected 4 got 5` jhoot ho jayega, chahe compare sahi ho. Integers pe `==` kaafi hai. Text ke letters alag sawal hain, aur woh `equals` se aate hain. Is page pe numbers hain, isliye `==` seedha hai. Ek check ek pair rakhta hai. Do unrelated pairs ek call mein mat daalo, warna pehla mismatch doosre ko chhupa dega.

### Message dono numbers kehta hai

Sirf `fail` yeh nahi kehta ki 5 mangaa tha aur 4 aaya. Message bug report hai. Isliye word `fail: expected 5 got 4` hai. Sahi pair pe word `pass` hai, numbers ke bina, kyunki wahan koi farak hai hi nahi. Galat pair pe numbers isliye hain taaki aap code khole bina dekho rule kya tha aur code ne kya diya. Print wala tarika yeh report nahi deta. `println(2 + 2)` 4 dikhata hai aur chup ho jata hai. Kal koi 4 ko theek maan leta hai. Assertion faisla code mein karta hai, aankh pe nahi chhodta.

### `main` ke bahar throw mat karo

Asli runner failure ko pakadta hai, likhta hai, aur agla test chalata hai. Agar exception `main` se bahar nikal jaye, doosri line print hi nahi hoti. Isliye hamara check word lautaata hai. Galat expected 5 pe bhi `main` zinda rehta hai aur doosri line dikhti hai. Yahi runner ka kaam chhote roop mein hai. `return` word ek tarika hai. `catch` doosra tarika hai, jab fact khud exception ho. Dono ka matlab yeh hai ki failure report hai, crash nahi. Test ke bahar wali asli galti, jaise galat logic, phir bhi dikhti hai. Woh chhupti nahi. Woh line pe likhi hoti hai.

### `assertThrows` exception maangta hai

Kuch facts yeh kehte hain ki call ko throw karna hi hai. `4 / 0` `ArithmeticException` deta hai. Check tab pass hai jab exception aaye, aur tab fail hai jab number wapas aaye. `catch` check ke andar hai. Exception `main` tak nahi pahunchti. Asli line `assertThrows` hai. Text fence mein woh dikhti hai, Java import mein nahi, kyunki jar nahi hai. Number wala fact `assertEquals` use kare. Exception wala fact `assertThrows` use kare. Dono ko ek hi `if` mein mat milaao. Ek fact ek message. Divide by zero ko `pass` tab hi kaho jab exception pakdi gayi ho. Number aa jaye to woh miss hai, success nahi.

| | assertEquals | assertThrows | Aankh se padha print |
| --- | --- | --- | --- |
| Kya hai | Expected aur actual ka compare | Call ko exception deni hi hai | Aap number dekh kar faisla karte ho |
| Syntax | `assertEquals(4, 2 + 2)` | `assertThrows` zero divide pe | `println(2 + 2)` |
| Kab use karo | Jab fact ek number ho | Jab fact yeh ho ki throw hoga | Jab tak runner na ho, tab bhi kamzor |
| Speed ya memory | Fail pe dono numbers ek line mein | Exception andar pakdi jati hai | Poora print padhna padta hai |
| Common pitfall | Expected aur actual ulta likhna | Exception ko `main` se bahar nikalne dena | 4 ko dekh kar 5 theek maan lena |

Number ho to `assertEquals` chuno, kyunki message dono values kehta hai. Fact throw ho to `assertThrows` chuno, kyunki number ka compare wahan galat sawal hai. Print pe faisla mat chhodo.

## Example

Pehla program 4 expect karta hai, phir 5. Output se pehle guess karo: pehli line aur doosri line.

```java EqualsCheck.java run
public class EqualsCheck {
    static String check(int expected, int actual) {
        if (expected == actual) {
            return "pass";
        }
        return "fail: expected " + expected + " got " + actual;
    }

    public static void main(String[] args) {
        // a wrong check returns fail instead of throwing out of main
        System.out.println(check(4, 2 + 2));
        System.out.println(check(5, 2 + 2));
    }
}
```

**Expected output**

```output
pass
fail: expected 5 got 4
```

Pehli call expected 4 aur actual 4 hai, isliye `pass`. Doosri call expected 5 aur actual 4 hai, isliye message dono numbers kehta hai. `main` doosri line ke baad bhi khatam hota hai, beech mein mar kar nahi. Asli calls text mein yeh hain.

```text
assertEquals(4, 2 + 2);
assertThrows(ArithmeticException.class, () -> divide(4, 0));
```

Doosra program zero se divide karta hai. Output se pehle guess karo: `main` `pass` kahega ya crash karega.

```java ThrowCheck.java run
public class ThrowCheck {
    static int divide(int left, int right) {
        return left / right;
    }

    static String expectThrow() {
        try {
            divide(4, 0);
            return "fail: expected throw got a number";
        } catch (ArithmeticException ex) {
            return "pass";
        }
    }

    public static void main(String[] args) {
        // the exception stays inside the check and main still prints pass
        System.out.println(expectThrow());
    }
}
```

**Expected output**

```output
pass
```

`divide(4, 0)` throw karta hai. `catch` use andar pakadta hai aur `pass` lautaata hai. Agar number aa jata, word `fail: expected throw got a number` hota. Exception `main` tak nahi jaati, isliye print hota hai.

Khud try karo. `check(4, 2 + 2)` ke baad `check(5, 2 + 2)` hai. Agar doosri call throw kar de, pehli `pass` line ke baad kya dikhega?

:::answer
Kuch nahi, kyunki exception `main` ko rok degi. Is page ka tarika word lautaana hai, taaki doosri line `fail: expected 5 got 4` print ho. Runner bhi failure ko pakad kar agla test chalata hai. Crash report nahi hai.
:::

## Common mistakes

- Sirf `fail` likhna, expected aur actual ke bina.
- `assertEquals` mein actual ko pehle aur expected ko baad mein likhna.
- Exception ko `main` se bahar nikalne dena, taaki agla check print hi na ho.
- `4 / 0` ko number wale `assertEquals` se check karna.
- `println` dekh kar pass likh dena, kyunki 4 screen pe hai.

## Summary

- **Compare.** Assertion expected aur actual ko compare karta hai.
- **Message.** Galat pair `fail: expected 5 got 4` kehta hai. Sahi pair `pass` kehta hai.
- **Zinda main.** Word return hota hai, taaki agla check bhi print ho.
- **Throw.** `assertThrows` tab pass hai jab exception aaye aur andar pakdi jaye.
- **Print nahi.** Aankh se padha number report nahi hai. Faisla code karta hai.

Agla chapter Data-Driven Tests hai. Wahan ek method teen rows chalata hai, aur har row `pass` kehti hai.

## Practice

1. `check(5, 2 + 2)` kya lautaata hai, aur `main` ke baad agla print kyun ho sakta hai?

:::answer
Yeh `fail: expected 5 got 4` lautaata hai. Actual 4 hai, expected 5 hai. Method throw nahi karti, isliye `main` agla `println` chala sakta hai. Sirf `fail` kaafi nahi, kyunki numbers ke bina pata nahi chalta rule kya tha.
:::

2. `divide(4, 0)` seedha `main` se call ho. Kya print hoga?

:::answer
Kuch print nahi hoga, kyunki `ArithmeticException` `main` se bahar nikal jayegi. Check ke andar `catch` chahiye, jo `pass` lautaaye jab throw aaye. Wahi `assertThrows` ka kaam hai. Number wala `assertEquals` is fact ka sawal nahi hai.
:::

## Interview Q&A

:::qa
Assertion kya compare karta hai?
---
Assertion expected value ko actual value se compare karta hai. JUnit mein `assertEquals` expected ko pehle rakhta hai. Barabar hon to result `pass` hai. Alag hon to message dono numbers kehta hai, jaise `fail: expected 5 got 4`. Sirf `fail` report nahi hai, kyunki rule aur result chhupe rehte hain.
:::

:::qa
Galat check `main` ko kyun nahi todta?
---
Asli runner failure pakadta hai, likhta hai, aur agla test chalata hai. Agar exception `main` se bahar jaye, baaki lines print nahi hoti. Is page pe method word lautaata hai. `catch` tab use hota hai jab fact khud throw ho. Dono tarike failure ko report banate hain, crash nahi.
:::

:::qa
`assertEquals` aur `assertThrows` kab alag hain?
---
`assertEquals` tab hai jab fact ek number ho, jaise `2 + 2` 4 hai. `assertThrows` tab hai jab fact yeh ho ki call exception degi, jaise `4 / 0`. Zero divide ko number se compare karna galat sawal hai. Exception check ke andar pakdi jati hai, `main` tak nahi jaati.
:::

:::qa
Print wali line assertion ki report kyun nahi banati?
---
`println(2 + 2)` 4 dikhata hai aur faisla aap pe chhodta hai. Kal aankh galat 4 ko theek maan sakti hai. Assertion code mein expected rakhta hai aur farak pe message likhta hai. Report mein rule aur result dono hote hain. Aankh se padhna suite ka kaam nahi hai.
:::
