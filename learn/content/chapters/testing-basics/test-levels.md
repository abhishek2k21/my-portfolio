---
title: "Test Levels"
slug: test-levels
section: testing-basics
code: none
description: "Unit, integration, system, aur acceptance alag sawal poochte hain. Fresher ko level choose karna aana chahiye."
tags: [unit, integration, system, acceptance]
---

## Introduction

Test level yeh batata hai ki aap kitna bada hissa check kar rahe ho. Unit ek function ya class hota hai, neighbours ke bina. Integration do hisse ko saath mein dekhta hai, jaise service aur database. System poora user path hota hai, search se lekar order tak. Acceptance woh check hai jisme business rule sahi hai ya nahi, aksar product owner ke saath. In char ko mix karoge to suite dheela ho jayega aur fail ka pata nahi chalega. Is chapter mein restaurant menu ki lesson story hai. Yeh Zomato ka private design nahi hai.

Fresher aksar har bug ko UI pe dhundhta hai. UI system level hai, aur kai bugs usse pehle pakde ja sakte hain. Agar price function qty zero pe galat number de, to unit test sasta hai. Agar menu service purani row padhe, to integration sahi level hai. Agar user ko search ke baad restaurant hi na dikhe, to system test us path ko chalata hai. Acceptance tab hai jab partner yeh maane ki listed price agreed menu se match karti hai. Aap level isliye choose karte ho kyunki cost aur signal dono badalte hain.

## 1. Char levels

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Char levels
subtitle: Jaise Zomato menu price ka level dikhaye dikhaye
nodes: Unit | Join | Path | Agree
captions: one | two | user | rule
pill: ok | focus
step: 1. Unit | Unit ek calculation ko akela dekhta hai. | focus: 0
step: 2. Join | Integration do parts ke beech ka contract dekhta hai. | focus: 1
step: 3. Path | System test user ke poore raste ko chalta hai. | focus: 2
step: 4. Agree | Acceptance business rule pe haan maangta hai. | focus: 3
:::

### 1.1 Chhota se bada

:::steps
title: Chhota se bada
subtitle: Jaise Zomato aur Chhota se bada
nodes: Unit | Join | Path | Agree
captions: one | two | user | rule
pill: ok | focus
step: 1. Unit | Unit ek calculation ko akela dekhta hai. | focus: 0
step: 2. Join | Integration do parts ke beech ka contract dekhta hai. | focus: 1
step: 3. Path | System test user ke poore raste ko chalta hai. | focus: 2
step: 4. Agree | Acceptance business rule pe haan maangta hai. | focus: 3
:::

Char levels ko ek sentence mein yaad rakho. Unit poochta hai: yeh function is input pe yeh number deta hai? Integration poochta hai: yeh service us table se wahi row padhta hai jo humne likhi? System poochta hai: kya user search karke restaurant khol kar price dekh sakta hai? Acceptance poochta hai: kya yeh price woh hai jisme partner ne haan ki thi? Har sawal ka data alag hota hai. Unit ko fake neighbours chahiye. System ko ek chalti hui build chahiye. Acceptance ko ek likha hua rule chahiye. Aap in sawalon ko ek hi case mein thons doge to expected result dhundla ho jayega.

Level ka naam case title mein rakhna useful hai, jaise 'unit: qty 4 returns 100' ya 'system: search shows the lesson restaurant'. Naam se pata chalta hai suite kaun sa hai. Unit suite tez honi chahiye aur roz kai baar chalni chahiye. System suite kam cases rakhti hai kyunki woh dheeli hoti hai. Acceptance aur bhi kam hoti hai, aksar release se pehle ek baar. Yeh ginti lesson ke liye hai, kisi company ka dashboard nahi. Fresher ko yeh ratio samajhna chahiye taaki woh har rule ko sirf UI pe na likhe. Sasta check pehle aata hai.

### 1.2 Kaun sa bug kahan dikhta hai

:::steps
title: Kaun sa bug kahan dikhta hai
subtitle: Jaise Zomato aur Kaun sa bug kahan dikhta hai
nodes: Calc | Row | Screen | Deal
captions: math | store | ui | agree
pill: ok | focus
step: 1. Calc | Galat multiply unit pe pakda jaata hai. | focus: 0
step: 2. Row | Purani menu row integration pe dikhti hai. | focus: 1
step: 3. Screen | Missing restaurant system path pe dikhta hai. | focus: 2
step: 4. Deal | Galat agreed price acceptance pe pakdi jaati hai. | focus: 3
:::

Ek hi symptom kai levels pe alag dikhta hai. User bolta hai price galat hai. Unit pe aap dekhte ho function 25 guna 4 ko 100 ke bajay 90 de raha hai. Integration pe aap dekhte ho function sahi hai lekin service purani price row padh rahi hai. System pe aap dekhte ho API sahi hai lekin screen purana cache dikha rahi hai. Acceptance pe aap dekhte ho screen, API, aur function teeno agreed sheet se alag hain. Pehle sasta level chalao. Agar unit pass hai to agla level dekho. Is order se aap debug time bachate ho aur bug report mein sahi layer likhte ho.

Bug report mein level likhna seekho. 'Price wrong on restaurant page' kamzor hai. 'Unit price times qty returns 90, expected 100' strong hai. Agar aapne sirf UI dekha hai to itna mat likho ki function galat hai. Likho jo aapne observe kiya, aur likho kaun sa level abhi nahi chala. Yeh honesty developer ko madad karti hai. Zomato jaisi app mein menu price roz badal sakti hai, lekin yahan koi live number nahi hai. Aapka lesson number 25 aur 4 hai, taaki math chhoti rahe. Interview mein aap yahi example do minute mein suna sakte ho.

## 2. Unit aur integration

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Unit aur integration
subtitle: Jaise Zomato do parts ka contract dikhaye dikhaye
nodes: Input | Call | Output | Edge
captions: given | run | number | zero
pill: ok | focus
step: 1. Input | Input chhota aur fixed hota hai. | focus: 0
step: 2. Call | Aap sirf us function ko call karte ho. | focus: 1
step: 3. Output | Output expected number se match hota hai. | focus: 2
step: 4. Edge | Zero aur negative alag cases hote hain. | focus: 3
:::

### 2.1 Unit akela

:::steps
title: Unit akela
subtitle: Jaise Zomato aur Unit akela
nodes: Input | Call | Output | Edge
captions: given | run | number | zero
pill: ok | focus
step: 1. Input | Input chhota aur fixed hota hai. | focus: 0
step: 2. Call | Aap sirf us function ko call karte ho. | focus: 1
step: 3. Output | Output expected number se match hota hai. | focus: 2
step: 4. Edge | Zero aur negative alag cases hote hain. | focus: 3
:::

Unit test ka maksad ek rule ko itna chhota rakhna hai ki fail ka reason ek line mein aa jaye. Price function ko restaurant ka naam, network, ya aaj ki date nahi chahiye. Use price aur qty do, result lo. Happy path 25 aur 4 pe 100 hai. Alag case qty zero pe 0 hai, agar rule yahi hai. Negative qty pe aap expect karte ho ki function error de, result ke roop mein koi bada number nahi. Yeh cases baad ke framework chapter mein loop banenge. Abhi aap unhe table mein likho. Unit isliye tez hota hai kyunki bahar ki duniya change nahi karti.

Unit likhte waqt neighbours ko andar mat ghusne do. Agar function database padhta hai to woh unit nahi raha, integration ban gaya. Aap us boundary ko saaf rakho. Lesson mein aap pure function ko unit bolte ho aur IO wale code ko integration. Fresher galati se poora controller ko unit keh deta hai kyunki woh ek class hai. Class ka size level nahi hai. Sawal yeh hai ki fail hone pe kitne systems shamil hain. Ek calculation hai to unit. Do processes baat karte hain to integration. Yeh shabd interview mein precise rakho.

### 2.2 Do parts saath

:::steps
title: Do parts saath
subtitle: Jaise Zomato aur Do parts saath
nodes: Write | Read | Map | Mismatch
captions: row | service | field | stale
pill: ok | focus
step: 1. Write | Pehle aap known row likhte ho. | focus: 0
step: 2. Read | Phir service us row ko padhti hai. | focus: 1
step: 3. Map | Field ka naam contract hota hai. | focus: 2
step: 4. Mismatch | Purani value fail ka signal hai. | focus: 3
:::

Integration test ka hero contract hai. Menu service ko table se price_paise naam ka field chahiye. Agar koi column ka naam badal de aur service null padhe, to unit tests pass reh sakte hain kyunki unhone table dekhi hi nahi. Integration woh miss pakadta hai. Aap known row insert karte ho, service call karte ho, aur wahi price wapas expect karte ho. Test ke baad row ko saaf karna hota hai taaki agla test usi id pe na atke. Shared data test ko flaky bana sakta hai. Flaky ka matlab hai test bina product change ke kabhi pass ho aur kabhi fail. Woh topic baad mein khulega. Abhi rule yeh hai: har integration test apna row laye aur apna row le jaye.

Integration ko system test mat banao. Aapko browser, login, aur search yahan nahi chahiye. Aapko do parts chahiye jo ek contract share karte hain. Lesson mein parts hain menu service aur menu table. Teesra part, jaise payment, is case mein nahi aata. Agar aap teesra part jodte ho to fail ka pata mushkil ho jaata hai. Scope chhota rakho. Expected result ek field hai, poori screen nahi. Jab yeh level pass ho, tab system path alag suite mein chalta hai. Is split se aapka din tez rehta hai aur report mein layer ka naam sach hota hai.

## 3. System aur acceptance

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: System aur acceptance
subtitle: Jaise Zomato user path aur rule dikhaye dikhaye
nodes: Search | Open | Price | Stop
captions: query | page | amount | done
pill: ok | focus
step: 1. Search | User lesson restaurant ka naam likhta hai. | focus: 0
step: 2. Open | List mein se wahi card khulta hai. | focus: 1
step: 3. Price | Screen pe lesson price dikhti hai. | focus: 2
step: 4. Stop | Path yahin khatam hota hai, payment alag case hai. | focus: 3
:::

### 3.1 Poora path

:::steps
title: Poora path
subtitle: Jaise Zomato aur Poora path
nodes: Search | Open | Price | Stop
captions: query | page | amount | done
pill: ok | focus
step: 1. Search | User lesson restaurant ka naam likhta hai. | focus: 0
step: 2. Open | List mein se wahi card khulta hai. | focus: 1
step: 3. Price | Screen pe lesson price dikhti hai. | focus: 2
step: 4. Stop | Path yahin khatam hota hai, payment alag case hai. | focus: 3
:::

System test user ki aankh se chalta hai. Lesson path: search box mein 'Lesson Kitchen' likho, card kholo, price 100 dekho. Aap API ko alag se is path mein prove nahi kar rahe. Aap yeh dekh rahe ho ki saare parts jud kar user ko wahi dikhate hain. Isliye system test kam hote hain. Har ek mein wait, data, aur UI judte hain. Ek path mein ek goal rakho. Search aur payment ko ek case mein mat jodo. Fail hone pe aapko pata hona chahiye ki search toota ya price galat thi. Chhota path clear bug deta hai.

System test ka data stable hona chahiye. 'Lesson Kitchen' naam aapne test environment mein banaya hai, production ka restaurant nahi. Price 100 ek classroom assumption hai. Agar do testers ek hi restaurant edit karen to result hilne lagega. Isliye system data ko bhi apna rakho, ya read-only fixture use karo jise koi test delete nahi karta. Yeh idea baad mein flaky chapter mein timing aur shared data ke saath judta hai. Abhi yaad rakho: system level dheela aur mehnga hai, isliye usse sirf woh path do jo unit aur integration nahi dekh sakte.

### 3.2 Rule pe haan

:::steps
title: Rule pe haan
subtitle: Jaise Zomato aur Rule pe haan
nodes: Rule | Demo | Match | Sign
captions: text | walk | sheet | done
pill: ok | focus
step: 1. Rule | Likha hua rule acceptance ka base hota hai. | focus: 0
step: 2. Demo | Aap path dikhate ho, slides nahi. | focus: 1
step: 3. Match | Screen aur sheet ka number match hota hai. | focus: 2
step: 4. Sign | Owner haan likhta hai ya gap likhta hai. | focus: 3
:::

Acceptance testing business language mein hoti hai. Rule: listed price equals the partner sheet for that item. Aap demo dete ho, unit test ka code nahi padhte. Product owner, ya lesson mein aapka classmate jo owner ban raha hai, haan ya naa kehta hai. Haan ka matlab rule is build pe dikha. Naa ka matlab gap hai, jise aap bug ya open question bana dete ho. Acceptance ko automation se replace mat samjho. Automation system level ho sakti hai. Acceptance ek faisla hai ki rule, jaisa business ne kaha, is build mein zinda hai.

Acceptance fail hone pe aap technical layer guess mat karo jab tak evidence na ho. Likho: sheet says 100, screen says 90, build id yeh hai. Phir alag se unit aur integration chala kar layer dhoondo. Acceptance ka kaam layer debug karna nahi hai. Uska kaam agreement ko visible rakhna hai. Fresher interview mein yeh line bol sakta hai: I use acceptance to confirm the rule, and I use lower levels to locate the defect. Us line se aap senior ko dikhate ho ki aap char levels ko jaante ho aur unhe ek bug pe order se use karte ho.

## 4. Level choose karo

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Level choose karo
subtitle: Jaise Zomato bug ke liye level chune dikhaye
nodes: Rule | Unit | Widen | Stop
captions: words | fast | out | found
pill: ok | focus
step: 1. Rule | Rule ko ek calculation mein likho agar ho sake. | focus: 0
step: 2. Unit | Unit pass ya fail turant signal deta hai. | focus: 1
step: 3. Widen | Pass ho to agla level kholo. | focus: 2
step: 4. Stop | Jahan fail ho wahi report likho. | focus: 3
:::

### 4.1 Pehle sasta

:::steps
title: Pehle sasta
subtitle: Jaise Zomato aur Pehle sasta
nodes: Rule | Unit | Widen | Stop
captions: words | fast | out | found
pill: ok | focus
step: 1. Rule | Rule ko ek calculation mein likho agar ho sake. | focus: 0
step: 2. Unit | Unit pass ya fail turant signal deta hai. | focus: 1
step: 3. Widen | Pass ho to agla level kholo. | focus: 2
step: 4. Stop | Jahan fail ho wahi report likho. | focus: 3
:::

Level choose karne ka rule: sabse sasta check jo is bug ko pakad sake. Price math unit hai. Column name integration hai. Screen cache system hai. Partner sheet acceptance hai. Aap hamesha unit se shuru karte ho jab rule function mein hai. Agar unit pass hai aur user phir bhi galat price dekhe, to aap bahar badhte ho. Ulta order mehnga hai: pehle poora UI chalana, phir pata chalna ki multiply hi galat tha. Fresher ko yeh discipline interview mein batani chahiye. Sasta pehle, mehnga tab jab sasta andha ho.

Kabhi kabhi unit likhna possible nahi hota kyunki code aapke haath mein nahi hai. Tab aap system se shuru karte ho aur report mein likhte ho ki lower level aapne nahi chala. Yeh bhi sahi hai. Galat yeh hai ki aap system fail ko unit fail bol do bina dekhe. Aapka evidence jahan khatam ho wahi aapka claim khatam hota hai. Zomato jaisi listing app mein aap partner sheet ko acceptance evidence maan sakte ho, lekin sheet ko aap khud invent nahi karte interview ke dauran. Lesson sheet 100 kehti hai. Bas itna kaafi hai.

### 4.2 Suite ka shape

:::steps
title: Suite ka shape
subtitle: Jaise Zomato aur Suite ka shape
nodes: Many | Some | Few | Rare
captions: unit | join | path | agree
pill: ok | focus
step: 1. Many | Unit cases sabse zyada hote hain. | focus: 0
step: 2. Some | Integration beech mein hoti hai. | focus: 1
step: 3. Few | System paths kam hote hain. | focus: 2
step: 4. Rare | Acceptance release ke paas hoti hai. | focus: 3
:::

Suite ka shape baad mein test pyramid ke naam se aayega. Pyramid ka matlab hai kai tez unit checks, unse kam service checks, aur bahut kam dheeme UI checks. Abhi seedha idea yahi hai: kai tez unit checks, kuch integration checks, kuch hi system paths, aur bahut kam acceptance demos. Poori baat CI wale track mein hai. Yahan aap sirf levels ko unki cost se jod rahe ho. Agar aapke paas 200 UI cases hain aur 5 unit cases, to aapka shape ulta hai. Fail dheere aayega aur reason chhupa rahega. Lesson target koi official ratio nahi hai. Target yeh hai ki naya rule pehle unit mein jagah maange, UI mein nahi.

Aaj ka practice yeh hai ki ek price bug ko char titles mein likho, har level ka ek. Phir mark karo kaun sa title aap pehle chalaoge aur kyun. Agar aap sirf system title likh paate ho, to likho kaun si information missing hai jo unit ke liye chahiye. Yeh gap bhi jawab hai. Levels ka chapter tab complete hai jab aap ek bug ko ek level pe pin kar sako aur doosre level ko deliberately chhod sako. Chhodna skip nahi hai jab aap use report mein likh do. Agle chapter mein types aayenge, jo level se alag sawal hai: aap kis tarah ka check kar rahe ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I will name the test level before I write the case. | Pehle level ka naam, phir case.
line: A unit checks one calculation with the outside world held still. | Unit ek calculation hai, bahar ki duniya rukti hai.
line: Integration checks the contract between two parts. | Integration do parts ka contract hai.
line: A system test walks one user path. | System test ek user path chalta hai.
line: Acceptance asks whether the business rule is visible on this build. | Acceptance poochti hai rule is build pe dikha ya nahi.
line: I start with the cheapest check that can catch the bug. | Sabse sasta check pehle jo bug pakad sake.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Char levels.** Char levels ko ek sentence mein yaad rakho. Unit poochta hai: yeh function is input pe yeh number deta hai? Integration poochta hai: yeh service us table se wahi row padhta hai jo humne likhi? System poochta hai: kya user search karke restaurant khol kar price dekh sakta hai? Acceptance poochta hai: kya yeh price woh hai jisme partner ne haan ki thi? Har sawal ka data alag hota hai. Unit ko fake neighbours chahiye. System ko ek chalti hui build chahiye. Acceptance ko ek likha hua rule chahiye. Aap in sawalon ko ek hi case mein thons doge to expected result dhundla ho jayega.
- **2. Unit aur integration.** Unit test ka maksad ek rule ko itna chhota rakhna hai ki fail ka reason ek line mein aa jaye. Price function ko restaurant ka naam, network, ya aaj ki date nahi chahiye. Use price aur qty do, result lo. Happy path 25 aur 4 pe 100 hai. Alag case qty zero pe 0 hai, agar rule yahi hai. Negative qty pe aap expect karte ho ki function error de, result ke roop mein koi bada number nahi. Yeh cases baad ke framework chapter mein loop banenge. Abhi aap unhe table mein likho. Unit isliye tez hota hai kyunki bahar ki duniya change nahi karti.
- **3. System aur acceptance.** System test user ki aankh se chalta hai. Lesson path: search box mein 'Lesson Kitchen' likho, card kholo, price 100 dekho. Aap API ko alag se is path mein prove nahi kar rahe. Aap yeh dekh rahe ho ki saare parts jud kar user ko wahi dikhate hain. Isliye system test kam hote hain. Har ek mein wait, data, aur UI judte hain. Ek path mein ek goal rakho. Search aur payment ko ek case mein mat jodo. Fail hone pe aapko pata hona chahiye ki search toota ya price galat thi. Chhota path clear bug deta hai.
- **4. Level choose karo.** Level choose karne ka rule: sabse sasta check jo is bug ko pakad sake. Price math unit hai. Column name integration hai. Screen cache system hai. Partner sheet acceptance hai. Aap hamesha unit se shuru karte ho jab rule function mein hai. Agar unit pass hai aur user phir bhi galat price dekhe, to aap bahar badhte ho. Ulta order mehnga hai: pehle poora UI chalana, phir pata chalna ki multiply hi galat tha. Fresher ko yeh discipline interview mein batani chahiye. Sasta pehle, mehnga tab jab sasta andha ho.

## Practice Questions

1. Char test levels ke naam kya hain?

:::answer
**Jawab:** Unit, integration, system, aur acceptance. Har ek alag size ka hissa check karta hai.

1. Unit ek function ya calculation hai.
2. Integration do parts ka contract hai.
3. System user ka poora path hai.
4. Acceptance business rule pe haan hai.

**Edges:** Class ka size level nahi hota. IO shamil ho to unit nahi raha.
:::

2. Price galat ho to aap pehle kaun sa level chalaoge?

:::answer
**Jawab:** Agar rule multiply hai to pehle unit. Unit pass ho to integration, phir system.

1. 25 times 4 expected 100 likho.
2. Unit pass ho to stale row socho.
3. Screen cache ko system level pe rakho.
4. Partner sheet ko acceptance pe rakho.

**Edges:** Evidence jahan khatam ho wahi claim khatam karo.
:::

3. Integration aur system mein farq kya hai?

:::answer
**Jawab:** Integration do parts ka contract hai. System user ki aankh se poora path hai.

1. Integration mein browser zaroori nahi.
2. System mein ek user goal hota hai.
3. Integration ka expected result ek field ho sakta hai.
4. System path ko chhota rakho.

**Edges:** Teesra part jodne se integration ka fail dhundla hota hai.
:::

4. Acceptance automation ka dusra naam kyun nahi hai?

:::answer
**Jawab:** Acceptance ek faisla hai ki business rule is build pe dikha. Automation ek tarika hai case ko dobara chalane ka.

1. Acceptance business language mein hoti hai.
2. Demo path dikhata hai, slides nahi.
3. Haan ya gap likha jata hai.
4. Lower levels defect ko locate karte hain.

**Edges:** System suite pass hone ke baad bhi acceptance alag sawal hai.
:::

5. Shared row integration test mein kya bigadti hai?

:::answer
**Jawab:** Do tests ek hi id pe likhen to result hilta hai. Har test apna row laye aur le jaye.

1. Known row insert karo.
2. Service se wahi price expect karo.
3. Test ke baad row delete karo.
4. Doosre test ki id alag rakho.

**Edges:** Agar cleanup na ho to agla test stale data pe fail ho sakta hai.
:::

6. Suite mein cases ki lambai kaise sochoge?

:::answer
**Jawab:** Unit sabse zyada, integration beech mein, system kam, acceptance bahut kam. Yeh lesson shape hai, official ratio nahi.

1. Naya rule pehle unit maangta hai.
2. UI tab jab path user ki aankh maange.
3. 200 UI aur 5 unit ulta shape hai.
4. Pyramid ka naam baad mein aayega.

**Edges:** Koi company dashboard yahan claim nahi hai.
:::

## Assignment

Ek lesson price bug likho: sheet 100 kehti hai, screen 90 dikhati hai. Char titles likho, har test level ka ek. Har title ke saath ek line likho ki aap us level pe kya expect karte ho. Mark karo kaun sa level pehle chalega aur kyun. Jis level ko aap nahi chala sakte, uska missing evidence likho. Private company numbers mat use karna.

## Q&A

:::qa
Unit test aur integration test ka farq kya hai?
---
Unit ek calculation ko akela check karta hai. Input aur output kaafi hain. Database, network, aur aaj ki date usme nahi aate. Fail ka reason ek line mein aata hai.

Integration do parts ke contract ko check karta hai. Lesson mein menu service aur table saath aate hain. Unit pass reh sakta hai jab column ka naam badal jaye. Integration woh miss pakadta hai kyunki woh real boundary cross karta hai.
:::

:::qa
System test ko chhota kyun rakhte hain?
---
System test user path chalta hai, isliye wait, data, aur screen judte hain. Yeh dheela aur mehnga hota hai. Har naya rule yahan likhoge to suite maintain karna mushkil ho jayega.

Ek path mein ek goal rakho. Search aur payment alag cases hain. Data stable rakho, shared edit mat karo. Saste checks unit aur integration pe pehle likho. System ko wohi path do jo neeche nahi dikhta.
:::

:::qa
Acceptance testing ka output kya hota hai?
---
Output ek faisla hai: rule is build pe dikha, ya ek gap hai. Gap bug ya open question ban sakta hai. Yeh unit suite ka green color nahi hai.

Aap sheet aur screen ka number likhte ho, build id likhte ho, aur owner ki haan ya naa likhte ho. Layer ka guess tab likhte ho jab lower level ka evidence ho. Bina evidence ke sirf observation likho.
:::

:::qa
Agar code aapke paas nahi hai to level kaise choose karoge?
---
Aap system se shuru karte ho kyunki wahi aap chala sakte ho. Report mein likhte ho ki unit aur integration aapne nahi chalaye. Claim evidence pe rukta hai.

Aap screen aur agreed sheet ko compare karte ho. Phir developer se poochte ho ki multiply aur row kaun si build pe hai. Aap system fail ko unit fail nahi kehte. Honesty level ka hissa hai.
:::

:::qa
Qty zero aur negative qty unit mein kyun alag hain?
---
Dono ka expected result alag hai. Zero pe total 0 ho sakta hai agar rule yahi hai. Negative pe error aana chahiye, koi bada total nahi.

Ek case mein dono rakhoge to fail yeh nahi batayega kaun sa rule toda. Alag rows se expected result saaf rehta hai. Baad mein yahi rows data-driven loop ban sakti hain.
:::

:::qa
Test level aur test type ek hi cheez hai?
---
Nahi. Level size batata hai: kitna bada hissa. Type tarah batata hai: functional, smoke, sanity, regression, jaise. Dono labels ek case pe lag sakte hain.

Example: system level ka smoke, ya unit level ka regression. Agle chapter types kholtega. Interview mein dono shabdon ko alag rakho taaki scope aur purpose mix na hon.
:::

