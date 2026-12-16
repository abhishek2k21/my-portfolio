---
title: "Test Data"
slug: test-data
section: api-testing
description: "Test data woh row hai jise check use karta hai. Har case apni row lata hai. Shared row agle case ko pehle case pe tika deti hai."
tags: ["test-data", "rows"]
code: java
template: concept
---

## Why it matters

Ek shared naam Meera pe pehla case pass ho jaata hai. Doosra case Asha expect karta hai aur wahi naam padh leta hai, phir fail ya jhootha pass aata hai. Row case ke saath aani chahiye. Meera fee 40 ek row hai, aur Asha fee 50 doosri row hai. Asli job mein doosra test pehle test ka data padh kar flaky ho jaata hai, isliye har call apna name aur apna fee laati hai.

## Definition

Test data woh row hai jise check compare karta hai. English mein ise test data kehte hain. Har case apni row lata hai. Shared row agle case ko pehle case pe tika deti hai. Is page pe pehli row Meera aur fee 40 hai. Doosri row Asha aur fee 50 hai. Dono alag calls hain, aur dono pass kehti hain. Doosra program doosre case ko pehle case ka naam Meera padhata hai, jab expected Asha hai, isliye line fail hai. Chhota example: do pass lines, phir ek fail. Build kisi server ko call nahi karti.

## How it works

### Row check ke andar aati hai, bahar se nahi

Check ko name aur fee chahiye. Woh values call ke arguments hon to case khud complete hai. Aap `check("Meera", 40)` aur `check("Asha", 50)` ko alag chala sakte ho. Pehli call doosri ko nahi chhuti. Order badal bhi do to dono pass rehte hain, kyunki expected usi call ke andar hai. Shared variable ulta karta hai. Pehla case `saved` mein Meera likh deta hai. Doosra case `saved` padhta hai, apna Asha nahi. Expected Asha hai, actual Meera hai, result fail hai. Yahi dependence hai. Doosra case pehle case ke bina sach nahi bol sakta.

Dependence isliye buri hai kyunki pehla case skip ho to doosra ka data gayab ho jaata hai. Ya pehla case naam badal de to doosra bina galti ke fail ho jaata hai. Report yeh kehti hai doosra test toota, asal mein data shared tha. Apni row is jhoot ko rokti hai. Har call wohi values laati hai jinpe uska assert likha hai.

### Do rows, do fees

Meera ka fee 40 hai. Asha ka fee 50 hai. Ek hi fee dono pe laga doge to doosra case pehle ka number padhega. Woh bhi shared data hai, sirf naam jaisa. Is page pe fee bhi argument hai. `check` pehle Meera aur 40 ko pass kehta hai, phir Asha aur 50 ko. Koi teesra combination pass nahi hai. Meera ke saath 50 fail hoga, kyunki woh row hai hi nahi. Program woh call nahi chalata. Do pass lines dikhati hain ki do complete rows hain.

Static field `saved` doosre program mein pehle case ka naam hai. `runSecond` expected Asha rakhta hai aur `saved` se compare karta hai. Meera Asha nahi hai, isliye fail. Method Asha ko argument mein nahi leti. Wahi bug hai. Fix yeh hota ki doosra case `"Asha"` khud laaye, `saved` se na padhe. Pehla program wahi fix dikhata hai, doosra bug.

### Shared row agla case chura leti hai

Ek row tab theek hai jab ek hi case ho. Do cases hon to do rows hon. Loop ek array of rows chala sakta hai, har index apna name aur apna fee. Woh bhi apni row hai, shared scalar nahi. Is page pe loop nahi hai. Do seedhe calls hain, taaki aap dekh sako ki values call pe likhi hain. Class ka static naam un calls ke beech nahi hai.

Build kisi server ko call nahi karti. Rows strings aur ints hain. Koi database inhe store nahi karta. Model yahi dikhata hai ki dependence code mein dikhti hai, network ke timing mein nahi. Asli suite mein shared row kabhi pass hoti hai aur kabhi fail, kyunki pehla test kabhi chalta hai kabhi nahi. Yahan fail fixed hai, taaki aap dependence ko ek line mein dekh sako.

Fee bhi naam ki tarah case ka hissa hai. Meera ke saath 40 hai, Asha ke saath 50. Agar dono calls ek hi `fee` variable padhen jo pehle 40 tha aur baad mein kisi ne 50 kar diya, to pehla case doosri dafa fail ho jaayega bina apni galti ke. Isliye number bhi argument hai, class ka field nahi. Aap row ko ek saath likho: naam aur fee ek call mein. Aadhi row shared aur aadhi apni, yeh bhi dependence hai. Doosra program sirf naam share karta hai, fee nahi, taaki ek bug saaf dikhe. Pehla program dono hisson ko apna rakhta hai. Wahi aadat har nayi row pe lagu karo, chahe row teen ho ya chaar.

| | Apni row | Shared row |
| --- | --- | --- |
| Kya hai | Case apna name aur fee laata hai | Doosra case pehle ka naam padhta hai |
| Syntax | `check("Asha", 50)` | `saved` jo Meera hai |
| Kab use karo | Jab do cases alag hon | Kabhi nahi, jab doosra case ho |
| Speed ya memory | Do chhoti calls | Ek static, agla case uspe tika |
| Common pitfall | Dono fees ko ek number banana | Doosre case ko pehle ke naam pe pass kehna |

Apni row chuno, kyunki doosra case pehle case ke skip hone pe bhi apna Asha rakhta hai. Shared row tab toot jaati hai jab pehla naam badal jaaye.

## Example

Pehla program do alag rows chalata hai. Output se pehle guess karo: dono lines pass hongi ya koi fail.

```java OwnRows.java run
public class OwnRows {
    static String check(String name, int fee) {
        if (name.equals("Meera") && fee == 40) {
            return "pass";
        }
        if (name.equals("Asha") && fee == 50) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // each case brings its own row
        System.out.println(check("Meera", 40));
        System.out.println(check("Asha", 50));
    }
}
```

**Expected output**

```output
pass
pass
```

Pehli call Meera aur 40 hai, isliye pass. Doosri call Asha aur 50 hai, isliye pass. Dono rows alag hain. Build kisi server ko call nahi karti.

Doosra program doosre case ko pehle case ka naam padhata hai. Output se pehle guess karo: pass aayega ya fail.

```java SharedName.java run
public class SharedName {
    static String saved = "Meera";

    static String runSecond() {
        String expected = "Asha";
        if (saved.equals(expected)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the second case reads the first case's name
        System.out.println(runSecond());
    }
}
```

**Expected output**

```output
fail
```

`saved` Meera hai aur expected Asha hai. Doosra case pehle ka naam padhta hai, isliye fail. Apna Asha argument mein aata hi nahi. Yahi dependence hai.

Khud try karo. Doosra case `saved` padhe aur expected Asha ho. Result kya hai? Asha ko apni call mein bhejo to pehla program kya kehta hai?

:::answer
Shared read pe result fail hai, kyunki Meera Asha nahi hai. Apni call `check("Asha", 50)` pass kehti hai, kyunki row usi call mein hai. Doosra case pehle case ke naam pe nahi tikna chahiye.
:::

## Common mistakes

- Doosre case ko pehle case ka static naam padhane dena.
- Meera aur Asha ke liye ek hi fee rakhna.
- Shared row ke fail ko doosre test ki galti kehna, jab data pehle case ka hai.
- Ek hi case ki row ko do cases ke liye kaafi maan lena.
- Rows ko server se maangna. Build kisi server ko call nahi karti.

## Summary

- **Row.** Test data woh name aur fee hai jise check compare karta hai.
- **Apni row.** Meera fee 40 aur Asha fee 50 do alag calls hain, dono pass.
- **Shared.** Doosra case pehle ka naam Meera padhe to expected Asha pe fail hai.
- **Dependence.** Pehla case skip ho to doosre ke paas apna data nahi bachta.
- **Model.** Values arguments hain. Build kisi server ko call nahi karti.

Agla chapter API Contracts hai. Wahan fields aur allowed values aate hain jinpe client tikta hai.

## Practice

1. Meera fee 40 aur Asha fee 50 pe kaun si lines aati hain?

:::answer
Dono lines pass hain. Pehli row Meera aur 40 hai. Doosri row Asha aur 50 hai. Har call apni values laati hai. Ek shared naam unke beech nahi hai.
:::

2. Doosra case pehle case ka naam Meera padhe aur expected Asha ho, to result kya hai?

:::answer
Result fail hai. `saved` Meera hai aur expected Asha hai. Doosra case apna naam nahi laaya. Fix `check("Asha", 50)` jaisi apni row hai. Shared field dependence banati hai.
:::

## Interview Q&A

:::qa
Test data kya hai?
---
Test data woh row hai jise check compare karta hai. Is page pe ek row Meera aur fee 40 hai, doosri Asha aur fee 50 hai. Har case apni row lata hai. Shared row agle case ko pehle case pe tika deti hai. Build kisi server ko call nahi karti. Values arguments hain.
:::

:::qa
Do alag rows pass kyun kehti hain?
---
Pehli call name Meera aur fee 40 compare karti hai, jo usi row ke expected hain. Doosri call Asha aur 50 compare karti hai. Dono complete hain, isliye dono pass hain. Order badalne se result nahi badalta, kyunki koi call doosri ka static nahi padhti.
:::

:::qa
Shared naam fail kyun karta hai?
---
Pehla case naam Meera `saved` mein chhod deta hai. Doosra case expected Asha rakhta hai aur `saved` padhta hai. Meera Asha nahi hai, isliye result fail hai. Doosra case apna argument nahi laaya. Report doosre test ko blame karti hai, jab data pehle case ka tha.
:::

:::qa
Pehla case skip ho to shared row kya karti hai?
---
Doosre case ke paas apna naam nahi hota, kyunki woh pehle case ka static padhta hai. Skip pe data gayab ho sakta hai, ya purana naam reh sakta hai. Apni row is dependence ko hata deti hai. `check("Asha", 50)` pehle case ke bina bhi Asha rakhta hai.
:::
