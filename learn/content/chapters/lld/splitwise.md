---
title: "Bill baantna"
slug: splitwise
section: lld
description: "300 ko 3 logon mein share 100 hai, remainder 0. 100 ko 3 mein share 33 hai, remainder 1."
tags: ["split", "bill", "remainder"]
code: java
template: concept
---

## Why it matters

Jo bill split bacha hua ek rupaya chhupa de, woh hisaab galat kar deta hai—kyunki `100` ko `3` mein baantne par har kisi ko `33` dekar poora bill settle nahi ho sakta. Interviewer aksar poochta hai ki teen baar `33` `100` kyun nahi bante, kisne pay kiya, aur payer khud ko kyun nahi deta. Asli systems mein share aur remainder dono saaf dikhaye jaate hain, aur integer bills ko float se settle nahi kiya jaata.

## Definition

Ek equal integer split har insaan ka share aur bacha hua remainder dono batata hai: `share` `total / people` hota hai, `remainder` `total % people` hota hai, aur `share * people + remainder` hamesha wapas original total ke barabar aana chahiye.

Chhota example: `300` ko `3` logon mein baantne par share `100` aur remainder `0` milta hai, jabki `100` ko `3` mein baantne par share `33` aur remainder `1` milta hai (kyunki teen baar `33` `99` hota hai, `100` nahi).

## How it works

### Integer divide fraction nahi banata

`ShareMath.split` sabse pehle `people <= 0` check karta hai aur zero ya negative log hone par `"no people"` return karke division-by-zero se bachata hai. Uske baad yeh `int` mein `share = total / people` aur `remainder = total % people` nikalta hai: `300` aur `3` ke liye share `100` aur remainder `0`, jabki `100` aur `3` ke liye share `33` aur remainder `1`. Java integer division mein decimal part truncate kar deta hai, isliye bacha hua hissa remainder mein aa jaata hai.

Dekho ki `33 + 33 + 33` `99` banta hai aur bacha hua `1` remainder hai, jisse `share * people + remainder` wapas `100` ho jaata hai. Agar aap remainder print na karein, to `100` ke bill ka hisaab `99` dikhega aur ek rupaya gayab ho jaayega. Yeh method remainder report karta hai par yeh decide nahi karta ki extra rupaya B dega ya C—woh tie-breaking rule alag policy hai.

`double` (`100 / 3.0 = 33.333...`) use karne se paise seedhe settle nahi hote aur alag rounding rule lagana padta hai, jabki `int` arithmetic bache hue hisse ko ek saaf number ke roop mein dikhata hai.

### Payer khud ko nahi deta

`GroupBill.settle` zyada strict policy rakhta hai: agar `total % people != 0` ho to woh `"uneven " + total` kehkar mana kar deta hai, warna `"share " + (total / people)` return karta hai. `main` mein `settle(300, 3)` `share 100` print karta hai, aur uske baad teen fixed lines (`A paid 300`, `B owes A 100`, `C owes A 100`) dikhati hain ki A ne teen logon ke liye poore `300` diye.

A khud ko `100` isliye nahi deta kyunki A ka apna `100` ka hissa us `300` mein pehle se shamil hai jo A ne bhara tha. B aur C dono A ko `100-100` dete hain (kul `200`), jo A ke apne `100` ke saath milkar wapas `300` ho jaata hai—A se dubara `100` lene par A do baar pay kar dega.

Agar `settle(100, 3)` call hota to woh adhura share dene ke bajaye `"uneven 100"` return karta, jabki `ShareMath.split(100, 3)` `share 33` aur `remainder 1` dono deta hai. Yeh do alag policies hain—uneven bill ko rokna ya remainder dikhana—isliye interview mein saaf batao ki aap kaun si policy follow kar rahe ho.

### Log zero hon to divide mat karo

Dono classes mein `people <= 0` sabse pehle check hota hai kyunki zero ya negative logon mein bill divide nahi ho sakta. `0` ke bajaye `"no people"` return karne se caller ko pata chalta hai ki dikkat zero log hone ki hai, na ki `0` rupaye ke bill ko `3` logon mein baantne ki (jahan share `0` aur remainder `0` ek valid split hota hai).

| | Poora divide | Bacha hua hissa |
| --- | --- | --- |
| Kya hai | Remainder `0` hai | Remainder `0` nahi hai |
| Syntax | `settle` `share 100` deta hai | `split` share aur remainder deta hai |
| Kab use karo | Bill logon mein poora divide ho | Kitab ko bacha rupaya dikhana ho |
| Speed ya memory | Ek `/` aur ek `%` | Wahi do operators, leftover dikhta hai |
| Common pitfall | A se dubara share maang lena | Remainder hata kar bill settled keh dena |

Bill poora divide ho to `settle` ka share chuno. Bacha dikhana ho to `split` chuno. Remainder ko print se mat girao.

## Example

A ne `300` diye. Teen log hain. Pehli line share kya hogi, aur B aur C kya denge? Output se pehle char lines guess karo.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

`300 % 3` `0` hai, isliye uneven branch nahi chalti. `300 / 3` `100` hai. Agla teen print `main` ke fixed strings hain. A payer hai. B aur C har ek `100` denge. A ki owes line nahi hai.

Ab do splits. `300` teen se, aur `100` teen se. Dono lines output se pehle guess karo.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

Pehli line poori divide hoti hai. Doosri `100 / 3` `33` hai aur `100 % 3` `1` hai. `33` teen baar `99` hai. Bacha `1` remainder hai. Method yeh nahi kehta ki woh `1` kisko milega.

Khud try karo. `split(100, 3)` ke numbers se `share * people + remainder` kya hai?

:::answer
`33 * 3 + 1` `100` hai. Yahi total wapas aata hai. Sirf `33` teen baar `99` hai, isliye remainder chhupana bill ko ek rupaya chhota kar deta hai. Method insaan nahi chunta. Woh sirf `share 33 remainder 1` print karta hai.
:::

## Common mistakes

- `double` se `33.33` ko settled rupaya keh dena. Yeh chapter `int` rakhta hai.
- Remainder hata kar kehna ki bill poori bant gayi. `99` `100` nahi hai.
- A se phir `100` lena jab A ne `300` pehle hi pay kar diya.
- Extra rupaya kisi ko de dena bina yeh kahe ki aapne chuna. `ShareMath` chunta nahi.
- `settle` se uneven bill ka adha share nikalna. Woh method `"uneven 100"` kehta hai.

## Summary

- **Poora bill.** `300 / 3` share `100` hai. `300 % 3` remainder `0` hai.
- **Kaun deta hai.** A ne `300` pay kiye. B aur C har ek A ko `100` dete hain. A khud ko nahi deta.
- **Adhura bill.** `100 / 3` share `33` hai. Remainder `1` hai.
- **Jod.** `33` teen baar `99` hai. Bacha rupaya remainder hai, chhupa hua hissa nahi.
- **Do policies.** `settle` uneven ko mana karta hai. `split` share aur remainder dono dikhata hai.

Agla chapter LRU cache hai, jahan get bhi use hai aur bhara box sabse purani key nikalta hai.

## Practice

1. `GroupBill.settle(100, 3)` kya return karega? `ShareMath.split(100, 3)` usi input pe kya karega?

:::answer
`settle` `"uneven 100"` return karta hai, kyunki `100 % 3` `0` nahi hai. Woh share nahi deta. `split` `"share 33 remainder 1"` return karta hai. Dono `100` aur `3` dekhte hain. Ek policy settle rokti hai. Doosri bacha hua rupaya dikhati hai. `33` teen baar `99` hai.
:::

2. Log `0` hon aur total `300` ho. `split` kya return karta hai, aur divide kyun nahi hota?

:::answer
`"no people"`. `people <= 0` pehle check hai. `300 / 0` chalta hi nahi, kyunki zero se divide exception hai. Share `0` iska matlab nahi hai. Share `0` tab hota jab bill `0` ho aur log `3` hon. Zero log invalid input hai, zero bill nahi.
:::

## Interview Q&A

:::qa
100 ko 3 se divide karne pe 33 kyun kaafi nahi?
---
Integer division `100 / 3` ko `33` banati hai. `100 % 3` `1` hai. `33 + 33 + 33` `99` hai, `100` nahi. Bacha rupaya remainder hai. `share * people + remainder` wapas total deta hai. Remainder hataoge to kitab ek rupaya chhoti dikhegi. `ShareMath` `share 33 remainder 1` print karta hai aur yeh nahi chunta ki extra rupaya kisko mile.
:::

:::qa
A khud ko 100 kyun nahi deta?
---
A ne poora `300` pay kar diya. Har insaan ka share `100` hai, aur A ka hissa us payment ke andar hai. B A ko `100` deta hai. C A ko `100` deta hai. `200` wapas plus A ka apna `100` wapas `300` hai. A se phir `100` loge to A do baar pay karega. Sample A ki owes line print nahi karta.
:::

:::qa
settle aur split ki policy alag kyun hai?
---
`GroupBill.settle` tab `"uneven "` plus total kehta hai jab remainder `0` na ho. Woh adha share return nahi karta. `300` aur `3` pe woh `share 100` deta hai. `ShareMath.split` hamesha share aur remainder dono print karta hai, `share 100 remainder 0` aur `share 33 remainder 1`. Ek method tab tak settle nahi karta jab tak bill na kate. Doosra bacha hua hissa dikhata hai.
:::

:::qa
Float 33.33 kyun nahi?
---
`100 / 3.0` lambi fraction hai. Paise us fraction pe seedha settle nahi hote. Round ka rule alag faisla hai, aur yeh chapter use nahi chalata. `int` division remainder ko ek number bana kar dikhati hai. `1` gayab nahi hota. Kitab `share * people + remainder` se total check kar sakti hai. Float woh check chhupa deta hai.
:::
