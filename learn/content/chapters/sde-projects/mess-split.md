---
title: Mess bill split
slug: mess-split
section: sde-projects
description: Ek bill kai students ke equal hisse mein banta hai, aur balance batata hai kaun kitna deta hai.
tags: [project, mess-split]
template: guide
code: none
---

## Why it matters

Hostel ka bill ek student pura bhar deta hai. Baaki students ko apna hissa dena hota hai. Sawal yeh nahi hai ki bill ki ek row bana do. Sawal yeh hai ki hisse ka sum total ke barabar ho, aur har student ka balance sahi ho.

Bill ek row hai. Shares alag rows hain. Share ka matlab hai us student pe kitna hissa pada. Sum of shares total ke barabar hona chahiye. Ek paisa bhi kam ya zyada ho to koi na koi student galat pay karega.

Paise integer mein rakho. Float se sum kabhi total se hat jaata hai. Last share ko remainder do, taaki sum exact rahe. Remainder woh paisa hai jo equal hissa ke baad bachta hai.

Balance har student ka hisaab hai. Jo student ne bill bhara, uske balance mein paid amount judta hai. Har student ke balance mein se uska share kat jaata hai. Positive balance ka matlab hai hostel use paisa deta hai. Negative ka matlab hai woh abhi dena baaki hai.

Settlement stretch hai. Woh sabse bade debtor se sabse bade creditor ko ek payment suggest karta hai. Debtor woh hai jiska balance negative hai. Creditor woh hai jiska balance positive hai. MVP mein yeh list nahi banti.

Transaction ke bina aadha share mat likho. Bill row aur saari share rows ek saath commit hoti hain.

Interview mein aap map jaisa balance, transaction, aur exact sum alag se dikha sakte ho.

## Features

Is section mein pehle ek bill aur uske balance aate hain. Mahine ka hisaab aur settlement tab aate hain jab ek bill ka sum exact ho.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek bill, equal split | Mahine ka hisaab |
| API | post bill, get balances | settlement list |
| Data | bill, shares | month id |
| Done | Sum shares total ke barabar | Do bills ka combined balance |

MVP tab khatam hai jab shares ka sum bill ke total ke barabar ho. Stretch tab khatam hai jab do bills ka balance ek saath dikhe.

## Chapters

In links se sum aur commit ka hissa lo.

- [Hashing](../../dsa/hashing/)
- [Aggregation](../../sql/aggregation-groupby/)
- [Transactions](../../sql/transactions-acid/)
- [Spring transactions](../../spring/transactions/)
- [REST](../../spring/rest-controller/)

Hashing se student id se balance dhoondhna lo. Aap har student ka ek number rakhte ho. Do students ki key mix mat hone dena.

Aggregation se `sum` aur `group by student` lo. Balance query yahi hai. Use haath se mat gino jab rows badhen.

Transactions se bill aur shares ka ek commit lo. Beech mein fail ho to koi share na bache aur bill bhi na bache.

Spring transactions se boundary yaad karo, lekin SQL wala commit pehle samajh lo. Annotation tab kaam karta hai jab saari writes usi boundary ke andar hon.

REST se post bill aur get balances alag path hon. Settlement baad mein teesra path hoga. Use MVP ke get mein mat chhipao.

## Architecture

Diagram mein jisne paisa diya woh bill banwata hai. Bill shares mein toot jaata hai. Har student ka balance map mein aata hai, aur settlement baad mein kehti hai kaun kise de.

:::diagram
title: Bill then balances
caption: A bill is split into shares, each student gets a balance, and one settlement suggests who pays whom.
lane: payer | bill row | balance map
:::

Payer total aur student ids bhejta hai. Desk ek bill row likhti hai, payer ki id ke saath. Phir har student ki share row likhti hai. Last student ko remainder milta hai. Yeh saari rows ek transaction hain.

Balance map query se banta hai, memory se nahi. Har student ke liye paid minus shares. Payer ke paid mein total hai. Baaki ke paid zero hai, jab tak unhone koi bill na bhara ho.

Settlement is map ko padhti hai. Sabse zyada negative wala, sabse zyada positive wale ko ek rakaam deta hai. Yeh suggestion hai, payment khud nahi. MVP mein is box ko chhod do. Diagram use dikhata hai taaki aap jaano stretch kahan lagega.

## Data and API

`POST /bills` total aur student ids leta hai. Total positive integer hai, paise mein. Students ki list khali nahi honi chahiye. Jawab mein bill id aur har share ka amount aata hai.

`GET /balances` har student ka balance deta hai. Item mein student id aur number hota hai. Number positive, negative, ya zero ho sakta hai.

Bill table mein id, payer id, total, aur baad mein month id. Share table mein bill id, student id, aur amount. Month id stretch hai.

Equal hissa `total / count` hai, integer divide. Remainder `total % count` hai. Pehle `count - 1` shares ko hissa milta hai. Aakhri share ko hissa plus remainder milta hai. Isse sum hamesha total hota hai.

Ek case chalao. Total `100` paise, teen students, Meera ne bhara. Shares `34`, `33`, aur `33` ho sakte hain. Sum `100` hai. Meera ka balance `100 - 34`, yaani `66`, agar uska share `34` hai. Arun ka balance `0 - 33`, yaani `-33`. Kabir ka balance `-33`. Teen balance ka sum zero hona chahiye. Paisa gayab nahi hota, sirf hissa badalta hai.

Doosra bill aaye to balance query dono bills ke shares jodti hai. MVP mein ek bill kaafi hai. Stretch mein month id se filter hota hai.

## Milestones

Har line tab sach hai jab aapne sum nikal kar dekha ho.

1. Bill aur shares. Ho gaya jab: shares ka sum total ke barabar ho.
2. Balances. Ho gaya jab: har student ka apna sum aa jaaye.
3. Settlement. Ho gaya jab: ek debtor ek creditor ko ek payment suggest kare.

Pehle check `100` aur teen students pe chalao. Sum `100` ho. Doosre check mein teen balance aayein aur unka sum zero ho. Teesra check stretch hai. Sabse negative student, sabse positive student ko pay kare. MVP pass hone ke baad hi ise likho.

## Hints

Paise integer rakho. Float se woh chhota farq aata hai jis se sum total se hat jaata hai. Last share ko remainder do. Remainder ko pehle share pe daalna bhi chalega, lekin ek hi share pe daalo aur test mein wahi expect karo. Do shares pe baant doge to sum phir bigad sakta hai.

Khali student list pe bill mat banao. Zero se divide hoga. Validation `400` de aur koi row na likhe.

Transaction mein bill insert aur share inserts ek saath hon. Loop ke beech commit mat karo. Teen mein se do shares bach jaayein to balance jhootha hai.

Balance ko cache mein rakhoge to har naye bill pe use hatao. Purana cache doosra bill bhool jaata hai. MVP mein cache mat rakho. Query sasti hai jab bills kam hon. Sasti ka number aap tab likhoge jab aapne khud naapa ho.

Settlement ko paid mat mark kar dena. Woh sirf suggestion hai. Asli payment alag bill hai, warna aap balance do baar kaat doge.

## Testing and deployment

`100` ko `3` students mein baanto. Shares `34`, `33`, `33` hon, ya koi aur order jiska sum `100` ho. Balance teen rows hon. Unka sum zero ho.

`1` ko `3` students mein baanto. Shares `1`, `0`, `0` hon. Sum `1` ho. Zero share allowed hai, kyunki remainder chhota total pe yahi karta hai. Student ko list se mat hatao.

Negative total pe `400` aaye aur row na bane. Khali list pe bhi `400`.

Local pe ek database file rakho. Docker tab jab stretch mein mahine ki report alag process ho. Health check tab pass hai jab restart ke baad wahi shares aur wahi balance dikhein. Memory ka map restart pe khali hai.

## Resume

Bracket tab bharo jab aapne apne bills se gin liya ho. Gap zero hona chahiye. Jo gap aapke run mein aaye, wahi likho.

- Mess bill split banaya. Shares ka sum bill ke barabar. `[your measured bills]` bills split hue.
- Balance har student ka sum hai. Largest balance `[your measured balance]` tha.
- Remainder aakhri share ko milta hai. Rounding gap `[your measured gap]` tha.

Pehli ginati un bills ki hai jin ke shares ka sum total se mila. Doosri us student ka balance hai jiska number sabse door zero se tha. Teesri shares ke sum aur total ka farq hai. Farq zero hona chahiye. Jo aapke test ne dikhaya, wahi bracket mein aata hai.

## Interview Q&A

:::qa
Sum exact kyun rehta hai?
---
Amount integer paise mein hai, float mein nahi. Hissa `total / count` hai aur remainder `total % count` hai. Remainder aakhri share pe judta hai, isliye saare shares ka sum total ke barabar hota hai. Float se yahi sum kabhi ek paisa hat jaata hai, aur koi student kam ya zyada de deta hai. Test mein `100` aur teen students ka sum `100` hi aana chahiye.
:::

:::qa
Balance kya hai?
---
Balance us student ka paid amount minus uske shares ka sum hai. Jisne bill bhara, uske paid mein total hai. Jisne nahi bhara, uske paid zero hain. Positive ka matlab hai use paisa milna hai. Negative ka matlab hai use dena hai. Saare balance ka sum zero hota hai, kyunki paisa group ke andar hi rehta hai.
:::

:::qa
Transaction kyun chahiye?
---
Bill ki row aur saari share rows ek commit hain. Beech mein process ruk jaaye to aadhi shares nahi bachni chahiye. Aadhi shares se sum total se kam ho jaata hai aur balance jhootha ho jaata hai. Rollback bill aur shares dono hata deta hai. Loop ke andar alag commit yahi aadha write banata hai.
:::

:::qa
Settlement MVP mein kyun nahi hai?
---
Settlement ek suggestion hai ki sabse bada debtor sabse bade creditor ko kitna de. Yeh payment khud nahi hai. Use bill ki tarah save kar doge to balance do baar katega. Pehle ek bill ka exact sum aur balance pass karo. Suggestion uske baad likho, alag path pe.
:::

## Pitfalls

- Rupee ko float mein rakhna. Sum total se hat jaata hai aur koi student galat hissa deta hai.
- Aadhi shares commit kar dena. Bill bach jaata hai aur sum kam reh jaata hai.
- Settlement ko MVP se pehle bana dena. Suggestion aur asli payment ek ho jaati hain.
- Balance ko cache mein rakhna aur naya bill aane pe cache na hatana.
- Remainder ko do shares pe baant dena. Sum phir total se nahi milta.
