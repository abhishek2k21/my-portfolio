---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
code: none
description: "Scripted cases aur exploratory session dono manual hain. Session ka time box aur notes likhe jaate hain."
tags: [manual, exploratory, session]
---

## Introduction

Manual testing ka matlab hai aap khud steps chalate ho aur actual result apni aankh se likhte ho. Do tarike hain. Scripted case pehle se likha hota hai: steps, data, expected. Exploratory session ek time box hota hai jisme aap ek mission le kar product seekhte ho aur notes likhte ho. Dono manual hain. Exploratory ka matlab random clicking nahi hai. Mission hota hai, jaise 'find how a failed lesson payment looks'. Yeh Razorpay ki asli payment flow ki copy nahi hai. Yeh classroom checkout hai jisme amount 100 aur demo card ka naam likha hai, real card number nahi.

Automation baad mein aayegi. Pehle aapko pata hona chahiye ki aap kya expect karte ho. Manual run woh jagah hai jahan expected result sach mein dikhta hai ya nahi. Agar aap expected likhe bina automate karoge to aap galat script ko roz chalaoge. Is chapter mein aap ek scripted case aur ek 25 minute session likhoge. 25 minute classroom assumption hai, kisi company ka SLA nahi. Razorpay jaisi payment product pe tester yahi faisla roz karta hoga: kaun sa risk scripted hai aur kaun sa session maangta hai. Aap unka internal split claim nahi karte.

## 1. Do tarike

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Do tarike
subtitle: Jaise Razorpay script aur session dikhaye
nodes: Ready | Run | Match | Log
captions: written | do | expect | result
pill: ok | focus
step: 1. Ready | Steps pehle se likhe hote hain. | focus: 0
step: 2. Run | Aap unhe waisa chalate ho. | focus: 1
step: 3. Match | Actual expected se milta hai ya nahi. | focus: 2
step: 4. Log | Result pass, fail, ya blocked hai. | focus: 3
:::

### 1.1 Scripted case

:::steps
title: Scripted case
subtitle: Jaise Razorpay aur Scripted case
nodes: Ready | Run | Match | Log
captions: written | do | expect | result
pill: ok | focus
step: 1. Ready | Steps pehle se likhe hote hain. | focus: 0
step: 2. Run | Aap unhe waisa chalate ho. | focus: 1
step: 3. Match | Actual expected se milta hai ya nahi. | focus: 2
step: 4. Log | Result pass, fail, ya blocked hai. | focus: 3
:::

Scripted manual testing regression aur sanity ke liye seedha hai. Case pehle se hai. Aap usse padh kar chalate ho. Lesson case: amount 100, demo card name 'lesson-visa', expected status 'paid', order id not empty. Aap beech mein naya step jod kar pass nahi karte. Agar naya step zaroori lage to case update karo aur dubara chalao. Actual result mein screen ka text likho, sirf green dot nahi. Razorpay jaisa checkout kai states rakhta hoga. Aap classroom mein paid aur failed rakho. Real card, CVV, ya OTP is page pe nahi aayega.

Scripted case tab weak hota hai jab expected 'payment works' ho. Works ka matlab har reader ke liye alag hai. Paid status aur order id concrete hain. Fail tab hai jab status failed ho ya id khali ho. Blocked tab hai jab demo card configure hi na ho. Teen results alag hain. Aap unhe ek column mein mix nahi karte. Manual hone se yeh farq nahi mit-ta. Automation bhi yahi teen results maangegi. Aaj aap unhe haath se likhna seekhte ho taaki kal script ke assertion ka text yahi ho.

### 1.2 Exploratory mission

:::steps
title: Exploratory mission
subtitle: Jaise Razorpay aur Exploratory mission
nodes: Mission | Time | Charter | Notes
captions: why | box | focus | write
pill: ok | focus
step: 1. Mission | Ek sawal session ka centre hota hai. | focus: 0
step: 2. Time | 25 minute ka box hota hai. | focus: 1
step: 3. Charter | Aap kahan dekhenge woh likha hota hai. | focus: 2
step: 4. Notes | Jo dekha woh session ke andar likha jata hai. | focus: 3
:::

Exploratory session ka charter likho: mission, time box, aur kahan nahi jana. Lesson charter: in 25 minutes, learn how a failed payment looks when the lesson amount is 100 and the demo card is named lesson-fail. Do not open live cards. Do not change the merchant settings. Time box isliye hai taaki aap poora product ghoomte na raho. 25 minute ke baad aap rukte ho, chahe curiosity bachi ho. Bachi hui curiosity agla charter hai, isi session ka extra time nahi. Razorpay jaisi product pe yeh sessions hote honge. Aapka 25 minute classroom assumption hai.

Session ke dauran aap notes ko 'clicked around' mat likho. Likho: tried amount 100 with lesson-fail, saw status failed, saw no order id, saw message 'declined' on the lesson screen. Phir ek sawal: does the cart stay filled after decline? Yeh sawal naya charter ya naya scripted case ban sakta hai. Exploratory ka output bugs ki list aur naye case ideas hain. Output yeh nahi hai ki aap thak gaye. Agar aapne kuch nahi likha to session hua hi nahi, chahe aapne mouse chalaya ho. Notes hi evidence hain.

## 2. Notes

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Notes
subtitle: Jaise Razorpay session ka record dikhaye
nodes: Setup | Try | Saw | Next
captions: build | input | actual | idea
pill: ok | focus
step: 1. Setup | Build id aur demo card ka naam. | focus: 0
step: 2. Try | Jo input diya woh exact. | focus: 1
step: 3. Saw | Jo screen ne dikhaya woh text. | focus: 2
step: 4. Next | Ek agla sawal ya bug id. | focus: 3
:::

### 2.1 Kya likhna hai

:::steps
title: Kya likhna hai
subtitle: Jaise Razorpay aur Kya likhna hai
nodes: Setup | Try | Saw | Next
captions: build | input | actual | idea
pill: ok | focus
step: 1. Setup | Build id aur demo card ka naam. | focus: 0
step: 2. Try | Jo input diya woh exact. | focus: 1
step: 3. Saw | Jo screen ne dikhaya woh text. | focus: 2
step: 4. Next | Ek agla sawal ya bug id. | focus: 3
:::

Note ka format char lines ka rakho taaki baad mein padh sako. Setup: build lesson-42, card lesson-fail. Try: amount 100, submit once. Saw: status failed, message declined, order id absent. Next: BUG-8 drafted, question about the cart. Char lines paanch minute mein likh sakte ho. Lambi kahani session ke baad yaad se mat likho. Beech mein likho. Razorpay jaisa dashboard screenshot de sakta hai. Aap text pehle likho, screenshot ka naam baad mein. Screenshot akela 'declined' shabd ko replace nahi karta agar aapne message type nahi kiya.

Bug tab kholo jab aapka expected pehle se ho ya charter ke against kuch dikhe. Charter ne kaha failed payment dikhe. Woh expected behaviour ho sakta hai, bug nahi. Bug tab hai jab decline ke baad bhi order id ban jaye, ya amount do baar katne lage. Lesson mein aap doosra case nahi chalate, sirf note karte ho ki double charge ek risk hai jo scripted case maangta hai. Exploratory ne risk dikhaya. Scripted case use pakdega. Dono ka kaam alag hai. Aap session ko 'bug hunting only' mat banao. Seekhna bhi output hai.

### 2.2 Time box

:::steps
title: Time box
subtitle: Jaise Razorpay aur Time box
nodes: Start | Mid | Stop | Debrief
captions: 0 | note | 25 | five
pill: ok | focus
step: 1. Start | Charter padh kar shuru karo. | focus: 0
step: 2. Mid | Beech mein notes likhte raho. | focus: 1
step: 3. Stop | 25 minute pe ruk jao. | focus: 2
step: 4. Debrief | Paanch minute mein next charter chuno. | focus: 3
:::

Time box ko extend karna aasaan hai aur plan ko todta hai. Aap 25 minute rakho kyunki lesson chhota hai. Asli team 60 ya 90 rakh sakti hai. Woh unka faisla hai, aapka claim nahi. Jab ghadi baje, aap naya click nahi karte. Aap debrief karte ho: kya mission ka jawab mila, kaun sa bug khula, kaun sa sawal bacha. Debrief paanch minute ka hai. Uske bina session ka next gayab ho jata hai aur aap kal wahi jagah se ghoomte ho. Razorpay jaisi complex screen pe yeh discipline zaroori hai. Classroom checkout chhota hai, phir bhi box rakho taaki aadat bane.

Agar session blocked ho, jaise demo card missing, to aap time box ko fake bugs se mat bharo. Likho blocked, owner, aur ruk jao. Bache minute se doosra mission tab shuru karo jab plan allow kare. Warna aap out of scope mein chale jaoge, jaise merchant settings. Charter ki 'do not' lines yahin kaam aati hain. Manual testing mein bhi entry criteria hain. Build na ho to session start nahi hota. Aap mouse ko busy mat dikhao. Aap blocked likho. Yeh wahi honesty hai jo smoke test mein thi.

## 3. Kab manual sahi hai

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Kab manual sahi hai
subtitle: Jaise Razorpay tool se pehle soch dikhaye
nodes: New | Learn | Write | Then
captions: screen | session | case | script
pill: ok | focus
step: 1. New | Nayi screen pehle session maangti hai. | focus: 0
step: 2. Learn | Aap expected ko dekh kar likhte ho. | focus: 1
step: 3. Write | Phir scripted case banta hai. | focus: 2
step: 4. Then | Automation us case ke baad aati hai. | focus: 3
:::

### 3.1 Pehli baar

:::steps
title: Pehli baar
subtitle: Jaise Razorpay aur Pehli baar
nodes: New | Learn | Write | Then
captions: screen | session | case | script
pill: ok | focus
step: 1. New | Nayi screen pehle session maangti hai. | focus: 0
step: 2. Learn | Aap expected ko dekh kar likhte ho. | focus: 1
step: 3. Write | Phir scripted case banta hai. | focus: 2
step: 4. Then | Automation us case ke baad aati hai. | focus: 3
:::

Pehli baar jab aap checkout dekhte ho, aapke paas sahi expected nahi hota. Session us expected ko dhundhta hai. Aap decline message ka exact text note karte ho. Agli baar wahi text scripted case ka expected hai. Teesri baar automation us text ko assert karegi. Order ulta karoge to aap kal ka galat text roz check karoge. Manual isliye pehle hai kyunki seekhna baaki hai. Jab rule stable ho jaye aur roz repeat ho, tab automation sasti padti hai. Razorpay jaisa product roz change kar sakta hai. Aap classroom mein ek hi flow ko is order se chalate ho: session, script, later tool.

Kuch checks manual hi rehte hain. Nayi copy, naya layout, ek baar ka migration. Unhe automate karna mehnga hai kyunki expected agle hafte badal jayega. Plan mein likho: this risk stays manual. Us se koi yeh nahi sochega ki aap bhool gaye. Exploratory charter us risk ka ghar hai. Scripted case tab banao jab message do sprint tak same rahe. Yeh faisla strategy hai, plan usse ek round ke liye record karta hai. Interview mein bolo: I automate stable checks and I keep a session for the part that is still moving.

### 3.2 Haath se galati

:::steps
title: Haath se galati
subtitle: Jaise Razorpay aur Haath se galati
nodes: Skip | Memory | Mix | Fix
captions: step | later | goal | note
pill: ok | focus
step: 1. Skip | Step chhod kar pass mat likho. | focus: 0
step: 2. Memory | Result baad mein yaad se mat likho. | focus: 1
step: 3. Mix | Do missions ek session mein mat milao. | focus: 2
step: 4. Fix | Char line note se wapas aao. | focus: 3
:::

Manual testing ki common galati yeh hai ki aap step skip karke phir bhi pass likh dete ho kyunki 'waise bhi chal jata'. Woh pass jhootha hai. Doosri galati session ke baad notes likhna hai, jab aap message ka exact text bhool chuke ho. Teesri galati do missions ko ek box mein daalna hai: failed payment aur refund dono. Time khatam hote hi dono adhoore hote hain. Ek mission, ek box. Razorpay jaisi screen pe refund alag charter hai. Use agle 25 minute mein rakho. Aaj sirf decline.

Haath ka test bhi build id maangta hai. Bina build ke aapka note kisi aur din ke screen se match nahi karega. Lesson-42 likho har note pe. Data lesson-fail likho, real PAN ya real card nahi. Agar aap real secret dekh lo to use note mein mat utaro. Session ko rukao aur owner ko bolo secret test data mein aa gaya. Yeh security type ka naam hai jo pehle chapter mein sirf naam tha. Yahan aap sirf itna karte ho: secret ko copy nahi karte. Gehra security testing is course ka yeh page nahi hai.

## 4. Automation se pehle

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Automation se pehle
subtitle: Jaise Razorpay case stable ho tab tool dikhaye
nodes: Stable | Repeat | Data | Words
captions: two sprints | daily | named | exact
pill: ok | focus
step: 1. Stable | Message do sprint tak same rahe. | focus: 0
step: 2. Repeat | Woh check roz chalta hai. | focus: 1
step: 3. Data | Demo card ka naam fixed hai. | focus: 2
step: 4. Words | Expected text exact hai. | focus: 3
:::

### 4.1 Ready signal

:::steps
title: Ready signal
subtitle: Jaise Razorpay aur Ready signal
nodes: Stable | Repeat | Data | Words
captions: two sprints | daily | named | exact
pill: ok | focus
step: 1. Stable | Message do sprint tak same rahe. | focus: 0
step: 2. Repeat | Woh check roz chalta hai. | focus: 1
step: 3. Data | Demo card ka naam fixed hai. | focus: 2
step: 4. Words | Expected text exact hai. | focus: 3
:::

Automation ka ready signal char haan hai. Message stable hai. Check roz chahiye. Data ka naam fixed hai, random nahi. Expected text exact hai. Char mein se ek na ho to manual rakho. Aap Selenium ko is chapter mein nahi khologe. Agle track mein locator aur wait aayenge, aur woh bhi concept-model honge kyunki browser daemon yahan nahi hai. Aaj aap sirf yeh decide karte ho ki kaun sa manual case us track ka candidate hai. Lesson candidate: paid status for amount 100 with lesson-visa. Jo abhi badal raha hai, jaise naya decline copy, woh session mein rehta hai.

Candidate case ko ek label do: automation-later. Label plan ke risk card pe likho. Isse aap bhoolte nahi aur aap jaldi bhi nahi karte. Jaldi automation ka cost yeh hai ki aap locator ko text se pehle likh dete ho. Text badla, suite tuta, aur aapne product test kiya hi nahi, locator test kiya. Manual notes us text ko pakadte hain. Un notes ke bina agla track kamzor hai. Razorpay jaisi checkout pe text hi user ka signal hai. Aap classroom message declined ko candidate tab banaoge jab woh do baar same dikhe.

### 4.2 Handoff note

:::steps
title: Handoff note
subtitle: Jaise Razorpay aur Handoff note
nodes: Case | Data | Expect | Not
captions: id | card | text | secret
pill: ok | focus
step: 1. Case | Case id handoff mein hoti hai. | focus: 0
step: 2. Data | Demo card ka naam hota hai. | focus: 1
step: 3. Expect | Exact status text hota hai. | focus: 2
step: 4. Not | Secret aur live URL nahi hote. | focus: 3
:::

Jab case automation-later ho, ek chhota handoff likho. Case id PAY-1. Data: amount 100, card lesson-visa. Expected: status paid, order id not empty. Build lesson-42. Out: do not use a real card, do not hit production. Itna kaafi hai agle chapter ke reader ke liye. Aap code nahi likh rahe abhi. Aap contract likh rahe ho jo code baad mein follow karega. Bina contract ke automation apna expected ghadh leti hai. Handoff us contract ka paper hai. Razorpay ka private test account is handoff mein nahi aayega.

Is track ka agla hissa UI automation hai. Wahan aap locator string aur wait decision print karoge, browser ke bina. Aaj aap yeh yaad rakho ki woh string is handoff ke expected text ko dhundhegi. Agar aapne text galat likha to locator sahi hone pe bhi test galat hai. Manual testing ka ant yahin hai: aapne dekha, likha, aur agle bande ko wahi shabd de diya. Session ka note aur scripted case dono us shabd ka source hain. Dono ko rakhna hai. Ek ko doosre ka dushman mat samjho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Exploratory testing has a mission and a time box. | Exploratory mein mission aur time box hota hai.
line: I write notes during the session, not after. | Notes session ke dauran likhta hoon, baad mein nahi.
line: A decline can be the expected result. | Decline expected result ho sakta hai.
line: I stop when the time box ends. | Time box khatam ho to main rukta hoon.
line: I will not put a real card number in the note. | Real card number note mein nahi aayega.
line: Automation waits until the expected text is stable. | Automation tab tak rukti hai jab tak expected text stable na ho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do tarike.** Scripted manual testing regression aur sanity ke liye seedha hai. Case pehle se hai. Aap usse padh kar chalate ho. Lesson case: amount 100, demo card name 'lesson-visa', expected status 'paid', order id not empty. Aap beech mein naya step jod kar pass nahi karte. Agar naya step zaroori lage to case update karo aur dubara chalao. Actual result mein screen ka text likho, sirf green dot nahi. Razorpay jaisa checkout kai states rakhta hoga. Aap classroom mein paid aur failed rakho. Real card, CVV, ya OTP is page pe nahi aayega.
- **2. Notes.** Note ka format char lines ka rakho taaki baad mein padh sako. Setup: build lesson-42, card lesson-fail. Try: amount 100, submit once. Saw: status failed, message declined, order id absent. Next: BUG-8 drafted, question about the cart. Char lines paanch minute mein likh sakte ho. Lambi kahani session ke baad yaad se mat likho. Beech mein likho. Razorpay jaisa dashboard screenshot de sakta hai. Aap text pehle likho, screenshot ka naam baad mein. Screenshot akela 'declined' shabd ko replace nahi karta agar aapne message type nahi kiya.
- **3. Kab manual sahi hai.** Pehli baar jab aap checkout dekhte ho, aapke paas sahi expected nahi hota. Session us expected ko dhundhta hai. Aap decline message ka exact text note karte ho. Agli baar wahi text scripted case ka expected hai. Teesri baar automation us text ko assert karegi. Order ulta karoge to aap kal ka galat text roz check karoge. Manual isliye pehle hai kyunki seekhna baaki hai. Jab rule stable ho jaye aur roz repeat ho, tab automation sasti padti hai. Razorpay jaisa product roz change kar sakta hai. Aap classroom mein ek hi flow ko is order se chalate ho: session, script, later tool.
- **4. Automation se pehle.** Automation ka ready signal char haan hai. Message stable hai. Check roz chahiye. Data ka naam fixed hai, random nahi. Expected text exact hai. Char mein se ek na ho to manual rakho. Aap Selenium ko is chapter mein nahi khologe. Agle track mein locator aur wait aayenge, aur woh bhi concept-model honge kyunki browser daemon yahan nahi hai. Aaj aap sirf yeh decide karte ho ki kaun sa manual case us track ka candidate hai. Lesson candidate: paid status for amount 100 with lesson-visa. Jo abhi badal raha hai, jaise naya decline copy, woh session mein rehta hai.

## Practice Questions

1. Exploratory testing random clicking kyun nahi hai?

:::answer
**Jawab:** Kyunki mission, time box, aur notes hote hain. Bina notes ke session hua hi nahi.

1. Charter mein kahan nahi jana woh likho.
2. 25 minute pe ruk jao.
3. Saw aur next alag lines hain.
4. Curiosity agla charter hai.

**Edges:** 25 minute classroom assumption hai, company SLA nahi.
:::

2. Scripted case ka expected kaisa hona chahiye?

:::answer
**Jawab:** Concrete, jaise status paid aur order id not empty. Payment works bahut kamzor hai.

1. Actual mein screen ka text likho.
2. Naya step ho to case update karke dubara chalao.
3. Pass, fail, blocked alag hain.
4. Real card is page pe nahi aata.

**Edges:** Green dot expected ki jagah nahi hai.
:::

3. Decline hamesha bug kyun nahi hota?

:::answer
**Jawab:** Charter ne failed payment dekhne ko kaha ho to decline expected ho sakta hai. Bug tab hai jab decline ke baad order id ban jaye.

1. Expected behaviour aur bug alag hain.
2. Double charge ko scripted risk banao.
3. Session ko sirf bug hunting mat banao.
4. Note mein message ka text likho.

**Edges:** Seekhna bhi session ka output hai.
:::

4. Do missions ek time box mein kyun nahi rakhte?

:::answer
**Jawab:** Dono adhoore reh jaate hain. Failed payment aaj, refund agle 25 minute.

1. Ek mission ek box.
2. Debrief mein next chuno.
3. Blocked ho to fake bugs mat bharo.
4. Out of scope mein mat khisako.

**Edges:** Merchant settings is charter se bahar hain.
:::

5. Automation ka ready signal kya hai?

:::answer
**Jawab:** Message stable ho, check roz chahiye, data ka naam fixed ho, expected text exact ho.

1. Ek haan missing ho to manual rakho.
2. Label automation-later lagao.
3. Locator se pehle text likho.
4. Selenium is chapter mein nahi khulta.

**Edges:** Naya decline copy session mein rehta hai.
:::

6. Handoff note mein kya nahi hota?

:::answer
**Jawab:** Real card, secret, aur production URL. Case id, demo data, aur exact expected hote hain.

1. PAY-1 jaisa lesson id theek hai.
2. Amount 100 classroom hai.
3. Build lesson-42 likho.
4. Private test account mat daalo.

**Edges:** Handoff contract hai jo baad ka code follow karega.
:::

## Assignment

Ek scripted lesson case likho: amount 100, card lesson-visa, expected status paid, order id not empty. Phir ek exploratory charter likho 25 minute ka jiska mission failed payment ho, card lesson-fail. Char line ka note example likho: setup, try, saw, next. Last mein ek handoff likho jisme automation-later label ho aur real card na ho. Razorpay ka koi private flow copy mat karna.

## Q&A

:::qa
Scripted aur exploratory mein farq kya hai?
---
Scripted case pehle se likha hota hai aur aap use waisa chalate ho. Exploratory mein mission aur time box hota hai, steps raaste mein seekhe jaate hain, notes evidence hote hain.

Dono manual hain. Exploratory random nahi hai. Dono ka output alag hai: scripted ka pass fail blocked, session ka bugs aur naye case ideas. Ek ko doosre ka dushman mat samjho.
:::

:::qa
Time box kyun extend nahi karte?
---
Extend karna plan ko todta hai aur aap out of scope mein chale jaate ho. 25 minute classroom hai. Ghadi baje to debrief karo, ek aur click nahi.

Debrief mein mission ka jawab, bug, aur bacha sawal hota hai. Bina debrief ke kal wahi ghumoge. Asli team 60 minute rakh sakti hai. Woh unka faisla hai, aapka claim nahi.
:::

:::qa
Automation se pehle manual kyun hai?
---
Kyunki expected text pehle dikhta hai, phir likha jata hai, phir assert hota hai. Ulta order galat text ko roz chalata hai.

Stable, daily, fixed data, exact words: yeh char haan ready signal hain. Ek missing ho to manual rakho. Locator text se pehle nahi aata.
:::

:::qa
Session blocked ho to kya likhte ho?
---
Blocked, owner, aur stop. Time box ko fake bugs se nahi bharte. Demo card missing ho to yahi case hai.

Bache minute se naya mission tab shuru karo jab plan allow kare. Warna merchant settings jaise out of scope mein khisak jaoge. Entry criteria manual pe bhi lagti hai.
:::

:::qa
Real card note mein kyun nahi aata?
---
Woh secret hai. Lesson card ka naam lesson-visa ya lesson-fail hai. Real number, CVV, ya OTP copy nahi karte.

Agar secret test data mein aa jaye to session roko aur owner ko bolo. Security ka gehra test is page ka kaam nahi. Copy na karna hi yahan ka rule hai.
:::

:::qa
Handoff note kis kaam aata hai?
---
Woh contract hai jo baad ka automation follow karega. Case id, demo data, exact expected, build, aur kya nahi karna. Bina iske script apna expected ghadh leti hai.

Label automation-later plan ke risk card pe hota hai. Private account handoff mein nahi aata. Agle track ka locator isi text ko dhundhega.
:::

