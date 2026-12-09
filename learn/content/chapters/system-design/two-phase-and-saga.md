---
title: 2PC aur saga
slug: two-phase-and-saga
section: system-design
description: 2PC do participants pe do locks rakhta hai, aur saga payment ko refund karke sudharta hai.
tags: [2pc, saga, locks]
template: concept
code: none
---

## Why it matters

Payment aur seat alag services mein hon to ek database ka lock dono ko ek transaction nahi bana deta. Ek ne paise le liye aur doosri ne seat nahi di, to user phansa. Aap bina prepare aur bina compensating action ke yeh phasna nahi samajh sakte. Asli job mein yeh tab dikhta hai jab do participants commit ke beech mein toot jaayein. Interviewer poochta hai ki 2PC lock kyun rok kar rakhta hai, aur saga ka ulta kaam kis naam se chalta hai. Yeh lesson mein do locks hain, aur naam hai refund the payment.

## Definition

Two-phase commit mein ek coordinator har participant se prepare maangta hai. Phir woh sab ko commit bolta hai, ya sab ko abort. Isi ko two-phase commit kehte hain.

Saga local commits ki ek chain hai. Baad ka step fail ho to aap compensating action chalate ho. Isi ko saga kehte hain. Compensating action business ka asar ulta karta hai. Yeh database ka rollback nahi hai.

Chhota example yeh hai. Do participants hain, payment aur seat, isliye 2PC mein do locks hain. Seat fail ho to saga ka step refund the payment hai. Release the seat tab chahiye jab seat ban chuki ho.

## How it works

### 2PC aur locks

Phase 1 prepare hai. Payment apna prepared record likhta hai aur apna lock pakad kar rakhta hai. Seat wahi karti hai. Do participants hon to is lesson mein do locks hain. Phase 2 mein coordinator commit kehta hai agar dono ne haan kaha. Warna woh abort kehta hai. Lock tab chhootta hai jab decision lag jaaye. Beech ka waqt dono locks ka hai. Ek ka nahi.

Coordinator prepare ke baad chup ho jaaye to participants wait karte hain. Unke locks tab bhi pade rehte hain. Yahi 2PC ki keemat hai. Aap network pe muft rollback nahi paate. Koi cheez ruki rehti hai. Is lesson ki ginti seedhi hai. Jitne participants lock karte hain, utne locks. Do ka matlab do. Teesra participant aaye to lesson ki ginti teen ho jaati hai. Do ko yaad mat rakho jaise kisi ne production mein stopwatch chalaya ho.

Ek hi database ho, aur kaam chhota ho, to 2PC ya us jaisa local transaction theek hai. Do services hon, kaam lamba ho, aur users beech mein wait na kar saken, to locks ko itni der rokna mehnga hai. Seat ka lock tab tak refund ke faisle ka wait kare, yeh wahi phasna hai jo aap avoid kar rahe the.

### Saga aur compensating step

Saga mein har step khud commit karta hai aur apna lock chhod deta hai. Payment ne paise le liye. Lock chhoot gaya. Seat reserve fail ho gayi. Ab aap pehle step ko database rollback se nahi mita sakte. Woh commit ho chuka hai. Woh doosri service ke lock mein nahi hai. Aap naya kaam chalate ho. Us kaam ka naam hai refund the payment. Yahi is lesson ka compensating step hai.

Refund rollback nahi hai. Paise ja chuke hain. Refund naya action hai jo business ka asar ulta karta hai. Woh bhi fail ho sakta hai. Tab aap refund ko dubara chalate ho, jab tak woh ho na jaaye. Do baar refund ho jaaye to user ko do bar paise mil jaate hain. Isliye refund ki apni idempotency chahiye. Wahi payment id doosri baar naya paisa na banaye.

Agar seat pehle reserve ho chuki hoti aur baad ka koi step fail hota, to seat ka compensating step release the seat hota. Is kahani mein fail seat ke reserve se pehle hua. Isliye seat ka undo nahi chahiye. Chahiye payment ka undo. Naam bolo: refund the payment. "Undo" ya "compensate" aadha jawab hai. Interviewer step ka naam sunna chahta hai.

Saga ke dauran do locks ek saath nahi ruke. Har local commit apna lock chhod chuka hai. 2PC mein do locks decision tak ruke. Yahi table ki pehli line hai. Ginti lesson ki hai. Coordinator khud teesra data lock nahi hai, is baat mein. Woh faisla rakhta hai. Data locks participants ke hain. Woh do hain.

### Kab kaun

Chhota kaam, ek jagah, sab lock kar sakein, to 2PC. Lamba kaam, alag services, beech mein insaan ka wait, to saga. Har step ka compensating naam pehle se likho. Naam baad mein sochoge to fail ke waqt pata nahi chalega kya ulta karna hai. Payment ka naam refund the payment hai. Seat ka naam, jab seat ban chuki ho, release the seat hai.

Users ko beech ki state dikh sakti hai. Paise kat gaye. Seat abhi nahi. Refund abhi ja raha hai. Yeh saga ki keemat hai. 2PC yeh beech chhupata hai, locks ki keemat pe. Dono ko ek saath transaction mat kaho bina locks ya refund ka naam liye. Hum yahan do participants ka sample rakhte hain. Teesra aaye to locks teen ho jaate hain.

| | 2PC | saga |
| --- | --- | --- |
| Locks | Do participants, do locks, decision tak | Har local commit apna lock chhodta hai |
| Failure | Abort, commit se pehle | Compensating step refund the payment |
| Wait | Coordinator chup ho to locks atke rehte hain | Doosri service ka lock nahi ruka |
| Kab | Chhota kaam, sab lock kar sakein | Lamba kaam, services alag hon |
| Galati | Ruke hue lock ko saga keh dena | Refund ka naam na lena |

Do aur refund ko company ka metric mat banao. Teesra participant locks ko teen karega. Doosra business step ho to uska compensating naam alag hoga. Lesson ka sample do participants aur ek named refund hai.

## Example

Do participants hain: payment aur seat. 2PC mein prepare ke baad do locks hain, tab tak jab tak commit ya abort na ho. Coordinator chup rahe to bhi do hi atke rehte hain. Koi teesra data lock is ginti mein nahi hai. Coordinator faisla rakhta hai. Woh khud data lock nahi hai.

Saga mein payment commit ho kar lock chhodti hai. Seat fail hoti hai. Database ka rollback payment ko nahi chhoo sakta. Compensating step refund the payment hai. Aap wahi naam chalate ho, nayi transaction mein. Seat bani nahi, isliye release the seat is case mein nahi chahiye. Woh naam tab chahiye jab seat ban chuki ho aur baad ka step toote.

Ginti badal kar dekho. Ek participant ho to 2PC mein ek lock hai. Do hain to do. Teen hon to teen. Refund ka naam ginti se nahi banta. Naam business ke asar se banta hai. Paise gaye, to refund. Yeh lesson count hai. Kisi system ka naapa hua wait nahi.

## Common mistakes

- 2PC ke do locks ko saga ka wait keh dena. Saga lock nahi rokta.
- Compensating step ko sirf undo kehna, refund the payment na bolna.
- Refund ko database rollback samajh lena. Paise ja chuke hote hain.
- Do locks ko kisi company ka measured lock time keh dena.
- Refund ko do baar chala dena, bina idempotency ke.
- Seat fail ho aur phir bhi release the seat chala dena, jab seat bani hi nahi.

## Summary

- **2PC.** Coordinator prepare maangta hai, phir sab ko commit ya sab ko abort. Do participants ka matlab do locks hai.
- **Wait.** Coordinator chup ho to woh do locks tab bhi atke rehte hain. Teesra participant ginti ko teen kar deta hai.
- **Saga.** Har step commit karke apna lock chhodta hai. Baad ka step fail ho to compensating action chalta hai.
- **Refund.** Seat fail ho to naam refund the payment hai. Release the seat tab hai jab seat ban chuki ho.
- **Assumption.** Do locks lesson ki ginti hai. Yeh kisi company ka naapa hua wait nahi.

## Practice

1. Do participants 2PC mein kitne locks rok kar rakhte hain, aur kab tak?

:::answer
Do locks, prepare se lekar commit ya abort tak. Ek payment ka, ek seat ka. Coordinator chup ho to bhi dono atke rehte hain. Teesra participant hota to ginti teen hoti. Yeh lesson count hai, naapa hua time nahi.
:::

2. Seat reserve fail ho jaaye to compensating step ka naam kya hai?

:::answer
Refund the payment. Payment commit ho chuka hai, isliye rollback use nahi mitata. Refund naya action hai. Release the seat tab hota jab seat ban chuki ho. Is case mein seat bani nahi, isliye wahi naam nahi chahiye.
:::

## Interview Q&A

:::qa
2PC locks kyun rok kar rakhta hai?
---
Prepare ke baad har participant ne haan likh diya hai, lekin commit abhi nahi hua. Lock chhoot jaaye to koi aur beech mein data badal de, aur phase 2 ka faisla jhoot ho jaaye. Is lesson mein do participants hain, isliye do locks hain, decision tak. Coordinator chup ho to wait badhta hai aur locks pade rehte hain. Yahi keemat hai. Muft ka distributed rollback nahi milta. Teesra participant lesson ki ginti ko teen kar deta hai.
:::

:::qa
Saga 2PC se alag kaise sudharta hai?
---
Saga har local transaction ko commit karne deta hai aur lock chhod deta hai. Baad ka step fail ho to aap purani service ka lock nahi pakde rakhte. Aap compensating action chalate ho. Is kahani mein payment ho chuka hai aur seat nahi bani. Step ka naam refund the payment hai. Woh rollback nahi hai. Woh naya kaam hai jo paise wapas karta hai. 2PC abort karta hai commit se pehle. Saga commit ke baad sudharta hai.
:::

:::qa
Refund the payment ko dubara chalana kyun khatarnak hai?
---
Refund naya paisa hilata hai. Do baar chal gaya to user ko do bar wapas milta hai, jabki kata ek bar tha. Isliye refund ko idempotent hona chahiye. Wahi payment id doosri baar naya transfer na banaye. Fail hone pe aap use dubara chalaoge, kyunki compensating step ruk nahi sakta. Dubara chalana aur do bar paisa dena alag baatein hain. Pehla zaroori hai. Doosra bug hai. Release the seat is sawal ka naam nahi hai, kyunki seat bani hi nahi.
:::

:::qa
Kya do locks ek production measurement hain?
---
Nahi. Do is lesson ke participants ki ginti hai, ek payment aur ek seat. Do ko stopwatch ka result mat kaho. Ek participant ho to lock ek hai. Teen services hon to locks teen hain, agar 2PC un sab ko prepare kare. Interview mein bolo: locks participants ke barabar, decision tak, aur saga mein compensating step ka naam refund the payment hai jab paise kat chuke hon aur seat na bani ho.
:::
