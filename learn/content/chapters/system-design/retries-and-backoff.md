---
title: Retry aur backoff
slug: retries-and-backoff
section: system-design
description: Waits 1, 2, 4, aur 8 ka jod 15 hai. Budget 7 teen tries ke baad ruk jaata hai.
tags: [retry, backoff, timeout]
template: concept
code: java
---

## Why it matters

Fail ke turant baad wahi bheed ek saath wapas jaati hai, aur girta hua program doosri lehar sehta hai. Har agli koshish se pehle wait lamba karo to woh lehar fail se door hoti hai. Interviewer woh jod chahta hai, aur woh budget bhi jahan agli wait shuru hi na ho. Asli job mein caller ko haar maan kar lautna padta hai, warna ek dheema program threads ko rok leta hai. Is lesson ke waits 1, 2, 4, aur 8 hain. Unka jod 15 hai. Budget 7 un waits ko lega jo 1, 2, aur 4 hain. Program yahi counts print karte hain. Woh clock print nahi karte.

## Definition

Retry ka matlab hai fail ke baad phir se try karna. Backoff ka matlab hai har try ke beech wait lamba karna. Exponential backoff wait ko double karta hai. `BackoffSum` char waits jodta hai aur 15 print karta hai. `TimeoutStop` budget 7 rakhta hai aur wait tab jodta hai jab used aur agli wait budget ke andar hon. Woh pehle 3 print karta hai, phir 7.

Units lesson ke counts hain, timestamp nahi. Output mein clock nahi hai. Chhota example: 1 plus 2 plus 4 plus 8 equals 15. Budget 7 ke andar 1, 2, aur 4 fit hote hain. Agli wait 8 shuru nahi hoti.

## How it works

### Jod

`BackoffSum` wait 1 se shuru karta hai aur sum 0 se. Chaar baar loop wait ko sum mein jodta hai, phir wait double hota hai. Pehli baar sum 1 hota hai aur wait 2. Doosri baar sum 3 hota hai aur wait 4. Teesri baar sum 7 hota hai aur wait 8. Chauthi baar sum 15 hota hai. Print 15 hai. Yeh 1 plus 2 plus 4 plus 8 hai. Pehla wait badlo to jod badlega. 15 ko in inputs se alag yaad mat karo.

Yeh char pauses hain agar aap har wait lo. Turant retry ka wait 0 hota, aur jod bhi 0 hota, lekin server pe dastak ek saath padti. Server yahan woh program hai jo call ka jawab deta hai. Backoff isliye fail ko fail se door karta hai. 15 us doori ka jod hai, is lesson ki units mein.

### Budget

`TimeoutStop` budget 7, wait 1, used 0, tries 0 se shuru hota hai. 0 plus 1 budget ke andar hai, used 1 hota hai, wait 2, tries 1. 1 plus 2 andar hai, used 3, wait 4, tries 2. 3 plus 4 andar hai, used 7, wait 8, tries 3. 7 plus 8 budget ke bahar hai, loop rukta hai. Print pehle 3 hai, phir 7.

Agli wait 8 shuru hi nahi hoti. 7 poora used isliye hai kyunki 1 plus 2 plus 4 barabar 7 hai. Yeh fit is budget ka hai. Yeh ghadi ka reading nahi hai. Budget 6 hota to teesri wait 4 fit nahi hoti, kyunki 3 plus 4 hai 7, jo 6 se bada hai. Tries 2 rehti, used 3. Page ka 3 aur 7 sirf budget 7 ka hai.

### Output clock nahi hai

Koi timestamp nahi, koi slept nahi, koi wall time nahi. Aap unit ko second kehna chaaho to woh aapka naam hai. Program yeh naam print nahi karta. Woh tries aur used print karta hai, aur doosri file sum print karti hai. Interview mein 15 ko "3 baj kar 15 minute" mat kehna. 15 wait units ka jod hai.

Ek try ka timeout alag cap hai. Woh ek attempt ko rokta hai. Yahan ka budget tries ke beech ki waits ka jod rokta hai. Dono limits hain. Program doosri wali ko model karta hai.

Retry kaam dohra sakti hai. At least once ka matlab hai message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Backoff duplicate ko nahi mitata. Woh sirf attempts ko fail se door karta hai.

| | poora backoff | budget pe rukna |
| --- | --- | --- |
| Kya hai | Har doubled wait li jaati hai | Agli wait tab rukti hai jab woh budget ke bahar ho |
| Syntax | 1, phir 2, phir 4, phir 8 jodo | Loop jab tak used aur agli wait 7 ke andar hon |
| Kab use karo | Aap pauses ka poora jod chahte ho | Caller ko haar maan kar lautna hai |
| Speed ya memory | Char waits ka jod 15 hai | 3 tries 7 use karti hain, agli wait shuru nahi hoti |
| Common pitfall | Turant retry, waits load ko fail nahi karti | 7 ko clock time padhna. Program counts print karta hai |

Kaun sa chunein? Poora jod jab aap 15 dikhana chahte ho. Budget jab caller ko lautna hai. Jitter ek chhota farq hai jo har caller pe alag ho sakta hai, taaki ek saath fail hue log ek saath na lautain. Is lesson ke programs jitter print nahi karte. Woh base waits print karte hain. 15 aur 7 un base numbers ka hisaab hai.

## Example

Pehle char waits ka jod. 1 plus 2 plus 4 plus 8.

```java BackoffSum.java run
public class BackoffSum {
    public static void main(String[] args) {
        // waits of 1, 2, 4, and 8
        int wait = 1;
        int sum = 0;
        for (int i = 0; i < 4; i++) {
            sum += wait;
            wait = wait * 2;
        }
        System.out.println(sum);
    }
}
```

**Expected output**

```output
15
```

Ab budget 7. Tries tab tak badhti hain jab tak agli wait andar ho. Print tries hai, phir used.

```java TimeoutStop.java run
public class TimeoutStop {
    public static void main(String[] args) {
        // stop when the next wait would pass a budget of 7
        int budget = 7;
        int wait = 1;
        int used = 0;
        int tries = 0;
        while (used + wait <= budget) {
            used += wait;
            wait = wait * 2;
            tries++;
        }
        System.out.println(tries);
        System.out.println(used);
    }
}
```

**Expected output**

```output
3
7
```

3 woh tries hain jinme wait 1, 2, aur 4 lagi. 7 unka jod hai. Agli wait 8 isliye nahi lagi kyunki 7 plus 8 budget 7 se bahar hai. Output do lines hain. Koi time of day nahi. Backoff ne attempts ko door kiya. Usne duplicate nahi mitaya.

Khud try karo. Budget 6 ho to tries aur used kya hain?

:::answer
Tries 2, used 3. Wait 1 fit hoti hai, used 1. Wait 2 fit hoti hai, used 3. Wait 4 fit nahi hoti kyunki 3 plus 4 hai 7, jo 6 se bada hai. Page ka 3 aur 7 budget 7 ke hain.
:::

## Common mistakes

- Turant retry karke server pe doosri lehar daal dena.
- 15 ko din ka time keh dena. Woh 1 plus 2 plus 4 plus 8 hai.
- 7 ko ghadi ka reading keh dena. Program tries aur used print karta hai.
- Agli wait 8 ko shuru kar dena jab budget poora ho chuka ho.
- Retry ko aise chhod dena ki doosri baar naya effect ho jaye.
- Budget 6 pe bhi 3 aur 7 bol dena. Woh jod is budget pe fit nahi hota.

## Summary

- **Retry.** Fail ke baad phir se try karna. Turant retry bheed ko ek saath wapas bhejta hai.
- **Backoff.** Har try ke beech wait lamba karna. 1, 2, 4, aur 8 milkar 15 hain.
- **Budget.** 7 ke andar 1, 2, aur 4 fit hote hain. Tries 3 hain, used 7 hai.
- **Rukna.** Agli wait 8 shuru nahi hoti, kyunki 7 plus 8 budget ke bahar hai. Output clock nahi hai.
- **Input.** Budget 6 pe tries 2 aur used 3 hain. Page ka 3 aur 7 us input pe galat hai.

## Practice

1. Budget 6 ho to tries aur used kya hain?

:::answer
Tries 2 aur used 3. Pehli wait 1 used ko 1 karti hai. Doosri wait 2 used ko 3 karti hai. Teesri wait 4 fit nahi hoti, kyunki 3 plus 4 hai 7 aur 7 budget 6 se bada hai. Is page ke 3 aur 7 budget 7 ke hain.
:::

2. 1 plus 2 plus 4 plus 8 kya hai?

:::answer
15. Yahi jod pehla program print karta hai. Yeh time of day nahi hai. Yeh char lesson waits ka sum hai. Pehla wait badlo to 15 galat ho jaata hai.
:::

## Interview Q&A

:::qa
Backoff ka jod 15 kaise banta hai?
---
Retry ka matlab hai fail ke baad phir se try karna. Backoff ka matlab hai har try ke beech wait lamba karna. Wait 1 se shuru hoti hai aur har pause ke baad double hoti hai. Char waits 1, 2, 4, aur 8 hain. Unka jod 15 hai, jo `BackoffSum` print karta hai. Yeh lesson units hain. Program clock nahi chhaapta. Aap pehla wait badal doge to jod badlega, isliye 15 ko akela yaad mat rakho. Turant retry yeh jod nahi deta. Woh ek saath dastak deta hai.
:::

:::qa
Budget 7 pe program 3 aur 7 kyun print karta hai?
---
Loop wait tab jodta hai jab used plus agli wait 7 se chhota ya barabar ho. 1 fit hoti hai, phir 2, phir 4. Used 7 ho jaata hai aur tries 3. Agli wait 8 hai, aur 7 plus 8 budget ke bahar hai, isliye woh shuru nahi hoti. Pehli line tries hai, doosri used. Koi timestamp nahi hai. Budget 6 hota to teesri wait fit nahi hoti, aur tries 2, used 3 rehta.
:::

:::qa
Output mein clock kyun nahi hai?
---
Program tries, used, aur sum print karta hai. Woh seconds ka naam nahi leta aur time of day nahi likhta. 15 wait units ka jod hai. 7 un units ka used hai jo budget ke andar fit hue. Aap khud unit ko second keh sakte ho, aur woh aapka extra naam hoga. Use print mat samajhna. Interview mein 15 ko ghadi pe mat dikhao.
:::

:::qa
Retry backoff ke baad bhi kaam do baar kyun kar sakti hai?
---
Lambi wait kaam ko ek baar nahi banati. Doosri koshish pahunch sakti hai jab pehli koshish actually ho chuki ho. At least once ka matlab hai message do baar aa sakta hai, isliye handler do baar chalne pe safe ho. Backoff attempts ko fail se door karta hai. Woh duplicate mitaata nahi. Jitter bheed ko alag karta hai, aur yeh programs use print nahi karte. 15 aur 7 base waits ka hisaab hain.
:::
