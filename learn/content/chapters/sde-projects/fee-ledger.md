---
title: Fee ledger
slug: fee-ledger
section: sde-projects
description: Ek payment key ek hi baar likhi jaati hai, aur dues us student ki unpaid rows ka sum hota hai.
tags: [project, fee-ledger]
template: guide
code: none
---

## Why it matters

Fee desk pe wahi payment do baar click ho sakti hai. Doosri click se doosra charge nahi katna chahiye. Student ka paisa ek baar kata, record bhi ek baar hona chahiye.

Client ek payment key bhejta hai. Key ek id hai jo client ne is click ke liye chuni. Same key doosri baar aaye to wahi purani payment row lautni chahiye. Nayi row nahi. Is behaviour ko idempotent kehte hain. Idempotent ka matlab hai doosri same call ka naya asar nahi hota.

Dues ka matlab hai abhi kitna baaki hai. Woh unpaid rows ka sum hai. Paid row table mein rehti hai, taaki pata rahe payment hui thi, lekin sum mein nahi judti.

Payment likhna aur due ko paid mark karna ek saath hona chahiye. Beech mein process ruk gaya to aadha likha record galat dues dikhata hai. Is group of writes ko transaction kehte hain. Transaction ka matlab hai saari writes commit hon, ya ek bhi na bache.

Amount positive hona chahiye. Negative amount pe row nahi banti. MVP ek student ka ledger hai. Stretch receipt ki file hai, jo alag se save hoti hai.

Interview mein aap key, transaction, aur validation alag se keh sakte ho.

## Features

Is section mein pehla ledger aur baad ki receipt file alag hai. MVP payment aur dues hai. Receipt tab banao jab same key aur dues ke tests pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Idempotent payment | Receipt file |
| API | post payment, get dues | download receipt |
| Data | payment key unique | file id |
| Done | Same key same id | File alag se save |

MVP tab khatam hai jab same key wahi payment id de. Stretch tab khatam hai jab receipt ki file database ki row se alag store ho, aur row pe sirf file id ho.

## Chapters

In classes se woh hissa lo jo is desk pe lagta hai.

- [Idempotency](../../system-design/idempotency/)
- [Transactions](../../sql/transactions-acid/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)
- [Spring transactions](../../spring/transactions/)

Idempotency se yeh line lo. Client ki key doosri baar purana result deti hai. Aap naya charge nahi banate.

Transactions se commit aur rollback lo. Payment row aur due ka update ek transaction mein hon. Ek fail ho to dono hat jayein.

Validation se amount ka rule lo. Positive na ho to request row tak pahunchti hi nahi. Galat amount ko database ke bharose mat chhodo.

REST se do path alag rakho. Payment post alag hai. Dues get alag hai. Download baad mein teesra path hoga.

Spring transactions se `@Transactional` jaisa boundary yaad karo, lekin pehle SQL wala chapter samajh lo ki commit hota kya hai. Annotation akela aadhe write ko nahi rokta agar aap do alag calls bahar se karte ho.

## Architecture

Diagram mein student desk ko key deta hai. Desk row ek baar likhti hai. Dues query us paid row ko sum mein nahi leti.

:::diagram
title: One payment key
caption: The desk receives a payment key, writes the row once, and the dues query ignores that paid row.
lane: student | fee desk | dues query
:::

Student amount aur key bhejta hai. Desk pehle key dhoondhti hai. Key mili to purani payment lautati hai. Key nahi mili to nayi payment likhti hai aur jis due ko yeh payment kaat rahi hai use paid mark karti hai. Dono likhai ek transaction mein hoti hain.

Dues query unpaid rows ka sum karti hai. Paid row history ke liye padi rehti hai. Query use add nahi karti.

Receipt stretch hai. File desk ke baad likhi jaati hai, payment ki sachai file nahi hai. Sachai payment row hai. File id us row pe tab aata hai jab file save ho chuki ho.

## Data and API

`POST /payments` key aur amount leta hai. Pehli sahi call nayi payment id deti hai aur due ko paid karti hai. Same key dubara aaye to wahi id aata hai, doosra charge nahi banta.

`GET /students/{id}/dues` unpaid rows ka sum deta hai. Paid rows is number mein nahi hain. Koi unpaid row na ho to sum zero hota hai, koi error nahi.

Payment table ki columns yeh hain. Id, student id, amount, key, aur status. Key unique hai. Status paid ya unpaid hota hai, ya aap alag due table rakhte ho jiska status badalta hai. Dono tarah chalengi agar sum sirf unpaid ko gine aur key ek hi baar likhe.

Amount zero ya negative ho to `400` do aur koi row mat likho. `400` ka matlab hai request galat hai. Client ko dubara sahi amount bhejna hai, wahi key phir se bhejne se bhi galat amount sahi nahi hota.

Ek chhota case chalao. Meera ke dues 500 hain, ek unpaid row. Woh key `k1` aur amount 500 bhejti hai. Dues zero ho jaate hain. Payment id 7 banti hai. Wahi `k1` dubara aati hai. Id 7 hi aata hai. Dues zero hi rehte hain. Amount `-1` pe koi nayi row nahi banti.

Transaction ke bina yeh ho sakta hai ki payment row ban jaaye aur due unpaid reh jaaye. Tab student ka paisa kata dikhe aur dues bhi baaki dikhein. Isliye dono writes ek commit hain.

## Milestones

Neeche wali line tab sach hai jab aapne call karke dekha ho.

1. Payment ek baar likho. Ho gaya jab: same key same id deti hai.
2. Dues unpaid sum hain. Ho gaya jab: paid row sum mein nahi aati.
3. Negative amount reject hota hai. Ho gaya jab: 400 aata hai, aur row nahi banti.

Pehle check mein same key do baar bhejo. Table mein ek payment ho. Doosre check mein dues us payment se pehle aur baad mein padho. Paid row judni nahi chahiye. Teesre check mein negative amount ke baad row count wahi rahe.

## Hints

Key ko body mein lo aur unique column banao. Header bhi chalega, lekin ek hi jagah choose karo aur wahi document karo. Do jagah se key lene se do alag keys ban jaati hain.

Conflict pe existing row padho. Unique error ko naya insert mat samajhna. Purani payment ka id lautao. Status dubara paid mat karna, warna aap due ko do baar kaatoge.

Amount ko integer paise mein rakho. Float se ek paisa idhar udhar ho jaata hai aur sum dues se match nahi karta. Validation integer pe karo, string pe nahi.

Due update aur payment insert ek transaction hon. Catch block mein aadha kaam commit mat kar dena. Rollback ka matlab hai dono changes wapas.

Receipt file ko MVP ke transaction mein mat ghusaao. File likhna fail ho to payment bhi atak jaayegi. Stretch mein pehle payment commit karo, phir file likho, phir file id update karo. File na bane to payment phir bhi sach hai, aur aap file baad mein dubara bana sakte ho.

## Testing and deployment

Same key do baar bhejo. Ek payment row ho, aur dono jawab ka id same ho. Dues us payment ke baad ghaten, aur doosri call pe dubara na ghaten.

Amount `-1` pe `400` aaye aur row count na badhe. Amount zero pe bhi wahi, kyunki zero charge bhi payment nahi hai.

Beech mein fail ka test likho agar aap transaction check kar rahe ho. Due update fail ho to payment row bhi na bache. Yeh test aapka rollback dikhata hai.

Local pe ek database file rakho. Docker tab jab stretch mein file store aur app do process hon. Health check tab pass hai jab restart ke baad wahi payment id aur wahi dues dikhein. Memory ka sum restart ke baad sach nahi hai.

## Resume

Bracket aap tab bharte ho jab number aapke run se aaya ho.

- Fee ledger banaya jisme payment key ek baar likhi jaati hai. `[your measured payments]` payments record hue.
- Duplicate key par naya charge nahi banta. Duplicate count `[your measured duplicates]` tha.
- Dues unpaid rows ka sum hai. Closing dues `[your measured dues]` the.

Pehli ginati insert hui payments ki hai. Doosri un calls ki hai jinhone same key pe naya insert nahi kiya. Teesri us student ke unpaid sum ki hai jab aapne ledger band kiya. Andaze wala number in lines mein mat likho.

## Interview Q&A

:::qa
Same key dobara aaye to kya hota hai?
---
Wahi payment row wapas aati hai. Doosra charge nahi banta, aur dues dubara kam nahi hote. Unique column key ko do baar likhne se rokta hai. Error aaye to aap purani row padh kar uska id dete ho. Sirf if check kaafi nahi, kyunki do clicks ek saath dono ko naya maan sakti hain.
:::

:::qa
Dues kya hai?
---
Dues unpaid rows ka sum hai. Paid row table mein rehti hai taaki history bache, lekin sum mein nahi judti. Koi unpaid row na ho to sum zero hota hai. Sum ko memory mein rakhoge to restart ke baad woh number purana ho sakta hai, isliye sum query se aata hai.
:::

:::qa
Transaction kyun chahiye?
---
Payment insert aur due ka paid update ek saath commit hote hain. Beech mein process ruk jaaye to aadha record nahi bachna chahiye. Aadha record yeh dikhata hai ki paisa kata aur due abhi bhi baaki hai, ya due kat gaya aur payment ki row gayab hai. Rollback dono changes hata deta hai.
:::

:::qa
Receipt MVP mein kyun nahi hai?
---
Receipt ek file hai. File alag store mein save hoti hai, aur payment row pe sirf file id aati hai. File likhna slow ya fail ho sakta hai. Use payment ke transaction mein daal doge to ek fail file poori payment rok degi. Pehle key aur dues sahi karo. File uske baad banti hai.
:::

## Pitfalls

- Key ke bina do charges likh dena. Doosri click student se do baar kaat leti hai.
- Dues ko memory mein rakhna. Restart ke baad sum purana reh jaata hai.
- Negative amount ko row bana lene dena. Validation request ko pehle hi rokta hai.
- Payment aur due update ko alag commit kar dena. Aadha write galat dues chhod deta hai.
- Receipt file ko MVP mein daal dena. File ka fail payment ko bhi fail bana deta hai.
