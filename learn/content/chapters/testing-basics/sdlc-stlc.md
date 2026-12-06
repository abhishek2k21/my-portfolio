---
title: "SDLC and STLC"
slug: sdlc-stlc
section: testing-basics
code: none
description: "SDLC product banata hai aur STLC use check karta hai. Fresher SDET ko phases, entry, aur exit ek line mein aane chahiye."
tags: [sdlc, stlc, testing]
---

## Introduction

STLC ka matlab Software Testing Life Cycle hota hai. Yeh testing ka woh cycle hai jo build ke saath chalta hai: requirement analysis, test planning, test case design, environment setup, execution, aur closure. SDLC Software Development Life Cycle hai, jisme requirement, design, build, test, release, aur maintain aate hain. Dono cycle ek dusre ke against nahi hain. Testing tab shuru hoti hai jab requirement likhi ja rahi hoti hai, code ke baad ka gift nahi hoti. Is chapter mein aap ek order flow ko lesson ki tarah padhoge, jaise ek food app mein cart se payment tak ka raasta.

Ek fresher SDET ko yeh sawal roz milta hai: testing kab shuru hoti hai? Sahi jawab yeh hai ki analysis pehle din se hota hai. Aap requirement mein vague line dhoondhte ho, risk ka naam rakhte ho, aur entry criteria likhte ho. Entry ka matlab hai ab test shuru karna allowed hai. Exit ka matlab hai ab is round ko rokna allowed hai. Bina in dono ke team kabhi green build ko release samajh leti hai, chahe checkout ka ek rule check hi na hua ho. Swiggy jaisa system is idea ko roz use kar sakta hai, par yahan koi private metric nahi hai.

## 1. Do cycles

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Do cycles
subtitle: Jaise Swiggy ek order ka plan dikhaye dikhaye
nodes: Ask | Design | Build | Ship
captions: need | shape | code | live
pill: ok | focus
step: 1. Ask | Requirement mein user ka kaam likha hota hai. | focus: 0
step: 2. Design | Design batati hai data kahan rukega. | focus: 1
step: 3. Build | Build us design ko code mein laata hai. | focus: 2
step: 4. Ship | Release tab hota hai jab exit criteria milte hain. | focus: 3
:::

### 1.1 SDLC kya cover karta hai

:::steps
title: SDLC kya cover karta hai
subtitle: Jaise Swiggy aur SDLC kya cover karta hai
nodes: Ask | Design | Build | Ship
captions: need | shape | code | live
pill: ok | focus
step: 1. Ask | Requirement mein user ka kaam likha hota hai. | focus: 0
step: 2. Design | Design batati hai data kahan rukega. | focus: 1
step: 3. Build | Build us design ko code mein laata hai. | focus: 2
step: 4. Ship | Release tab hota hai jab exit criteria milte hain. | focus: 3
:::

SDLC ka kaam product ko ek sochi hui need se lekar users tak pahunchana hota hai. Pehle koi likhta hai ki cart mein item add hona chahiye, price dikhna chahiye, aur payment ke baad order id milni chahiye. Phir design batati hai screen, API, aur database ka role. Build us design ko code, review, aur merge mein todta hai. Release ke baad maintain ka phase bugs aur chhote changes ko sambhalta hai. Aapko har phase ka owner yaad rakhna chahiye, kyunki bug report mein aap phase ka naam likhoge. Yeh Swiggy ka internal chart nahi hai. Yeh lesson ka map hai jisse aap interview mein cycle ko order se bola sakte ho.

Fresher aksar SDLC ko sirf coding samajh leta hai. Coding build ka hissa hai, poora cycle nahi. Agar aap design ko skip karke seedha automation likhoge, to aap galat screen ka locator bana doge aur baad mein poora suite todna padega. Isliye pehle yeh poochho: requirement stable hai ya abhi badal rahi hai? Agar sentences mein 'and' bahut zyada ho, to shayad do needs ek line mein chipki hain. Unhe alag karo, phir test socho. Hum yahan tools ko baad ke tracks mein rakhenge. Is chapter ka maqsad yeh hai ki aap cycle ka naam aur uska kaam alag alag bol sako, bina kisi jar ke.

### 1.2 STLC kya cover karta hai

:::steps
title: STLC kya cover karta hai
subtitle: Jaise Swiggy aur STLC kya cover karta hai
nodes: Analyze | Plan | Design | Close
captions: rules | scope | cases | report
pill: ok | focus
step: 1. Analyze | Analysis testable points nikalta hai. | focus: 0
step: 2. Plan | Plan scope, risk, entry, aur exit likhta hai. | focus: 1
step: 3. Design | Design cases aur data ko ek saath rakhta hai. | focus: 2
step: 4. Close | Closure batata hai kya pass hua aur kya bacha. | focus: 3
:::

STLC ko pehli baar padhte waqt is line ko yaad rakho: yeh development ka duplicate nahi hai. Yeh checks ka life cycle hai. Analysis mein aap requirement ko testable statements mein todte ho. Planning mein aap likhte ho kya is round mein hai aur kya nahi hai. Design mein steps, data, aur expected result aate hain. Environment setup mein aap wahi build, browser, aur accounts taiyar karte ho jinpe run hoga. Execution mein aap cases chalate ho aur result likhte ho. Closure mein aap report dete ho: pass, fail, blocked, aur open risks. Bina closure ke agla release purani baat bhool jaata hai.

Interview mein agar koi pooche STLC ke phases, to aap unhe ek story se jodo. Socho ek coupon code sirf naye user pe kaam kare. Analysis poochta hai: naya user ka definition kya hai? Planning kehti hai is sprint mein sirf happy path aur ek negative case. Design woh do cases likhta hai. Setup ek fresh account banata hai. Execution dikhata hai code lagaa ya error aaya. Closure likhta hai ki purane user ka case agle sprint mein hai. Yeh story Swiggy ke andar ka data nahi hai. Yeh aapke muh ka rehearsal hai, taaki aap phases ko list ki tarah ratta na maaro.

## 2. Entry aur exit

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Entry aur exit
subtitle: Jaise Swiggy round kab shuru ho dekhe dikhaye
nodes: Build | Data | Access | Start
captions: ready | rows | login | go
pill: ok | focus
step: 1. Build | Sahi build number entry pe likha hota hai. | focus: 0
step: 2. Data | Test data taiyar hona chahiye. | focus: 1
step: 3. Access | Accounts aur roles pehle se milne chahiye. | focus: 2
step: 4. Start | Tab team execution shuru karti hai. | focus: 3
:::

### 2.1 Entry ka matlab

:::steps
title: Entry ka matlab
subtitle: Jaise Swiggy aur Entry ka matlab
nodes: Build | Data | Access | Start
captions: ready | rows | login | go
pill: ok | focus
step: 1. Build | Sahi build number entry pe likha hota hai. | focus: 0
step: 2. Data | Test data taiyar hona chahiye. | focus: 1
step: 3. Access | Accounts aur roles pehle se milne chahiye. | focus: 2
step: 4. Start | Tab team execution shuru karti hai. | focus: 3
:::

Entry criteria woh conditions hain jinpe aap test round shuru karne ki permission dete ho. Typical lesson list mein yeh hota hai: build deploy ho chuki hai, smoke se pehle wala health check pass hai, test accounts ka password pata hai, aur requirement version number likha hai. Agar inme se ek bhi missing hai, to aap execution ko blocked likhte ho, fail nahi. Fail ka matlab product ne rule toda. Blocked ka matlab aap check kar hi nahi paye. Yeh farq bug lifecycle mein kaam aayega. Fresher aksar blocked ko fail bol deta hai aur developer ko galat signal chala jaata hai.

Entry ko ek checklist banao jise aap do minute mein padh sako. Lambi essay entry nahi hoti. Har line haan ya naa mein jawab deti hai. Build id likhi hai? Demo user login karta hai? Payment stub lesson mode mein hai? Agar teen mein se ek naa hai, to aap standup mein wahi ek line bolte ho. Aap yeh nahi kehte ki testing ho nahi rahi. Aap kehte ho execution is build pe blocked hai kyunki demo user ka login fail ho raha hai. Us sentence mein owner bhi chhupa hota hai: jisko login theek karna hai. Clear entry se aapka din shuru hota hai, tool se nahi.

### 2.2 Exit ka matlab

:::steps
title: Exit ka matlab
subtitle: Jaise Swiggy aur Exit ka matlab
nodes: Pass | Fail | Risk | Stop
captions: green | open | named | decision
pill: ok | focus
step: 1. Pass | Pass count exit ki ek line hoti hai. | focus: 0
step: 2. Fail | Open fails ko chhupaya nahi jaata. | focus: 1
step: 3. Risk | Jo cover nahi hua woh risk ke naam se likha hota hai. | focus: 2
step: 4. Stop | Tab hi round band hota hai. | focus: 3
:::

Exit criteria batate hain ki is testing round ko band karna allowed hai. Lesson example: saare planned cases run ho chuke hain, koi severity-high bug open nahi hai, aur jo cases blocked the unka reason likha hai. Exit yeh promise nahi karta ki product mein zero bugs hain. Exit yeh kehta hai ki is scope ke andar aapne woh checks kar liye jinpe team ne haan ki thi. Agar ek high bug open hai, to exit fail hai aur release decision alag se logon ko karni hai. Aap apne report mein opinion ko fact se alag rakhte ho. Fact yeh hai ki kaun sa case red hai.

Aapka pehla exit draft chhota hoga aur yeh theek hai. Teen lines kaafi hain: scope complete, open defects ki list, aur known gaps. Known gap woh jagah hai jahan aapne jaan boojh kar test nahi kiya, jaise ek rare city ya ek slow network. Use gap ko chhupana baad mein mushkil banata hai, kyunki log sochte hain aapne cover kar liya. Interviewer poochhe to bolo: exit ek decision record hai, victory speech nahi. Main likhta hoon kya chal gaya, kya nahi chala, aur kya maine is round mein haath hi nahi lagaya. Us teesri line se trust badhta hai.

## 3. Design se report

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Design se report
subtitle: Jaise Swiggy cases ka report dikhaye dikhaye
nodes: Title | Data | Steps | Expect
captions: name | input | how | pass
pill: ok | focus
step: 1. Title | Title behaviour bolta hai, method ka naam nahi. | focus: 0
step: 2. Data | Data alag column mein hota hai. | focus: 1
step: 3. Steps | Steps utne hi hote hain jitne ek banda follow kar sake. | focus: 2
step: 4. Expect | Expected result pass ko define karta hai. | focus: 3
:::

### 3.1 Cases aur data

:::steps
title: Cases aur data
subtitle: Jaise Swiggy aur Cases aur data
nodes: Title | Data | Steps | Expect
captions: name | input | how | pass
pill: ok | focus
step: 1. Title | Title behaviour bolta hai, method ka naam nahi. | focus: 0
step: 2. Data | Data alag column mein hota hai. | focus: 1
step: 3. Steps | Steps utne hi hote hain jitne ek banda follow kar sake. | focus: 2
step: 4. Expect | Expected result pass ko define karta hai. | focus: 3
:::

Test design woh phase hai jahan aap soch ko likhit case mein badalte ho. Ek case mein chaar cheezein hoti hain: title, preconditions, steps, aur expected result. Data ko steps ke andar chhupa mat dena. Agar amount 100 hai to use data ki tarah likho, taaki kal koi 101 try kar sake bina step ko dobara likhe. Title mein 'verify login' se behtar hai 'new user sees home after valid demo password'. Doosra title fail hone pe bhi meaning rakhta hai. Design ke time aap environment ko assume karte ho, lekin assumption ko precondition mein likh dete ho, jaise 'demo user exists'.

Data design alag skill hai. Boundary allowed range ka edge hota hai, aur equivalence class un inputs ka set hota hai jinhe rule ek jaisa treat kare. Dono ke chapters baad mein aayenge. Abhi itna kaafi hai ki aap valid data aur invalid data ko alag rows mein rakho. Ek row mein dono mat milao, kyunki fail hone pe pata nahi chalega kaun si value ne toda. Lesson cart mein item id, qty, aur coupon ko teen fields samjho. Har field ka ek valid sample aur ek invalid sample likho. Yeh samples company ke production secrets nahi hain. Yeh aapke notebook ke rows hain. Jab aap baad mein automation likhoge, yahi rows data file ban jayengi. Abhi unhe saaf Hindi-English mix mein samajh lo aur English title rakho.

### 3.2 Run aur closure

:::steps
title: Run aur closure
subtitle: Jaise Swiggy aur Run aur closure
nodes: Run | Log | Bug | Report
captions: do | write | link | share
pill: ok | focus
step: 1. Run | Case ko usi build pe chalao jo entry mein hai. | focus: 0
step: 2. Log | Actual result ko expected ke bagal mein likho. | focus: 1
step: 3. Bug | Fail pe bug id jod do. | focus: 2
step: 4. Report | Closure mein counts aur risks ek saath aate hain. | focus: 3
:::

Execution ke time aap case ko waisa chalate ho jaisa likha hai, beech mein naya step add karke usi case ko pass nahi karte. Agar naya step zaroori hai, to case ko update karo aur dubara chalao. Actual result ko 'worked' mat likho. Likho kya dikha: home screen, error text, ya blank page. Pass tab hai jab actual expected se match kare. Fail tab hai jab match na kare aur product rule ke against ho. Blocked tab hai jab aap tak pahunch hi na sako. Yeh teen words aapke roz ke notes hain. Inhe mix karoge to metrics jhoothe ho jayenge, chahe tool koi bhi ho.

Closure report ek page ka hota hai. Upar build id, scope ki ek line, aur counts: pass, fail, blocked. Neeche open bugs ki id aur known gaps. Aap opinion ko end mein ek line mein rakh sakte ho, jaise 'checkout happy path is stable on this lesson build'. Us line ko fact mat banao agar aapne sirf paanch cases chalaye. Reader ko pata hona chahiye ki stability kis scope ke andar hai. Fresher report mein screenshot ka naam bhi likh sakta hai, lekin screenshot expected result ki jagah nahi leta. Pehle text, phir picture. Is habit se aapka STLC close hota hai aur agla chapter levels pe jaata hai.

## 4. Pehla hafta

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Pehla hafta
subtitle: Jaise Swiggy day one sawal dikhaye dikhaye
nodes: Scope | Build | Data | Owner
captions: in | id | rows | who
pill: ok | focus
step: 1. Scope | Pooche is sprint mein kya test mein hai. | focus: 0
step: 2. Build | Build id aur environment ka naam lo. | focus: 1
step: 3. Data | Demo accounts kahan likhe hain yeh jaano. | focus: 2
step: 4. Owner | Bug ka pehla reader kaun hai yeh confirm karo. | focus: 3
:::

### 4.1 Roz ke sawal

:::steps
title: Roz ke sawal
subtitle: Jaise Swiggy aur Roz ke sawal
nodes: Scope | Build | Data | Owner
captions: in | id | rows | who
pill: ok | focus
step: 1. Scope | Pooche is sprint mein kya test mein hai. | focus: 0
step: 2. Build | Build id aur environment ka naam lo. | focus: 1
step: 3. Data | Demo accounts kahan likhe hain yeh jaano. | focus: 2
step: 4. Owner | Bug ka pehla reader kaun hai yeh confirm karo. | focus: 3
:::

Pehle hafte mein aap hero suite nahi likhte. Aap sawal likhte ho. Scope kya hai? Kaun si requirement version test ho rahi hai? Build kahan deploy hoti hai? Demo user ka password kis shared note mein hai, aur kya woh note secret manager ki jagah galat jagah to nahi? Aap password ko apne chapter ya chat mein paste nahi karte. Aap sirf yeh kehte ho ki access missing hai. Owner ka naam lo: kaun requirement clear karega, kaun bug fix karega, kaun release haan bolega. Yeh char naam aapke STLC ko zinda rakhte hain. Bina naam ke aapka plan ek akela document reh jaata hai.

Standup mein aapki line chhoti honi chahiye. 'Aaj main checkout ke do cases likhunga aur ek vague requirement pe sawal puchhunga.' Yeh line STLC ke design aur analysis ko ek din mein dikhati hai. Aap yeh nahi kehte ki main poora product test kar raha hoon. Poora product ek din ka scope nahi hota. Agar koi aapse automation tool pooche, to bolo pehle cases, phir tool. Is track mein Selenium aur Playwright baad mein aayenge, aur woh is machine pe jars ki tarah nahi chalenge. Aaj aapko cycle bolni aani chahiye. Kal aap usi cycle ke andar levels choose karoge.

### 4.2 Jo skip nahi hota

:::steps
title: Jo skip nahi hota
subtitle: Jaise Swiggy aur Jo skip nahi hota
nodes: Risk | Expect | Build | Gap
captions: name | pass | id | honest
pill: ok | focus
step: 1. Risk | Risk ka ek concrete naam hota hai. | focus: 0
step: 2. Expect | Expected result har case mein hota hai. | focus: 1
step: 3. Build | Har run ek build id ke saath hota hai. | focus: 2
step: 4. Gap | Jo nahi dekha woh gap ke roop mein likha hota hai. | focus: 3
:::

Chaar cheezein aap skip nahi karte, chahe time kam ho. Pehli, risk ka naam: 'payment timeout pe order id missing' jaisi line, sirf 'payment risky' nahi. Doosri, expected result, kyunki bina uske pass ka matlab nahi banta. Teesri, build id, kyunki kal wahi case doosri build pe alag behave kar sakta hai. Chauthi, known gap, taaki coverage ka claim sach rahe. In char ko aap notebook mein ek table bana sakte ho. Tool baad mein aayega. Agar aap in char ko roz likhte ho, to aapka STLC paper pe bhi sahi hai aur baad ki automation usi table se janam legi.

Is chapter ka assignment wahi table hai. Aap ek chhoti story loge, phases ke naam likhoge, entry aur exit ki teen teen lines likhoge, aur ek case mein expected result rakhenge. Aap kisi company ka internal document copy nahi karoge. Aap apna lesson order banaoge: item add, price check, pay, order id. Har step pe aap yeh poochoge ki fail kaise dikhega. Agar aap fail ko describe nahi kar sakte, to aapka expected result abhi adhoora hai. Us adhoore pan ko likhna bhi progress hai. STLC mein sachchai counts se pehle aati hai. Counts tab useful hote hain jab words saaf hon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I will read the requirement before I write a test. | Pehle requirement, phir test. Yeh order hai.
line: STLC means the testing life cycle, from analysis to closure. | STLC analysis se closure tak ka cycle hai.
line: Entry criteria tell us we may start this round. | Entry ka matlab hai round shuru ho sakta hai.
line: Exit criteria tell us we may stop this round. | Exit ka matlab hai round ruk sakta hai.
line: I will name the risk in one concrete line. | Risk ko ek seedhi line mein bolo.
line: A test without an expected result is incomplete. | Bina expected result ke test adhoora hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do cycles.** SDLC ka kaam product ko ek sochi hui need se lekar users tak pahunchana hota hai. Pehle koi likhta hai ki cart mein item add hona chahiye, price dikhna chahiye, aur payment ke baad order id milni chahiye. Phir design batati hai screen, API, aur database ka role. Build us design ko code, review, aur merge mein todta hai. Release ke baad maintain ka phase bugs aur chhote changes ko sambhalta hai. Aapko har phase ka owner yaad rakhna chahiye, kyunki bug report mein aap phase ka naam likhoge. Yeh Swiggy ka internal chart nahi hai. Yeh lesson ka map hai jisse aap interview mein cycle ko order se bola sakte ho.
- **2. Entry aur exit.** Entry criteria woh conditions hain jinpe aap test round shuru karne ki permission dete ho. Typical lesson list mein yeh hota hai: build deploy ho chuki hai, smoke se pehle wala health check pass hai, test accounts ka password pata hai, aur requirement version number likha hai. Agar inme se ek bhi missing hai, to aap execution ko blocked likhte ho, fail nahi. Fail ka matlab product ne rule toda. Blocked ka matlab aap check kar hi nahi paye. Yeh farq bug lifecycle mein kaam aayega. Fresher aksar blocked ko fail bol deta hai aur developer ko galat signal chala jaata hai.
- **3. Design se report.** Test design woh phase hai jahan aap soch ko likhit case mein badalte ho. Ek case mein chaar cheezein hoti hain: title, preconditions, steps, aur expected result. Data ko steps ke andar chhupa mat dena. Agar amount 100 hai to use data ki tarah likho, taaki kal koi 101 try kar sake bina step ko dobara likhe. Title mein 'verify login' se behtar hai 'new user sees home after valid demo password'. Doosra title fail hone pe bhi meaning rakhta hai. Design ke time aap environment ko assume karte ho, lekin assumption ko precondition mein likh dete ho, jaise 'demo user exists'.
- **4. Pehla hafta.** Pehle hafte mein aap hero suite nahi likhte. Aap sawal likhte ho. Scope kya hai? Kaun si requirement version test ho rahi hai? Build kahan deploy hoti hai? Demo user ka password kis shared note mein hai, aur kya woh note secret manager ki jagah galat jagah to nahi? Aap password ko apne chapter ya chat mein paste nahi karte. Aap sirf yeh kehte ho ki access missing hai. Owner ka naam lo: kaun requirement clear karega, kaun bug fix karega, kaun release haan bolega. Yeh char naam aapke STLC ko zinda rakhte hain. Bina naam ke aapka plan ek akela document reh jaata hai.

## Practice Questions

1. STLC ka matlab kya hai aur phases kaun se hain?

:::answer
**Jawab:** STLC Software Testing Life Cycle hai: analysis, planning, design, environment setup, execution, aur closure.

1. Analysis requirement ko testable points mein todta hai.
2. Planning scope, risk, entry, aur exit likhta hai.
3. Design cases, data, aur expected result rakhta hai.
4. Execution run karta hai aur closure report likhta hai.

**Edges:** Agar requirement badle to analysis us badle hue hisse pe dubara hota hai.
:::

2. SDLC aur STLC mein farq kaise samjhaoge?

:::answer
**Jawab:** SDLC product banane ka cycle hai. STLC us product ko check karne ka cycle hai. Dono saath chalte hain.

1. SDLC mein requirement, design, build, release, maintain aate hain.
2. STLC mein analysis se lekar closure tak checks hote hain.
3. Test phase SDLC ke andar ek hissa hai, poora STLC nahi.
4. Dono ka exit alag document ho sakta hai, same meeting mein.

**Edges:** Agar koi sirf coding ko SDLC bole, to aap design aur release ko wapas line mein lao.
:::

3. Entry aur exit criteria ka ek example do.

:::answer
**Jawab:** Entry: build deploy hai aur demo user login karta hai. Exit: planned cases run ho chuke aur high bug open nahi hai.

1. Entry ko haan ya naa lines mein likho.
2. Missing login ko blocked bolo, fail nahi.
3. Exit mein open bugs ki id likho.
4. Known gap ko alag line mein rakho.

**Edges:** Agar smoke health check fail ho to execution start mat karo.
:::

4. Blocked aur fail mein kya farq hai?

:::answer
**Jawab:** Fail ka matlab product ne expected result toda. Blocked ka matlab aap check tak pahunch na sake.

1. Actual result ko likho, sirf color mat lagao.
2. Blocked pe environment ya access ka reason likho.
3. Fail pe expected aur actual dono rakho.
4. Dono ko alag count karo.

**Edges:** Agar data hi nahi bana to woh blocked hai, product defect nahi.
:::

5. Ek acchi test case title kaisi hoti hai?

:::answer
**Jawab:** Title behaviour bolti hai, jaise new user sees home after a valid demo password.

1. Method ka private naam title mein mat rakho.
2. User aur result dono dikhne chahiye.
3. Data ko title ke bahar rakho agar woh change hoga.
4. Fail hone pe bhi title samajh aana chahiye.

**Edges:** Sirf 'test1' ya 'verify login' title kamzor hota hai.
:::

6. Closure report mein kaun si teen cheezein honi chahiye?

:::answer
**Jawab:** Build id aur scope, pass fail blocked counts, aur open bugs ke saath known gaps.

1. Scope ek line mein likho.
2. Counts ko teen alag numbers rakho.
3. Open bug ids ko list karo.
4. Opinion ko fact se alag rakho.

**Edges:** Agar aapne paanch cases chalaye to poore product ko stable mat kaho.
:::

## Assignment

Ek lesson order likho: item add, price check, pay, order id. STLC ke chhe phases ke saamne ek ek line likho. Entry ki teen haan-naa lines aur exit ki teen lines likho. Ek case banao jisme title, teen steps, data, aur expected result ho. Known gap ki ek line likho jise aapne jaan boojh kar is round mein nahi chhua. Kisi company ka private number mat bharna.

## Q&A

:::qa
Testing kab shuru honi chahiye?
---
Testing analysis se shuru hoti hai, jab requirement likhi ja rahi hoti hai. Aap vague lines aur risks ko usi din note karte ho. Code complete ka wait karna STLC ko ek chhote phase mein sikoḍ deta hai.

Build ke baad execution hota hai, lekin execution poora testing nahi hai. Interview mein bolo: main pehle testable points nikalta hoon, phir entry likhta hoon, phir cases. Is order se bugs saste padte hain kyunki galat requirement jaldi pakdi jaati hai.
:::

:::qa
Entry criteria kyun likhte hain?
---
Entry criteria batati hain ki round shuru karna allowed hai. Build id, demo login, aur data ready hone jaise haan-naa points hote hain. Bina entry ke log adhoori jagah pe cases chala kar product ko dosh denge.

Agar login hi nahi ho raha to result blocked hai. Aap developer ko product bug ka signal nahi bhejte. Aap owner ko setup ki line bhejte ho. Yeh farq trust rakhta hai aur retest ko saaf rakhta hai.
:::

:::qa
Exit criteria kya promise karte hain?
---
Exit yeh promise karta hai ki is scope ke planned checks ho chuke hain aur open risks likhe hain. Yeh zero-bug promise nahi hai. High bug open ho to exit miss ho sakta hai aur release decision alag log lete hain.

Report mein pass, fail, blocked, aur known gaps hote hain. Opinion ko alag line mein rakho. Agar scope paanch cases ka hai to stability ka waada usi scope tak rakho. Reader ko scope dikhna chahiye.
:::

:::qa
Aap requirement analysis mein kya karte ho?
---
Aap requirement ko testable statements mein todte ho. Har statement pe aap poochte ho input kya hai aur pass ka result kya hai. Vague words jaise fast, user friendly, ya properly ko aap concrete banane ki koshish karte ho.

Agar sentence mein do jobs chipki hon to unhe alag karte ho. Aap sawal likhte ho jinka jawab bina developer ke guess ke nahi milta. Analysis ka output ek sawal list aur testable points hote hain, code nahi.
:::

:::qa
Fresher pehle hafte mein kaun si galti karta hai?
---
Woh poore product ko ek din mein test karne ka waada kar deta hai, ya seedha tool khol leta hai. Scope ek chhoti story honi chahiye. Tool cases ke baad aata hai. Bina expected result ke green run sirf demo hota hai.

Doosri galti blocked ko fail bolna hai. Setup ki problem product defect nahi hoti. Aap reason likho, build id likho, aur known gap chhupao mat. Yeh teen habits pehle hafte mein kaafi hain.
:::

:::qa
Closure ke bina kya nuksan hota hai?
---
Agla release purani baatein bhool jaata hai. Log sochte hain jo pichhli baar cover hua woh is baar bhi cover hai, chahe aapne likha hi na ho. Open bugs chat mein gum ho jaate hain.

Closure ek page ka record hota hai: build, counts, bugs, gaps. Isse retest ka scope banta hai aur interview mein aap ek round ko shuru se end tak suna sakte ho. Record na ho to aap yaad pe depend karte ho, aur yaad release ka tool nahi hai.
:::

