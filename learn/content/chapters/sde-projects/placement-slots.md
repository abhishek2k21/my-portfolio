---
title: Placement slots
slug: placement-slots
section: sde-projects
description: Ek student ek time pe ek hi slot le sakta hai, aur doosri overlapping booking conflict hai.
tags: [project, placement-slots]
template: guide
code: none
---

## Why it matters

Placement drive mein ek student do companies ke same time pe nahi pahunch sakta. Slot ek company aur ek time range hai. Booking us student aur us slot ka pair hai.

Agar do slots ka time overlap karta hai, doosri booking nahi banni chahiye. Overlap ka matlab hai dono ranges ka kuch samay saath hai. `10` se `11` aur `10:30` se `11:30` overlap hain. Jo slot theek us minute shuru ho jab pehla khatam ho, use overlap mat maano. Student ek se nikal kar doosre mein jaa sakta hai. Yeh rule code ke comment mein likho.

Conflict pe jawab `409` hai. Purani booking wali row rehti hai. Nayi row nahi banti.

Same key dobara aaye to wahi booking lautni chahiye. Key client ki hai, is click ke liye. Isse doosri click naya slot nahi bana deti jab pehli click safal ho chuki ho. Is behaviour ko idempotent kehte hain. Idempotent ka matlab hai doosri same call ka naya asar nahi.

Overlap ka check aur key ka unique rule alag hain. Ek hi constraint dono kaam nahi kar sakta. Key same request ko pehchanti hai. Overlap do alag slots ko rokta hai.

MVP ek din hai, bina waitlist ke. Stretch waitlist hai, jo alag state hai. Waitlist booking nahi hai.

Interview mein aap constraint, `409`, aur idempotent booking alag se keh sakte ho.

## Features

Is section mein pehle ek din ki booking banti hai. Waitlist tab aati hai jab overlap aur same key dono test se pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek din, koi overlap nahi | Waitlist |
| API | book, list | join waitlist |
| Data | unique student-slot, key | wait row |
| Done | Overlap 409 | Waitlist alag state |

MVP tab khatam hai jab overlap `409` de aur purani row bachi rahe. Stretch tab khatam hai jab waitlist ki row booking ki list mein na aaye.

## Chapters

In links se constraint aur key ka hissa lo.

- [Keys](../../sql/keys-constraints/)
- [Transactions](../../sql/transactions-acid/)
- [Idempotency](../../system-design/idempotency/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)

Keys se do alag rules lo. Unique key idempotency key pe hai. Student aur slot ka unique pair doosri same booking rokta hai. Overlap in dono se alag query hai, kyunki do alag slot ids bhi time mein takra sakti hain.

Transactions se overlap check aur insert ek saath lo. Bahar check karke andar insert karoge to do bookings ek saath ghus jaati hain.

Idempotency se same key pe purani row lo. Naya insert mat karo.

Validation se time ka order lo. End start se pehle ho to `400`, aur koi row nahi. Key khali ho to bhi `400`.

REST se book aur list alag path hon. Waitlist baad mein teesra path hoga. Use book ke andar chhipa kar `201` mat de do.

## Architecture

Diagram mein student ek slot book karta hai. Doosra overlapping slot reject hota hai. Same key pehli booking wapas laati hai.

:::diagram
title: One student one slot
caption: A student books one slot. A second overlapping slot is rejected, and the same key returns the first booking.
lane: student | slot desk | booking row
:::

Student apna id, slot id, aur key bhejta hai. Desk pehle key dhoondhti hai. Key mili to wahi booking lautati hai, chahe slot wahi ho. Key nahi mili to desk us student ki us din ki bookings padhti hai aur time compare karti hai. Overlap ho to `409`. Nahi ho to nayi row likhti hai.

Yeh padhai aur likhai ek transaction mein hai. Do requests ek saath aayein to dono ko slot khali na dikhe.

Waitlist is desk ka stretch hai. Full slot pe booking nahi banti. Alag wait row banti hai, jise list wali call booking nahi kehti. MVP mein `409` kaafi hai.

## Data and API

`POST /bookings` student, slot, aur key leta hai. Pehli sahi booking `201` deti hai aur id lautati hai. Overlap pe `409` aata hai aur purani row waise hi rehti hai. Same key pe `200` aata hai aur wahi booking id aata hai.

`GET /students/{id}/bookings` us student ki bookings ki list deti hai. Wait rows is list mein nahi aati.

Slot table mein id, company id, start time, aur end time. Booking table mein id, student id, slot id, aur key. Key unique hai. Student aur slot ka pair bhi unique hai. Wait table stretch mein alag hai, state ke naam pe booking mein mat gholo.

Time ko database ke time type mein rakho. String compare galat format pe `9:00` ko `10:00` ke baad dikha sakta hai. Overlap ki condition yeh hai. Naya start purane end se pehle hai, aur naya end purane start ke baad hai. Barabar end aur start overlap nahi hai.

Ek case chalao. Meera `10` se `11` book karti hai. Wahi key dubara aati hai. Id wahi hai. Arun ka slot `10:30` se `11:30` hai aur Meera use book karti hai. `409` aata hai. Meera ki pehli row rehti hai. `11` se `12` overlap nahi hai, kyunki pehla slot `11` pe khatam hai. Woh booking ban sakti hai.

## Milestones

Har line tab sach hai jab status code aur row dono dekhe hon.

1. Ek booking. Ho gaya jab: list mein ek row ho.
2. Overlap reject. Ho gaya jab: 409 aaye aur purani row bachi rahe.
3. Same key. Ho gaya jab: wahi booking id aaye.

Pehle check mein `201` ke baad list mein ek id ho. Doosre check mein overlapping slot ke baad rows ek hi hon. Teesre check mein same key do baar bhejo aur id same ho, row count na badhe.

## Hints

Overlap ko `student id` aur time range pe query karo, transaction ke andar. Unique key alag se idempotency ke liye rakho. Dono ko ek constraint mat banao. Unique pair same slot ko do baar rokta hai. Woh `10` aur `10:30` wale do slots ko nahi rokta.

Insert se pehle key padho. Unique error aaye to bhi purani row padh kar id lautao. Do clicks ek saath dono ko naya maan sakti hain.

End time ko start se compare karne ka rule ek jagah likho. Test usi rule pe chalega. Barabar wale minute ko overlap bana doge to `11` se `12` wali sahi booking `409` ho jaayegi.

Waitlist ko booking table mein status se mat jodo jab tak MVP pass na ho. List query bhool kar wait row ko confirmed dikha degi, aur student do jagah expect karega.

String time ko chhod do. Agar client string bheje to use time type mein parse karo. Parse fail ho to `400`.

## Testing and deployment

Pehli booking `201`. Overlap `409`, aur list mein pehli id hi ho. Same key `200` aur wahi id. `11` se `12`, jab pehla `10` se `11` ho, `201` hona chahiye.

End jo start se pehle ho, `400`, row nahi. Doosre student ki booking pehle student ko `409` na de. Overlap usi student ke andar hai.

Har test apna din saaf kare. Purani booking agle test ko jhootha conflict de deti hai.

Local pe ek database file rakho. Docker tab jab stretch mein waitlist alag process ho. Health check tab pass hai jab restart ke baad wahi booking id list mein ho. Memory ki list restart pe khali hai, aur student ko lagta hai slot abhi khali hai.

## Resume

Bracket tab bharo jab aapne apne run se gin liya ho.

- Placement slot desk banaya. Ek student ek overlapping slot. `[your measured bookings]` bookings bani.
- Conflicts 409 dete hain. Conflict count `[your measured conflicts]` tha.
- Idempotent key dobara wahi id deti hai. Replay count `[your measured replays]` tha.

Pehli ginati `201` wali rows ki hai. Doosri `409` wali calls ki hai. Teesri un calls ki hai jinhone same key pe naya insert nahi kiya. Andaza mat likho.

## Interview Q&A

:::qa
Overlap pe kya hota hai?
---
Jawab `409` hota hai aur doosri row nahi banti. Purani booking usi student aur usi slot pe rehti hai. Check transaction ke andar time range se hota hai, sirf slot id ke unique se nahi. Do alag slots bhi ek hi samay pe ho sakte hain. `10` se `11` aur `10:30` se `11:30` isi liye rukte hain. Jo slot theek end pe shuru ho, use overlap nahi maante.
:::

:::qa
Same key pe kya hota hai?
---
Wahi booking wapas aati hai aur nayi row nahi banti. Key unique hai, isliye doosri click doosra insert nahi kar paati. Error aaye to purani row ka id dete ho. Yeh overlap se alag rule hai. Same key wahi slot hai. Nayi key aur overlapping slot `409` hai, purani id nahi.
:::

:::qa
Waitlist MVP mein kyun nahi hai?
---
Waitlist alag state hai, booking nahi. Full slot pe MVP `409` deta hai, taaki student ko pata chale seat nahi mili. Wait row ko booking ki list mein daal doge to student maan lega ki slot uska hai. Pehle overlap aur same key pass karo. Waitlist uske baad alag table aur alag path pe aati hai.
:::

:::qa
Time ko string kyun nahi rakhte?
---
String compare format bigadte hi galat order de deta hai. `9:00` aur `10:00` text mein us order mein nahi aate jis order mein ghadi chalti hai, agar aap unhe number ki tarah na padho. Database ka time type overlap ki condition sahi chalata hai. Client string bheje to parse karo, aur parse fail pe `400` do, row mat likho.
:::

## Pitfalls

- Overlap check ko transaction ke bahar rakhna. Do bookings ek saath ek hi samay pe likh jaati hain.
- Key aur overlap ko ek hi constraint maan lena. Same slot ruk jaata hai, doosra overlapping slot nahi rukta.
- Waitlist ko pehle bana dena. Student wait row ko confirmed booking samajh leta hai.
- Time ko galat string format pe compare karna. `409` tab aata hai jab aana nahi chahiye.
- End aur start ke barabar minute ko overlap kar dena. Agli company ki sahi booking ruk jaati hai.
