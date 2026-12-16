---
title: "Why Agile"
slug: why-agile
section: agile
description: "Is hafte ek chhota slice ship karo, usse seekho, phir agla slice. Saal bhar ka ek drop galti chhupa leta hai. Agile ka matlab bina plan ke nahi."
tags: ["agile", "slice", "release"]
code: none
template: concept
---

## Why it matters

Saal ke end wala ek bada release tax bug, galat words, aur missing button ko aakhri hafte tak chhupa deta hai. Is hafte ka chhota slice unhi galtiyon ko usi hafte dikha deta hai, jab sudharna abhi sasta hota hai. Bina likhe hue plan ke team yeh faisla nahi kar paati ki is hafte kaun sa tukda ship hoga. Interviewer yeh poochta hai ki Agile ek release ko chhota kyun rakhta hai aur plan ko kaise likhta hai. Asli job mein refund status is hafte users ke paas jata hai, aur receipt agle hafte ke slice mein rehti hai.

## Definition

Agile ek kaam karne ka tarika hai. Aap is hafte ek chhota slice ship karte ho, users se seekhte ho, aur agla slice us seekh ke hisaab se banate ho. English mein is tarike ko Agile kehte hain. Slice woh tukda hai jo koi user is hafte khud try kar sake. Poori shop ek slice nahi hai. Refund status ek slice hai, kyunki shopper page khol kar dekh leta hai ki paise aa rahe hain.

Agile ka matlab yeh nahi ki plan likha hi nahi jayega. Plan hota hai, par woh chhota hota hai aur agle hafte badal sakta hai. Saal bhar ki ek lambi list pehle se band nahi hoti. Chhota example: is hafte sirf status page. Agle hafte receipt. Dono hafte alag slices hain, aur dono ka plan likha hota hai.

## How it works

### Saal ka drop galti chhupata hai

Team poora checkout ek list mein likhti hai. Design, tax, refund, receipt, aur payment ek hi release mein hain. Release December mein hai. Beech ke mahine mein shopper kuch try nahi karta. Tax line galat ho to woh December tak chhupi rehti hai. Words unclear hon to woh bhi tab tak chhupe rehte hain. Jab release khulta hai, bahut saara code us galat guess pe tik chuka hota hai. Sudharna ek line ka kaam nahi rehta. Sudharna kai screens ka kaam ban jata hai. Lambi list isliye risk hai kyunki check bahut der se aata hai, list lambi hai isliye nahi.

### Ek hafte ka slice

Is hafte team sirf refund status leti hai. Shopper order khole aur dekhe ki paise aa rahe hain. Woh page ship hota hai. Shopper use try karta hai. Agar line unclear hai, team ko is hafte pata chal jata hai. Agle hafte woh line badalti hai, ya receipt aati hai, jo bhi seekh kahe. Hafta isliye kaam karta hai kyunki woh ek asli check ke liye kaafi lamba hai, aur ek galat guess ke liye kaafi chhota hai. Do din mein status page aksar adhoora rehta hai. Teen mahine mein wahi page phir se ek chhupa drop ban jata hai. Kai teams do hafte ka box rakhti hain. Idea wahi rehta hai: chhota slice, pakki date, phir seekhna.

### Plan likha rehta hai

Agile yeh nahi kehta ki board khaali chhod do. Is hafte ka slice likha hota hai. Usme yeh hota hai ki kaun user hai, woh kya try karega, aur done kaise check hoga. Yeh plan chhota hota hai. Yeh saal ki ek band list nahi hota. Agla slice tab lock hota hai jab is hafte ki seekh aa chuki ho. Isliye log bina plan ke kaam ko Agile bol dete hain, aur woh galat bolte hain. Plan ki umar chhoti hai. Plan ka wajood hai. Jo seekha, use bhi likho. Warna agla hafta wahi galti dohraata hai. Paanch lines kaafi ho sakti hain. Zero lines kaafi nahi hoti.

### Date tikti hai, scope hilta hai

Agar receipt is hafte mein nahi samaati, receipt agle hafte chali jati hai. Status page phir bhi is hafte ship hoti hai. Date ko khinchna matlab slice ko phir se bada banana. Bada slice wahi purani problem wapas laata hai. Isliye scope hilta hai aur date tikti hai. Regulated kaam mein review phir bhi hota hai. Agile review ko nahi hatata. Review chhote slice pe hota hai, taaki reviewer ek chalti hui page dekhe, ek mahine ki file ka dher nahi. Reviewer ka sawal wahi rehta hai. Kya user yeh try kar sakta hai, aur kya check pass hota hai.

| | Ek bada release | Ek hafte ka slice |
| --- | --- | --- |
| Kya hai | Poori shop ek baar, saal ke end pe | Ek user wala tukda is hafte |
| Syntax | Ek lambi list, ek release date | Is hafte ka slice, agle hafte ka slice |
| Kab use karo | Jab beech mein user ka jawab slice na badle | Jab user ka jawab agla tukda badal sake |
| Speed ya memory | Galti mahino tak ek lambi list ke saath chhupi rehti hai | Har hafte ek chhoti list, seekh usi hafte likhi jaati hai |
| Common pitfall | Meetings ko Agile kehna, release phir bhi saal mein ek | Har din slice badalna, isliye hafte ke end pe kuch ship na hona |

Ek hafte ka slice chuno jab user ka jawab agla tukda badal sake, kyunki saal bhar chhupi galti us hafte se mehngi padti hai.

## Example

Neeche do plan hain. Output se pehle guess karo: tax bug is mahine kis plan mein dikhega. Neeche ka text example output hai, live server nahi.

```text
This week: refund status
Show it to shoppers
Write what was unclear
Next week: receipt
```

Neeche ka text example output hai, live server nahi.

```output
week plan: status ships now
year plan: checkout waits until December
```

Hafte wale plan mein status page is hafte khulta hai. Shopper tax line galat ho to usi hafte bol deta hai. Saal wale plan mein wahi bug December tak chhupa reh sakta hai, kyunki beech mein try karne ko kuch hai hi nahi. Aap receipt ko agle hafte shift karte ho. Aap saal ka kaam fenkte nahi. Aap sirf us tukde ko aage badhate ho jo is hafte mein samaaya nahi.

Khud try karo. Refund status ship ho chuka hai. Users kehte hain ki status ki line unclear hai. Agle hafte ka slice kya hona chahiye?

:::answer
Agle hafte ka slice status ke words hain, receipt nahi. Pehle woh line theek karo jo users ne try ki. Receipt uske baad aati hai. Plan mein yeh seekh likh do, taaki agla slice andhere mein na bane. Date agle hafte ki phir bhi tikti hai.
:::

## Common mistakes

- Agile ka matlab yeh maan lena ki kuch likha hi nahi jayega. Jo seekha, woh likhna padta hai.
- Poori shop ek release mein rakhna aur meetings ko Agile keh dena.
- Har din slice badal dena, isliye hafte ke end pe users ke paas kuch na ho.
- Slice ko sirf document maan lena. Slice woh hai jo user try kar sake.
- Review hata dena. Chhota release phir bhi review maangta hai. Agile review ko nahi mitaata.

## Summary

- **Chhota slice.** Is hafte ek tukda ship hota hai, poori shop ek saath nahi.
- **Seekhna.** Users try karte hain, aur jo galti dikhe use agle slice se pehle likha jata hai.
- **Plan rehta hai.** Plan chhota hota hai aur likha hota hai. Agile bina plan ke kaam nahi hai.
- **Date aur scope.** Hafte ki date tikti hai. Jo tukda hafte mein na aaye, woh agle hafte chala jata hai.
- **Chhupi galti.** Saal ka ek drop tax bug ko aakhri hafte tak chhupa sakta hai. Hafta use jaldi dikhata hai.

Agla chapter Scrum Roles hai. Wahan product owner kaam ko order karta hai, team banati hai, aur scrum master blockers hatata hai.

## Practice

1. Team kehti hai ki woh Agile hai kyunki plan likha nahi jaata. Is line mein kya galat hai?

:::answer
Galat yeh hai ki Agile plan ko mitaata nahi. Plan chhota hota hai aur likha hota hai. Is hafte ka slice aur agle hafte ka slice dono likhe jaate hain. Kuch na likhna bhoolna hai. Jo users se seekha, use bhi likhna padta hai, warna agla hafta wahi galti dohraata hai.
:::

2. Poora checkout is hafte mein nahi aata. Is hafte ka slice aur agle hafte ka slice kaun sa rakhenge?

:::answer
Is hafte refund status rakho, kyunki shopper yeh dekh sake ki paise aa rahe hain. Agle hafte receipt rakho. Checkout ka baaki hissa uske baad aata hai. Ek hafte mein poora checkout daalne se galti phir chhup jaati hai, aur date khinch jati hai.
:::

## Interview Q&A

:::qa
Agile kya hai?
---
Agile ek tarika hai jisme team is hafte ek chhota slice ship karti hai, users se seekhti hai, aur agla slice us seekh se banati hai. Yeh bina plan ke kaam nahi hai. Plan chhota hota hai, likha hota hai, aur agla slice badal sakta hai. Saal ka ek bada drop galti ko aakhri hafte tak chhupa deta hai.
:::

:::qa
Saal bhar ka ek release risky kyun hai?
---
User saal ke end tak slice try nahi kar pata. Tax bug, galat words, aur missing button mahino tak chhupe rehte hain. Jab release aata hai, sudharna mehnga hota hai kyunki bahut saara kaam us galat guess pe ban chuka hota hai. Ek hafte ka slice usi hafte galti dikha deta hai.
:::

:::qa
Kya Agile ka matlab hai ki plan nahi likhte?
---
Nahi. Agile ka matlab yeh hai ki plan chhota ho aur seekh ke baad badal sake. Is hafte ka slice likha jata hai. Jo users se seekha, woh bhi likha jata hai. Kuch na likhna Agile nahi hai. Woh bhoolna hai, aur agla hafta andhere mein shuru hota hai.
:::

:::qa
Slice kya hota hai, aur document slice kyun nahi hai?
---
Slice woh tukda hai jo koi user is hafte khud try kar sake. Refund status ek slice hai. Poori shop ek slice nahi hai. Document plan ka hissa ho sakta hai, par jab tak koi page chala kar na dekh le, slice ship nahi hua. Done ka matlab try karna hai, file ka dher nahi.
:::
