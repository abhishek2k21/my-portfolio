---
title: Gate log
slug: gate-log
section: sde-projects
description: Har andar aana aur bahar jaana ek row hai, aur abhi kaun andar hai woh open rows se pata chalta hai.
tags: [project, gate-log]
template: guide
code: none
---

## Why it matters

Gate pe sawal yeh nahi hai ki aaj kitni rows bani. Sawal yeh hai ki abhi kaun andar hai. Agar bahar jaane ka time row pe na ho, woh student andar ki list mein pada rehta hai.

Har entry ek nayi row hai. Aap purani row ko update karke usi student ka naya din nahi likhte. Kal ki entry aur aaj ki entry dono history hain. Delete se history mit jaati hai, isliye exit time bharte ho, row nahi mitate.

Exit usi student ki latest open entry ko band karti hai. Open ka matlab hai exit time abhi null hai. Null ka matlab hai student abhi bahar nahi gaya.

Do entry bina exit ke allowed nahi. Doosri enter tab rukni chahiye jab pehli entry abhi open ho. Warna ek student do baar andar dikhega.

MVP ek gate hai. Stretch kai gates hain, aur har gate ki alag ginti hai. Time database ka column hai. Memory ki ghadi restart pe badal sakti hai.

Interview mein aap event aur current state ka farq dikha sakte ho. Event woh row hai jo hui. Current state woh rows hain jin ka exit null hai.

## Features

Is section mein aap pehla gate aur baad ke kai gates alag rakhte ho. MVP ek gate pe enter, exit, aur inside hai. Stretch tab aata hai jab ek gate ke teen calls test se pass hon.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek gate, open rows | Kai gates |
| API | enter, exit, inside | gate id filter |
| Data | entry row, exit null | gate column |
| Done | Exit ke baad inside se hatna | Do gates ka alag count |

Table ki aakhri row version khatam hone ka check hai. MVP tab khatam hai jab exit ke baad woh student inside se hat jaaye. Stretch tab khatam hai jab do gates ki ginti alag rahe.

## Chapters

In links se woh idea lo jo is log mein seedha kaam aata hai. Poori class dobara mat padho.

- [Filtering](../../sql/filtering-sorting/)
- [Aggregation](../../sql/aggregation-groupby/)
- [CRUD](../../sql/sql-crud/)
- [REST](../../spring/rest-controller/)
- [Maps](../../java-core/maps/)

Filtering se `exit is null` wali condition lo. Inside query wahi condition hai. Sorting se latest open entry nikalegi, taaki exit sahi row ko band kare.

Aggregation se ginti aati hai. Andar kitne log hain, yeh rows ki length nahi, `count` hai un rows ka jinka exit null hai. Stretch mein yeh count gate id se group hota hai.

CRUD se insert aur update aata hai. Enter insert hai. Exit update hai. Delete is project ka CRUD nahi hai.

REST se teen path alag rakho. Enter, exit, aur inside ek method mein mat gholo.

Maps se ek student ki open entry ko yaad rakhne ka tarika samajh aata hai. Phir bhi sach database hai. Map sirf us request ke andar madad kar sakta hai. Restart ke baad map khali hota hai.

## Architecture

Diagram mein student gate se andar aata hai. Log ek open row likhta hai. Inside query wahi rows dikhati hai jin ka exit abhi null hai.

:::diagram
title: Entry then exit
caption: A student enters through the gate, the log stores an open row, and the exit closes that same row.
lane: student | gate log | inside query
:::

Student enter pe apna id bhejta hai. Log dekhta hai ki is id ki koi open row hai ya nahi. Hai to doosri entry nahi likhta. Nahi hai to nayi row likhta hai, exit time null ke saath.

Exit pe log usi student ki open row dhoondhta hai aur exit time bhar deta hai. Row table mein rehti hai. Isliye baad mein aap poochh sakte ho ki student kab aaya aur kab gaya.

Inside query rows ko filter karti hai. Jahan exit null hai, wahan student andar hai. Jahan exit time bhara hai, wahan student bahar hai. Query delete par depend nahi karti.

Stretch mein gate id row pe aata hai. Inside query us id se filter hoti hai. MVP mein gate column mat jodo. Ek gate ka null rule pehle pakka karo.

## Data and API

`POST /entries` student ko andar likhta hai. Body mein student id hota hai. Pehli call nayi row banati hai aur uska id lautati hai. Doosri call, jab tak exit null hai, nayi row nahi banati. Jawab mein batao ki entry pehle se open hai.

`POST /entries/{id}/exit` us row ko band karta hai. Sirf tab jab exit abhi null ho. Update exit time set karta hai. Doosri exit usi row pe kuch nahi badalti, kyunki time pehle se bhara hai.

`GET /inside` open rows lautata hai. Har item mein entry id aur student id hona chahiye. Exit time wali rows is list mein nahi aati.

Entry table ki columns yeh hain. Id, student id, entered time, exit time. Exit time tab null hota hai jab student andar ho. Entered time database likhta hai.

Ek chhota shaam ka sequence chalao. Meera enter karti hai. Inside mein Meera ka id hai. Meera dubara enter karti hai aur nayi row nahi banti. Arun enter karta hai. Inside mein do id hain. Meera exit karti hai. Inside mein sirf Arun bachta hai. Meera ki purani row table mein rehti hai, exit time ke saath.

Do open rows ek student ki nahi honi chahiye. Is rule ko unique se pakdo, sirf if se nahi, kyunki do enter calls ek saath aa sakti hain.

## Milestones

Har line tab sach hai jab aapne call karke result dekha ho.

1. Enter ek row banata hai. Ho gaya jab: doosri enter open row pe rukti hai.
2. Exit open row band karta hai. Ho gaya jab: inside query se woh student hat jaata hai.
3. Inside sirf open rows dikhata hai. Ho gaya jab: jiska exit time bhara hai woh list mein nahi.

Pehle check mein ek student ko do baar enter karo. Table mein uski ek hi open row ho. Doosri call naya id na de.

Doosre check mein exit ke baad `GET /inside` chalao. Us student ka id list mein na ho. Row khud table mein ho, exit time ke saath.

Teesre check mein ek exited row aur ek open row rakho. Inside sirf open wala id de.

## Hints

Exit time ko update se bharo. Row delete mat karo. Andar ki ginti `exit is null` se aati hai. Agar aap row mita doge to aap yeh nahi bata paoge ki student aaya tha.

Latest open entry `entered time` se nikalo, memory ke last item se nahi. Cancel jaisa koi beech ka change yahan nahi hai, phir bhi order database ka hona chahiye.

Doosri enter ko transaction ke andar check karo. Pehle `exit is null` padho. Nahi mili to insert karo. Unique key bhi rakho student pe jab exit null ho, taaki do ek saath ki calls do open rows na bana dein. Unique error aaye to purani open row padh kar wahi id lautao.

Time ko string mat banana. Database ka time type use karo. String compare format bigadte hi galat order de deta hai.

Stretch ka gate id tab jodna jab ek gate ke tests pass hon. Filter `where gate id = ? and exit is null` likhna aasaan hai. Rule tootega agar aap gate column ke bina hi kai gates ka count dikha doge.

## Testing and deployment

Enter ke baad inside mein us student ka id ho. Exit ke baad na ho. Do enter mein se doosri nayi row na banaye. Is teesre case ka status clear rakho, taaki client ko pata chale yeh nayi entry nahi hai.

Ek exited student dubara enter kar sake. Usse nayi row banni chahiye, purani row ka exit time na mite.

Har test se pehle table saaf karo. Purani open row agle test ko jhootha andar dikha deti hai.

Local pe ek database file rakho. Docker tab jab stretch mein ek se zyada process ek hi log likhe. Health check tab pass hai jab process restart ke baad inside wahi open rows dikhaye. Memory list se jo naam aaya tha, restart ke baad wahi sach nahi hai.

Log mein entry id likho. Poora student record mat likho.

## Resume

Bracket ke andar ka hissa aap tab bharte ho jab aapne khud gin liya ho. Andaza mat likho.

- Gate log banaya jo entry aur exit alag rows rakhta hai. Ek din mein `[your measured entries]` entries aayi.
- Inside query sirf open rows ginati hai. Peak andar `[your measured headcount]` tha.
- Doosri entry bina exit ke reject hoti hai. Reject count `[your measured rejects]` tha.

Pehli ginati insert hui rows ki hai. Doosri ginati us pal ki hai jab sabse zyada exit-null rows thi. Teesri ginati un enter calls ki hai jinhone nayi row nahi banayi. Teenon aapke run se aayenge.

## Interview Q&A

:::qa
Inside kaun hai?
---
Inside woh rows hain jin ka exit time null hai. Aap row delete karke yeh list nahi banate. Exited row table mein rehti hai, sirf is query se bahar ho jaati hai. Isliye aap baad mein bhi dekh sakte ho ki student kab aaya aur kab gaya. Ginti `count` se aati hai, list ki length ko haath se ginne se nahi.
:::

:::qa
Doosri entry pe kya hota hai?
---
Agar us student ki open row pehle se hai to nayi row nahi banti. Do baar andar dikhna galat hoga. Check transaction ke andar hona chahiye, aur unique rule bhi hona chahiye, kyunki do enter calls ek saath dono ko naya maan sakti hain. Exit ke baad dubara enter nayi row banata hai, kyunki purani row band ho chuki hai.
:::

:::qa
Exit delete kyun nahi hai?
---
Delete history mita deta hai. Exit usi row pe time bhar deta hai. Inside query us time ko null dekh kar student ko andar maanti hai. Time bharte hi student list se hat jaata hai, lekin row audit ke liye rehti hai. Agar aap delete karoge to restart ke baad bhi yeh nahi pata chalega ki woh student aaj aaya tha.
:::

:::qa
Kai gates MVP mein kyun nahi hain?
---
MVP ek gate hai. Stretch mein har gate ki alag ginti hoti hai, isliye row pe gate id chahiye aur inside query us id se filter hoti hai. Pehle ek gate pe open-row rule pakka karo. Gate column pehle jod doge to aapko pata nahi chalega bug enter mein hai ya filter mein.
:::

## Pitfalls

- Row delete karke history mitana. Phir aap bata nahi paate ki student aaya tha ya nahi.
- Exit null ko andar na ginna. Inside query ka poora matlab yahi condition hai.
- Do open entries allow karna. Ek student do baar andar dikhta hai.
- Memory ki list ko restart ke baad sach maan lena. Open rows database mein honi chahiye.
- Kai gates ka count MVP mein dikha dena, jab row pe gate id hai hi nahi.
