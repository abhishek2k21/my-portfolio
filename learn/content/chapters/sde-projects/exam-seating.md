---
title: Exam seating
slug: exam-seating
section: sde-projects
description: Ek seat ek student leti hai, thodi der ke hold ke baad confirm ya release hota hai.
tags: [project, exam-seating]
template: guide
code: none
---

## Why it matters

Exam hall mein do students ek seat nahi le sakte. Seat ka number ek hai. Do hold ek saath chalenge to roll number slip pe do naam aa jaayenge.

Hold ka matlab hai seat ko thodi der ke liye ek student ke naam karna. Woh der `until` column mein likhi hai. Der khatam ho aur confirm na ho to seat wapas khali ho jaati hai. Is khatam hone ko expiry kehte hain.

Confirm hold ko final karta hai. Confirm ke baad release seat ko khali nahi karta. Student ka naam us seat pe rehna chahiye, kyunki exam ka plan ban chuka hai.

Doosra student usi seat pe hold maange to use `409` milta hai. `409` ka matlab hai conflict. Seat pe pehle se holder hai, isliye doosri row nahi banti.

MVP ek hall hai. Stretch kai halls hain, aur har hall ki seats alag hain. Time database ka column hai. Memory ka timer restart pe mit jaata hai, aur seat hamesha ke liye atak sakti hai.

Interview mein aap lock, expiry, aur unique seat alag se keh sakte ho. Yeh kisi ticket app ki copy nahi hai. Yeh aapke hall ki seating hai.

## Features

Is section mein ek hall ka hold pehle aata hai. Kai halls tab aate hain jab ek hall ke tests pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek hall, hold aur confirm | Kai halls |
| API | hold, confirm, release | hall filter |
| Data | seat state, holder, until | hall id |
| Done | Doosra hold 409 | Alag hall alag seat |

MVP tab khatam hai jab doosra hold `409` de. Stretch tab khatam hai jab doosre hall ki seat pehle hall ki seat se alag rahe.

## Chapters

In links se sirf woh idea lo jo seat ke rule mein lagta hai.

- [Ticket booking](../../system-design/ticket-booking/)
- [Transactions](../../sql/transactions-acid/)
- [Hashing](../../dsa/hashing/)
- [REST](../../spring/rest-controller/)
- [Keys](../../sql/keys-constraints/)

Ticket booking se hold aur confirm ka order lo. Wahan bhi ek seat thodi der rukti hai, phir final hoti hai. Yahan payment nahi hai. Final ka matlab confirm hai, paisa nahi.

Transactions se doosra hold ek saath aane pe rok lo. Read aur update ek transaction mein hon, warna do students ek hi seat pakad lenge.

Hashing se seat id ko jaldi dhoondhna yaad karo. Har hold pe poori hall ki list mat ghumao.

REST se hold, confirm, aur release alag path hon. Ek hi post mein state ka string mat bhejo, kyunki galat state client se aa jaayegi.

Keys se unique holder wala rule lo. Jab state held ya confirmed ho, ek seat pe ek hi student ho.

## Architecture

Diagram mein student seat hold karta hai. Confirm use final karta hai. Expiry seat ko doosre student ke liye wapas rakh deti hai.

:::diagram
title: Hold then confirm
caption: A student holds one seat, confirm makes it final, and expiry puts the seat back for someone else.
lane: student | seat hold | hall desk
:::

Student hold pe apna id aur seat id bhejta hai. Desk dekhti hai ki seat free hai, ya purana hold expire ho chuka hai. Hai to holder aur until likhti hai. Nahi hai to `409` deti hai.

Confirm usi student se aata hai jisne hold kiya tha. State final ho jaata hai. Until ab matter nahi karta, kyunki seat pakki hai.

Release do jagah kaam karta hai. Hold abhi final nahi hai aur student khud chhodta hai, to seat free ho jaati hai. Confirm ke baad release seat ko nahi kholta.

Expiry koi alag button nahi hai. Jab koi naya hold aata hai, desk `until` ko ab ke time se compare karti hai. Until guzar chuka ho aur state abhi hold ho, to seat free maani jaati hai. Memory ka scheduled task is sach ka source nahi hai.

## Data and API

`POST /seats/{id}/hold` student id leta hai. Seat free ho to state held, holder, aur until likhta hai. Seat kisi aur ke hold ya confirm pe ho to `409` aata hai. Same student dubara hold kare to wahi hold lautao, naya until mat banao jab tak purana until zinda hai.

`POST /seats/{id}/confirm` state ko final karta hai. Sirf wahi student confirm kar sakta hai jo holder hai. Koi holder na ho to confirm fail hota hai.

`POST /seats/{id}/release` seat ko free karta hai jab state hold ho aur caller wahi holder ho. Confirmed seat pe release state nahi badalta.

Seat table ki columns yeh hain. Seat id, state, holder student id, until time. State free, held, ya confirmed hota hai. Until tab kaam aata hai jab state held ho. Hall id stretch ka column hai.

Ek case chalao. Seat 12 free hai. Meera hold karti hai. Arun usi seat pe hold karta hai aur `409` paata hai. Meera confirm karti hai. Release ke baad bhi seat Meera ki rehti hai. Doosri seat pe Kabir hold karta hai aur confirm nahi karta. Until ke baad woh seat free dikhti hai, aur Meera use hold kar sakti hai.

Until ko request ke time se compare karo. Timer thread ko sach mat maano. Process soya to timer nahi chala, lekin column ab bhi purana hai.

## Milestones

Har check tab sach hai jab aapne response aur row dono dekhe hon.

1. Hold ek seat. Ho gaya jab: doosra student 409 paata hai.
2. Confirm final hai. Ho gaya jab: release ke baad bhi seat usi student ki rehti hai.
3. Expiry seat chhodti hai. Ho gaya jab: until ke baad seat khali dikhti hai.

Pehle check mein do students ko ek seat pe hold karo. Ek row held ho, doosri call `409` ho. Doosre check mein confirm ke baad release bhejo. Holder na badle. Teesre check mein until ko past mein rakho aur seat free dikhe, taaki naya hold chal sake.

## Hints

Until ko column mein likho. Request ka time database se lo, apni memory ki ghadi se nahi. Dono process alag ghadi pe hon to expiry jhoothi ho jaati hai.

Hold ka update tabhi ek row badle jab state free ho, ya held ho aur until pehle hi guzar chuka ho. Yeh condition SQL ke update pe rakho. Pehle padh kar baad mein update karoge to do hold beech mein ghus jaate hain.

Confirm ke baad until ko ignore karo. Koi job purane until dekh kar confirmed seat ko free na kar de. Expiry sirf held state pe lagti hai.

Same student ka dobara hold naya row nahi hai. Seat ki ek hi row hai. Aap state badalte ho, doosri seat row insert nahi karte.

Stretch ka hall id tab jodo jab ek hall pass ho. Filter mein hall id lagana aasaan hai. Galat hall ki seat ko is hall ka free dikhana bug hai, isliye pehle ek hall ke state machine ko pakka karo. State machine ka matlab hai seat sirf allowed state badalti hai. Free se held, held se confirmed, held se free. Confirmed se free nahi.

## Testing and deployment

Do hold mein se doosra `409` de. Confirm ke baad state final ho. Release us confirmed seat ko free na kare. Purani until wali held seat khali dikhe, aur uspe naya hold `409` na de.

Same student ka doosra hold `409` na ho. Woh pehle se holder hai. Use wahi seat dikhao.

Har test apni until khud set kare. Aaj ki ghadi pe depend mat karo, warna kal test toot jaayega. Past until aur future until alag rows pe rakho.

Local pe ek database file rakho. Docker tab jab stretch mein kai hall process ek hi table likhein. Health check tab pass hai jab restart ke baad confirmed seat usi student pe ho. Memory ka lock restart pe gir jaata hai, column nahi girta.

## Resume

Bracket tab bharo jab aapne holds khud gine hon.

- Exam seating banayi jisme ek seat ek hold leti hai. `[your measured holds]` holds bane.
- Double hold reject hota hai. Reject count `[your measured conflicts]` tha.
- Expired holds release hote hain. Released count `[your measured releases]` tha.

Pehli ginati un holds ki hai jo held state tak pahunche. Doosri un calls ki hai jinhone `409` diya. Teesri un seats ki hai jo until ke baad free hui. In numbers ko andaza mat banao.

## Interview Q&A

:::qa
Doosra hold pe kya hota hai?
---
Doosra student `409` paata hai. Seat pe ek hi holder hota hai. Update tabhi lagta hai jab seat free ho ya purana hold expire ho chuka ho. Do requests ek saath aayein to yeh condition SQL ke update pe honi chahiye, sirf pehle wale read pe nahi. Warna dono hold safal dikhte hain aur slip pe do naam aa jaate hain.
:::

:::qa
Confirm ke baad release kya karta hai?
---
Release confirmed seat ko nahi kholta. Confirm ka matlab hai exam ka plan ban chuka hai, isliye seat usi student ki rehti hai. Release tab kaam karta hai jab state abhi held ho aur wahi holder chhod raha ho. Confirmed se free seedha rasta nahi hai.
:::

:::qa
Expiry kaise chalti hai?
---
Expiry ek memory timer nahi hai. Until column hai, aur har hold request us column ko ab ke time se compare karti hai. Until guzar chuka ho aur state held ho to seat free maani jaati hai. Process soya rahe tab bhi column purana hi rehta hai, isliye timer ke bharose seat atak nahi jaati.
:::

:::qa
Kai halls MVP mein kyun nahi hain?
---
MVP ek hall hai. Stretch mein har hall ki apni seats hain, isliye hall id column aur filter chahiye. Pehle ek hall pe hold, confirm, aur expiry pass karo. Hall id pehle jodoge to aap yeh nahi pehchan paoge ki bug state mein hai ya galat hall ki seat mein.
:::

## Pitfalls

- Memory ka lock jo restart pe gir jaaye. Seat database ki row pe atki honi chahiye.
- Confirm ke baad bhi release ko seat kholne dena. Plan ban chuka hai.
- Until ko check na karna. Purana hold hamesha ke liye seat rok leta hai.
- Expiry ko confirmed seat pe laga dena. Final seat until se free nahi hoti.
- Kai halls ko MVP mein laana. Ek hall ka state rule toot jaaye to bug chhup jaata hai.
