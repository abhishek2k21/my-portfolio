---
title: Components
slug: components
section: react
code: js
description: "Component ek function hai jo input leta hai aur screen ke ek hisse ka description return karta hai. Chhote functions milkar page banate hain."
tags: [react, component, tree, render]
---

## Introduction

A component woh idea hai jiska naam pehle lena chahiye. Component ek function hai jo input leta hai aur screen ke ek tukde ka description return karta hai, koi painted pixel nahi. Netflix ki row ek function ho sakti hai jo title leti hai aur us title card ka description return karti hai. Sample p aur Hello Asha print karta hai, jo description hai, browser window nahi. React library baad mein descriptions ko screen banati hai. Yeh lesson Node stand-in use karta hai kyunki CI React nahi chalata. Bolte waqt function ko description se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Log kehte hain component ek HTML file hai, ya aisi class jo hamesha DOM ko chhuti hai. Function ka kaam describe karna hai. Paint baad ka step hai jo yeh model nahi karta. Definition function aur description ke saath bolo, phir return hua object dikhao. Netflix title card ki function text aur type return karti hai. Is lesson mein woh browser API call nahi karti. Component ek function hai jo screen ke tukde ka description return karti hai.

## 1. Ek function

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Ek function
subtitle: Jaise Netflix title card function kaise description deti hai dikhaye
nodes: Input | Function | Out
captions: name | Greeting | text
pill: ok | focus
step: 1. Input | Naam props se aata hai. | focus: 0
step: 2. Function | Greeting woh component hai. | focus: 1
step: 3. Out | Text Hello Asha description hai. | focus: 2
:::

### 1.1 Definition

:::steps
title: Definition
subtitle: Jaise Netflix aur Definition
nodes: Input | Function | Out
captions: name | Greeting | text
pill: ok | focus
step: 1. Input | Naam props se aata hai. | focus: 0
step: 2. Function | Greeting woh component hai. | focus: 1
step: 3. Out | Text Hello Asha description hai. | focus: 2
:::

Greeting woh idea hai jiska naam pehle lena chahiye. Greeting props leti hai aur aisa object return karti hai jiska text Hello plus naam hai, jo screen ke paragraph ki jagah hai. Asha ke liye Netflix greeting p print karti hai aur phir Hello Asha, taaki bina browser ke description dikhe. Dimagh mein naam Ravi kar do. Text Hello Ravi banna chahiye aur type p hi rehna chahiye. File ka comment concept-model kehta hai, iska matlab yeh asli React renderer nahi hai. Bolte waqt props ko return hua object se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Function description return karne ki jagah seedha global string mein likh deti hai. Chhupi hui write test karna mushkil hai, aur doosri call pehli view ko overwrite kar sakti hai. Object return karo. Caller ko print karne do ya React ko render karne do. Sample return hue fields print karta hai, isliye test bina global ke unhe padh sakta hai. Component description return karta hai. Woh view ko global mein nahi chhupata.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Component ek function hai jo screen ka description return karta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js GreetingView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Greeting(props) {
  return { type: "p", text: "Hello " + props.name };
}
const view = Greeting({ name: "Asha" });
console.log(view.type);
console.log(view.text);
```

**Expected output**

```output
p
Hello Asha
```

### 1.2 Capital naam

:::steps
title: Capital naam
subtitle: Jaise Netflix aur Capital naam
nodes: Name | Tag | Read
captions: Greeting | p | type
pill: ok | focus
step: 1. Name | Component ka naam capital se shuru hota hai. | focus: 0
step: 2. Tag | p chhota built-in tag hai. | focus: 1
step: 3. Read | Model mein type string p hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Capital versus lower hai. React capital naam ko aapka component maanti hai aur chhote naam ko host tag, jaise p ya div. Netflix card ka component TitleCard naam se ho sakta hai, jabki uske andar ka paragraph chhota tag p hi rahe. Agar aap Greeting ko greeting kar do, to asli JSX file tag dhoondhegi, aapki function nahi. Hamara model tag ke liye string type use karta hai aur component ke liye function, yahi split hai. Bolte waqt capital naam ko chhota tag se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Naye component ka naam card rakh diya jaata hai, aur team sochti hai React use call kyun nahi karti. Chhota naam tag ka matlab hai. Function unused padhi rehti hai kyunki naam component jaisa dikha hi nahi. Use Card naam do, aur parent se Card call karo. Netflix ki cards ki row ka naam Card ya TitleCard hona chahiye, card nahi. Main component ke naam capital letter se shuru karta hoon taaki woh tags ki tarah na padein.

## 2. Tree

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Tree
subtitle: Jaise Netflix list ke andar lines kaise judti hain dikhaye
nodes: Parent | Child | Tree
captions: ShowList | Line | ul
pill: ok | focus
step: 1. Parent | ShowList labels leti hai. | focus: 0
step: 2. Child | Line ek label ka item hai. | focus: 1
step: 3. Tree | Print ul aur Idli,Dosa hai. | focus: 2
:::

### 2.1 Parent aur child

:::steps
title: Parent aur child
subtitle: Jaise Netflix aur Parent aur child
nodes: Parent | Child | Tree
captions: ShowList | Line | ul
pill: ok | focus
step: 1. Parent | ShowList labels leti hai. | focus: 0
step: 2. Child | Line ek label ka item hai. | focus: 1
step: 3. Tree | Print ul aur Idli,Dosa hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A tree kya hai. Parent component child components ko call karta hai, aur return values descriptions ke tree mein ghus jaati hain. Do titles ki Netflix list ul print karti hai aur phir Idli,Dosa, jo do children ko pakda hua parent hai. Children array gino. Woh utni honi chahiye jitni labels aapne bheji. Data arguments se neeche jaata hai. Child parent ke local variables mein haath nahi dalta. Bolte waqt parent ko child se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Child parent file se secret list import kar leta hai, labels lene ki jagah. Child phir sirf usi ek parent ke paas kaam karta hai, aur test ko secret banana padta hai. Labels props se bhejo, aur child ko akele usable rakho. Line Netflix title ya help label dono render kar sakti hai, jab tak use text mile. Parents data neeche bhejte hain. Children parent ke secrets import nahi karte.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Bada component chhote components ko call karke tree banata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ShowList.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Line(props) {
  return { type: "li", text: props.label };
}
function ShowList(props) {
  return { type: "ul", children: props.labels.map((label) => Line({ label })) };
}
const view = ShowList({ labels: ["Idli", "Dosa"] });
console.log(view.type);
console.log(view.children.map((item) => item.text).join(","));
```

**Expected output**

```output
ul
Idli,Dosa
```

### 2.2 Ek kaam

:::steps
title: Ek kaam
subtitle: Jaise Netflix aur Ek kaam
nodes: Job | List | Reuse
captions: label | many | again
pill: ok | focus
step: 1. Job | Line sirf label dikhati hai. | focus: 0
step: 2. List | ShowList kai lines jodti hai. | focus: 1
step: 3. Reuse | Line doosri list mein bhi chal sakti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition One job hai. Jo component ek kaam kare use reuse kar sakte ho, aur jo paanch kaam kare woh aisa page ban jaata hai jise hila na sako. Netflix ka play button apna component ho sakta hai, hero pe aur row pe, do baar copy karne ki jagah. Agar aap kaam ko teen shabdon mein naam na de sako, to function shayad zyada kar rahi hai. Bina doosre use ke todna bhi shor hai. Tab tak ruko jab tukda dohraaye ya test chhoti function chahe. Bolte waqt ek kaam ko poora page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Pehle draft mein har div component ban jaati hai. Tree gehra ho jaata hai, aur reader ek title dekhne ke liye files mein koodta hai. Component tab nikalo jab tukda dohraaye, uska naam ho, ya use apna test chahiye. Netflix title aur uska play button do components ho sakte hain. Beech ki spacing div inline reh sakti hai. Main component ek dohraaye hue kaam ke liye nikalta hoon, har tag ke liye nahi.

## 3. Same input

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Same input
subtitle: Jaise Netflix same props pe same description kyun honi chahiye dikhaye
nodes: Props | Same | Guess
captions: in | out | no
pill: ok | focus
step: 1. Props | Input props hain. | focus: 0
step: 2. Same | Same props same text den. | focus: 1
step: 3. Guess | Screen ko guess nahi karna chahiye. | focus: 2
:::

### 3.1 Pure render

:::steps
title: Pure render
subtitle: Jaise Netflix aur Pure render
nodes: Props | Same | Guess
captions: in | out | no
pill: ok | focus
step: 1. Props | Input props hain. | focus: 0
step: 2. Same | Same props same text den. | focus: 1
step: 3. Guess | Screen ko guess nahi karna chahiye. | focus: 2
:::

Pure render woh idea hai jiska naam pehle lena chahiye. Pure render ka matlab hai same props same description den, bina clock ya network ke chhupe hue read ke. Wednesday title ka Netflix card un props pe har baar wahi title return kare. Function ko Asha ke saath do baar call karo. Dono texts Hello Asha hone chahiye. React kaam chhod sakti hai jab woh is rule pe bharosa kare. Render ke dauran surprise write us bharose ko todti hai. Bolte waqt props ko description se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Component render ke dauran current time padh leta hai taaki greeting fresh lage. Same naam ki do calls ab alag hain, aur test text nahi jaan sakta. Agar time sach mein chahiye to use prop se bhejo, ya render ke bahar update karo. Netflix continue-watching label progress number prop se le sakta hai, render ke dauran storage padhne ki jagah. Same props, same description. Extra facts main render ke dauran padhne ki jagah andar bhejta hoon.

### 3.2 Description, paint nahi

:::steps
title: Description, paint nahi
subtitle: Jaise Netflix aur Description, paint nahi
nodes: Return | React | CI
captions: object | later | node
pill: ok | focus
step: 1. Return | Function object return karti hai. | focus: 0
step: 2. React | React baad mein screen banati hai. | focus: 1
step: 3. CI | CI sirf Node model chalata hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Render versus paint hai. Yahan render ka matlab function chala kar description lena hai. Paint baad ka step hai jo pixels screen pe rakhta hai. Netflix page ka render title cards ka tree bana sakta hai, aur browser us tree ko baad mein paint karta hai. Hamare prints description hain. CI mein koi window nahi hai, aur comment file ko concept model kehta hai. In shabdon ko alag rakhne se aap DOM calls ko component function ke andar nahi rakhte. Bolte waqt render ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Component function body ke dauran text set karne ke liye DOM method call kar deta hai. Description aur paint mil jaate hain, aur test ko nakli document chahiye. Text description mein return karo, aur renderer ko use lagane do. Greeting sample Hello Asha return karta hai. Woh document dhoondta nahi. Component description return karta hai. React paint karti hai. Meri Node file sirf return ko model karti hai.

## 4. Kaise bolen

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kaise bolen
subtitle: Jaise Netflix definition ko interview mein kaise bolein dikhaye
nodes: Function | Input | Out
captions: is | props | description
pill: ok | focus
step: 1. Function | Pehle function kaho. | focus: 0
step: 2. Input | Phir input ya props kaho. | focus: 1
step: 3. Out | Aakhir mein description kaho. | focus: 2
:::

### 4.1 Ek sentence

:::steps
title: Ek sentence
subtitle: Jaise Netflix aur Ek sentence
nodes: Function | Input | Out
captions: is | props | description
pill: ok | focus
step: 1. Function | Pehle function kaho. | focus: 0
step: 2. Input | Phir input ya props kaho. | focus: 1
step: 3. Out | Aakhir mein description kaho. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Sentence yeh hai: component ek function hai jo input leta hai aur screen ke tukde ka description return karta hai. Aap jod sakte ho ki Netflix title card aisi hi ek function hai, aur row kai cards ka parent hai. Ise ek baar HTML shabd ke bina bolo. Agar HTML hi poora jawab ho, to definition gayab hai. Phir capital naam aur tree ka zikr karo agar woh poochein ki tukde kaise judte hain. Bolte waqt function ko description se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab virtual DOM se shuru hota hai aur function kabhi nahi kehta. Beginner sunne wale ko definition chahiye thi, aur jargon ne use chhod diya. Pehle function wali sentence do. Virtual DOM tab jodo jab woh poochein React aage kya karti hai. Netflix interview ka jawab Greeting model se bhi ho sakta hai: input naam, output Hello Asha. Component ek function hai jo description return karti hai. Main yeh kisi jargon se pehle kehta hoon.

### 4.2 Model ki seema

:::steps
title: Model ki seema
subtitle: Jaise Netflix aur Model ki seema
nodes: Node | React | Mark
captions: runs | real | comment
pill: ok | focus
step: 1. Node | Node object print karta hai. | focus: 0
step: 2. React | Asli React elements banati hai. | focus: 1
step: 3. Mark | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in ek plain Node function hai jo object return karti hai, taaki bina React install kiye idea dikhe. CI ki Netflix lesson Greeting se Hello Asha print karti hai aur ShowList se Idli,Dosa. File kholo aur concept-model comment dhoondo, usse pehle ki object ko asli React element maan lo. Shape seekhne ki shape hai: function in, description out. Library ka exact object yeh seekhne ke liye zaroori nahi. Bolte waqt model ko library se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Reader return hue object ko asli app mein copy karta hai aur expect karta hai ki React use accept kare. Model ek picture hai. Asli elements React ke apne functions se aate hain. Definition yahan seekho, aur asli app mein capital function se JSX return karo. Netflix app title ke liye JSX use karegi, jo agla chapter text mein dikhata hai, jabki is chapter ka program plain Node rehta hai. Yeh file component ko model karti hai. Asli app React use karti hai, aur idea phir bhi function in, description out hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A component is a function that returns a description of a piece of the screen. | Yeh definition function aur description dono bolti hai.
line: A capital name is my component. A lowercase name is a tag. | card naam tag ban jaata hai.
line: Parents pass data down through props. | Child parent ke secret variable nahi padhta.
line: Same props should return the same description. | Render ke andar clock mat padho, yeh test todta hai.
line: Render builds a description. Paint comes later. | DOM call function ke andar galat jagah hai.
line: This file is a stand-in. Real React builds the elements. | Comment concept-model kehta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ek function.** Greeting woh idea hai jiska naam pehle lena chahiye. Greeting props leti hai aur aisa object return karti hai jiska text Hello plus naam hai, jo screen ke paragraph ki jagah hai. Asha ke liye Netflix greeting p print karti hai aur phir Hello Asha, taaki bina browser ke description dikhe. Dimagh mein naam Ravi kar do. Text Hello Ravi banna chahiye aur type p hi rehna chahiye. File ka comment concept-model kehta hai, iska matlab yeh asli React renderer nahi hai. Bolte waqt props ko return hua object se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Tree.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A tree kya hai. Parent component child components ko call karta hai, aur return values descriptions ke tree mein ghus jaati hain. Do titles ki Netflix list ul print karti hai aur phir Idli,Dosa, jo do children ko pakda hua parent hai. Children array gino. Woh utni honi chahiye jitni labels aapne bheji. Data arguments se neeche jaata hai. Child parent ke local variables mein haath nahi dalta. Bolte waqt parent ko child se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Same input.** Pure render woh idea hai jiska naam pehle lena chahiye. Pure render ka matlab hai same props same description den, bina clock ya network ke chhupe hue read ke. Wednesday title ka Netflix card un props pe har baar wahi title return kare. Function ko Asha ke saath do baar call karo. Dono texts Hello Asha hone chahiye. React kaam chhod sakti hai jab woh is rule pe bharosa kare. Render ke dauran surprise write us bharose ko todti hai. Bolte waqt props ko description se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolen.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Sentence yeh hai: component ek function hai jo input leta hai aur screen ke tukde ka description return karta hai. Aap jod sakte ho ki Netflix title card aisi hi ek function hai, aur row kai cards ka parent hai. Ise ek baar HTML shabd ke bina bolo. Agar HTML hi poora jawab ho, to definition gayab hai. Phir capital naam aur tree ka zikr karo agar woh poochein ki tukde kaise judte hain. Bolte waqt function ko description se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Component ki definition kya hai?

:::answer
**Jawab:** Component ek function hai jo input leta hai aur screen ke ek tukde ka description return karta hai.

1. Greeting props se naam leti hai.
2. Return object type p aur text Hello Asha hai.
3. Yeh React runtime nahi, concept model hai.

**Edges:** Component screen ko seedha paint nahi karta.
:::

2. Chhota component bade se alag kyun hai?

:::answer
**Jawab:** Chhota component ek kaam karta hai, isliye use dobara use karna aur test karna aasan hota hai.

1. Line sirf ek label return karti hai.
2. ShowList lines ko jodkar list banati hai.
3. Naam Idli aur Dosa alag items rehte hain.

**Edges:** Bahut chhote components bina wajah ke file ko tod dete hain.
:::

3. Return value screen kaise banati hai?

:::answer
**Jawab:** Function description return karti hai, aur React us description ko screen pe lagata hai.

1. Hamara model object return karta hai.
2. Asli React elements banata hai.
3. CI mein framework nahi chalta.

**Edges:** Return ke andar DOM method call karna galat jagah hai.
:::

4. Naam capital letter kyun hota hai?

:::answer
**Jawab:** Capital name batata hai ki yeh aapka component hai, chhota naam built-in tag jaisa padha jaata hai.

1. Greeting capital hai.
2. p chhota tag hai.
3. Model mein type p string hai.

**Edges:** galti se chhota naam component ko tag bana deta hai.
:::

5. Pure function jaisa component kya hai?

:::answer
**Jawab:** Same props pe component ko same description deni chahiye, taaki screen guess na kare.

1. Asha hamesha Hello Asha de.
2. Andar random time mat padho.
3. Data props se aaye.

**Edges:** Render ke andar network call screen ko har baar badal sakti hai.
:::

6. Tree ka matlab kya hai?

:::answer
**Jawab:** Jo component doosre ko call kare woh parent hai, aur jo call ho woh child hai.

1. ShowList parent hai.
2. Line child hai.
3. Children array mein dono labels hain.

**Edges:** Child ko parent ke private variables seedha nahi milte.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek function likho jo naam le aur Hello plus naam wala object return kare, phir use print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Netflix ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Interview mein component ko ek line mein kaise kahoge?
---
Seedha jawab yeh hai. Component ek function hai jo input leta hai aur screen ke ek tukde ka description return karta hai. Greeting props se naam leti hai. Netflix jaisa chhota scene yeh point pakad leta hai. Return object type p aur text Hello Asha hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Component screen ko seedha paint nahi karta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh React runtime nahi, concept model hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab poochein, function aur description wale words use karo.
:::

:::qa
Ek hi function mein poora page kyun nahi likhte?
---
Seedha jawab yeh hai. Chhota component ek kaam karta hai, isliye use dobara use karna aur test karna aasan hota hai. Line sirf ek label return karti hai. Netflix jaisa chhota scene yeh point pakad leta hai. ShowList lines ko jodkar list banati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut chhote components bina wajah ke file ko tod dete hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Naam Idli aur Dosa alag items rehte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab doosri jagah same tukda dikhe, tab naya component banao.
:::

:::qa
React is description ko paint kaun karta hai?
---
Seedha jawab yeh hai. Function description return karti hai, aur React us description ko screen pe lagata hai. Hamara model object return karta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Asli React elements banata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Return ke andar DOM method call karna galat jagah hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. CI mein framework nahi chalta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab paint ki baat aaye, bolo React description ko screen se milata hai.
:::

:::qa
chhota naam aur bada naam React mein kya badalta hai?
---
Seedha jawab yeh hai. Capital name batata hai ki yeh aapka component hai, chhota naam built-in tag jaisa padha jaata hai. Greeting capital hai. Netflix jaisa chhota scene yeh point pakad leta hai. p chhota tag hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. galti se chhota naam component ko tag bana deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model mein type p string hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya component banao, pehla letter bada rakho.
:::

:::qa
Same input pe alag output kyun problem hai?
---
Seedha jawab yeh hai. Same props pe component ko same description deni chahiye, taaki screen guess na kare. Asha hamesha Hello Asha de. Netflix jaisa chhota scene yeh point pakad leta hai. Andar random time mat padho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Render ke andar network call screen ko har baar badal sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Data props se aaye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab data bahar se chahiye, use render ke bahar rakho.
:::

:::qa
Parent aur child ko kaise pehchanoge?
---
Seedha jawab yeh hai. Jo component doosre ko call kare woh parent hai, aur jo call ho woh child hai. ShowList parent hai. Netflix jaisa chhota scene yeh point pakad leta hai. Line child hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Child ko parent ke private variables seedha nahi milte. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Children array mein dono labels hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab data neeche bhejna ho, props se bhejo.
:::

