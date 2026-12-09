---
title: Payment system
slug: payment-system
section: system-design
description: Lines 500, -500, 200, -200 ka yog 0 hai. Keys 1, 1, 2 se charges 2 hain.
tags: [ledger, idempotency, webhook]
template: concept
code: java
---

## Why it matters

Request bhejte hi fee paid likh doge to user ko receipt mil jaayegi, jabki paisa abhi kata bhi nahi. Retry usi request ko do baar chala de to paise do baar katte hain. Interviewer ek payment ka design poochta hai. Yeh ek fee payment hai, kisi bank ka andar ka ledger nahi, aur yeh lesson hamara apna model hai. Asli job mein retry aur webhook dono usi key pe aate hain, isliye doosri call naya charge nahi banati. Is lesson mein lines 500, -500, 200, -200 ka yog 0 hai. Keys 1, 1, 2 se charges 2 hain. Yeh kisi product ka naapa hua fee amount nahi hai.

## Definition

Double-entry ka matlab hai har movement do lines hai jo milkar zero deti hain: student account aur fee account. PSP, payment service provider, bahar ki woh service hai jo card ka paisa asal mein chalati hai. Hum card store nahi karte. Hum apna payment id aur unka reference rakhte hain. Idempotency key ka matlab hai wahi key doosra charge nahi banati. Webhook PSP ka baad ka call hai, success ya failure ke saath. Reconciliation hamari ledger ko PSP ki report se milati hai aur jo rows alag hon unki list banati hai.

Rokad bahi socho. Ek panne pe student hai, doosre pe fee. Ek movement ki do lines ka yog zero hona chahiye. Yog zero na ho to ek line gayab hai.

Chhota example: 500 aur -500, phir 200 aur -200, yog 0. Keys 1, 1, 2 se charges 2, kyunki doosri 1 wahi koshish hai.

## How it works

### Ledger ka yog

Har transfer do lines hai. Student ke account se 500 jaate hain, fee ke account mein 500 aate hain. Lines +500 aur -500 hain. Doosri transfer +200 aur -200 hai. `LedgerSum` in char ko jodta hai. 500 + -500 barabar 0 hai. 0 + 200 barabar 200 hai. 200 + -200 barabar 0 hai. Print 0 hai. Yog 0 ka matlab har movement ki doosri line maujood hai. Yog 0 na ho to ek line gayab hai. -200 hata do to bacha hua yog 200 hai, aur ledger galat hai. Aisi bahi mat chhodo jiski lines balance na karein. 500 aur 200 lesson amounts hain. Unhe kisi fee schedule ka number mat kaho.

Do lines ek hi transfer ke do pehlu hain, do alag payments nahi. +500 akela student ko ghataata dikhta hai aur fee ko nahi badhata. -500 akela ulta jhoot bolta hai. Dono saath hon to paisa idhar se udhar gaya, gaya nahi. Yahi double-entry hai.

### PSP, key, aur webhook

PSP bahar ki service hai. Card ka number uske paas jaata hai. Hamare store mein card nahi rehta. Hamare paas apna payment id hai, aur unka reference hai, taaki baad ki report usi payment se mil sake. Request bhej dena success nahi hai. PSP abhi soch bhi raha ho sakta hai, ya network beech mein toot chuka ho.

Idempotency key wahi koshish ko pehchanti hai. `ChargeOnce` keys 1, 1, 2 rakhta hai. seen ki lambai 3 hai, indexes 0, 1, aur 2. Key 1 pehle aati hai, seen khali hai, charges 1 ho jaata hai. Key 1 dubara aati hai, seen bhara hai, skip. Key 2 aati hai, charges 2. Print 2 hai. Doosri 1 naya charge nahi hai. Woh pehli koshish ki retry hai. Key 3 ya usse badi is toy array mein fit nahi hoti. Lesson ki keys 1 aur 2 hain. Array ki lambai 3 had hai, asli key store nahi.

Webhook PSP ka woh call hai jo baad mein aata hai, success ya failure ke saath. Wahi webhook do baar aa sakta hai, isliye key use bhi gira deti hai. Doosri success ko doosra payment mat likho. Key charge pe bhi lagti hai aur webhook pe bhi. Dono jagah wahi rule hai: pehli baar kaam, doosri baar wahi result.

### Reconciliation, aur paid kab

Reconciliation hamari ledger ko PSP ki report ke bagal mein rakhti hai aur jo rows alag hon unki list banati hai. Sirf hamari taraf wali row, ya sirf unki taraf wali row, wahi kaam ki list hai. Line ko tab tak mat mitao jab tak pata na ho kaun si taraf gayab hai. Yog ki jaanch local hai. Report ki jaanch PSP ke khilaaf hai. Dono alag hain. Local yog 0 ho sakta hai aur phir bhi report mein woh payment na ho, agar PSP ne mana kar diya ho.

Fee ko tab paid mat likho jab sirf request bheji ho. Paid tab likho jab ledger ki line bhi maujood ho aur PSP ki success bhi maujood ho. Sirf request pe receipt jhoot bolti hai. Sirf ledger, bina PSP success ke, yeh keh sakti hai ki humne lines likh lin aur unhone paisa na chalaya ho. Sirf unki success, bina hamari line ke, report ko hamari bahi se alag chhod deti hai. Dono hon tab fee paid hai.

Is design ko interview ke order mein bolo, jo interview-framework chapter pehle rakh chuka hai. Requirements: fee payment, student account aur fee account, card hamare paas nahi. Numbers: lines ka yog 0, keys 1, 1, 2 se charges 2, units bytes nahi, paise ki lines aur charges hain. Diagram: API, ledger, PSP, webhook. Deep dive: `LedgerSum` aur `ChargeOnce`. Trade-off: request pe turant paid likhna tez hai aur galat hai. Dono taraf ka wait dheema hai aur sahi hai.

:::diagram
title: Fee tab paid jab dono taraf maan lein
caption: API ledger mein do lines likhti hai. PSP card ka paisa chalata hai. Webhook baad mein success ya failure batata hai, aur wahi key doosri call ko gira deti hai.
lane: API | ledger | PSP | webhook
:::

| | our ledger | PSP charge |
| --- | --- | --- |
| Kya hai | Student aur fee ki do lines, yog 0 | Card ke paise ki bahar ki movement |
| Kaun likhta hai | Hamari API, transfer pe | PSP, jab card chalata hai |
| Retry pe kya hota hai | Wahi key doosri line-pair nahi banati | Wahi key doosra charge nahi banati |
| Kab trust karte ho | Jab yog 0 ho aur success bhi ho | Jab unka reference hamari id se mile |
| Common pitfall | Sirf request pe paid likh dena | Card number apne store mein rakh lena |

Kaun sa chunoon? Dono rakhte ho. Ledger hamari bahi hai. PSP charge unka card wala paisa hai. Fee par tab bharosa karo jab balanced line aur PSP success dono maujood hon. Retry idempotency key pe jaati hai, doosri line-pair pe nahi. Card store mein mat rakho.

## Example

Pehle ledger ka yog. Phir charges. Guess: 0, phir 2.

```java LedgerSum.java run
public class LedgerSum {
    public static void main(String[] args) {
        // each transfer is a debit and a credit
        int[] lines = {500, -500, 200, -200};
        int sum = 0;
        for (int line : lines) sum += line;
        System.out.println(sum);
    }
}
```

**Expected output**

```output
0
```

```java ChargeOnce.java run
public class ChargeOnce {
    public static void main(String[] args) {
        // key 1 is retried and must charge once
        int[] keys = {1, 1, 2};
        int[] seen = new int[3];
        int charges = 0;
        for (int key : keys) {
            if (seen[key] == 0) {
                seen[key] = 1;
                charges += 1;
            }
        }
        System.out.println(charges);
    }
}
```

**Expected output**

```output
2
```

`LedgerSum` lines 500, -500, 200, -200 set karti hai aur sum 0 se shuru karti hai. 500 jodne pe 500, -500 jodne pe 0, 200 jodne pe 200, -200 jodne pe 0. Print 0 hai. Do transfers hain, har ek ka joda balance karta hai. `ChargeOnce` keys 1, 1, 2 rakhti hai. Pehli 1 seen ko bharti hai aur charges 1 karti hai. Doosri 1 skip hoti hai. Key 2 charges ko 2 karti hai. Print 2 hai. Teen keys dikhti hain, charges do hain, kyunki beech wali 1 wahi koshish hai.

Khud try karo. -200 gayab ho to yog kya hoga? File 0 print karti hai.

:::answer
200. 500 aur -500 milkar 0 hain, aur 200 akela bachta hai, kyunki uski doosri line nahi hai. Yog 0 nahi, isliye ledger galat hai. File -200 rakhti hai, isliye chaaron lines milkar 0 deti hain aur print 0 hai.
:::

## Common mistakes

- Sirf request bhej kar fee ko paid likh dena.
- Card number apne store mein rakh lena. PSP paisa chalata hai.
- Wahi idempotency key pe doosra charge bana dena.
- Wahi webhook ko doosri safalta maan lena.
- Yog 0 na ho aur phir bhi ledger ko theek keh dena.

## Summary

- **Double-entry.** 500, -500, 200, -200 ka yog 0 hai. Yog 0 na ho to ek line gayab hai.
- **PSP.** Card bahar chalta hai. Hum apna payment id aur unka reference rakhte hain.
- **Key.** Keys 1, 1, 2 se charges 2 hain, kyunki doosri 1 wahi koshish hai.
- **Webhook.** Wahi call do baar aa sakti hai, aur key use bhi ek result mein gira deti hai.
- **Paid.** Ledger ki line aur PSP ki success dono hon tab fee paid hai, request pe nahi.

Yeh course is case pe khatam hota hai. Interview-framework chapter pehle aata hai, aur jawab ka order wahin rehta hai: requirements, numbers, diagram, deep dive, trade-off. Is payment design ko usi order mein dobara bolo.

## Practice

1. `LedgerSum` 0 kyun hai, aur -200 gayab ho to kya hota hai?

:::answer
Chaar lines do transfers hain, har jodi ka yog zero hai, isliye kul yog 0 hai. -200 hatao to 500, -500, aur 200 bachti hain, yog 200. Woh 200 gayab credit hai. Ledger galat hai. File poori jodi rakhti hai, isliye print 0 hai.
:::

2. Keys teen hain aur `ChargeOnce` 2 kyun print karta hai?

:::answer
Keys 1, 1, aur 2 hain. Pehli 1 charge banati hai. Doosri 1 seen mein pehle se hai, isliye skip hoti hai. Key 2 doosra charge hai. Print 2 hai. Wahi rule webhook pe bhi lagta hai. Doosri call naya paisa nahi kaatti.
:::

## Interview Q&A

:::qa
Ledger ka yog 0 kyun zaroori hai?
---
Double-entry har movement ko do lines mein likhti hai, student account aur fee account. +500 aur -500 ek transfer hai. +200 aur -200 doosri hai. `LedgerSum` charon ko jodta hai aur 0 print karta hai. Yog 0 na ho to ek line gayab hai. -200 hatao to yog 200 ho jaata hai, aur woh ledger galat hai. 500 aur 200 lesson amounts hain, kisi fee schedule ka claim nahi.
:::

:::qa
Keys 1, 1, 2 se charges 2 kaise bante hain?
---
Idempotency key wahi koshish ko pehchanti hai. `ChargeOnce` pehli 1 pe charge badhata hai aur doosri 1 ko skip karta hai. Key 2 naya charge hai. Print 2 hai. Teen calls mein se beech wali retry hai. seen array ki lambai 3 is toy ki had hai, keys 1 aur 2 usmein fit hain. Doosri call ko naya ledger pair mat banao. Wahi key webhook ki doosri delivery ko bhi giraati hai.
:::

:::qa
Fee paid kab likhte ho?
---
Request bhejte hi paid mat likho. Us waqt PSP ne paisa chalaya ho, yeh pata nahi. Paid tab likho jab ledger ki line maujood ho aur PSP ki success bhi maujood ho. Sirf hamari lines, bina unki success ke, yeh keh sakti hain ki humne likha aur unhone charge na kiya. Sirf unki success, bina hamari line ke, report ko bahi se alag chhod deti hai. Reconciliation woh rows dikhati hai jo dono taraf match nahi karti.
:::

:::qa
Card kahan rehta hai, aur yeh bank ka ledger kyun nahi?
---
PSP card ka paisa chalata hai. Hum card store nahi karte. Hum apna payment id rakhte hain aur unka reference, taaki report usi payment se mile. Yeh ek fee payment ka model hai, kisi bank ka andar ka ledger nahi. Interview mein apna diagram bolo: API, ledger, PSP, webhook. Order wahi hai jo interview-framework pehle deta hai: requirements, numbers, diagram, deep dive, trade-off.
:::
