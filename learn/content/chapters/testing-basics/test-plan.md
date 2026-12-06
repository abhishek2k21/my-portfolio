---
title: "Test Plan"
slug: test-plan
section: testing-basics
code: none
description: "Test plan scope, risks, environment, schedule, aur entry exit ko ek page pe rakhta hai."
tags: [test-plan, scope, risk]
---

## Introduction

Test plan woh page hai jo batata hai is round mein kya test hoga, kya nahi hoga, kaun se risks hain, kaun si build pe chalega, aur kab aap rukoge. Yeh novel nahi hai. Fresher aksar das pages likh deta hai aur scope ek line mein nahi bol pata. Lesson story ek order screen hai jisme buy, quantity, aur price check hain. Yeh Zerodha ka private trading plan nahi hai. Yeh classroom broker flow hai. Aap real balance, real order id, ya live market number invent nahi karoge. Plan ka kaam yeh hai ki team same sawal pe same jawab de.

Plan STLC ke planning phase ka output hai. Analysis se testable points aate hain. Plan unme se is sprint ka hissa choose karta hai. Baaki known gaps hain, chhupaye hue zeros nahi. Entry aur exit yahin likhe jaate hain taaki execution ke din koi naya rule na ghadhe. Bugs jo aap life cycle mein seekh chuke ho, unka owner bhi plan mein hota hai. Bina owner ke risk ek feeling reh jaati hai. Is chapter mein aap ek page likhoge. Tools baad mein aayenge. Aaj ka plan paper pe bhi sahi hona chahiye.

## 1. Scope

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Scope
subtitle: Jaise Zerodha kya is round mein hai dikhaye
nodes: Buy | Qty | Price | Id
captions: in | in | in | see
pill: ok | focus
step: 1. Buy | Buy button is round mein hai. | focus: 0
step: 2. Qty | Quantity 1 se 10 lesson range hai. | focus: 1
step: 3. Price | Price sheet se match hona chahiye. | focus: 2
step: 4. Id | Order id dikhna in scope hai. | focus: 3
:::

### 1.1 Andar kya hai

:::steps
title: Andar kya hai
subtitle: Jaise Zerodha aur Andar kya hai
nodes: Buy | Qty | Price | Id
captions: in | in | in | see
pill: ok | focus
step: 1. Buy | Buy button is round mein hai. | focus: 0
step: 2. Qty | Quantity 1 se 10 lesson range hai. | focus: 1
step: 3. Price | Price sheet se match hona chahiye. | focus: 2
step: 4. Id | Order id dikhna in scope hai. | focus: 3
:::

In scope ko verbs se likho, features ke vague naam se nahi. Lesson in scope: place a buy for quantity 1 to 10, see the lesson price before confirm, and read an order id after confirm. Teen sentences. Koi bhi inhe test case mein tod sakta hai. Quantity ki boundary yahin se aati hai, 0 excluded aur 1 included, 10 included aur 11 excluded, classroom range. Price ka expected sheet se aata hai, live tick se nahi. Order id ka expected yeh hai ki woh khali na ho aur dubara same na dikhe is lesson session mein. Aap market depth aur options ko is round mein nahi laate.

Scope ek line mein bolna interview ka sawal hai. 'I will test buy quantity, the price check, and the order id on the lesson build.' Usse lamba pehla jawab kamzor hai. Zerodha jaisi brokerage app mein kai products hote hain. Aap unka list claim nahi karte. Aap ek classroom order tak rukte ho. Agar koi pooche baaki kahan hai, to aap out of scope ki line padhte ho. Scope tabhi clear hai jab andar aur bahar dono likhe hon. Sirf andar likhoge to log assume karenge baaki bhi cover hai.

### 1.2 Bahar kya hai

:::steps
title: Bahar kya hai
subtitle: Jaise Zerodha aur Bahar kya hai
nodes: Depth | Options | Mobile | Live
captions: later | later | later | never here
pill: ok | focus
step: 1. Depth | Market depth is round se bahar hai. | focus: 0
step: 2. Options | Options is round se bahar hain. | focus: 1
step: 3. Mobile | Mobile build alag round hai. | focus: 2
step: 4. Live | Live market numbers is plan mein nahi hain. | focus: 3
:::

Out of scope ko sharm se mat chhupao. Woh plan ka sabse useful hissa ho sakta hai. Lesson out: market depth, options, mobile app, aur live prices. Aap likhte ho kyun: time is sprint ka chhota hai, aur live prices deterministic nahi hain. Deterministic ka matlab expected result kal bhi wahi rahe. Live tick har second badalta hai, isliye usse classroom case mein expected nahi banta. Aap sheet price use karte ho. Yeh Zerodha ki strategy nahi hai. Yeh aapki lesson boundary hai taaki test pass ya fail stable rahe.

Out of scope ko known gap se jodo. Closure report mein wahi lines aati hain. Agar aap plan mein options bahar likhte ho aur report mein options cover dikha dete ho, to plan jhootha ho gaya. Dono documents ko ek doosre se match karo. Fresher galati se 'phase 2' likh deta hai bina owner ke. Phase 2 tab meaningful hai jab koi naam aur koi agla round ho. Warna likho deferred, owner missing. Decision table wala deferred yahin baithta hai. Plan un columns ko yaad rakhta hai jinhe aapne is sprint mein nahi chalaya.

## 2. Risk aur environment

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Risk aur environment
subtitle: Jaise Zerodha kya toot sakta hai aur kahan dikhaye
nodes: Name | Why | Check | Owner
captions: line | harm | case | who
pill: ok | focus
step: 1. Name | Risk ek concrete line hota hai. | focus: 0
step: 2. Why | Nuksan ek sentence mein hota hai. | focus: 1
step: 3. Check | Har risk ka ek case hota hai. | focus: 2
step: 4. Owner | Bina owner ke risk feeling hai. | focus: 3
:::

### 2.1 Risk ka naam

:::steps
title: Risk ka naam
subtitle: Jaise Zerodha aur Risk ka naam
nodes: Name | Why | Check | Owner
captions: line | harm | case | who
pill: ok | focus
step: 1. Name | Risk ek concrete line hota hai. | focus: 0
step: 2. Why | Nuksan ek sentence mein hota hai. | focus: 1
step: 3. Check | Har risk ka ek case hota hai. | focus: 2
step: 4. Owner | Bina owner ke risk feeling hai. | focus: 3
:::

Risk ko 'trading is risky' mat likho. Likho: a duplicate click can place two lesson orders. Nuksan: user do baar quantity dekhe. Check: double submit on the confirm button expects one order id. Owner: the person who owns the confirm action. Yeh char lines ek risk card hain. Doosra risk: quantity 0 accepted. Check: boundary 0 excluded. Teesra: price on screen disagrees with the sheet. Check: system level compare. Teen risks is page ke liye kaafi hain. Zerodha ke real incident se mat jodo. Aap classroom harm likh rahe ho taaki case ka reason dikhe.

Har in-scope sentence ka kam se kam ek risk socho. Agar risk nahi sujhta to ya to sentence bahut safe hai ya aapne use samjha nahi. Safe sentence bhi ek line maangti hai: low risk, still one happy path. Low risk ko plan se mat hatao. Use kam cases do. High risk ko boundary aur negative do. Priority yahin se aati hai. Aap sab kuch ek jaise gehra nahi chalate. Plan woh document hai jo gehraai ka faisla pehle le leta hai, execution ke beech mein nahi. Is se aapka din panic se nahi chalta.

### 2.2 Kahan chalega

:::steps
title: Kahan chalega
subtitle: Jaise Zerodha aur Kahan chalega
nodes: Build | Data | Account | Stub
captions: id | sheet | demo | lesson
pill: ok | focus
step: 1. Build | Build id plan mein likhi hoti hai. | focus: 0
step: 2. Data | Sheet price aur quantity range likhe hote hain. | focus: 1
step: 3. Account | Demo user ka naam, password nahi. | focus: 2
step: 4. Stub | Live market ki jagah lesson sheet. | focus: 3
:::

Environment section teen cheezein kehti hai: kaun si build, kaun sa data, kaun sa account. Lesson build id lesson-42. Data: sheet price 100, quantity 1 to 10. Account: demo-buyer, password team note mein, plan mein nahi. Stub: price screen sheet ko padhe, live socket ko nahi. Aap URL likh sakte ho agar woh public lesson host ho. Aap production URL ko test plan mein default mat banao. Galati se live order padna is course ka goal nahi hai. Zerodha ka real terminal yahan target nahi hai. Aapka target hai environment ko itna saaf likhna ki doosra banda wahi jagah khole.

Agar environment ready nahi hai to entry fail hai. Plan mein likho kaun stub banayega aur kab. Owner ke bina 'env TBD' ek risk hai jise aap chhupa rahe ho. Use risk card banao: lesson sheet missing, harm: price check blocked, owner: the person who owns test data. Phir execution ko blocked rakhna allowed hai. Yeh pehle chapter ki entry criteria ka hi roop hai. Plan use ek jagah likh deta hai taaki roz naya email na likhna pade. Fresher ko yahi page standup mein dikhana chahiye.

## 3. Schedule aur exit

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Schedule aur exit
subtitle: Jaise Zerodha kab shuru kab rukna dikhaye
nodes: Day | Order | Smoke | Stop
captions: one | cheap | door | exit
pill: ok | focus
step: 1. Day | Ek sprint ek round ho sakta hai. | focus: 0
step: 2. Order | Pehle boundary, phir happy path. | focus: 1
step: 3. Smoke | Har build pe chhota smoke. | focus: 2
step: 4. Stop | Exit din ke end ka rule hai. | focus: 3
:::

### 3.1 Samay

:::steps
title: Samay
subtitle: Jaise Zerodha aur Samay
nodes: Day | Order | Smoke | Stop
captions: one | cheap | door | exit
pill: ok | focus
step: 1. Day | Ek sprint ek round ho sakta hai. | focus: 0
step: 2. Order | Pehle boundary, phir happy path. | focus: 1
step: 3. Smoke | Har build pe chhota smoke. | focus: 2
step: 4. Stop | Exit din ke end ka rule hai. | focus: 3
:::

Schedule ko ghanton ki fantasy mat banao. Lesson schedule: day one analysis questions, day two cases for quantity and price, day three run on lesson-42, day four retest and closure. Yeh Zerodha ki team calendar nahi hai. Yeh aapka practice calendar hai. Order of work plan mein likho: boundary before middle, smoke before deep cases, retest before Closed. Agar din slip ho to aap scope kaatte ho, cases ko chupke se skip nahi karte. Kaata hua hissa out of scope ki line mein aa jata hai, owner ke saath. Schedule ka maksad yeh hai ki slip dikhe, chhupe nahi.

Exit ko schedule se jodo. Lesson exit: teen in-scope sentences ke planned cases run ho chuke, quantity 0 ka bug open na ho, aur out of scope ki lines report mein hon. High bug open ho to exit miss hai. Release ka faisla plan nahi karta, woh log karte hain jinhe plan ne pehle se naam diya. Aap apne page pe likho who can accept the exit. Naam na ho to exit adhoora hai. Zerodha jaisi company mein yeh role hota hoga. Aap classroom mein classmate ko owner bana sakte ho. Role ka practice asli naam chori kiye bina hota hai.

### 3.2 Ek page

:::steps
title: Ek page
subtitle: Jaise Zerodha aur Ek page
nodes: Head | In | Risk | Exit
captions: build | verbs | cards | stop
pill: ok | focus
step: 1. Head | Build id aur owner upar hote hain. | focus: 0
step: 2. In | In scope teen verbs hain. | focus: 1
step: 3. Risk | Teen risk cards hain. | focus: 2
step: 4. Exit | Exit teen lines hain. | focus: 3
:::

Ek page ka layout yaad rakho. Upar title, build, environment, author. Phir in scope, out of scope. Phir teen risk cards. Phir entry ki haan-naa lines. Phir exit ki teen lines. Phir schedule ke char din. Isse zyada text tab likho jab koi risk explain maange. Default chhota rakho. Lamba plan padha nahi jata aur update nahi hota. Purana plan naya build pe jhooth bolta hai. Har build pe build id badlo, baaki tab badlo jab scope badle. Version number likho, plan-1, plan-2. Zerodha ka internal template copy mat karo. Yeh layout aapka hai.

Plan ko case document se mat milao. Plan scope hai. Cases steps hain. Dono ka link risk card ka check hai. Aap plan mein 'see case QTY-0' likh sakte ho. Poora case plan mein paste mat karo, warna page phat jayega. Interviewer pooche plan aur strategy mein farq, to ek simple line kaafi hai: the plan is for this round, the strategy is the way you choose cases, such as boundary and equivalence. Strategy kai rounds mein rehti hai. Plan ek build pe rehta hai. Dono shabd mix mat karo.

## 4. Fresher ka page

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Fresher ka page
subtitle: Jaise Zerodha standup mein yahi dikhana dikhaye
nodes: Scope | Risk | Block | Next
captions: verbs | one | if | tomorrow
pill: ok | focus
step: 1. Scope | Teen verbs bolo. | focus: 0
step: 2. Risk | Sabse upar wala risk bolo. | focus: 1
step: 3. Block | Agar entry na ho to blocked bolo. | focus: 2
step: 4. Next | Kal ka ek kaam bolo. | focus: 3
:::

### 4.1 Bolne ki line

:::steps
title: Bolne ki line
subtitle: Jaise Zerodha aur Bolne ki line
nodes: Scope | Risk | Block | Next
captions: verbs | one | if | tomorrow
pill: ok | focus
step: 1. Scope | Teen verbs bolo. | focus: 0
step: 2. Risk | Sabse upar wala risk bolo. | focus: 1
step: 3. Block | Agar entry na ho to blocked bolo. | focus: 2
step: 4. Next | Kal ka ek kaam bolo. | focus: 3
:::

Standup line plan se aati hai, yaad se nahi. 'Today I run quantity boundaries on lesson-42. Top risk is a double submit. Entry is open because the sheet is ready. Tomorrow I retest.' Char sentences. Agar sheet missing ho to 'entry is blocked' bolo aur owner ka naam lo. Aap yeh nahi kehte ki testing ho rahi hai. Aap kehte ho kaun sa verb, kaun si build, kaun sa risk. Zerodha jaisi team lambi update sun sakti hai. Aapka practice chhota hai taaki aap plan ko zubaan pe la sako. Page ke bina line banati nahi hai.

Agar koi scope badalta hai beech round mein, to plan-2 likho. Purana plan mat mitao. Diff dikhna chahiye: options ab in scope hain, isliye exit bhi badla. Chup chap cases jodna plan ko toda hai. Aap version badalte ho aur standup mein wahi kehte ho. Yeh audit baad mein kaam aata hai jab koi pooche aapne options kyun chhode the. Plan-1 jawab hai. Fresher ko git ki zaroorat nahi is exercise ke liye. Do files, plan-1 aur plan-2, kaafi hain. Baad mein wohi files repo mein ja sakti hain.

### 4.2 Review sawal

:::steps
title: Review sawal
subtitle: Jaise Zerodha aur Review sawal
nodes: Verb | Out | Owner | Exit
captions: in | gap | name | stop
pill: ok | focus
step: 1. Verb | Kya in scope verbs hain? | focus: 0
step: 2. Out | Kya bahar likha hai? | focus: 1
step: 3. Owner | Kya har risk ka naam hai? | focus: 2
step: 4. Exit | Kya rukne ka rule hai? | focus: 3
:::

Apne plan ko char sawalon se review karo. Verbs hain ya noun pile? Out of scope hai ya sirf andar? Har risk ka owner hai? Exit miss ka matlab likha hai? Char haan ke bina aap execution start mat karo. Yeh entry ka hissa ban sakta hai: plan-1 reviewed. Bina review ke aap galat jagah gehre cases chalaoge. Zerodha jaisa system bhi review karta hoga. Aap yahan classmate se page padhwao. Woh ek risk ka naam na samjhe to naam kamzor hai. Samajh aaye to plan kaam ka hai.

Agle chapter mein manual testing hai, jisme aap plan ke verbs ko scripted cases aur exploratory session mein todoge. Plan pehle yeh pakka karta hai ki session ka time box kis risk pe kharch hoga. Bina plan ke exploratory ghoomta rehta hai. Bina exploratory ke plan sirf paper reh sakta hai. Dono chahiye. Aaj aap page likho. Kal aap us page se ek session shuru karoge. Live market ko mat chhedna. Sheet price 100 aur quantity 1 se 10 aapke lesson ki poori duniya hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The plan says what is in this round and what is out. | Plan batata hai is round mein kya hai aur kya bahar hai.
line: I will name the risk in one concrete line. | Risk ko ek seedhi line mein naam doonga.
line: Live prices stay out of this lesson because they change. | Live prices is lesson se bahar hain kyunki woh badalte hain.
line: The password stays in the team note, not in the plan. | Password team note mein rehta hai, plan mein nahi.
line: If the day slips, I cut scope and I write plan-2. | Din fisle to main scope kaatunga aur plan-2 likhunga.
line: Exit names the person who can accept this round. | Exit us insaan ka naam leti hai jo round accept kare.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Scope.** In scope ko verbs se likho, features ke vague naam se nahi. Lesson in scope: place a buy for quantity 1 to 10, see the lesson price before confirm, and read an order id after confirm. Teen sentences. Koi bhi inhe test case mein tod sakta hai. Quantity ki boundary yahin se aati hai, 0 excluded aur 1 included, 10 included aur 11 excluded, classroom range. Price ka expected sheet se aata hai, live tick se nahi. Order id ka expected yeh hai ki woh khali na ho aur dubara same na dikhe is lesson session mein. Aap market depth aur options ko is round mein nahi laate.
- **2. Risk aur environment.** Risk ko 'trading is risky' mat likho. Likho: a duplicate click can place two lesson orders. Nuksan: user do baar quantity dekhe. Check: double submit on the confirm button expects one order id. Owner: the person who owns the confirm action. Yeh char lines ek risk card hain. Doosra risk: quantity 0 accepted. Check: boundary 0 excluded. Teesra: price on screen disagrees with the sheet. Check: system level compare. Teen risks is page ke liye kaafi hain. Zerodha ke real incident se mat jodo. Aap classroom harm likh rahe ho taaki case ka reason dikhe.
- **3. Schedule aur exit.** Schedule ko ghanton ki fantasy mat banao. Lesson schedule: day one analysis questions, day two cases for quantity and price, day three run on lesson-42, day four retest and closure. Yeh Zerodha ki team calendar nahi hai. Yeh aapka practice calendar hai. Order of work plan mein likho: boundary before middle, smoke before deep cases, retest before Closed. Agar din slip ho to aap scope kaatte ho, cases ko chupke se skip nahi karte. Kaata hua hissa out of scope ki line mein aa jata hai, owner ke saath. Schedule ka maksad yeh hai ki slip dikhe, chhupe nahi.
- **4. Fresher ka page.** Standup line plan se aati hai, yaad se nahi. 'Today I run quantity boundaries on lesson-42. Top risk is a double submit. Entry is open because the sheet is ready. Tomorrow I retest.' Char sentences. Agar sheet missing ho to 'entry is blocked' bolo aur owner ka naam lo. Aap yeh nahi kehte ki testing ho rahi hai. Aap kehte ho kaun sa verb, kaun si build, kaun sa risk. Zerodha jaisi team lambi update sun sakti hai. Aapka practice chhota hai taaki aap plan ko zubaan pe la sako. Page ke bina line banati nahi hai.

## Practice Questions

1. Test plan mein kaun se hisson hone chahiye?

:::answer
**Jawab:** In scope, out of scope, risks with owners, environment, entry, exit, aur ek chhota schedule.

1. In scope verbs mein likho.
2. Out of scope ko chhupao mat.
3. Password plan mein mat likho.
4. Exit ko teen lines mein rakho.

**Edges:** Das pages ka plan tab useful hai jab pehla page yahi ho.
:::

2. Risk ko ek line mein kaise likhte ho?

:::answer
**Jawab:** Concrete harm, jaise duplicate click se do lesson orders. Phir check aur owner.

1. Trading is risky bahut vague hai.
2. Har risk ka ek case hota hai.
3. Low risk ko hatao mat, kam cases do.
4. Owner ke bina feeling reh jaati hai.

**Edges:** Classroom harm likho, real incident claim mat karo.
:::

3. Live price lesson case ka expected kyun nahi hai?

:::answer
**Jawab:** Live tick badalta rehta hai, isliye kal wahi expected nahi rehta. Sheet price deterministic hai.

1. Deterministic ka matlab kal bhi wahi result.
2. Sheet 100 classroom number hai.
3. Production URL default mat banao.
4. Out of scope mein live prices likho.

**Edges:** Yeh kisi brokerage ki strategy ka claim nahi hai.
:::

4. Plan aur strategy mein farq kya hai?

:::answer
**Jawab:** Plan is round aur is build ke liye hai. Strategy woh tarika hai jaise boundary aur equivalence, jo kai rounds mein rehta hai.

1. Plan pe build id hoti hai.
2. Strategy pe technique ka naam hota hai.
3. Dono shabd mix mat karo.
4. Cases plan mein poore paste mat karo.

**Edges:** Link 'see case QTY-0' se kaafi hai.
:::

5. Scope beech mein badle to kya karte ho?

:::answer
**Jawab:** Plan-2 likho, plan-1 mat mitao. Diff mein naya in scope aur naya exit dikhe.

1. Chup chap cases mat jodo.
2. Standup mein version bolo.
3. Do files kaafi hain.
4. Purana plan jawab hai kyun kuch bahar tha.

**Edges:** Git is exercise ke liye zaroori nahi.
:::

6. Exit miss kab hota hai?

:::answer
**Jawab:** Jab planned cases na chale ya high bug open reh jaye, jaise quantity 0 accept ho jaye.

1. Out of scope report mein hona chahiye.
2. Release faisla named log karte hain.
3. Naam na ho to exit adhoora hai.
4. Plan release ka button nahi hai.

**Edges:** Classroom owner classmate ho sakta hai.
:::

## Assignment

Ek page ka lesson plan likho buy quantity, price check, aur order id pe. In scope teen verbs, out of scope kam se kam teen lines, teen risk cards jisme harm, check, aur owner ho. Environment mein build lesson-42, sheet price 100, demo user ka naam, password nahi. Entry ki teen haan-naa lines aur exit ki teen lines likho. Plan-1 ke neeche ek line likho ki live prices is round se bahar kyun hain. Kisi company ka private number mat daalna.

## Q&A

:::qa
Test plan ka sabse useful hissa kaun sa hai?
---
Aksar out of scope, kyunki wahi assume ko rokta hai. Log andar ki list padh kar baaki ko cover samajh lete hain. Bahar ki lines woh assumption todti hain.

In scope verbs mein hona chahiye. Risks ka owner hona chahiye. Exit ka naam hona chahiye. Page chhota rakho taaki woh update ho. Lamba plan purani build pe jhooth bolta hai.
:::

:::qa
Environment section mein password kyun nahi likhte?
---
Plan kai log padhte hain aur woh repo mein ja sakta hai. Password team ke secret note mein rehta hai. Plan mein sirf demo user ka naam hota hai.

URL production default nahi hona chahiye. Lesson sheet live socket ki jagah hai. Galati se live order is course ka goal nahi hai.
:::

:::qa
Risk card mein kaun si char lines hoti hain?
---
Risk ka concrete naam, nuksan, check ka naam, aur owner. Duplicate click se do orders, ek order id expected, confirm action ka owner. Itna kaafi hai.

Vague line jaise trading is risky card nahi hai. Low risk ko hatao mat. Use kam cases do. High risk ko boundary do.
:::

:::qa
Schedule slip ho to aap kya kaatte ho?
---
Scope, chupke hue cases nahi. Kaata hua hissa out of scope mein jata hai, owner ke saath, plan-2 mein. Plan-1 rehta hai taaki diff dikhe.

Boundary ko happy path se pehle rakho. Smoke ko deep cases se pehle. Retest ko Closed se pehle. Slip chhupna plan ka kaam nahi hai.
:::

:::qa
Plan aur test cases ek document kyun nahi hote?
---
Plan scope aur exit hai. Cases steps hain. Dono ko chipkane se page phatata hai aur update rukta hai. Link kaafi hai: see case QTY-0.

Strategy teesra shabd hai. Woh technique hai, jaise equivalence, jo kai builds pe rehti hai. Plan ek build pe rehta hai.
:::

:::qa
Entry plan se kaise judti hai?
---
Plan mein haan-naa lines hoti hain: build id, sheet ready, demo user known. Ek naa ho to execution blocked hai. Env TBD ko risk card banao, chhupao mat.

Yeh STLC ki entry hai ek jagah likhi hui. Roz naya email nahi chahiye. Standup mein wahi lines padho.
:::

