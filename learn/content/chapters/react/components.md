---
title: Components
slug: components
section: react
code: js
description: "Component ek function hai jo input leta hai aur screen ke ek hisse ka description return karta hai. Chhote functions milkar page banate hain."
tags: [react, component, tree, render]
---

## Introduction

Component ek aisa function hai jo input leta hai aur screen ke ek hisse ka description return karta hai, seedha pixels paint nahi karta. Jaise Netflix ki ek row aisa function ho sakti hai jo title leti hai aur us title card ka description return karti hai. Neeche diya gaya sample `p` aur `Hello Asha` print karta hai—woh returned object description hai, koi browser window nahi. React baad mein in descriptions ko asli screen banata hai, jabki yeh lesson Node stand-in use karta hai kyunki CI mein React nahi chalta. Samjhate waqt component function aur uske returned description ko alag-alag rakho.

Yeh mat samjho ki component koi HTML file hai ya aisi class jo seedha DOM ko badalti hai. Function ka kaam sirf UI ko describe karna hai; screen par paint karna baad ka step hai jo yeh model nahi karta. Netflix title card ka function sirf text aur type return karta hai, bina kisi browser API ko call kiye.

## 1. Ek function

### 1.1 Definition

`Greeting` `props` leta hai aur ek object return karta hai jiska text `"Hello "` plus naam hota hai, jo screen par ek paragraph ka stand-in hai. Asha ke liye Netflix greeting `p` aur `Hello Asha` print karti hai, taaki bina browser ke description dikh sake. Agar aap naam badal kar Ravi kar do, to text `Hello Ravi` ho jayega aur type `p` hi rahega. File mein `concept-model` comment batata hai ki yeh asli React renderer nahi hai. Bolte waqt input `props` ko returned description object se alag samjho.

Component ko kabhi aise mat likho ki woh description return karne ki jagah seedha kisi global variable mein likh de. Chhupe hue side-effect writes test karna mushkil hota hai, aur doosri call pehle view ko overwrite kar sakti hai. Hamesha description object return karo taaki caller use print kar sake ya React use render kar sake. Hamara sample returned fields print karta hai taaki test bina kisi global state ke unhe verify kar sake.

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

React capital naam ko aapka apna component maanta hai aur lowercase naam ko `p` ya `div` jaisa built-in host tag maanta hai. Netflix card component ka naam `TitleCard` ho sakta hai, jabki uske andar ka paragraph lowercase tag `p` hi rehta hai. Agar aap `Greeting` ka naam `greeting` rakh doge, to asli JSX compiler aapke function ko call karne ke bajaye ek host tag dhoondhega. Hamara model bhi yahi split rakhta hai: host tags ke liye string `type` aur components ke liye function.

Ek common galti yeh hai ki naye component ka naam `card` rakh diya jaata hai aur phir team sochti hai ki React use call kyun nahi kar raha. Lowercase naam ka matlab host tag hota hai, isliye function unused reh jaata hai. Use `Card` naam do aur parent se `Card` call karo—Netflix ke cards ki row mein `Card` ya `TitleCard` use hona chahiye, `card` nahi.

## 2. Tree

### 2.1 Parent aur child

Parent component child components ko call karta hai, aur unke return values milkar descriptions ka ek tree banate hain. Do titles ki Netflix list `ul` aur `Idli,Dosa` print karti hai, jo do children ko hold karne wala parent hai. `children` array ki length utni hi hoti hai jitne labels aapne pass kiye. Data arguments ke zariye neeche aata hai, isliye child parent ke local variables mein haath nahi dalta.

Aisa mat karo ki child component `labels` ko props se lene ki jagah parent file se koi private list import kar le. Isse child usi ek parent se bandh jaata hai aur tests ko hidden module state set up karni padti hai. `labels` ko props se bhejo taaki child akele bhi reusable rahe—`Line` Netflix title ya help label dono render kar sakta hai jab tak use text mile.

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

Jo component ek kaam kare use aasani se reuse kiya ja sakta hai, jabki jo paanch kaam kare woh aisa page ban jaata hai jise maintain karna mushkil ho. Netflix ka play button apna ek alag component ho sakta hai, jise hero banner aur row dono par reuse kiya jaye. Agar aap kisi component ka kaam kuch shabdon mein na bata sako, to woh shayad zyada kaam kar raha hai. Saath hi, bina doosre use case ke pehle hi todna bhi bekaar shor hai—tabhi alag karo jab koi hissa repeat ho ya apna test maange.

Code review mein pehle draft mein hi har `div` ko component bana dene se bacho. Zyada todne se tree gehra ho jaata hai aur reader ko ek title dekhne ke liye kai files kholni padti hain. Component tabhi nikalo jab koi hissa repeat ho, uska saaf naam ho, ya use apna test chahiye ho: Netflix title aur uska play button do components ho sakte hain, jabki beech ka spacing `div` inline reh sakta hai.

## 3. Same input

### 3.1 Pure render

Pure render ka matlab hai ki same props hamesha same description dein, bina clock, storage ya network ko chhupkar padhe. *Wednesday* title ka Netflix card unhi props par har baar wahi title return karna chahiye; `Greeting` ko `"Asha"` ke saath do baar call karne par dono baar `Hello Asha` hi milega. Jab React is rule par bharosa kar sakta hai, to woh extra kaam skip kar deta hai, jabki render ke dauran koi unexpected side effect is bharose ko tod deta hai.

Greeting ko fresh dikhane ke liye render ke dauran current time ya local storage mat padho. Isse same props par do calls alag result dengi aur test unpredictable ho jayega. Agar time ya progress chahiye, to use prop ki tarah bhejo—jaise Netflix ka continue-watching label apna progress number props se le sakta hai, render ke dauran storage padhne ki jagah.

### 3.2 Description, paint nahi

Yahan render ka matlab component function chala kar UI description lena hai, jabki paint baad ka browser step hai jo screen par pixels rakhta hai. Netflix page ka render title cards ka tree banata hai, aur browser us tree ko baad mein paint karta hai. Hamare prints description hain; CI mein koi browser window nahi hai, aur `concept-model` comment file ko isi tarah mark karta hai. In dono phases ko alag rakhne se aap component function ke andar DOM calls nahi daalte.

Component body ke andar text set karne ke liye kabhi DOM method call mat karo. Description aur paint ko milane se tests ko nakli document mock karna padta hai. Text ko description mein return karo aur renderer ko use apply karne do—`Greeting` sirf `Hello Asha` return karta hai aur kabhi document ko haath nahi lagata.

## 4. Kaise bolen

### 4.1 Ek sentence

Aap component ko ek saaf sentence mein bata sakte ho: yeh ek function hai jo input leta hai aur screen ke ek hisse ka description return karta hai. Saath mein ek example jodo—jaise cards ki row ke andar Netflix title card function—to baat turant clear ho jaati hai. Definition ko sirf "HTML" mat bolo, aur capital naam ya component tree ka zikr tabhi karo jab poocha jaye ki hisse kaise judte hain.

Jawab ko seedha "virtual DOM" se shuru mat karo bina yeh bataye ki component ek function hai. Sunne wale ko pehle basic definition chahiye hoti hai, aur bina context ke jargon baat ko uljha deta hai. `Greeting` model se shuru karo—input `name`, output `Hello Asha`—aur virtual DOM tabhi jodo jab poocha jaye ki React aage kya karta hai.

### 4.2 Model ki seema

Yeh stand-in ek plain Node function hai jo object return karta hai, taaki bina React install kiye concept samajh aa sake. CI mein `Greeting` `Hello Asha` print karta hai aur `ShowList` `Idli,Dosa`. Returned object ko asli React element samajhne se pehle `concept-model` comment dekho; yeh shape sirf core flow sikhati hai—function in, description out—bina library ke internal object format ki zaroorat ke.

Is returned plain object ko asli React app mein copy karke yeh expect mat karo ki React use seedha render kar dega. Yeh model ek teaching picture hai, jabki asli elements JSX ya React ke apne functions se bante hain. Flow yahan seekho, aur asli Netflix app mein capitalised function se JSX return karo—core idea phir bhi function in, description out hi rehta hai.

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
- **5. Edge.** Component screen ko seedha paint nahi karta.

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

