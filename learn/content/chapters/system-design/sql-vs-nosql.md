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

Fee screen tab gadbad karti hai jab data galat shape mein store ho. Interview mein agar aap SQL chunte ho to interviewer join aur transaction sunna chahta hai, aur agar document ya wide row chunte ho to single-key access. Asli application mein fee screen ek student, uska fee head, aur receipt ek saath dikhati hai. Is lesson ke model mein ek SQL row 400 bytes ki hai, to teen rows milkar 1,200 bytes banti hain, jabki `student_id` key wala document wahi slip ek hi read mein de deta hai. Yeh sizes access patterns compare karne ke liye assumptions hain, kisi production database ka measured traffic nahi.

## Definition

**SQL** facts ko tables mein rakhta hai aur ek hi atomic transaction ke andar unhe join kar sakta hai. **Document store** ek key ke neeche poora nested record rakhta hai, jabki **wide-row store** ek row key ke neeche kai columns (cells) rakhta hai. SQL tab chuno jab screen ko join chahiye ya ek se zyada rows ek saath commit karni hon; document ya wide row tab chuno jab har read aur write usi ek key ke through aata ho.

Chhota sa example dekhein: is lesson mein ek SQL row 400 bytes ki hai, isliye teen joined rows 1,200 bytes ki hoti hain. Usi slip ka document bhi 1,200 bytes ka maana gaya hai taaki barabar size hone par comparison sirf join aur single-key read ke farq par rahe.

## How it works

### Join aur transaction

Fee screen ko teen cheezein chahiye: student kaun hai, kaun sa fee head due hai, aur kaun si receipt issue hui hai. SQL mein yeh teen alag rows hoti hain jinhe aap `student_id` par join karte ho. 400 bytes per row ke hisaab se kul size `400 + 400 + 400 = 1200` bytes hota hai. Aap is join ki cost isliye dete ho kyunki receipt tabhi dikhni chahiye jab fee balance bhi uske saath update ho—ek hi transaction fee update aur receipt insert ko saath commit karta hai, aur agar commit fail ho jaaye to dono roll back ho jaate hain. SQL se shuru karne ki yahi sabse badi wajah hai.

Agar row size 200 bytes hoti, to teen rows 600 bytes ki banti; 400 bytes par yeh 1,200 bytes hain. Hamesha 1,200 bolne se pehle 400 byte wala assumption batao taaki input badalne par hisaab saaf rahe. Dhyan rahe ki 1,200 bytes sirf teen lesson rows ka jod hai, kisi database vendor ke internal page size se iska koi lena-dena nahi.

### Ek key

Document store mein student, fee head, aur receipt sab kuch `student_id` key ke neeche ek hi document mein rehta hai, isliye slip nikalna bina join ke ek single-key read hai. Is lesson mein document bhi 1,200 bytes ka hai, to farq sirf data ki shape ka hai—aap bina nayi table banaye document mein ek concession note bhi jod sakte ho. Lekin agar payment ke saath ek alag ledger record bhi update karna ho, to woh do keys ho jaati hain, aur is lesson ke document model mein un dono keys ke paar ek atomic commit nahi milta. Jahan aisa multi-key commit zaroori ho, wahan SQL hi sahi rehta hai.

Wide-row store `student_id` ko row key banata hai aur har mahine ko ek cell ke roop mein rakhta hai—is lesson mein 12 month cells hain. Ek key kholte hi aapko us student ka poora saal dikh jaata hai. Par agar sawaal student ke bajaye mahine se shuru ho (jaise "May mein fee bharne wale saare students dikhao"), to database ko saari row keys scan karni padengi. Aise sawaal ke liye SQL behtar hai, jahan month par index ya join lag sakta hai. Asli test bas itna hai ki kya aapka har access path usi ek primary key se shuru hota hai.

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

Kaun sa store chunein? SQL jab fee update aur receipt saath commit hone chahiye, ya sawal join kare. Document jab slip hamesha student id se khule. Wide row jab saal usi id pe cells ho. 12 cells "is student ka saal" bolti hain. Woh "May ke sab" tab bolti hain jab aap har row key chalao. 1200 se pehle 400 bolo. 600 se pehle 200 bolo. Document teen rows jitne bytes pe rehta hai, taaki comparison join pe rahe.

## Example

Fee desk ek student kholta hai. Lesson row size 400 bytes hai.

SQL student, fee head, aur receipt padhta hai. 400 times 3 se 1200 bytes bante hain, aur read student id pe join hoti hai. Write fee balance aur nayi receipt ko saath commit karta hai. Fail pe purana balance rehta hai aur nayi receipt nahi aati. Join aur commit dono bolo. Bytes sirf yog check karte hain.

Document student id ko key banata hai aur wahi 1200 bytes rakhta hai. Barabar size isliye assumption hai taaki aap ek read ko join se compare karo. Concession note nayi table ke bina jud sakta hai. Alag ledger doosri key hai aur is commit ke bahar hai.

Wide row usi id pe 12 month cells rakhti hai. Is student ka May ek cell hai. Har student jisne May mein pay kiya, row keys chalta hai. Twelve is lesson mein ek saal ke mahine hain. Yeh lesson width hai, aur yeh live database ki naapi hui column ginti se alag hai.

Khud try karo. Lesson row size 250 bytes ho aur screen phir bhi teen rows join kare, to bytes ka yog kya hoga?

:::answer
750. 250 times 3 se 750 banta hai. Is lesson ka document bhi 750 set hoga, taaki aap ek read ko join se compare karo. 12 month cells 12 hi rehti hain, kyunki width saal hai, row size nahi. 200 bytes pe teen rows 600 hain. 400 pe 1200 hain.
:::

## Common mistakes

- Document isliye chunna kyunki naam flexible lage, jabki write ko do keys ke paar ek commit chahiye.
- 1200 ko live database ki naapi hui size kehna. Yeh 400 times 3 hai, aur 400 assumption hai.
- Teen rows ka naam lena aur student id wala join bhool jaana.
- Wide row us sawal pe use karna jo student se nahi, month se shuru hota hai.
- Ek note ke liye nayi SQL table kholna jab document ka ek field kaafi hota.

## Summary

- **SQL.** Fee screen rows join kare aur ek transaction fee aur receipt ko cover kare, tab SQL.
- **1200 bytes.** 400 bytes ki teen rows ka yog 1200 hota hai. 200 bytes pe wahi teen rows 600 hoti hain.
- **Document.** Ek student key slip ko wahi 1200 bytes pe rakhti hai, aur naya field nayi table nahi maangta.
- **Wide row.** Barah month cells usi student key pe hain, aur path wahin se shuru hota hai.
- **Assumption.** 400 badlo to yog badlega. 250 bytes ki row 750 banati hai. Document ka milta size join ko saamne rakhta hai.

Agla chapter index hai: ek extra structure jo in rows mein se ek ko tez dhundhta hai, aur jo space aur write time leta hai.

## Practice

1. Is lesson mein fee screen SQL ke liye kyun fit hai?

:::answer
Yeh student, fee head, aur receipt ko saath padhti hai, isliye read join hai, aur fee update aur receipt insert saath commit hote hain. 400 bytes ki teen rows 1200 bytes hain. Wajah join aur commit hai. Byte count sirf yog ko imandaar rakhta hai. 200 bytes pe wahi teen rows 600 hain.
:::

2. Fee ke sawal pe wide row kab galat shape hai?

:::answer
Jab sawal student key se shuru nahi hota. Barah month cells "is student ka saal dikhao" bolti hain. Woh "har student jisne May mein pay kiya" tabhi bolti hain jab aap row keys chalao. Doosra sawal SQL chahta hai, jahan month join ya baad ka index ho sake. Row size 250 ya 400 ho, 12 phir bhi 12 rehta hai.
:::

## Interview Q&A

:::qa
Fee desk ke liye SQL kab chunte ho?
---
Jab read join ho aur write rows ke paar ek transaction ho. Is lesson mein fee screen student, fee head, aur receipt ko join karti hai. 400 bytes ki row pe yeh 1200 bytes aur join hai. Fee update aur receipt insert saath commit hote hain. Commit fail ho to purana balance rehta hai aur nayi receipt nahi aati. Agar aap join aur commit ka naam nahi le sakte, yeh wajah abhi bani nahi hai.
:::

:::qa
Is lesson mein 1200 bytes ka matlab kya hai?
---
Yeh 400 times 3 hai. 400 lesson row size hai, ek assumption jise aap badal sakte ho. Yeh lesson size hai, vendor ke page size se alag, aur naapi hui table se alag. 200 bytes pe wahi teen rows 600 hoti hain. 250 bytes pe 750 hoti hain. Product se pehle inputs bolo. Document bhi 1200 bytes pe set hai taaki comparison join pe rahe.
:::

:::qa
Document ya wide row kab chunte ho?
---
Jab access path ek key ho. Document slip ko student id ke neeche rakhta hai, isliye read join nahi karti, aur concession note nayi table ke bina aa sakta hai. Wide row usi id pe 12 month cells rakhti hai, aur saal student se khulta hai. Dono shapes haar jaati hain jab doosri key pehli ke saath commit honi chahiye. Wide row tab bhi haarti hai jab sawal month se shuru ho, jaise har student jisne May mein pay kiya.
:::

:::qa
Document bhi 1200 bytes kyun hai?
---
Taaki lesson size ki jeet na bana de. Document un teen SQL rows ke barabar 1200 bytes pe set hai, aur har row 400 bytes hai. Jo farq aap claim kar sakte ho woh ek read aur join ka farq hai, aur flexible field aur nayi table ka farq hai. Agar asli slip har fee pe student ka naam dohraye, document bada ho sakta hai. Woh case is assumption ke bahar hai. 250 bytes pe milta document 750 hoga, aur 200 bytes pe 600 hoga.
:::
