---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
description: "Manual testing mein ek insaan check chalata hai. Scripted ke steps likhe hote hain. Exploratory ek charter aur notes ke saath chalti hai."
tags: ["manual", "scripted", "exploratory"]
code: none
template: concept
---

## Why it matters

Kisi bhi tool ke chalne se pehle, pehli baar expected result ek insaan khud apni aankhon se dekhta hai. Agar login ke steps pehle se likhe hon, to agla insaan bhi bilkul wahi raasta chal sakta hai; aur agar aap charter ke saath explore kar rahe ho, to aap ek jagah dhyan dekar note likhte ho—kyunki bina note ke session ka koi saboot nahi bachta. Interviews mein aksar scripted aur exploratory ka farq poochha jaata hai, aur asli job mein wahi check baad mein repeat hota hai jise ek baar haath se dekhna zaroori tha.

## Definition

Manual testing woh testing hai jisme ek insaan khud check chalata hai. **Scripted** testing mein steps aur expected results pehle se likhe hote hain aur aap unhe step-by-step follow karte ho, jabki **exploratory** testing mein aap ek chhota **charter** (kis area ko dekhna hai uska goal) follow karte ho aur saath mein notes likhte jaate ho.

Chhota example: likha hua login test case scripted hai, aur classroom cart pe "size `S` landed as `M`" likhna exploratory note hai. Jo check har build pe chalega use baad mein repeat karte hain, aur ek baar ki investigation insaan ke notes mein rehti hai.

## How it works

### Insaan pehle dekhta hai

Manual testing isliye pehle aati hai kyunki expected result tab tak pakka nahi hota jab tak kisi insaan ne use sahi chalte hue dekha na ho—warna aap roz ek galat expected ko hi pass maante rahoge. Scripted login case mein har step tay hota hai: page kholo, demo user type karo, submit dabao, aur home screen dekho. Beech mein apni marzi se naya step jod kar purane case ko pass mat bolo; agar naya step zaroori hai to pehle case update karo aur phir dubara chalao. Actual result mein sirf "Login works" likhne ke bajaye screen ka exact text likho, kyunki "home screen dikhi" judge kiya ja sakta hai, "works" nahi.

Scripted testing isliye bharosemand hoti hai kyunki koi bhi doosra insaan wahi steps chala sakta hai, par agar steps mein "etc." likha ho ya expected khali ho to woh kamzor pad jaati hai. "Etc." ka matlab likhne wale ko bhi poora nahi pata, aur khali expected ka matlab hai har reader pass ko alag samjhega. Login case ko chhota aur saaf rakho—password rule aur home screen ko do alag cases mein rakho, warna ek mein milane par fail hone pe pata nahi chalega ki kya toota.

### Charter aur note

Exploratory testing random clicking nahi hai. Pehle ek clear charter likho—jaise "is session mein classroom cart ka size dekho aur payments mat kholo"—aur ek time box set karo taaki aap poore product mein bhatak na jaao. Time khatam hote hi ruk jaao; jo extra sawal bache unhe agle charter mein rakho, isi session ka time mat badhao. Session ke dauran "clicked around" mat likho, balki likho ki aapne kya try kiya aur kya dikha—jaise ek line ki note `size S landed as M`, jo aage chal kar seedha bug report ban sakti hai.

Charter aur scripted case ek doosre ke dushman nahi hain. Scripted wahan kaam aata hai jahan steps pehle se pakke hain (jaise login), aur exploratory wahan jahan aap abhi samajh rahe ho ki feature kahan toot sakta hai (jaise cart sizing). Exploratory se jo naye sawal nikalte hain, wahi aage chal kar agle scripted cases ban sakte hain, aur dono mein insaan hi actual result likhta hai.

### Repeat tab, jab layak ho

Har manual check ko pehle hi din repeat karne ke liye mat daalo, kyunki pehli nazar mein expected result abhi settle ho raha hota hai. Jo check har build pe chalna hai—jaise likha hua login flow—woh repeat ke layak hai, jabki ek baar ka exploratory charter note tester ke paas rehta hai jab tak us area ko dubara dekhne ki zaroorat na pade. Repeat karne se pehle pakka karo ki steps chhote hon aur expected result itna saaf ho ki doosra insaan use judge kar sake; "works" jaisa vague check repeat karoge to roz galat signal milega.

Scripted aur exploratory ka time bhi alag tareeke se gina jaata hai: scripted ka time steps ki length pe depend karta hai, jabki exploratory aapke pehle se tay time box mein chalti hai. Dono ko ek saath "ek ghante ki testing" mat kaho—mode ka naam batata hai ki aap likhe hue login steps (`scripted:login`) chala rahe ho ya charter ke saath note (`exploratory`) bana rahe ho.

| | Scripted | Exploratory |
| --- | --- | --- |
| Kya hai | Likhe hue steps ko insaan chalata hai | Charter ke peeche notes |
| Syntax | `scripted:login` | `exploratory` aur `size S landed as M` |
| Kab use karo | Steps pehle se pakke hon | Abhi seekhna ho ki kya bigadta hai |
| Speed ya memory | Steps jitna time, seedha | Time box, note likhna padta hai |
| Common pitfall | Beech mein step jod kar pass kar dena | Bina note ke clicking ko session bolna |

Steps pakke hon to scripted chuno, kyunki doosra insaan wahi raasta chalta hai. Seekhna ho to exploratory chuno, aur ek line ka note likho. Repeat us check ko do jo har build pe dubara chalega.

## Example

Pehla table ek scripted login test case dikhata hai jahan steps aur expected result pehle se likhe hain.

| Case ID | Type | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| MT-01 | Scripted | 1. Login page kholo<br>2. Demo user type karo<br>3. Submit dabao | Home screen text dikhe | Pass |

`MT-01` scripted isliye hai kyunki steps aur expected result pehle se likhe hain. Tester wahi likhe hue steps chalata hai aur screen ke text se expected match karta hai.

Doosra table ek exploratory session ka charter aur uski note dikhata hai.

| Session ID | Type | Charter | Observation / Note | Next Action |
| :--- | :--- | :--- | :--- | :--- |
| EX-01 | Exploratory | Classroom cart ka size aur quantity flow check karo | Size `S` screen pe `M` ban kar dikhi | Bug report mein actual `M` likho |

Pehla column session ko `Exploratory` dikhata hai, kyunki aap charter follow kar rahe ho. Note mein likha hai: size `S` size `M` ban kar dikhi. Yeh classroom cart hai. Note ke bina session ka koi record nahi. Yahi line baad mein bug report ka actual ban sakti hai. Abhi yeh sirf note hai.

Khud try karo. Login ke steps likhe hain, par aap beech mein ek naya click jod kar pass kar dete ho. Yeh scripted rehta hai ya toot jaata hai?

:::answer
Yeh scripted toot jaata hai. Pass unhi steps ka hai jo likhe the. Naya click zaroori ho to case update karo aur dubara chalao. Actual result home screen ka text hai, ek green dot nahi.
:::

## Common mistakes

- Exploratory ko random clicking samajhna aur note na likhna.
- Scripted case mein beech ka naya step jod kar pass kar dena.
- "Clicked around" ko session ka result maan lena.
- Har pehli nazar ko turant repeat kar dena.
- Scripted aur exploratory dono ko ek hi "testing" ghanta bol dena.

## Summary

- **Insaan.** Manual testing mein ek insaan check khud chalata hai.
- **Scripted.** Steps likhe hote hain, jaise login ka case.
- **Exploratory.** Charter follow hota hai aur note likhi jaati hai: size S landed as M.
- **Repeat.** Woh check repeat karo jo har build pe dubara chalega.
- **Record.** Bina note ke exploratory session ka koi saboot nahi bachta.

Agla chapter Test Case Quality hai. Wahan title, chhote steps, aur expected result doosre insaan ke judge ke layak hone chahiye.

## Practice

1. Login ke steps pehle se likhe hain. Yeh scripted hai ya exploratory, aur pass kab toot-ta hai?

:::answer
Yeh scripted hai. Pass unhi steps ka hai jo likhe the. Beech mein naya step jod kar pass karoge to case toot jaata hai. Pehle case update karo, phir dubara chalao. Actual result screen ka text hona chahiye.
:::

2. Cart pe size S ki jagah M dikha. Exploratory ki note kya hogi, aur bina note ke kya bacha?

:::answer
Note `size S landed as M` hai. Bina note ke session ka record nahi bacha, chahe aapne mouse chalaya ho. Yahi line baad mein report ka actual ban sakti hai. Charter payments ki taraf nahi jaata.
:::

## Interview Q&A

:::qa
Manual testing kya hai?
---
Manual testing woh check hai jo ek insaan khud chalata hai. Scripted mein steps pehle se likhe hote hain. Exploratory mein aap charter follow karte ho aur notes likhte ho. Dono mein actual result aankh se likha jaata hai. Tool uske baad aata hai, pehle nahi.
:::

:::qa
Scripted aur exploratory mein farq kya hai?
---
Scripted likhe hue steps hain, jaise login. Aap unhe padh kar chalte ho aur beech mein naya step jod kar pass nahi karte. Exploratory ek charter hai aur ek note. Random clicking exploratory nahi hai. Bina note ke session hua hi nahi.
:::

:::qa
Check ko repeat kab karte ho?
---
Jab woh check har build pe dubara chalane layak ho, jaise likha hua login. Ek baar ki nazar insaan ke paas rehti hai jab tak wahi note dobara na manga jaye. Repeat se pehle expected doosre insaan ke judge ke layak hona chahiye. "Works" roz repeat mat karo.
:::

:::qa
Exploratory ki note kaisi hoti hai?
---
Ek line jo kehti hai kya try hua aur kya dikha. Is lesson mein `size S landed as M`. "Clicked around" note nahi hai. Yahi line baad mein bug report ka beej ban sakti hai. Charter yeh bhi kehta hai kahan nahi jana, jaise payments.
:::
