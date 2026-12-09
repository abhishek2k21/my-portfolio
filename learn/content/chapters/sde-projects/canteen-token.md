---
title: Canteen token desk
slug: canteen-token
section: sde-projects
description: Ek student ka ek khula token hota hai, aur counter sabse purana token pehle serve karta hai.
tags: [project, canteen-token]
template: guide
code: none
---

## Why it matters

Canteen mein line lagti hai. Har student ko ek token milta hai. Token ek row hai jo kehti hai ki yeh student abhi plate ka intezaar kar raha hai.

Jab tak woh token open hai, usi student ka doosra token nahi banna chahiye. Do open token hon to counter ko pata nahi chalta kaun pehle aaya. Plate galat haath mein chali jaati hai.

Serve ka matlab hai sabse purana open token band karna aur plate dena. Jo pehle aaya, woh pehle jaata hai. Is tarah ki line ko FIFO kehte hain. FIFO ka matlab hai first in, first out.

Issue ka button dobara dabne se naya token nahi banna chahiye. Wahi purana open token wapas aana chahiye. Is behaviour ko idempotent kehte hain. Idempotent ka matlab hai doosri same call ka naya asar nahi hota.

Cancel sirf open token ko band karta hai. Cancel ke baad wahi student naya token le sakta hai. Served token ko cancel se dubara kholna nahi hai.

Yeh plain list nahi hai jisme aap sirf row jodte ho. Interview mein aap teen baatein alag se keh sakte ho. Ek student ka ek open token. Sabse purana token pehle. Dobara issue pe wahi id.

## Features

Is section mein aap pehla version aur baad ka extra kaam alag karte ho. MVP pehla chhota version hai jo ek counter pe chalega. Stretch woh extra hai jo MVP ke baad aata hai. Pehle MVP banao. Kai counters tab jodna jab ek counter ka rule test se pass ho.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek counter, ek open token | Kai counters |
| API | issue, next, cancel | counter id ke saath next |
| Data | token row, unique open student | counter column |
| Done | Dobara issue same id | Do counters ek token na serve karen |

Table ki aakhri row batati hai ki version kab khatam maana jaaye. MVP tab khatam hai jab doosri issue call wahi id de. Stretch tab khatam hai jab do counters ek hi token ko serve na karen.

## Chapters

In links mein woh purani classes hain jin ka idea is desk mein kaam aata hai. Poori class dobara mat padho. Sirf woh hissa lo jo niche likha hai.

- [Queues](../../dsa/queue-deque/)
- [Hashing](../../dsa/hashing/)
- [SQL CRUD](../../sql/sql-crud/)
- [Keys](../../sql/keys-constraints/)
- [REST controller](../../spring/rest-controller/)
- [Idempotency](../../system-design/idempotency/)

Queue wale chapter se line ka order lo. Jo pehle insert hua, woh pehle nikalta hai. Yahan order memory ki list se nahi aata. Order created time se aata hai, kyunki process restart pe memory ki list mit jaati hai.

Hashing se student id ko dhoondhne ka tarika yaad karo. Aapko ek student ka open token jaldi chahiye. Poori table har call pe aankh se mat gino.

SQL CRUD se row insert, read, aur update karna aata hai. Token delete mat karna. State badlo, taaki baad mein pata rahe token hua kya.

Keys wale chapter se unique rule lo. Unique key database ko doosri open row likhne se rokta hai. Aapka if check akela kaafi nahi, kyunki do requests ek saath aa sakti hain.

REST controller se teen calls ko alag path do. Issue, next, aur cancel ek hi method mein mat gholo.

Idempotency wale chapter se yeh line lo. Same kaam do baar karne pe naya asar nahi. Yahan same kaam ka matlab hai usi student ka dobara issue.

## Architecture

Diagram mein teen log hain. Student token maangta hai. Desk row likhti hai. Counter sabse purana open token uthata hai.

:::diagram
title: One open token
caption: The student asks the desk. The desk writes one open token, and the counter serves the oldest one.
lane: student | token desk | counter
:::

Student sirf apna id bhejta hai. Woh token number khud nahi banata. Desk database mein dekhti hai ki is student ka koi open token hai ya nahi. Hai to wahi row lautati hai. Nahi hai to ek nayi row likhti hai jiska state open hai.

Counter next maangta hai. Desk open rows ko created time se sort karti hai aur sabse purani row ko served kar deti hai. Counter ko list ka poora dump nahi chahiye. Use ek token chahiye.

Cancel student ki taraf se aata hai. Desk us id ki row tabhi cancelled karti hai jab state abhi open ho. Served row pe cancel kuch nahi badalta.

Memory mein ek queue rakhna diagram ka hissa nahi hai. Sach row hai. Process band hokar khule to open token wahi rehne chahiye.

## Data and API

`POST /tokens` student id leta hai. Jawab mein open token aata hai. Pehli call nayi row banati hai. Doosri call, jab tak woh row open hai, wahi id deti hai.

`POST /tokens/next` sabse purana open token serve karta hai. Open row na ho to khali jawab do, koi purana served token mat uthana. Jawab mein token id aur student id hona chahiye, taaki counter ko pata ho plate kisko deni hai.

`POST /tokens/{id}/cancel` us token ko band karta hai. Sirf open state pe kaam karta hai. Cancel ke baad us student ka naya `POST /tokens` naya id dega.

Token table ki columns yeh hain. Id, student id, state, created time. State teen values mein se ek hota hai. Open, served, ya cancelled. Created time database likhta hai, aapki memory ki ghadi nahi.

Unique rule student id aur open state pe lagta hai. Matlab ek student ki ek hi open row ho sakti hai. Served aur cancelled rows kai ho sakti hain, kyunki kal ka token aur aaj ka token alag hain.

Ek chhota din seedha chalao. Meera issue karti hai aur id 1 paati hai. Meera dubara issue karti hai aur phir id 1 paati hai. Arun issue karta hai aur id 2 paata hai. Next id 1 ko served karta hai, kyunki Meera pehle aayi thi. Meera cancel nahi kar sakti ab, kyunki state served hai. Arun cancel karta hai. Arun phir issue karta hai aur naya id paata hai.

Stretch mein counter id aata hai. Tab table mein counter column jodna. Do counters ek hi open row ko served na karen. Woh lock ya unique update se aata hai. MVP mein yeh column mat jodo.

## Milestones

Har milestone ek chhota kaam hai. Neeche wali line tabhi sach hai jab aapne call karke dekha ho. Andaza kaafi nahi.

1. Issue ek open token. Ho gaya jab: doosri call wahi id deti hai.
2. Next purana token serve karta hai. Ho gaya jab: do students mein pehle aane wala pehle serve hota hai.
3. Cancel ke baad naya token. Ho gaya jab: cancel ke baad issue naya id deta hai.

Pehle milestone ke liye ek hi student id do baar bhejo. Body ka id same hona chahiye. Table mein open rows ek honi chahiye.

Doosre milestone ke liye do students ko order mein issue karo. Beech mein next mat chhedo. Phir next ek baar chalao. Jo student pehle likha gaya tha, uska id aana chahiye. Doosri next call doosre student ko de.

Teesre milestone ke liye open token cancel karo. Phir usi student se issue karo. Naya id aana chahiye. Purani row cancelled padi rehni chahiye, delete nahi.

## Hints

Token id database se lo. Memory ki list restart pe gayab ho jaati hai. Isliye id ko `ArrayList` mein rakhna source of truth nahi hai.

Pehle padho, phir likho. Agar open row mil jaaye to wahi lautao. Insert tabhi karo jab open row na ho. Do requests ek saath insert karein to unique key ek ko rok degi. Us error ko pehchano. Doosri row mat banao. Jo row pehle se hai, use padh kar lautao.

Created time ko `ORDER BY` mein use karo. List ke index pe bharosa mat karo. Index us order ko yaad nahi rakhta jis order mein log aaye the, agar aap beech mein cancel karte ho.

Cancel mein state ka check SQL ke update ke saath rakho. Pehle padh kar phir alag query se update karoge to beech mein next usi row ko serve kar sakta hai. Update tabhi ek row badle jab state abhi open ho.

Stretch ka counter id abhi mat likho. MVP ki teen calls test se pass hon, tab column jodna. Warna aap ek hi bug ko do jagah dhoondhte rahoge.

## Testing and deployment

Test mein wahi teen calls chalao jo counter chalata hai. Ek student ko do baar issue karo aur body ka id same ho. Do students ke baad next pehle wale ko de. Cancel ke baad wahi student naya token le sake.

Har test se pehle table saaf karo, ya naya database file lo. Purane open token agle test ko jhootha fail kara dete hain.

Jo case fail hona chahiye, use bhi likho. Served token pe cancel se state na badle. Khali queue pe next koi purana id na de. Doosre student ka token pehle na aaye jab woh baad mein issue hua ho.

Local pe ek database file rakho. Aapka laptop wahi file padhega. Docker tab jab stretch mein ek se zyada process ho, kyunki tab do process ek hi file ko galat tarah se pakad sakte hain. Health check tab pass hai jab process band karke kholo to open token wahi id pe pada ho.

Log mein token id likho. Student ka naam log mein mat bikhrao. Id kaafi hai bug dhoondhne ke liye.

## Resume

Resume ki line wahi kaam bolti hai jo aapne chalaya hai. Bracket ke andar ka hissa aap bharte ho, jab aapne khud gin liya ho. Andaze wala number mat likho.

- Canteen token desk banaya jisme ek student ka ek open token hota hai. Lunch pe `[your measured tokens]` tokens issue hue.
- Dobara issue pe naya row nahi banta. Is measurement ko `[your duplicate-issue count]` se bharo.
- Counter FIFO serve karta hai. Average wait `[your measured minutes]` tha.

Pehli line mein ginati un rows ki hai jo state open se aage badhi. Doosri line mein un calls ki ginati hai jinhone naya insert nahi kiya. Teesri line mein wait ka matlab hai created time se served time tak ka farq. Teenon numbers tab likho jab woh aapke run se aaye hon.

## Interview Q&A

:::qa
Dobara issue pe kya hota hai?
---
Wahi open token wapas aata hai. Nayi row nahi banti. Unique key student aur open state pe lagi hoti hai, isliye doosri open row database rok deta hai. Aap us error pe purani row padh kar wahi id dete ho. Yeh tab kaam karta hai jab do requests ek saath aayein aur aapka pehle wala if check dono ko naya lagne de.
:::

:::qa
Next kis token ko leta hai?
---
Sabse purane open token ko. Order memory ki list ka index nahi hai. Order created time hai, jo database mein pada hai. Served aur cancelled rows is call mein nahi aati. Open row na ho to aap koi purana token dobara serve nahi karte.
:::

:::qa
Cancel aur served mein farq kya hai?
---
Served ka matlab counter ne plate de di. Cancel ka matlab student ne token chhod diya, plate nahi li. Dono state ke baad woh row line mein nahi rehti. Farq yeh hai ki cancel ke baad wahi student naya token le sakta hai. Served row ko cancel se wapas open nahi karte.
:::

:::qa
Stretch kya hai, aur use MVP mein kyun nahi laate?
---
Stretch kai counters hain. MVP ek counter hai. Kai counters tab mushkil hote hain jab dono next ek hi open row ko served kar dein. Pehle ek counter ka idempotent issue aur FIFO next test se pakka karo. Uske baad counter column aur lock jodna, warna aap do alag bugs ko ek saath debug karoge.
:::

## Pitfalls

- Memory ki queue ko sach maan lena. Restart ke baad open token gayab ho jaata hai, aur counter galat student ko plate de deta hai.
- Unique key ke bina sirf if check rakhna. Do ek saath ki issue calls do open rows bana deti hain.
- Cancel ke baad bhi next usi token ko dena. Next ko sirf open state dikhni chahiye.
- Served token ko cancel se dubara open kar dena. Plate mil chuki hai, line mein wapas nahi aani chahiye.
- Kai counters ko MVP mein ghusa dena. Ek counter ka rule toot jaaye to aapko pata nahi chalega bug kahan hai.
