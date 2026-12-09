---
title: Campus dispatch
slug: campus-dispatch
section: sde-projects
description: Ek shuttle seat ek request leti hai, aur doosri request ko wahi seat nahi milti.
tags: [project, campus-dispatch]
template: guide
code: none
---

## Why it matters

Campus shuttle pe ek seat do riders ko nahi milni chahiye. Rider stop pe khada hai. Desk dekhti hai kitni seats khali hain, phir ek seat us request se jodti hai.

Free count us stop ki woh seats hain jinka state `free` hai. Count ek alag number nahi hai jo aap memory mein rakhte ho. Count query hai. Assign ke baad wahi query chhoti ginti dikhati hai, kyunki ek seat ab `locked` hai.

Assign ek seat ko ek request se jodta hai. Doosri request usi seat pe `409` paati hai. `409` ka matlab hai conflict. Seat pehle hi kisi aur ko mil chuki hai.

Lock database ki row pe hai. Lock ka matlab hai transaction ke andar woh row tab tak doosri request ko nahi milti jab tak pehli request commit na ho jaaye. Memory ka lock restart pe gir jaata hai, aur doosri request wahi seat le jaati hai.

MVP ek stop hai. Stretch kai stops hain, aur assign pe rate limit hai. Rate limit ka matlab hai ek rider bahut si assign calls ek saath na bhej sake. Yeh limit MVP ka kaam nahi hai.

Yeh kisi ride company ka copy nahi hai. Yeh aapka campus desk hai. Interview mein unke andar ke design ko fact mat banao. Aap apna lock aur apna free count batao.

## Features

Is section mein pehle ek stop ka assign banta hai. Kai stops aur rate limit tab aate hain jab ek seat ka `409` pass ho.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek stop, ek seat ek rider | Kai stops aur rate limit |
| API | free count, assign | limit header |
| Data | seat state locked | stop id |
| Done | Doosra assign 409 | Do stops alag count |

MVP tab khatam hai jab doosra assign `409` de. Stretch tab khatam hai jab do stops ki free ginti alag rahe.

## Chapters

In links se lock aur count ka hissa lo, kisi company ki kahani nahi.

- [Ride dispatch](../../system-design/ride-hailing/)
- [Hashing](../../dsa/hashing/)
- [Transactions](../../sql/transactions-acid/)
- [Rate limiting](../../system-design/rate-limiting/)
- [REST](../../spring/rest-controller/)

Ride dispatch se yeh idea lo ki supply ek seat hai aur demand ek request hai. Wahan jo company example ho, use apne campus ka fact mat bana dena. Aapka MVP ek stop hai.

Hashing se request id se seat dhoondhna lo. Ek request do seats pe na jud jaaye.

Transactions se row lock lo. Free seat padho, lock karo, request id likho, phir commit. Do transactions ek hi seat na lein.

Rate limiting se stretch ka header lo. MVP mein yeh check mat lagao. Pehle sahi assign banao, phir limit.

REST se free count get hai aur assign post hai. Inhe ek method mein mat gholo. Count padhna seat ko lock nahi karta.

## Architecture

Diagram mein rider desk se seat maangta hai. Desk ek free seat lock karti hai. Doosra rider usi seat ko nahi paata.

:::diagram
title: One seat one rider
caption: A rider asks the desk, the desk locks one free seat, and a second rider does not receive that same seat.
lane: rider | dispatch desk | seat row
:::

Rider stop id aur apni request id bhejta hai. Desk us stop ki ek `free` seat choose karti hai. Transaction ke andar row lock hoti hai, state `locked` hota hai, aur request id us row pe likhi jaati hai. Commit ke baad hi doosri request us row ko dekh sakti hai, aur tab state free nahi hota.

Free count isi table ko ginata hai. Locked rows count mein nahi aati. Cache mein count rakhoge to assign ke baad purana number dikhega. MVP mein cache mat rakho.

Doosra stop stretch mein alag rows hai. Bina stop id ke aap doosre stop ki seat is rider ko de doge. Rate limit assign path pe baad mein lagti hai. Limit fail ho to seat lock hi mat karo.

## Data and API

`GET /stops/{id}/free` us stop ki free seats ki ginti deta hai. Yeh number rows ka `count` hai jahan state `free` hai. Koi free seat na ho to `0` aata hai, error nahi.

`POST /assign` request id leta hai aur ek free seat se jodta hai. Pehli call `200` deti hai, seat id ke saath, aur state `locked` kar deti hai. Doosri call usi seat pe `409` deti hai. Free seat bachi na ho to bhi `409` aata hai, koi locked seat dobara nahi milti.

Seat table mein id, stop id, state, aur request id. State `free` ya `locked` hota hai. Request id tab bhara hota hai jab state locked ho. MVP mein stop id ek hi value hai, lekin column rakho taaki stretch mein filter likhna padhe, naya table nahi.

Ek case chalao. Stop pe ek seat hai. Free count `1` hai. Meera assign karti hai aur `200` paati hai. Free count `0` ho jaata hai. Arun assign karta hai aur `409` paata hai. Meera ki request id us seat pe rehti hai. Arun ki id wahan nahi likhti.

Same request id dubara aaye to wahi seat lautao. Doosri seat mat do. Rider ne button do baar dabaya, do seats nahi chahiye.

## Milestones

Har line tab sach hai jab count aur state dono dekhe hon.

1. Free count. Ho gaya jab: khali seats ki ginti aa jaaye.
2. Assign ek seat. Ho gaya jab: state locked ho aur request id us row pe ho.
3. Doosra assign. Ho gaya jab: 409 aaye aur pehli request usi seat pe bachi rahe.

Pehle check mein ek free seat pe count `1` ho, aur locked ke baad `0`. Doosre check mein assign ke baad state aur request id padho. Teesre check mein doosri request `409` de aur pehli id na badle.

## Hints

Assign ko transaction mein karo. Free seat padho, row lock karo, request id likho, state `locked` karo, phir commit. Lock ke bina do transactions ek hi `free` row padh leti hain aur dono `200` de deti hain.

`select ... for update` us row ko doosri transaction ke liye rokta hai jab tak pehli commit na ho. Sirf `update` bhi tabhi jeetta hai jab `where state = 'free'` ho. Dono rakho. Read lock batata hai kaun si seat chuni. Where condition doosri likhai ko rokta hai.

Count ko cache mat karo. Har get query se aaye. Cache ko assign ke baad hatana bhool jaate hain, aur rider ko `1` dikhta hai jab seat locked hai.

Same request id ko unique rakho jab woh null na ho. Doosri assign us id se purani seat dhoondh kar wahi lautati hai.

Rate limit ko MVP se pehle mat lagao. Limit ka galat header asli `409` ko chhupa deta hai. Pehle lock pass karo. Limit baad mein assign se pehle chalti hai, seat chunne se pehle.

Kisi ride company ka andar ka matching fact mat likho. Aapke paas ek stop aur ek row lock hai. Wahi batao.

## Testing and deployment

Free count `1`. Pehla assign `200`. Doosra `409`. Free count `0`. Pehli request id seat pe ho. Doosri request id kisi seat pe na ho.

Same request id do baar bhejo. Dono baar wahi seat id aaye. Free count do baar na ghate. Ek baar ghatna kaafi hai.

Do stops ka test stretch ka hai. Ek stop ki seat doosre stop ke count mein na aaye. MVP ke test mein ek hi stop rakho.

Local pe ek database file rakho. Docker tab jab stretch mein kai stops alag process se assign hon. Health check tab pass hai jab restart ke baad locked seat locked hi dikhe aur free count wahi ho. Memory ka lock restart pe girta hai aur seat dubara free dikhti hai.

## Resume

Bracket tab bharo jab aapne apne run se gin liya ho.

- Campus dispatch desk banaya. Ek seat ek rider. `[your measured assigns]` assigns hue.
- Double assign 409 deta hai. Conflict count `[your measured conflicts]` tha.
- Free count lock ke baad ghat jaata hai. Peak free seats `[your measured free seats]` the.

Pehli ginati `200` wali assign calls ki hai. Doosri `409` wali calls ki hai. Teesri us pal ki free seats hain jab ginti sabse zyada thi. Andaza mat likho, aur kisi company ka number yahan mat laao.

## Interview Q&A

:::qa
Doosra rider ko kya milta hai?
---
Doosra rider `409` paata hai. Seat `locked` hai aur pehli request id us row pe hai. Doosri id wahan nahi likhti. Yeh tabhi pakka hai jab assign transaction ke andar row lock kare aur update sirf `free` state pe jeete. Bina lock ke dono riders `200` dekh lete hain aur ek seat do logon ko mil jaati hai.
:::

:::qa
Free count kya hai?
---
Free count un seats ki ginti hai jinka state `free` hai, usi stop pe. Yeh alag se rakha hua number nahi hai. Query `count` karti hai. Assign seat ko `locked` karta hai, isliye agla count ek kam hota hai. Count ko cache mein rakhoge to purana number dikhega. Koi free seat na ho to jawab `0` hai, error nahi.
:::

:::qa
Yeh ride company ka clone kyun nahi hai?
---
Yeh campus ka ek stop hai. Supply us stop ki free seats hain aur demand ek request hai. Matching ka matlab yahan ek row lock hai. Isse yeh nahi pata chalta ki koi ride company apne andar seats kaise jodti hai. Interview mein apna `409`, apna free count, aur apna transaction batao. Unka internal design mat bolo.
:::

:::qa
Rate limit MVP mein kyun nahi hai?
---
Rate limit assign calls ki ginti rokta hai, seat ka conflict nahi suljhaata. Galat limit asli double assign ko chhupa deti hai, kyunki request seat tak pahunchti hi nahi. Pehle lock se `409` pass karo. Stretch mein limit header assign se pehle chalti hai, aur limit fail pe aap seat lock nahi karte.
:::

## Pitfalls

- Lock ke bina do assign kar dena. Ek seat do riders ko mil jaati hai.
- Free count ko cache karke purana chhod dena. Rider ko khali seat dikhti hai jo locked hai.
- Kisi ride company ka internal matching fact bol dena. Yeh aapka ek stop hai.
- Rate limit ko MVP se pehle laga dena. Asli `409` request tak pahunchta hi nahi.
- Same request id ko doosri seat de dena. Button do baar dabane se do seats nahi milni chahiye.
