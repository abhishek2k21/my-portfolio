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

Jo split bacha hua rupaya chhupa de, woh kisi ke paise kam kar deta hai. `100` ko `3` se divide karne pe har koi `33` nahi le sakta bina ek rupaya bache. Interviewer poochta hai `33` teen baar `100` kyun nahi bante, kaun pay karta hai, aur payer khud ko kyun nahi deta. Asli job mein share aur remainder dono line pe hote hain. Integer bill float se settled nahi hota.

## Definition

Equal split har insaan ka share aur bacha hua remainder dono batata hai. Yeh chapter integer rakhta hai. English mein bache hue hisse ko remainder kehte hain. Share `total / people` hai. Remainder `total % people` hai. Dono ka jod wapas total hona chahiye.

Chhota example: `300` aur `3` pe share `100` hai, remainder `0`. `100` aur `3` pe share `33` hai, remainder `1`. `33` teen baar `99` hai, `100` nahi.

## How it works

### Integer divide fraction nahi banata

`ShareMath.split` pehle `people <= 0` dekhta hai. True ho to `"no people"` return hota hai. Zero se divide exception hai. Method use chalne hi nahi deta. Sample zero log nahi bhejta. Phir `share = total / people` aur `remainder = total % people`. Dono `int` hain. `300 / 3` `100` hai. `300 % 3` `0` hai. `100 / 3` `33` hai. `100 % 3` `1` hai. Java positive integers pe division zero ki taraf kaat-ti hai. Remainder woh hissa hai jo share mein nahi gaya.

`33 + 33 + 33` `99` hai. Bacha `1` remainder hai. `share * people + remainder` wapas `100` hota hai. Agar aap remainder print se hata do, kitab `99` dikhati hai aur bill `100` tha. Koi ek rupaya chhup jaata hai. Yeh file remainder report karti hai. Woh yeh nahi chunti ki extra rupaya B ko mile ya C ko. Woh faisla alag rule hai. Chhupana us faisle ko gayab kar deta hai.

`double` se `100 / 3.0` `33.333...` banta hai. Paise aise settle nahi hote. Round ka rule alag chapter ka kaam hoga. Yahan `int` isliye hai taaki bacha hua hissa ek number bankar dikhe, chhote se fraction bankar na ghoome.

### Payer khud ko nahi deta

`GroupBill.settle` uneven bill ko `"uneven "` + total se mana karta hai, jab `total % people != 0`. Even bill `"share "` + `total / people` deta hai. `main` `settle(300, 3)` print karta hai. Woh `share 100` hai. Phir teen lines khud likhta hai: `A paid 300`, `B owes A 100`, `C owes A 100`. Yeh teen lines method ne calculate nahi ki. Kahani is `main` mein fixed hai: A ne poora bill diya, log teen hain, share `100` hai.

A khud ko nahi deta, kyunki A ne `300` pehle hi pay kar diya. Har insaan ka hissa `100` hai. A ka `100` us `300` ke andar hai. B `100` dena hai. C `100` dena hai. `100 + 100` `200` hai, jo A ko wapas milta hai. A ka apna `100` plus yeh `200` wapas `300` hai. Agar A se phir `100` loge, A do baar pay karega. Sample A ko owes line nahi deta.

`settle(100, 3)` is file mein chalta nahi. Woh `"uneven 100"` return karta, kyunki `100 % 3` `0` nahi. `GroupBill` adha share nahi deta. `ShareMath` wahi numbers pe share aur remainder dono deta hai. Do policies hain. Ek settle tab tak mana karti hai jab tak bill poora divide na ho. Doosri bacha hua rupaya dikhati hai. Interview mein bolo kaun si policy hai. Dono ko ek method mat banao jo kabhi `uneven` kahe aur kabhi remainder chhupa de.

### Log zero hon to divide mat karo

`people <= 0` dono classes mein pehle hai. `3` sample ka count hai. Negative count bhi divide ko todta hai. Return `"no people"` hai, number nahi. Isse caller ko pata chalta hai ki share `0` isliye nahi aaya kyunki bill `0` tha, balki log hi nahi the. `0` bill aur `3` log alag sawal hai: share `0`, remainder `0`. Woh valid split hai. Sample use nahi chalata. Zero log invalid input hai.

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
