---
title: Ticket booking
slug: ticket-booking
section: system-design
description: Seat ka hold is lesson mein 120 seconds hai. Ek seat pe pehla buyer 1 paata hai aur doosra 0.
tags: [tickets, lock, hold]
template: concept
code: java
---

## Why it matters

Do log ek hi seat kharid lete hain jab lock payment se pehle nahi lagta. Aap bina hold ke yeh nahi rok sakte ki doosra buyer wahi seat le le. Asli job mein bina expiry ke lock ek seat ko hamesha ke liye atka deta hai. Interviewer poochta hai doosra buyer kya paata hai. Is lesson mein ek seat hai, pehla 1, doosra 0. Hold 120 seconds ka hai. Yeh 120 milliseconds nahi hai.

## Definition

Hold seat ko thodi der ke liye ek buyer ke naam karta hai. Expiry us hold ko khatam karti hai. Payment ke baad seat pakki hoti hai. Doosra buyer tab 0 paata hai jab pehla lock le chuka ho. Payment fail ho, ya time nikal jaye, to seat wapas aati hai.

Chhota example yeh hai. `HoldTime` 120 print karta hai. Unit seconds hai. `OneSeat` pehli line 1 print karta hai aur doosri 0. Do seats hon to doosra buyer bhi 1 paa sakta hai. Yeh kisi ticket product ka andar nahi hai.

## How it works

`HoldTime` 120 print karta hai. Is lesson mein seat ka hold 120 seconds hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. 120 milliseconds mat kehna. Second aur millisecond alag unit hain. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

`OneSeat` pehli line 1 print karta hai aur doosri 0. Ek seat hai. Pehla buyer le jaata hai. Seats 1 se 0 ho jaati hain. Doosra buyer 0 paata hai. Yahi lock hai. Do seats hon to doosra buyer bhi 1 paa sakta hai. Ek seat wala 0 us input pe galat hai. Input badlo to print badlega. Rule yeh rehta hai ki available seat se ek ghatao.

Hold ke baad payment aata hai. Payment success pe seat pakki hoti hai. Payment fail ho to seat wapas hoti hai. Hold khatam ho to bhi seat wapas hoti hai. 120 seconds nikal jaayein to lock khatam, seat phir se available. Bina expiry ke lock ek seat ko hamesha ke liye hata deta hai. User beech mein atak jaata hai. Expiry isliye chahiye taaki bhooli hui seat wapas line mein aaye.

Double-sell tab hota hai jab do buyers ek hi seat ko lock se pehle padh lein. Dono available dekhte hain. Dono 1 likh dete hain. Lock pehle lagao, phir payment. Diagram mein buyer, seat lock, aur payment desk teeno alag hain. Seat ka hold payment ka intezaar karta hai, lekin payment khud lock nahi hai.

Yeh kisi ticket product ka andar ka design nahi hai. 120, 1, aur 0 is lesson ke inputs hain. Kisi app ka hold yahi seconds hai, aisa claim mat karo. Apna diagram rakho. Do buyers, ek seat, pehla 1, doosra 0. Do seats, doosra bhi 1. Hum yahan company ki sales nahi ginte.

:::diagram
title: One seat, one lock, then payment
caption: The first buyer holds the only seat. Payment makes it final, and expiry or a failed payment puts the seat back.
lane: buyer | seat lock | payment desk
:::

| | hold | payment |
| --- | --- | --- |
| Kya hai | Seat thodi der ke liye | Seat pakki |
| Syntax | HoldTime 120 | success ya fail |
| Kab use karo | Do buyers ek seat na lein | Paise aane pe |
| Speed ya memory | 120 seconds | Fail pe seat wapas |
| Common pitfall | Expiry bhoolna | Lock se pehle dono ko seat dikhana |

Kaun sa chunoon? Pehle lock, 120 seconds. Phir payment. Fail ya expiry pe seat wapas. Doosra buyer ek seat pe 0 paata hai. Do seats pe doosra 1 paa sakta hai. Yeh kisi product ka andar ka flow nahi hai. 120 milliseconds wali unit yahan galat hai.

## Example

Hold 120 seconds ka hai. Ek seat do buyers mein se pehle ko milti hai. Guess yeh hai. Pehle 120, phir 1 aur 0.

```java HoldTime.java run
public class HoldTime {
    public static void main(String[] args) {
        // the hold lasts 120 seconds in this lesson
        int seconds = 120;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
120
```

```java OneSeat.java run
public class OneSeat {
    public static void main(String[] args) {
        // two buyers, one seat
        int seats = 1;
        int first = seats > 0 ? 1 : 0;
        seats = seats - first;
        int second = seats > 0 ? 1 : 0;
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
1
0
```

120 seconds hain. Yeh 120 milliseconds nahi hain. Pehla buyer 1 paata hai. Seats 0 ho jaati hain. Doosra 0 paata hai. Ghatao hi lock hai. Payment is print mein nahi hai. Payment baad mein aata hai. Fail ho to seat wapas. Expiry bhi seat wapas karti hai.

Khud try karo. Seats 2 hon to doosri line kya hogi?

:::answer
1. Doosra buyer bachi hui seat le jaata hai. Ek seat wala 0 is input pe galat hai. Hold tab bhi 120 seconds hai, milliseconds nahi. Double-sell tab hota hai jab lock se pehle dono padh lein aur dono 1 likh dein.
:::

## Common mistakes

- 120 ko milliseconds kehna. Unit seconds hai.
- Do buyers ko lock se pehle ek hi seat dikha dena, taaki dono 1 likh dein.
- Payment fail pe seat wapas na karna.
- Expiry ke bina lock hamesha ke liye rakhna. 120 seconds ke baad seat wapas aani chahiye.
- Kisi ticket product ka andar ka design claim karna.
- 1 aur 0 ko company ki booking count kehna. Do seats pe doosra 0 nahi rehta.

## Summary

- **Hold.** Is lesson mein 120 seconds, milliseconds nahi, phir expiry.
- **Ek seat.** Pehla buyer 1, seats 0, doosra 0. Do seats hon to doosra bhi 1.
- **Payment.** Fail ho to seat wapas. Success pe seat pakki.
- **Double-sell.** Dono lock se pehle padh lein to yahi bug hai, dono 1 likh dete hain.
- **Product.** Yeh kisi ticket app ka andar ka flow nahi hai. 120, 1, aur 0 lesson inputs hain.

## Practice

1. Do seats hon to doosra buyer kya paata hai?

:::answer
1. Ek seat bachi hoti hai, isliye doosri line 1 hoti hai. Ek seat wala 0 is input pe galat hai. Hold 120 seconds rehta hai, 120 milliseconds nahi. Lock phir bhi pehle lagta hai, taaki double-sell na ho.
:::

2. Payment fail pe seat ka kya hota hai?

:::answer
Seat wapas available hoti hai. Hold expire ho, yaani 120 seconds nikal jaayein, to bhi wapas. Bina expiry ke lock seat ko hamesha atka deta hai. Success pe seat pakki rehti hai. Yeh 1 aur 0 wali ginti se alag faisla hai.
:::

## Interview Q&A

:::qa
Hold 120 kya hai?
---
Is lesson mein seat ka lock 120 seconds ka hai. Yeh 120 milliseconds nahi hai. Uske baad expiry seat ko wapas available karti hai. Payment beech mein aata hai. Fail ho to seat wapas, success pe seat pakki. Do seats hon to yeh 120 nahi badalta. Yeh kisi ticket product ka number nahi hai. Input badlo to print badlega.
:::

:::qa
Doosra buyer 0 kyun paata hai?
---
Ek seat hai. Pehla buyer lock le leta hai, print 1. Seats 0 ho jaati hain, doosra buyer 0 paata hai. Do seats hon to doosra bhi 1 paa sakta hai. Double-sell tab hota hai jab dono lock se pehle seat ko available padh lein aur dono 1 likh dein. 120 seconds is 0 ko nahi banata. Lock banata hai.
:::

:::qa
Payment aur expiry alag kyun hain?
---
Hold sirf waqt kharidta hai, is lesson mein 120 seconds. Payment seat ko pakka karta hai. Payment fail ho ya 120 seconds nikal jayein, seat wapas hoti hai. Lock bina expiry ke ek seat ko hamesha ke liye hata deta hai. Diagram mein seat, lock, aur payment teeno alag hain. 1 aur 0 yeh batate hain kaun si seat mili, payment ka result nahi.
:::

:::qa
Product ka naam kyun nahi?
---
120, 1, aur 0 is lesson ke inputs hain. Kisi ticket app ka andar ka hold yahi hai, aisa claim mat karo. Apna diagram rakho. Input badlo to print badlega. Do seats pe doosri line 1 ho jaati hai. Unit seconds aur seats hai, company ki sales nahi. 120 milliseconds wali galati unit ki hai, product ki nahi.
:::
