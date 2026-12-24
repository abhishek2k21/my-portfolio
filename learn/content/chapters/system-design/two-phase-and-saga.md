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

Jab payment aur seat booking alag-alag services mein hon, to ek database ka lock dono ko ek atomic transaction nahi bana sakta. Agar ek service ne paise le liye aur doosri ne seat nahi di, to user beech mein phans jaata hai—aur bina `prepare` aur compensating action samjhe aap is stuck state ko handle nahi kar sakte. Asli system mein yeh tab dikhta hai jab do participants apne commits ke beech mein fail ho jaayein. Interviewer poochta hai ki two-phase commit (2PC) locks kyun pakad kar rakhta hai, aur saga mein kaam ulta karne wale step ka exact naam kya hota hai. Is lesson mein 2PC ke paas 2 locks hain, aur saga ke compensating step ka naam **refund the payment** hai.

## Definition

**Two-phase commit (2PC)** mein ek coordinator pehle har participant se `prepare` karne aur lock pakadne ko kehta hai, aur phir sab ko ek saath `commit` ya `abort` karne ka faisla sunata hai.

**Saga** local commits ki ek chain hai jahan har service apna lock turant chhod deti hai. Agar baad ka koi step fail ho jaaye, to aap ek **compensating action** chalate ho—yeh database rollback nahi hota, balki pichhle business asar ko ulta karne wala ek naya kaam hota hai.

Is lesson ke do-participant example (payment aur seat) mein 2PC aakhri faisle tak 2 locks pakad kar rakhta hai. Agar saga mein seat reserve fail ho jaaye, to compensating step **refund the payment** hai; **release the seat** sirf tab chahiye jab seat pehle hi create ho chuki ho aur uske baad wala koi step fail ho.

## How it works

### 2PC aur locks

Phase 1 (`prepare`) mein payment service apna prepared record likhti hai aur apna lock pakad leti hai, aur seat service bhi yahi karti hai—yani dono participants par 2 locks lag jaate hain. Phase 2 mein agar dono ne haan kaha to coordinator `commit` bolta hai, warna `abort` bolta hai, aur locks tabhi chhoote hain jab yeh faisla pahunch jaaye. Prepare aur decision ke beech ka poora waqt dono locks ek saath ruke rehte hain.

Agar `prepare` ke baad coordinator chup ho jaaye ya crash kar jaaye, to dono participants wait karte rehte hain aur unke locks pade rehte hain. Yahi 2PC ki sabse badi keemat hai: network ke paar aapko muft rollback nahi milta, kuch na kuch locked rehta hi hai. Is lesson ki ginti seedhi hai—jitne participants lock karein utne locks, yani 2 participants ka matlab 2 locks, aur teesra participant aane par yeh ginti 3 ho jaayegi. Ise production ka stopwatch time mat samajhna.

Jab data ek hi database mein ho aur kaam chhota ho, to 2PC ya local transaction theek chalta hai. Lekin jab kaam alag-alag services mein ho, lamba chale, aur users beech mein wait na kar sakein, to itni der locks pakad kar rakhna bahut mehnga padta hai—refund ke faisle ka wait karta hua seat lock wahi stuck state bana deta hai jisse aap bachna chahte the.

### Saga aur compensating step

Saga mein har step apna local commit karke turant apna lock chhod deta hai. Payment ne paise le liye aur lock chhoot gaya; ab agar seat reservation fail ho jaati hai, to aap payment ko database rollback se nahi mita sakte kyunki woh pehle hi commit ho chuka hai aur seat service ke lock ke andar nahi hai. Isliye aap ek naya forward kaam chalate ho—**refund the payment**—jo is lesson ka compensating step hai.

Refund koi database rollback nahi hai kyunki paise pehle hi ja chuke hain; yeh ek naya business action hai jo us transaction ka asar ulta karta hai. Kyunki refund khud bhi network error se fail ho sakta hai, aapko use tab tak retry karna padta hai jab tak woh poora na ho jaaye—isliye refund ka **idempotent** hona zaroori hai, taaki ek hi `payment_id` par retry karne se user ko do baar paise wapas na mil jaayein.

Agar seat pehle reserve ho chuki hoti aur uske baad wala koi step fail hota, to seat ke liye compensating step **release the seat** hota. Is kahani mein failure seat reserve hone se pehle hi ho gaya, isliye sirf payment ko undo karna hai. Hamesha step ka exact naam (**refund the payment**) bolo, sirf "undo" ya "compensate" bolkar mat chhodo, kyunki interviewer concrete business action sunna chahta hai.

Dono ka farq saaf hai: saga mein dono locks ek saath kabhi nahi rukte kyunki har local commit apna lock turant chhod deta hai, jabki 2PC mein dono locks coordinator ke faisle tak pade rehte hain. Is do-participant ginti mein coordinator khud sirf decision rakhta hai, woh teesra data lock nahi hai.

### Kab kaun use karein

Chhote kaam ke liye jahan sab ek jagah lock kar sakein, 2PC use karo; lambe workflows ke liye jo alag-alag services mein chalte hain aur jahan user wait nahi kar sakta, saga use karo. Shuru karne se pehle hi har step ka compensating naam likh lo—payment ke liye **refund the payment** aur seat ban jaane ke baad **release the seat**—taaki failure ke waqt koi confusion na ho.

Saga ki keemat yeh hai ki users ko beech ki state dikh sakti hai (paise kat gaye, seat abhi nahi mili, refund raste mein hai), jabki 2PC locks ki keemat par is beech ki state ko chhupa deta hai. Dono ki baat karte waqt locks aur refund ke naam dono saaf bolo. Is lesson mein humne 2 participants aur 1 named refund ka sample liya hai; teesra participant aate hi 2PC ke locks 3 ho jaayenge.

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
