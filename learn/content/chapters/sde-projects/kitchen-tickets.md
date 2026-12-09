---
title: Kitchen tickets
slug: kitchen-tickets
section: sde-projects
description: Counter ticket banata hai, kitchen state badalti hai, aur ek ready click ticket ko do baar nahi pakati.
tags: [project, kitchen-tickets]
template: guide
code: none
---

## Why it matters

Kitchen ka screen menu ki list nahi hai. Menu woh hai jo canteen bechti hai. Yeh project ticket hai jo counter se kitchen tak jaata hai.

Naya ticket state `new` mein hota hai. Phir `cooking`, phir `ready`. Sirf yahi rasta allowed hai. `new` se seedha `ready` nahi. `ready` se wapas `cooking` nahi. Is allowed raste ko state machine kehte hain. State machine ka matlab hai state sirf likhe hue steps pe badalti hai.

Cooking sirf `new` se hota hai. Ready sirf `cooking` se hota hai. Ready dobara dabane se state `ready` hi rehti hai aur doosri transition row nahi banti. Is doosri call ko no-op kehte hain. No-op ka matlab hai koi naya asar nahi.

Galat step pe `409` aata hai. Cook ne `new` ticket pe ready daba diya to ticket `cooking` mein nahi jaata, aur `ready` bhi nahi hota.

Same transition key doosri baar wahi asar nahi karti. Key is click ki hai. Doosri click doosri row nahi likhti.

MVP ek kitchen hai. Stretch kai stations hain, aur har station ki apni queue hai. Queue ka matlab hai counter abhi likhta hai aur kitchen baad mein padhta hai. Dono ek hi request mein ek doosre ka wait nahi karte.

Order ke items ticket ke andar hain. Aloo aur roti alag menu CRUD nahi hain. Yeh lines usi ticket ki hain.

## Features

Is section mein pehle ek kitchen ke teen states aate hain. Kai stations tab aate hain jab galat step aur ready ka no-op dono pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | new, cooking, ready | Kai stations |
| API | create, cooking, ready | station id |
| Data | ticket state | station column |
| Done | Ready se ready no-op | Do stations alag queue |

MVP tab khatam hai jab ready se ready no-op ho. Stretch tab khatam hai jab do stations ki queues ek doosre ka ticket na dikhayen.

## Chapters

In links se line aur state ka hissa lo.

- [Queues](../../dsa/queue-deque/)
- [System queues](../../system-design/queues/)
- [Idempotency](../../system-design/idempotency/)
- [REST](../../spring/rest-controller/)
- [Docker](../../spring/docker-deploy/)

Queue wale chapter se order lo. Jo ticket pehle bani, woh kitchen ki list mein pehle dikhti hai. Order created time se aata hai.

System queues se yeh farq lo. Counter likhta hai, kitchen padhta hai, aur padhne wala dheere ho to likhne wala rukta nahi. MVP mein yeh do methods hain, alag server nahi. Alag process stretch hai, aur wahi Docker wale chapter se aata hai.

Idempotency se transition key lo. Same key doosri baar nayi row nahi.

REST se create, cooking, aur ready alag path hon. State ka naam body mein free string mat lo. Client `done` bhej dega aur aapki machine toot jaayegi.

Docker se tab seekho jab stretch mein counter aur kitchen do process hon. MVP ek process aur ek database file pe chalta hai.

## Architecture

Diagram mein counter naya ticket likhta hai. Kitchen use cooking karta hai, phir ready. Ready pe dobara click state ko ready pe hi rakhta hai.

:::diagram
title: Ticket states
caption: The counter writes a new ticket, the kitchen moves it to cooking, then to ready, and a repeat click stays on ready.
lane: counter | ticket queue | kitchen
:::

Counter items ki list bhejta hai. Queue ek row `new` state mein likhti hai. Kitchen cooking maangta hai to sirf `new` row `cooking` hoti hai. Ready maangta hai to sirf `cooking` row `ready` hoti hai.

Ready pe doosri call queue ko nahi badalti. Transition ki row pehle se hai to wahi rehti hai. Kitchen ko `409` nahi milta is case mein, kyunki state pehle se wahi hai jahan woh pahunchna chahta tha. Galat step pe `409` milta hai, jaise `new` se ready.

Station id stretch mein ticket pe aata hai. Kitchen ki list us id se filter hoti hai. MVP mein saare tickets ek kitchen ke hain.

## Data and API

`POST /tickets` naya ticket banata hai. Body mein items hain, kam se kam ek. State `new` hai. Jawab mein ticket id hai.

`POST /tickets/{id}/cooking` state ko `cooking` karta hai jab abhi `new` ho. Warna `409`. `POST /tickets/{id}/ready` state ko `ready` karta hai jab abhi `cooking` ho. Agar state pehle se `ready` ho to wahi state rehti hai aur nayi transition row nahi banti.

Ticket table mein id, state, created time, aur station id baad mein. Item table mein ticket id, naam, aur qty. Transition table mein ticket id, from state, to state, aur key. Key unique hai.

Allowed steps ek map mein likho. `new` sirf `cooking` jaata hai. `cooking` sirf `ready` jaata hai. `ready` se `ready` no-op hai. Jo map mein nahi hai, woh `409` hai.

Ek case chalao. Ticket `7` banta hai, state `new`, items mein chai aur samosa. Cooking ke baad state `cooking`. Ready ke baad `ready`. Doosri ready pe state `ready` rehti hai aur transition rows ek hi hain. Cooking se pehle ready pe `409` aata hai, aur state `new` hi rehti hai.

## Milestones

Har line tab sach hai jab aapne state aur transition rows dono dekhe hon.

1. Create new. Ho gaya jab: state new ho.
2. Cooking transition. Ho gaya jab: new se cooking ho jaaye.
3. Ready idempotent hai. Ho gaya jab: doosri ready call state ready hi rakhe.

Pehle check mein create ke baad row `new` ho. Doosre check mein cooking ke baad `cooking` ho, aur `new` se ready `409` ho. Teesre check mein ready do baar chalao. State `ready` ho. Transition table mein us step ki ek row ho.

## Hints

Allowed transitions ek map mein likho, `if` ki lambi chain mein nahi. Naya step aaye to map mein ek line badlegi. Chain mein aap koi state bhool jaate ho.

Galat transition `409` de aur state mat badlo. Update ki condition mein purani state likho. `update ... where id = ? and state = 'new'` tabhi cooking kare. Do cooks ek saath click karen to ek hi update jeete.

Key ko transition row mein unique rakho. Same key doosri baar insert na kare. No-op wala ready bhi isi key se pehchana ja sakta hai. Key na ho to bhi state `ready` se `ready` par doosri row mat likho.

Items ko ticket ke bina mat chhodo. Ticket rollback ho to items bhi rollback hon. Aadha ticket kitchen ko khaali plate dikhata hai.

Stations ko MVP mein mat jodo. Filter bhool jaoge to doosri station ka ticket is screen pe aa jaayega. Pehle ek kitchen ke steps pass karo.

## Testing and deployment

Create ke baad state `new`. Cooking ke baad `cooking`. Ready do baar, state `ready`, aur transition row ek. `new` se ready `409`, state `new`.

Khali items pe `400`, ticket row nahi. Doosri kitchen ki kahani MVP ke test mein mat laao.

Har test apne tickets saaf kare. Purana `ready` agle test ko no-op jaisa dikha deta hai jab aap naya id expect kar rahe ho.

Local pe ek database file rakho. Docker tab jab stretch mein counter aur kitchen do process hon. Health check tab pass hai jab restart ke baad `cooking` ticket `cooking` hi dikhe. Memory ki queue restart pe khali ho jaati hai aur kitchen order bhool jaati hai.

## Resume

Bracket tab bharo jab aapne tickets khud gine hon.

- Kitchen ticket board banaya. States new, cooking, ready. `[your measured tickets]` tickets bane.
- Galat transition 409 deta hai. Reject count `[your measured rejects]` tha.
- Ready dobara no-op hai. Replay count `[your measured replays]` tha.

Pehli ginati create hui tickets ki hai. Doosri `409` wali calls ki hai. Teesri un ready calls ki hai jinhone nayi transition row nahi likhi. Andaza mat likho.

## Interview Q&A

:::qa
Ready do baar dabane pe kya hota hai?
---
State `ready` rehti hai aur doosri transition row nahi banti. Pehli ready ne `cooking` se `ready` likh diya. Doosri call dekhti hai ki state pehle se `ready` hai, isliye yeh no-op hai. `409` yahan nahi dena, kyunki kitchen wahi state maang raha hai jo pehle se hai. Nayi row likh doge to aap ek hi ticket ko do baar ready gin loge.
:::

:::qa
Cooking se pehle ready pe kya hota hai?
---
Jawab `409` hota hai aur state `new` rehti hai. Allowed map mein `new` se `ready` hai hi nahi. Update ki condition purani state maangti hai, isliye row badalti nahi. Ticket kitchen ki ready list mein nahi aata. Pehle cooking call chahiye, uske baad ready.
:::

:::qa
Queue yahan kyun hai?
---
Counter ticket likhta hai aur aage badh jaata hai. Kitchen baad mein `new` tickets padhta hai aur unhe cooking karta hai. Dono ek hi request mein ek doosre ka intezaar nahi karte. MVP mein yeh do methods aur ek table hai. Alag process stretch hai. Order memory ki list se nahi aata, created time se aata hai, taaki restart ke baad bhi wahi ticket pehle dikhe.
:::

:::qa
Yeh menu CRUD kyun nahi hai?
---
Menu canteen ki items ki list hai, jise aap roz edit karte ho. Yeh project us list ko nahi badalta. Yeh ek order ka ticket badalta hai, `new` se `cooking` se `ready`. Items us ticket ki lines hain. Menu screen bana doge to state machine chhut jaayegi aur interview mein aap galat project bataoge.
:::

## Pitfalls

- State ko string compare karna bina allowed map ke. `done` jaisa naam state bana jaata hai.
- Menu CRUD bana dena. Ticket ki state ka rule chhut jaata hai.
- Ready ko do baar count karna. Doosri call no-op hai, doosri row nahi.
- Kai stations ko MVP mein jod dena. Doosri station ka ticket is screen pe aa jaata hai.
- Ticket aur items ko alag commit karna. Kitchen ko items ke bina ticket milta hai.
