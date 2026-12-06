---
title: "Test Types"
slug: test-types
section: testing-basics
code: none
description: "Functional, smoke, sanity, aur regression alag maqsad rakhte hain. Type level se alag label hai."
tags: [functional, smoke, sanity, regression]
---

## Introduction

Test type yeh batata hai ki aap kis maqsad se check kar rahe ho. Level yeh batata tha ki hissa kitna bada hai. Type yeh batata hai ki sawal kya hai. Functional type poochta hai: kya feature rule follow karta hai? Smoke poochta hai: kya build zinda hai? Sanity poochta hai: kya yeh chhota fix apni jagah theek hai? Regression poochta hai: kya purana behaviour ab bhi waisa hai? Ek case pe level aur type dono lag sakte hain, jaise system-level smoke. Is chapter ki lesson story ek search aur cart hai. Yeh Flipkart ka private traffic nahi hai.

Fresher aksar smoke aur sanity ko ek shabd samajh leta hai. Dono chhote hain, lekin unka scope ulta hai. Smoke chauda aur uthla hota hai: login, search, cart, checkout ka darwaza khulta hai ya nahi. Sanity patla aur gehra hota hai: jis bug ko fix kiya, wahi flow, aur uske ek padosis. Regression unse bada hota hai. Woh purane cases ka set hai jo change ke baad dobara chalta hai. Aap type isliye likhte ho kyunki suite ka naam time batata hai. Smoke release se pehle das minute ka ho sakta hai. Regression raat ko chal sakta hai. Yeh times lesson assumptions hain.

## 1. Functional check

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Functional check
subtitle: Jaise Flipkart search rule dikhaye dikhaye
nodes: Input | Action | Output | Rule
captions: word | click | list | match
pill: ok | focus
step: 1. Input | Search word lesson data hota hai. | focus: 0
step: 2. Action | User search dabata hai. | focus: 1
step: 3. Output | List mein expected item aata hai. | focus: 2
step: 4. Rule | Pass tab hai jab item wahi ho jo rule kehta hai. | focus: 3
:::

### 1.1 Rule follow hua

:::steps
title: Rule follow hua
subtitle: Jaise Flipkart aur Rule follow hua
nodes: Input | Action | Output | Rule
captions: word | click | list | match
pill: ok | focus
step: 1. Input | Search word lesson data hota hai. | focus: 0
step: 2. Action | User search dabata hai. | focus: 1
step: 3. Output | List mein expected item aata hai. | focus: 2
step: 4. Rule | Pass tab hai jab item wahi ho jo rule kehta hai. | focus: 3
:::

Functional testing feature ke rule ko check karti hai, speed ya rang ko nahi. Lesson rule: search word 'notebook' pe sirf woh items aayen jinke title mein notebook ho, aur out-of-stock items list ke end pe hon. Aap expected result mein item ka naam likhte ho, 'list looks fine' nahi. Agar galat item upar aa jaye to yeh functional fail hai. Agar list sahi ho lekin do second late ho, to woh alag type ka sawal hai, performance ka, jo baad ke track mein hai. Abhi functional case ko time se mat milao. Ek case ek rule. Is discipline se bug report seedha rehta hai.

Functional case level ke saath combine hota hai. Unit functional ho sakta hai: filter function in-stock ko pehle rakhe. System functional ho sakta hai: user notebook search kare aur wahi order dekhe. Dono functional hain, level alag hai. Interview mein aap yeh combo bolo. Sirf 'functional testing' bolna adhoora hai jab tak aap level na jodo. Flipkart jaisi catalogue mein search rules kai hain, lekin aap ek lesson rule se practice karte ho. Aap company ka ranking formula invent nahi karte. Aap likhte ho: title contains the word, out-of-stock goes last. Itna rule functional case ke liye kaafi hai.

### 1.2 Negative functional

:::steps
title: Negative functional
subtitle: Jaise Flipkart aur Negative functional
nodes: Empty | Unknown | Message | Safe
captions: blank | miss | text | stable
pill: ok | focus
step: 1. Empty | Khali search ek alag case hota hai. | focus: 0
step: 2. Unknown | Unknown word doosra case hota hai. | focus: 1
step: 3. Message | Expected message likha hota hai. | focus: 2
step: 4. Safe | Cart kharab nahi hona chahiye. | focus: 3
:::

Functional testing mein negative case bhi rule hai. Khali search pe aap expect karte ho ki list na badle ya ek clear message aaye, crash nahi. Unknown word 'zzzz-lesson' pe aap expect karte ho 'no matches' jaisa text, aur purana cart same rahe. Dono cases alag rows hain kyunki expected result alag hai. Ek row mein empty aur unknown mat rakhna. Fail hone pe pata nahi chalega kaun si input ne toda. Lesson message ka exact text aap requirement se copy karte ho. Agar requirement mein message nahi hai, to analysis ka sawal likho. Guess karke pass mat mark karo.

Negative case ko 'error handling' ke vague title se mat chhupao. Title bolo: empty search keeps the previous list. Doosra title: unknown word shows no matches and keeps the cart. In titles se sanity aur regression baad mein choose kar sakte hain. Aap data column mein input likho aur expected column mein message. Screenshot optional hai. Text pehle. Flipkart jaisi listing pe empty search common hai, yahan koi production log nahi hai. Aapka zzzz-lesson word jaan boojh kar aisa hai jo kisi real product se match na kare. Safe sample se aap rule seekhte ho.

## 2. Smoke aur sanity

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Smoke aur sanity
subtitle: Jaise Flipkart build zinda hai ya fix tik hai dikhaye
nodes: Login | Search | Cart | Door
captions: in | word | add | pay
pill: ok | focus
step: 1. Login | Demo user andar aa jata hai. | focus: 0
step: 2. Search | Ek known word list deta hai. | focus: 1
step: 3. Cart | Ek item cart mein jaata hai. | focus: 2
step: 4. Door | Checkout ka pehla screen khulta hai. | focus: 3
:::

### 2.1 Chauda aur uthla

:::steps
title: Chauda aur uthla
subtitle: Jaise Flipkart aur Chauda aur uthla
nodes: Login | Search | Cart | Door
captions: in | word | add | pay
pill: ok | focus
step: 1. Login | Demo user andar aa jata hai. | focus: 0
step: 2. Search | Ek known word list deta hai. | focus: 1
step: 3. Cart | Ek item cart mein jaata hai. | focus: 2
step: 4. Door | Checkout ka pehla screen khulta hai. | focus: 3
:::

Smoke test ka kaam yeh dekhna hai ki build test karne layak hai. Yeh gehra functional suite nahi hai. Lesson smoke char kadam hai: demo login, notebook search pe kam se kam ek item, us item ko cart mein daalna, checkout ka pehla screen. Har kadam ka expected result ek line hai. Agar login hi fail ho, aap aage nahi badhte. Aap build ko blocked likhte ho smoke pe. Team ko pata chalta hai gehre cases chalane ka time nahi hai. Smoke ko roz ya har deploy pe chala sakte ho kyunki woh chhota hai. Lesson mein char cases hain. Kisi company ka official smoke count yahan nahi hai.

Smoke fail ko product ke har bug ka sample mat samjho. Smoke sirf yeh kehta hai ki main path ka darwaza band hai. Ho sakta hai search theek ho aur login toota ho. Aap fail wale kadam ka naam likho. 'Smoke red' akela ticket nahi hai. Ticket mein step, build id, aur actual screen aata hai. Fresher smoke ko regression bol deta hai kyunki dono baar baar chalte hain. Farq scope ka hai. Smoke chhota fixed set hai jo build ki jaan check karta hai. Regression purane behaviour ka bada set hai. Dono ko alag suite naam do taaki log time samajh saken.

### 2.2 Patla aur gehra

:::steps
title: Patla aur gehra
subtitle: Jaise Flipkart aur Patla aur gehra
nodes: Fix | Same | Neighbour | Stop
captions: bug | path | near | done
pill: ok | focus
step: 1. Fix | Jis bug ko theek kiya wahi pehla case hai. | focus: 0
step: 2. Same | Wahi data dubara chalao. | focus: 1
step: 3. Neighbour | Ek padosis input alag case hai. | focus: 2
step: 4. Stop | Poora catalogue sanity mein nahi aata. | focus: 3
:::

Sanity test tab chalta hai jab ek chhota fix aaya ho aur aap poora regression ka wait nahi kar sakte. Lesson: cart qty bug fix hua jo 2 ko 1 dikhata tha. Sanity mein aap wahi case chalate ho, qty 2 expected 2. Phir ek padosis, qty 1 expected 1. Aap poori search suite nahi chalate. Sanity ka sawal hai: kya yeh fix apni jagah tik hai, aur kya usne bilkul bagal wala rule toda? Agar padosis fail ho to aap regression ko jaldi bula sakte ho. Sanity green ka matlab poora product safe hai, yeh claim mat karna. Claim itna hai: yeh fix is build pe hold karta hai.

Sanity ko smoke ke baad rakhna useful hai. Pehle build zinda ho, phir fix ka gehra check. Ultā order mein aap tootay login pe qty bug dhundhte rahoge. Entry criteria yahan bhi kaam aati hai. Sanity ka data wahi hona chahiye jo bug report mein tha, naya random data nahi. Random data se aap alag rule test kar baithte ho aur fix wala case chhoot jaata hai. Bug id ko sanity case se link karo. Retest ke time aap wahi id band karte ho agar pass ho. Yeh link bug lifecycle chapter mein phir aayega. Abhi habit bana lo: fix, same data, one neighbour, stop.

## 3. Regression

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Regression
subtitle: Jaise Flipkart purana rule ab bhi tik hai dikhaye
nodes: Change | Pick | Run | Diff
captions: diff | set | again | new
pill: ok | focus
step: 1. Change | Change ka area pehle likho. | focus: 0
step: 2. Pick | Us area ke purane cases chuno. | focus: 1
step: 3. Run | Unhe nayi build pe chalao. | focus: 2
step: 4. Diff | Naya fail alag se mark karo. | focus: 3
:::

### 3.1 Purana behaviour

:::steps
title: Purana behaviour
subtitle: Jaise Flipkart aur Purana behaviour
nodes: Change | Pick | Run | Diff
captions: diff | set | again | new
pill: ok | focus
step: 1. Change | Change ka area pehle likho. | focus: 0
step: 2. Pick | Us area ke purane cases chuno. | focus: 1
step: 3. Run | Unhe nayi build pe chalao. | focus: 2
step: 4. Diff | Naya fail alag se mark karo. | focus: 3
:::

Regression testing yeh poochti hai ki jo pehle theek tha woh change ke baad bhi theek hai. Aap naya feature prove nahi kar rahe. Aap purane rules ki hifazat kar rahe ho. Lesson: search sort change hua. Regression mein aap notebook search, empty search, aur cart qty ke purane cases chalate ho kyunki sort change ne list order chhua hai aur cart ko nahi chhuna chahiye tha. Har case ka expected result purana hi rehta hai. Agar cart qty bigad jaye to yeh regression fail hai, naya feature fail nahi. Bug report mein likho: this used to pass on the previous build. Build id dono likho.

Poora purana suite har commit pe chalana hamesha possible nahi hota. Aap risk se choose karte ho. Jo area change hua, uske cases pehle. Jo area share karta hai data, woh doosre. Jo area door hai, woh raat ko ya release se pehle. Yeh selection ko aap likh ke rakho, yaad se nahi. 'Humne regression kar liya' tab sach hai jab list maujood ho. Flipkart jaisi badi catalogue mein cases hazaaron ho sakte hain. Yahan aap teen cases ki list se seekhte ho. Interview mein bolo: I tie the regression set to the diff, and I keep a written list. List ke bina regression ek feeling hai.

### 3.2 Naya aur purana

:::steps
title: Naya aur purana
subtitle: Jaise Flipkart aur Naya aur purana
nodes: New | Old | Both | Report
captions: feature | guard | suites | page
pill: ok | focus
step: 1. New | Naye rule ka functional case alag hai. | focus: 0
step: 2. Old | Purane rule ka regression case alag hai. | focus: 1
step: 3. Both | Dono suites ek build pe chal sakti hain. | focus: 2
step: 4. Report | Report mein type ka count alag rakho. | focus: 3
:::

Ek change mein naya rule aur purane rules dono hote hain. Unhe ek case mein mat milao. Naya sort order functional case hai: price low to high pe pehla item sabse sasta hai. Purana notebook filter regression case hai: title match ab bhi waisa hai. Agar aap dono expects ek case mein rakhoge to fail yeh nahi batayega sort toota ya filter toota. Alag cases, alag titles, same build. Report mein likho functional 1 pass, regression 3 pass, ya jo result ho. Is split se release decision ko pata hota hai naya kaam hai ya purana toota hai.

Regression case ko update karna bhi ek faisla hai. Agar product ne jaan boojh kar expected badla, purana expected ab galat hai. Aap case ko tab badalte ho jab requirement change likhi ho. Aap case ko isliye nahi badalte kyunki woh fail ho raha hai aur aap green chahte ho. Woh habit bugs ko chhupa deti hai. Lesson rule: expected tab badlo jab change note mein naya result likha ho. Note na ho to fail ko fail rehne do aur sawal likho. Yeh line quality ka hissa hai. Agle chapters boundary se expected ko aur tight banayenge. Type pehle yeh batati hai ki aap purane result ki hifazat kar rahe ho.

## 4. Aur type names

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Aur type names
subtitle: Jaise Flipkart naam jo baad mein khulenge dikhaye
nodes: Speed | Ease | Safety | Later
captions: time | use | protect | track
pill: ok | focus
step: 1. Speed | Performance type time aur load poochta hai. | focus: 0
step: 2. Ease | Usability type samajhne ki aasani poochti hai. | focus: 1
step: 3. Safety | Security type protection ka naam hai, detail baad mein. | focus: 2
step: 4. Later | Is chapter mein unhe functional case mein mat ghusaao. | focus: 3
:::

### 4.1 Jo abhi sirf naam hain

:::steps
title: Jo abhi sirf naam hain
subtitle: Jaise Flipkart aur Jo abhi sirf naam hain
nodes: Speed | Ease | Safety | Later
captions: time | use | protect | track
pill: ok | focus
step: 1. Speed | Performance type time aur load poochta hai. | focus: 0
step: 2. Ease | Usability type samajhne ki aasani poochti hai. | focus: 1
step: 3. Safety | Security type protection ka naam hai, detail baad mein. | focus: 2
step: 4. Later | Is chapter mein unhe functional case mein mat ghusaao. | focus: 3
:::

Kuch types ka naam aap abhi yaad rakhte ho aur unka gehra kaam baad ke tracks mein karte ho. Performance testing poochti hai ki rule time aur load pe kaise rehta hai. Uske numbers is chapter mein nahi hain, kyunki woh alag course hai aur lesson assumptions honge. Usability poochti hai ki naya user bina coach ke search kar sakta hai ya nahi. Security testing ka naam yahan sirf itna hai ki aap unauthorized access ko functional cart case mein chhupakar pass nahi karte. Agar aapko shak hai ki koi data leak ho sakta hai, to aap use alag type likhte ho aur us track ke teacher ya senior se scope poochte ho. Is fundamentals chapter ka focus functional, smoke, sanity, regression hai.

Non-functional ek umbrella shabd hai in names ke liye. Interview mein umbrella se kaam nahi chalta. Aap specific type bolo. 'Humne non-functional kar liya' sunne wale ko yeh nahi batata ki aapne speed dekhi, wording dekhi, ya access dekha. Specific naam se suite banti hai. Aap ek paper pe char columns bana sakte ho: functional, smoke, sanity, regression. Baaki names ek side note mein 'later' likh do. Flipkart jaisi site pe yeh sab types chalte honge, yahan aap unka schedule claim nahi karte. Aap apne lesson cart pe char columns bharte ho. Isse type aur level ka farq aapke notes mein dikhai deta hai.

### 4.2 Label kaise lagao

:::steps
title: Label kaise lagao
subtitle: Jaise Flipkart aur Label kaise lagao
nodes: Level | Type | Title | Suite
captions: size | why | name | folder
pill: ok | focus
step: 1. Level | Pehle size choose karo. | focus: 0
step: 2. Type | Phir maqsad choose karo. | focus: 1
step: 3. Title | Dono shabd title mein aa sakte hain. | focus: 2
step: 4. Suite | Suite type ke hisaab se alag hoti hai. | focus: 3
:::

Label lagane ka order yaad rakho. Pehle level: unit, integration, system, ya acceptance. Phir type: functional, smoke, sanity, ya regression. Title example: 'system functional: notebook search lists the lesson item first'. Doosra: 'system smoke: demo user reaches the cart'. Teesra: 'system sanity: qty 2 stays 2 after the fix'. Chautha: 'system regression: empty search keeps the previous list'. Char titles ek hi level pe hain aur type alag hai. Isse aap dikhate ho ki aap shabd mix nahi karte. Agar title mein sirf verify search hai, to na level pata hai na type. Us title ko rewrite karo.

Aaj ka kaam char titles likhna hai aur har ek ke neeche ek expected result. Phir decide karo kaun sa smoke mein rahega aur kaun sa sirf regression mein. Smoke mein wahi rakho jo build ki jaan bataye. Regression mein wahi rakho jo purana rule ho. Sanity tab likho jab ek bug id ho. Functional naye rule pe likho. Yeh sorting baad ki automation ka folder banegi. Abhi paper kaafi hai. Agle chapter mein boundary aayegi, jahan aap range ke edge pe included aur excluded values print karoge. Type pehle yeh pakka karti hai ki aap jaante ho aap kis sawal ka suite bana rahe ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The type tells us why we are testing. The level tells us how large the piece is. | Type maqsad hai, level size hai.
line: Smoke asks whether the build is alive. | Smoke poochta hai build zinda hai ya nahi.
line: Sanity reruns the fixed bug and one neighbour. | Sanity fix aur ek padosis ko dubara chalti hai.
line: Regression guards behaviour that used to pass. | Regression purane pass ko bachati hai.
line: I will not change an expected result only to make a case green. | Sirf green ke liye expected nahi badalta.
line: One case should ask one question. | Ek case ek sawal pooche.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Functional check.** Functional testing feature ke rule ko check karti hai, speed ya rang ko nahi. Lesson rule: search word 'notebook' pe sirf woh items aayen jinke title mein notebook ho, aur out-of-stock items list ke end pe hon. Aap expected result mein item ka naam likhte ho, 'list looks fine' nahi. Agar galat item upar aa jaye to yeh functional fail hai. Agar list sahi ho lekin do second late ho, to woh alag type ka sawal hai, performance ka, jo baad ke track mein hai. Abhi functional case ko time se mat milao. Ek case ek rule. Is discipline se bug report seedha rehta hai.
- **2. Smoke aur sanity.** Smoke test ka kaam yeh dekhna hai ki build test karne layak hai. Yeh gehra functional suite nahi hai. Lesson smoke char kadam hai: demo login, notebook search pe kam se kam ek item, us item ko cart mein daalna, checkout ka pehla screen. Har kadam ka expected result ek line hai. Agar login hi fail ho, aap aage nahi badhte. Aap build ko blocked likhte ho smoke pe. Team ko pata chalta hai gehre cases chalane ka time nahi hai. Smoke ko roz ya har deploy pe chala sakte ho kyunki woh chhota hai. Lesson mein char cases hain. Kisi company ka official smoke count yahan nahi hai.
- **3. Regression.** Regression testing yeh poochti hai ki jo pehle theek tha woh change ke baad bhi theek hai. Aap naya feature prove nahi kar rahe. Aap purane rules ki hifazat kar rahe ho. Lesson: search sort change hua. Regression mein aap notebook search, empty search, aur cart qty ke purane cases chalate ho kyunki sort change ne list order chhua hai aur cart ko nahi chhuna chahiye tha. Har case ka expected result purana hi rehta hai. Agar cart qty bigad jaye to yeh regression fail hai, naya feature fail nahi. Bug report mein likho: this used to pass on the previous build. Build id dono likho.
- **4. Aur type names.** Kuch types ka naam aap abhi yaad rakhte ho aur unka gehra kaam baad ke tracks mein karte ho. Performance testing poochti hai ki rule time aur load pe kaise rehta hai. Uske numbers is chapter mein nahi hain, kyunki woh alag course hai aur lesson assumptions honge. Usability poochti hai ki naya user bina coach ke search kar sakta hai ya nahi. Security testing ka naam yahan sirf itna hai ki aap unauthorized access ko functional cart case mein chhupakar pass nahi karte. Agar aapko shak hai ki koi data leak ho sakta hai, to aap use alag type likhte ho aur us track ke teacher ya senior se scope poochte ho. Is fundamentals chapter ka focus functional, smoke, sanity, regression hai.

## Practice Questions

1. Smoke aur sanity mein farq kya hai?

:::answer
**Jawab:** Smoke chauda aur uthla hota hai, build zinda hai ya nahi. Sanity patla hota hai, ek fix aur ek padosis.

1. Smoke login, search, cart, checkout door dekhta hai.
2. Sanity bug wale data ko dubara chalata hai.
3. Smoke fail pe aage ke cases roko.
4. Sanity green poora product safe nahi kehta.

**Edges:** Dono ko ek suite naam mat do.
:::

2. Regression kis sawal ka jawab hai?

:::answer
**Jawab:** Jo pehle theek tha, kya woh is change ke baad bhi theek hai? Expected result purana rehta hai jab tak change note naya result na likhe.

1. Change ka area likho.
2. Us area ke purane cases chuno.
3. Naya fail ko alag mark karo.
4. List ke bina regression ek feeling hai.

**Edges:** Fail ko green karne ke liye expected mat badlo.
:::

3. Functional case ka expected result kaisa hona chahiye?

:::answer
**Jawab:** Rule ka concrete result, jaise item name ya message text. 'Looks fine' kaafi nahi hai.

1. Ek case mein ek rule rakho.
2. Empty aur unknown ko alag rows do.
3. Message requirement se lo.
4. Time ko functional case mein mat milao.

**Edges:** Agar message requirement mein nahi hai to sawal likho, guess se pass mat karo.
:::

4. Level aur type ek case pe kaise likhte ho?

:::answer
**Jawab:** Pehle level, phir type, phir behaviour. Example: system smoke, demo user reaches the cart.

1. Unit ya system size hai.
2. Smoke ya regression maqsad hai.
3. Title mein dono shabd rakh sakte ho.
4. Verify search akela kaafi nahi.

**Edges:** Char titles same level pe alag type dikha sakte hain.
:::

5. Smoke mein kitne cases rakhoge?

:::answer
**Jawab:** Itne ki main path ka darwaza dikhe. Lesson mein char: login, search, cart, checkout door. Yeh company count nahi hai.

1. Har step ka ek line expected rakho.
2. Login fail pe ruk jao.
3. Build ko blocked likho, poora product fail nahi.
4. Suite ka naam smoke rakho.

**Edges:** Smoke red akela ticket nahi hai. Step aur build id chahiye.
:::

6. Performance type ko functional case mein kyun nahi milate?

:::answer
**Jawab:** Functional rule sahi hai ya nahi yeh poochta hai. Performance time aur load poochti hai. Ek case mein dono expects fail ko dhundla karte hain.

1. Functional mein item name likho.
2. Time ko alag type rakho.
3. Numbers baad ke track mein lesson assumptions honge.
4. Security concern ko bhi alag label do.

**Edges:** Umbrella shabd non-functional se interview mein kaam nahi chalta.
:::

## Assignment

Lesson search aur cart pe char titles likho: functional, smoke, sanity, regression. Har title mein level bhi ho, jaise system functional. Har ek ke neeche ek expected result likho. Ek line mein batao smoke mein kaun rahega aur regression mein kaun. Sanity ke liye ek imaginary bug id use karo, jaise BUG-7, jo aapka lesson id hai. Company ka private case copy mat karna.

## Q&A

:::qa
Smoke test kya prove karta hai?
---
Smoke yeh prove karta hai ki build ke main path ka darwaza khulta hai. Lesson mein login, search, cart, aur checkout ka pehla screen hota hai. Yeh gehra functional suite nahi hai.

Agar ek kadam fail ho to aap aage nahi badhte aur build ko blocked likhte ho. Ticket mein step, build id, aur actual result hota hai. Smoke red akela kaafi nahi. Counts company ke nahi, lesson ke hain.
:::

:::qa
Sanity test kab chalate ho?
---
Jab ek chhota fix aaya ho aur poora regression ka time na ho. Aap bug wala data dubara chalate ho aur ek padosis input dekhte ho. Poori catalogue is suite mein nahi aati.

Sanity se pehle smoke hona chahiye, taaki login toota ho to aap qty bug na dhundo. Green sanity ka claim chhota rakho: yeh fix is build pe hold karta hai. Poora product safe hai, yeh sentence mat bolo.
:::

:::qa
Regression case ka expected result kab badalte ho?
---
Jab change note mein naya result likha ho. Purana expected tab galat ho jata hai jab product ne jaan boojh kar behaviour badla ho. Likha hua note evidence hai.

Fail ko green karne ke liye expected badalna bugs chhupata hai. Note na ho to fail rehne do aur sawal likho. Dono build ids report mein rakho taaki pata chale yeh pehle pass hota tha.
:::

:::qa
Functional aur regression ek hi case mein kyun nahi rakhte?
---
Dono ka expected alag sawal hai. Naya sort order yeh poochta hai pehla item sasta hai ya nahi. Purana filter yeh poochta hai title match ab bhi hai ya nahi.

Ek case mein dono hon to fail yeh nahi batata kaun sa rule toota. Alag titles, same build, alag counts. Release decision ko naya kaam aur purana tootna alag dikhna chahiye.
:::

:::qa
Non-functional testing ka interview jawab kaisa hoga?
---
Aap umbrella ko tod kar naam loge: performance time aur load, usability samajhna, security access. Phir bolo is fundamentals chapter mein aapne functional, smoke, sanity, aur regression likhe.

Aap yeh nahi kahoge ki non-functional ho gaya. Specific suite ka naam bataoge. Performance numbers baad ke track mein lesson assumptions honge, company traffic nahi.
:::

:::qa
Type aur level mix hone se kya hota hai?
---
Log yeh nahi samajh pate suite kitni der chalegi aur fail kis layer ka hai. Verify search jaise title mein na size hai na maqsad.

Order yeh rakho: level, phir type, phir behaviour. System smoke aur unit regression alag suites hain. Is se time aur debug dono saaf rehte hain.
:::

