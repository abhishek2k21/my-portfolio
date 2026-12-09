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

Do log ek hi seat kharid lete hain jab lock payment se pehle nahi lagta. Interviewer poochta hai doosra buyer kya paata hai. Is lesson mein ek seat hai, pehla 1, doosra 0. Hold 120 seconds ka hai. Yeh milliseconds nahi hai. Yeh kisi ticket company ka andar ka flow nahi hai. Asli job mein bina expiry ke lock ek seat ko hamesha ke liye atka deta hai.

## Definition

Hold seat ko thodi der ke liye ek buyer ke naam karta hai. Expiry us hold ko khatam karti hai. Payment ke baad seat pakki hoti hai. Doosra buyer tab 0 paata hai jab pehla lock le chuka ho.

Cinema ki line socho. Aap seat dabakar rakhte ho jab tak paise nahi dete. Samay nikal gaya to seat wapas line mein aa jaati hai.

Chhota example: hold 120 seconds. Ek seat pe pehla 1, doosra 0.

## How it works

Point 1. HoldTime 120 print karta hai. Is lesson mein seat ka hold 120 seconds hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 2. OneSeat pehli line 1 print karta hai aur doosri 0. Ek seat hai, pehla buyer le jaata hai, doosra 0 paata hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 3. 120 seconds hain, 120 milliseconds nahi. 1 aur 0 seats ki ginti hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 4. Hold ke baad payment aata hai. Payment fail ho to seat wapas hoti hai. Hold khatam ho to bhi seat wapas hoti hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 5. Double-sell tab hota hai jab do buyers ek hi seat ko lock se pehle padh lein. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 6. Expiry is lesson mein 120 seconds hai. Uske baad lock khatam, seat phir se available. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 7. Yeh kisi ticket product ka andar ka design nahi hai. Seat, lock, aur payment aapka diagram hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

Point 8. Do seats hon to doosra buyer bhi 1 pa sakta hai. Ek seat wala 0 us input pe galat hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai. Dobara gino: inputs, unit, operation, phir print.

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

Kaun sa chunoon? Pehle lock, 120 seconds. Phir payment. Fail ya expiry pe seat wapas. Doosra buyer ek seat pe 0 paata hai. Yeh kisi product ka andar ka flow nahi hai.

## Example

Hold 120 seconds ka hai. Ek seat do buyers mein se pehle ko milti hai.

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


120 seconds hain. Pehla buyer 1 paata hai, doosra 0. Yeh milliseconds nahi hain.

Khud try karo. Seats 2 hon to doosri line kya hogi?

:::answer
1. Doosra buyer bachi hui seat le jaata hai. Ek seat wala 0 is input pe galat hai. Hold tab bhi 120 seconds hai. Double-sell tab hota hai jab lock se pehle dono padh lein.
:::

## Common mistakes

- 120 ko milliseconds kehna.
- Do buyers ko lock se pehle ek hi seat dikha dena.
- Payment fail pe seat wapas na karna.
- Expiry ke bina lock hamesha ke liye rakhna.
- Kisi ticket product ka andar ka design claim karna.
- 1 aur 0 ko company ki booking count kehna.

## Summary

- **Hold.** Is lesson mein 120 seconds, phir expiry.
- **Ek seat.** Pehla buyer 1, doosra 0.
- **Payment.** Fail ho to seat wapas. Success pe seat pakki.
- **Double-sell.** Dono lock se pehle padh lein to yahi bug hai.
- **Product.** Yeh kisi ticket app ka andar ka flow nahi hai.

## Practice

1. Do seats hon to doosra buyer kya paata hai?

:::answer
1. Ek seat bachi hoti hai. Ek seat wala 0 is input pe galat hai. Hold 120 seconds rehta hai.
:::

2. Payment fail pe seat ka kya hota hai?

:::answer
Seat wapas available hoti hai. Hold expire ho to bhi wapas. Bina expiry ke lock seat ko hamesha atka deta hai.
:::

## Interview Q&A

:::qa
Hold 120 kya hai?
---
Is lesson mein seat ka lock 120 seconds ka hai. Yeh milliseconds nahi hai. Uske baad expiry seat ko wapas available karti hai. Payment beech mein aata hai. Fail ho to seat wapas, success pe seat pakki. Yeh kisi ticket product ka number nahi hai.
:::

:::qa
Doosra buyer 0 kyun paata hai?
---
Ek seat hai. Pehla buyer lock le leta hai, print 1. Seats 0 ho jaati hain, doosra buyer 0 paata hai. Do seats hon to doosra bhi 1 paa sakta hai. Double-sell tab hota hai jab dono lock se pehle seat ko available padh lein.
:::

:::qa
Payment aur expiry alag kyun hain?
---
Hold sirf waqt kharidta hai. Payment seat ko pakka karta hai. Payment fail ho ya 120 seconds nikal jayein, seat wapas hoti hai. Lock bina expiry ke ek seat ko hamesha ke liye hata deta hai. Diagram mein seat, lock, aur payment teeno alag hain.
:::

:::qa
Product ka naam kyun nahi?
---
120, 1, aur 0 is lesson ke inputs hain. Kisi ticket app ka andar ka hold yahi hai, aisa claim mat karo. Apna diagram rakho. Input badlo to print badlega. Unit seconds aur seats hai, company ki sales nahi.
:::
