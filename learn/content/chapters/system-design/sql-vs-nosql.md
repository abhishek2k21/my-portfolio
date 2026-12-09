---
title: SQL aur NoSQL
slug: sql-vs-nosql
section: system-design
description: Teen fee rows, har ek 400 bytes, milkar 1200 bytes hain, aur ek student key ka document usi slip ko ek read mein deta hai.
tags: [sql, nosql]
template: concept
code: none
---

## Why it matters

Fee screen tab bigadti hai jab facts galat shape mein baithe hon. Interviewer SQL pe join aur transaction sunna chahta hai, aur document ya wide row pe ek key. Asli job mein college ke fee desk pe student, fee head, aur receipt saath dikhte hain. Is lesson mein ek SQL row 400 bytes hai, isliye teen rows 1200 bytes hain aur unhe join chahiye. Us student key ka document ek read hai. Yeh sizes assumptions hain. Yeh kisi college app ki naapi hui table nahi hai, aur kisi company ka traffic nahi hai.

## Definition

SQL facts ko tables mein rakhta hai aur unhe ek transaction ke andar join kar sakta hai. Document ek key ke neeche ek document rakhta hai. Wide row ek row key ke neeche kai cells rakhti hai. Aap SQL tab chunte ho jab screen ko join chahiye aur commit ek se zyada row ko cover kare. Aap document ya wide row tab chunte ho jab har read aur write usi ek key se ho.

Library ke desk ko samajh lo. Member, book, aur borrow ki teen cards saath padhi jaati hain, aur borrow count ko usi step mein update karta hai. Ek bhari hui slip pe member, book, aur date pehle se hain. Jis member card pe har month ka column ho, woh wide row hai.

Chhota example: is lesson mein ek SQL row 400 bytes hai. Teen rows 1200 bytes hain, aur join alag se hai. Usi slip ka document bhi 1200 bytes hai, taaki barabar size join ko dikhaye.

## How it works

### Join aur transaction

Fee screen ko teen facts chahiye: student kaun hai, kaun sa fee head due hai, aur kaun si receipt likhi gayi. SQL mein yeh teen rows hain. Aap unhe student id pe join karte ho. Is lesson ke bytes 400 plus 400 plus 400 hain, matlab 1200. Join isliye dete ho kyunki receipt tabhi aani chahiye jab fee row uske saath move kare. Ek transaction fee update aur receipt insert ko saath commit karta hai. Commit fail ho to dono waise hi rehte hain. SQL shuru karne ki yahi wajah hai.

200 bytes pe teen rows 600 hain. 400 pe 1200 hain. 400 lesson assumption hai, aap use badal sakte ho. Yeh kisi database vendor ka page size nahi hai. 1200 se pehle 400 bolo, warna agla input dubara nahi chalega.

### Ek key

Document store student, fee head, aur receipt ko ek document ke andar rakhta hai. Key student id hai. Read ek key hai. Is lesson mein document bhi 1200 bytes hai, isliye claim shape ka hai: join nahi hai. Concession note document pe aa sakta hai, nayi table ke bina. Jo payment alag college ledger ko bhi update kare, woh do keys hain. Is lesson mein unke paar ek commit nahi milta. Jab wahi commit point ho, aap SQL pe rehte ho.

Wide row student id ko row key rakhti hai aur har month ko cell. Is lesson mein 12 month cells hain. Aap ek key kholte ho aur saal dikh jaata hai. Jo sawal month se shuru ho, jaise har student jisne May mein pay kiya, woh row keys chalta hai. Woh sawal SQL maangta hai. Yahan test yeh hai ki aap us ek key se enter karte ho ya nahi.

:::diagram
title: Teen cards ya ek slip
caption: Fee screen student card, fee card, aur receipt card ko join karti hai. Student key ka ek document usi slip ko ek read mein pakadta hai.
lane: fee desk | teen cards | ek slip
:::

| | SQL tables | document | wide row |
| --- | --- | --- | --- |
| Kya hai | Rows jinhe ek transaction mein join karte ho | Ek key ke neeche ek document | Ek row key ke neeche kai cells |
| Syntax | student, fee, aur receipt ka join | student key lo | us key ki month cells padho |
| Kab use karo | Screen ko join aur ek commit chahiye | Screen ek key hai aur shape badalti hai | Access path ek key aur kai columns hai |
| Performance ya memory | Teen rows, 1200 bytes, aur join | 1200 bytes ki ek read | Ek key aur 12 month cells |
| Common pitfall | Har screen pe join jab ek key kaafi tha | Commit ko do keys chahiye | Student key pe month-first sawal |

Kaun sa store chunein? SQL jab fee update aur receipt saath commit hone chahiye, ya sawal join kare. Document jab slip hamesha student id se khule. Wide row jab saal usi id pe cells ho. 12 cells "is student ka saal" bolti hain. Woh "May ke sab" nahi bolti.

## Example

Fee desk ek student kholta hai. Lesson row size 400 bytes hai.

SQL student, fee head, aur receipt padhta hai. 400 times 3 se 1200 bytes bante hain, aur read student id pe join hoti hai. Write fee balance aur nayi receipt ko saath commit karta hai. Fail pe purana balance rehta hai aur nayi receipt nahi aati. Join aur commit dono bolo. Bytes sirf yog check karte hain.

Document student id ko key banata hai aur wahi 1200 bytes rakhta hai. Barabar size isliye assumption hai taaki aap ek read ko join se compare karo. Concession note nayi table ke bina jud sakta hai. College ledger doosri key hai aur is commit ke bahar hai.

Wide row usi id pe 12 month cells rakhti hai. Is student ka May ek cell hai. Har student jisne May mein pay kiya, row keys chalta hai. Twelve is lesson mein ek saal ke mahine hain, naapi hui column ginti nahi.

Khud try karo. Lesson row size 250 bytes ho aur screen phir bhi teen rows join kare, to bytes ka yog kya hoga?

:::answer
750. 250 times 3 se 750 banta hai. Is lesson ka document bhi 750 set hoga, taaki aap ek read ko join se compare karo. 12 month cells 12 hi rehti hain, kyunki width saal hai, row size nahi.
:::

## Common mistakes

- Document isliye chunna kyunki naam flexible lage, jabki write ko do keys ke paar ek commit chahiye.
- 1200 ko college database ki naapi hui size kehna. Yeh 400 times 3 hai, aur 400 assumption hai.
- Teen rows ka naam lena aur student id wala join bhool jaana.
- Wide row us sawal pe use karna jo student se nahi, month se shuru hota hai.
- Ek note ke liye nayi SQL table kholna jab document ka ek field kaafi hota.

## Summary

- **SQL.** Fee screen rows join kare aur ek transaction fee aur receipt ko cover kare, tab SQL.
- **1200 bytes.** 400 bytes ki teen rows ka yog 1200 hota hai, yeh lesson size hai.
- **Document.** Ek student key slip rakhti hai, aur naya field nayi table nahi maangta.
- **Wide row.** Barah month cells usi student key pe hain, aur path wahin se shuru hota hai.
- **Assumption.** 400 badlo to yog badlega. Document ka milta size join ko saamne rakhta hai.

## Practice

1. Is lesson mein fee screen SQL ke liye kyun fit hai?

:::answer
Yeh student, fee head, aur receipt ko saath padhti hai, isliye read join hai, aur fee update aur receipt insert saath commit hote hain. 400 bytes ki teen rows 1200 bytes hain. Wajah join aur commit hai. Byte count sirf yog ko imandaar rakhta hai.
:::

2. Fee ke sawal pe wide row kab galat shape hai?

:::answer
Jab sawal student key se shuru nahi hota. Barah month cells "is student ka saal dikhao" bolti hain. Woh "har student jisne May mein pay kiya" tabhi bolti hain jab aap row keys chalao. Doosra sawal SQL chahta hai, jahan month join ya baad ka index ho sake.
:::

## Interview Q&A

:::qa
Fee desk ke liye SQL kab chunte ho?
---
Jab read join ho aur write rows ke paar ek transaction ho. Is lesson mein fee screen student, fee head, aur receipt ko join karti hai. 400 bytes ki row pe yeh 1200 bytes aur join hai. Fee update aur receipt insert saath commit hote hain, isliye fail hone pe dono waise hi rehte hain. Agar aap join aur commit ka naam nahi le sakte, yeh wajah abhi bani nahi hai.
:::

:::qa
Is lesson mein 1200 bytes ka matlab kya hai?
---
Yeh 400 times 3 hai. 400 lesson row size hai, ek assumption jise aap badal sakte ho. Yeh kisi database vendor ka page nahi hai aur college app ki naapi hui table nahi hai. 200 bytes pe wahi teen rows 600 hoti hain. Product se pehle inputs bolo. Document bhi 1200 bytes pe set hai taaki comparison join pe rahe, size ki bani hui jeet pe nahi.
:::

:::qa
Document ya wide row kab chunte ho?
---
Jab access path ek key ho. Document slip ko student id ke neeche rakhta hai, isliye read join nahi karti, aur concession note nayi table ke bina aa sakta hai. Wide row usi id pe 12 month cells rakhti hai, aur saal student se khulta hai. Dono shapes haar jaati hain jab doosri key pehli ke saath commit honi chahiye, aur wide row tab haarti hai jab sawal month se shuru ho.
:::

:::qa
Document bhi 1200 bytes kyun hai?
---
Taaki lesson size ki jeet na bana de. Document un teen SQL rows ke barabar 1200 bytes pe set hai. Jo farq aap claim kar sakte ho woh ek read aur join ka farq hai, aur flexible field aur nayi table ka farq hai. Agar asli slip har fee pe student ka naam dohraye, document bada ho sakta hai. Woh case is assumption ke bahar hai, aur shapes compare karne se pehle aap yeh bolte ho.
:::
