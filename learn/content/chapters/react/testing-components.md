---
title: "Testing components"
slug: testing-components
section: react
code: js
description: "Component test yeh assert karta hai ki props se sahi text bane aur click expected call kare. Empty branch alag assert hai. Sample pass print karta hai."
tags: [react, testing, assert, props]
---

## Introduction

A component test woh idea hai jiska naam pehle lena chahiye. Component test woh assert karta hai jo user notice kare: in props pe text yeh hai, aur click pe yeh callback is argument ke saath chalta hai. Zerodha ki 50 rupee price Rs 50 padhni chahiye, aur Pay onPay ko 50 ke saath call kare. Sample pass tabhi print karta hai jab dono sach hon. Agar text Rs 51 kar do, throw chalta hai aur pass kabhi print nahi hota. Yahi fail hota test hai. Yeh file concept-model hai. CI Node chalati hai, browser nahi. Asli library component render karti hai, lekin asserts wahi ideas hain. Bolte waqt text ko click se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Test private variable ka naam ya CSS class assert karta hai, aur look badalne pe toot jaata hai chahe price na badle. Woh implementation details hain. User Rs 50 dekhta hai aur yeh chahta hai ki Pay 50 bheje. Visible text aur callback argument assert karo. Jo Zerodha refactor class ka naam badle use pass line rakhni chahiye agar Rs 50 aur click ab bhi sach hon. Main woh assert karta hoon jo user dekhe aur jo click bheje. Private names assert nahi karta.

## 1. Text aur click

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Text aur click
subtitle: Jaise Zerodha price test do asserts kaise karta hai dikhaye
nodes: Props | Text | Pass
captions: 50 | Rs 50 | print
pill: ok | focus
step: 1. Props | Props rupees 50 hain. | focus: 0
step: 2. Text | Text Rs 50 hona chahiye. | focus: 1
step: 3. Pass | Sahi hone pe pass print hota hai. | focus: 2
:::

### 1.1 Output text

:::steps
title: Output text
subtitle: Jaise Zerodha aur Output text
nodes: Props | Text | Pass
captions: 50 | Rs 50 | print
pill: ok | focus
step: 1. Props | Props rupees 50 hain. | focus: 0
step: 2. Text | Text Rs 50 hona chahiye. | focus: 1
step: 3. Pass | Sahi hone pe pass print hota hai. | focus: 2
:::

Arrange, act, assert woh idea hai jiska naam pehle lena chahiye. Props arrange karo, component call karke act karo, aur assert karo ki return hua text wahi hai jo user padhe. Zerodha ka Price({ rupees: 50 }) Rs 50 ke barabar hona chahiye, warna sample pass se pehle throw karta hai. Ek assert, ek fact. Do expectations ko ek dhundhli sentence mein mat chhupao. concept-model string return karta hai. Asli renderer us string ko screen pe query karne dega. Bolte waqt arrange ko assert se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Test sirf yeh check karta hai ki function kuch truthy return kare. Rs 0 aur Rs 50 dono truthy strings hain. Bug nikal jaata hai. Exact text Rs 50 assert karo. Jo Zerodha quote Rs 0 dikhaye woh truthy check se pass ho jayegi. Main wahi exact text assert karta hoon jo user dekhe, sirf itna nahi ki string maujood hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Test yeh assert karta hai ki text Rs 50 hai aur click 50 bhejta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PriceTest.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Price(props) {
  return "Rs " + props.rupees;
}
function clickPay(props) {
  return props.onPay(props.rupees);
}
let paid = 0;
const text = Price({ rupees: 50 });
const result = clickPay({
  rupees: 50,
  onPay(n) {
    paid = n;
    return "sent";
  },
});
if (text !== "Rs 50") throw new Error("text");
if (result !== "sent") throw new Error("click");
if (paid !== 50) throw new Error("paid");
console.log("pass");
```

**Expected output**

```output
pass
```

### 1.2 Click assert

:::steps
title: Click assert
subtitle: Jaise Zerodha aur Click assert
nodes: Mock | Click | Paid
captions: onPay | 50 | same
pill: ok | focus
step: 1. Mock | Test onPay khud deta hai. | focus: 0
step: 2. Click | Click 50 bhejta hai. | focus: 1
step: 3. Paid | paid 50 hona chahiye. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A callback assert hai. Component ko nakli onPay do, click chalao, aur argument assert karo aur yeh bhi ki handler ne sent return kiya. Zerodha sample paid ko 50 karta hai aur sent return karta hai, phir pass print karta hai. Agar paid 0 rahe, click ne onPay call nahi kiya. Test ko throw karna chahiye. Asli broker call mat karo. Mock hi boundary hai. Bolte waqt mock ko argument se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Test click karta hai aur phir onPay ke baare mein kuch assert nahi karta. Jo button kuch na kare woh test ko pass tak pahuncha deta hai. Argument record karo aur use assert karo. Jo Zerodha Pay control onPay call karna bhoole use yeh test fail karna chahiye. Click test yeh assert karta hai ki callback sahi argument ke saath chala.

## 2. Empty branch

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Empty branch
subtitle: Jaise Zerodha khaali list ka assert alag kyun hai dikhaye
nodes: Empty | Ready | Pass
captions: [] | 1 | both
pill: ok | focus
step: 1. Empty | Khaali array empty text deti hai. | focus: 0
step: 2. Ready | Ek item ready:1 deta hai. | focus: 1
step: 3. Pass | Dono ke baad pass hota hai. | focus: 2
:::

### 2.1 Do calls

:::steps
title: Do calls
subtitle: Jaise Zerodha aur Do calls
nodes: Empty | Ready | Pass
captions: [] | 1 | both
pill: ok | focus
step: 1. Empty | Khaali array empty text deti hai. | focus: 0
step: 2. Ready | Ek item ready:1 deta hai. | focus: 1
step: 3. Pass | Dono ke baad pass hota hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Both branches kya hai. List component ke kam se kam do interesting outputs hain: empty aur ready. Har ek ko assert chahiye. Zerodha ka label([]) empty hai aur label(["a"]) ready:1 hai. Sample dono ke baad pass print karta hai. Jo test sirf ek item use kare woh empty sentence kabhi nahi dekhta. Loading aur error aur asserts ho sakte hain. Empty unka stand-in nahi hai. Bolte waqt empty ko ready se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Empty assert ready count 0 expect karta hai. Zero items ki product copy empty shabd hai, ready:0 nahi, agar design yahi hai. Wahi branch assert karo jo UI sach mein render kare. Bina symbols ki Zerodha watchlist empty kahe, aur test wahi shabd expect kare. Main empty aur ready ko alag assert karta hoon, un shabdon se jo screen dikhati hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Test empty aur ready dono branches assert karta hai, phir pass print karta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js EmptyTest.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function label(items) {
  if (!items || items.length === 0) return "empty";
  return "ready:" + items.length;
}
function assertEqual(actual, expected) {
  if (actual !== expected) throw new Error(String(actual) + "!=" + String(expected));
}
assertEqual(label([]), "empty");
assertEqual(label(["a"]), "ready:1");
console.log("pass");
```

**Expected output**

```output
pass
```

### 2.2 Throw matlab fail

:::steps
title: Throw matlab fail
subtitle: Jaise Zerodha aur Throw matlab fail
nodes: Compare | Throw | Pass
captions: equal | stop | only
pill: ok | focus
step: 1. Compare | actual expected se milna chahiye. | focus: 0
step: 2. Throw | Na mile to throw ruk jaata hai. | focus: 1
step: 3. Pass | pass sirf end pe hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Fail loud hai. Fail hua assert throw karta hai. Process non-zero exit karta hai. pass tabhi print hota hai jab har assert ho chuka ho. Agar Zerodha ka label([]) ready:0 return kare, EmptyTest.js throw karega aur pass print nahi karega. Assert error ko catch karke console.log pass tak mat jao. CI throw ko red test maanti hai. Chup rehna aur pass green hai. Bolte waqt throw ko pass se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Catch block pass print kar deta hai taaki script hamesha exit 0 kare. Test ab fail nahi ho sakta, isliye woh kuch protect nahi karta. Throw ko nikalne do. pass sirf aakhri line pe print karo. Jo Zerodha suite hamesha pass print kare woh suite nahi hai. pass ka matlab har assert sach hua. Throw ka matlab test fail hua.

## 3. Kya assert na karein

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Kya assert na karein
subtitle: Jaise Zerodha class name test ko kaise rapda banati hai dikhaye
nodes: See | Do | Skip
captions: text | click | class
pill: ok | focus
step: 1. See | User Rs 50 dekhta hai. | focus: 0
step: 2. Do | User Pay click karta hai. | focus: 1
step: 3. Skip | Class name user ka kaam nahi hai. | focus: 2
:::

### 3.1 User ka nazar

:::steps
title: User ka nazar
subtitle: Jaise Zerodha aur User ka nazar
nodes: See | Do | Skip
captions: text | click | class
pill: ok | focus
step: 1. See | User Rs 50 dekhta hai. | focus: 0
step: 2. Do | User Pay click karta hai. | focus: 1
step: 3. Skip | Class name user ka kaam nahi hai. | focus: 2
:::

Behaviour woh idea hai jiska naam pehle lena chahiye. Behaviour assert karo: dikhta hua text aur action ka result. Class names aur private fields ko chhod do jab tak woh product na hon. Zerodha ki pass line Rs 50 aur paid 50 pe depend karti hai, price-lg class pe nahi. Visual refactor ke baad behaviour tests green rehne chahiye. Poore tree ka snapshot spacing pe fail hota hai. Text assert behtar hai. Bolte waqt behaviour ko class name se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Test div ko generated class se dhoondhta hai aur CSS modules ke hash pe toot jaata hai. Hash build ki implementation detail hai. Rs 50 text se query karo ya us role se jo asli button ko doge. Pay naam ka Zerodha button button ki tarah mil sakta hai, .btn_a1b2 ki tarah nahi. Main text aur actions assert karta hoon. Generated class names assert nahi karta.

### 3.2 Ek cheez

:::steps
title: Ek cheez
subtitle: Jaise Zerodha aur Ek cheez
nodes: One | Name | Pass
captions: fact | says | end
pill: ok | focus
step: 1. One | Ek test ek behaviour rakhe. | focus: 0
step: 2. Name | Naam bataye ki kya tootega. | focus: 1
step: 3. Pass | pass sirf us behaviour ke baad ho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam One behaviour hai. Focused test ek reason se fail hota hai. Price text aur empty list do tests ho sakte hain, jaise do files. PriceTest.js quote aur click ke liye pass print karta hai. EmptyTest.js branches ke liye pass print karta hai. Agar failure ka matlab teen cheezein ho sakti hain, test ko tod do. Samples jaan kar chhote hain taaki assert saaf dikhe. Bolte waqt ek test ko ek reason se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Ek script price, empty, login, aur colour assert karti hai, aur throw nahi batata ki kya toota. Lambi script fail hue fact ko beech mein chhupa deti hai. Har file ko ek behaviour pe rakho, throw message actual aur expected ka naam le. Jo Zerodha failure sirf yeh kahe ki pass print nahi hua, woh Rs 51!=Rs 50 message se kamzor hai. Ek test, ek behaviour, aur aisa message jo actual aur expected dikhaye.

## 4. Asli library

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Asli library
subtitle: Jaise Zerodha Node pass aur browser test ka farak dikhaye
nodes: Render | Query | Click
captions: library | text | mock
pill: ok | focus
step: 1. Render | Library component render karti hai. | focus: 0
step: 2. Query | Query text dhoondhti hai. | focus: 1
step: 3. Click | Click mock ko call karta hai. | focus: 2
:::

### 4.1 Wahi ideas

:::steps
title: Wahi ideas
subtitle: Jaise Zerodha aur Wahi ideas
nodes: Render | Query | Click
captions: library | text | mock
pill: ok | focus
step: 1. Render | Library component render karti hai. | focus: 0
step: 2. Query | Query text dhoondhti hai. | focus: 1
step: 3. Click | Click mock ko call karta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The same asserts kya hai. Asli testing library render karti hai, Rs 50 dhoondhti hai, Pay click karti hai, aur mock check karti hai. Ideas is chapter se milte hain. Zerodha ka Node sample unhi do facts ke liye pass print karta hai, bina browser start kiye. Jab library pe jao, asserts rakho. Sirf render aur click ka tarika badlo. Yahan CI React mount nahi kar sakti, isliye concept-model khada hai. Bolte waqt asserts ko runner se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Team kisi bhi assert se pehle poora browser lab ka wait karti hai. Behaviour abhi kaha ja sakta hai: props in, text out, click callback kare. Plain asserts model mein likho, phir unhe port karo. Zerodha price ka rule sach hone ke liye phone nahi maangta. Assert props, text, aur click hai. Runner badal sakta hai.

### 4.2 pass ka matlab

:::steps
title: pass ka matlab
subtitle: Jaise Zerodha aur pass ka matlab
nodes: Held | Print | Limit
captions: all | pass | node
pill: ok | focus
step: 1. Held | Saare asserts sach hue. | focus: 0
step: 2. Print | Tab pass print hota hai. | focus: 1
step: 3. Limit | Yeh browser screenshot nahi hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition pass hai. pass ka matlab hai us file ke saare asserts sach hue. Iska matlab yeh nahi ki poori app ko kisi insaan ne click kiya. PriceTest.js Rs 50 aur pay click ke liye pass print karta hai. EmptyTest.js empty aur ready ke liye pass print karta hai. Print ke upar ke asserts padho. Akela pass shabd specification nahi hai. concept-model comment limit batata hai: koi React renderer nahi, koi browser nahi. Bolte waqt asserts ko pass shabd se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Chapter pe bharosa kar liya jaata hai kyunki woh pass kehta hai, bina yeh padhe ki kaun se facts check hue. pass result hai. Asserts hi matlab hain. if statements padho. Wahi test hain. Zerodha ki pass line sirf isliye sach hai kyunki Rs 50, sent, aur paid 50 check hue. pass ka matlab asserts sach hue. Main har assert pe ungli rakh sakta hoon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A component test asserts the text and the click. | User Rs 50 dekhta hai aur Pay 50 bhejta hai.
line: pass prints only after every assert holds. | Throw ka matlab fail hota hai.
line: I assert empty and ready as two branches. | Khaali list alag text hai.
line: The mock records the argument. I do not call a real broker. | paid 50 hona chahiye.
line: I do not assert generated class names. | Refactor ke baad behaviour green rehna chahiye.
line: This file is a concept-model that prints pass. | CI browser start nahi karti.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Text aur click.** Arrange, act, assert woh idea hai jiska naam pehle lena chahiye. Props arrange karo, component call karke act karo, aur assert karo ki return hua text wahi hai jo user padhe. Zerodha ka Price({ rupees: 50 }) Rs 50 ke barabar hona chahiye, warna sample pass se pehle throw karta hai. Ek assert, ek fact. Do expectations ko ek dhundhli sentence mein mat chhupao. concept-model string return karta hai. Asli renderer us string ko screen pe query karne dega. Bolte waqt arrange ko assert se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Empty branch.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Both branches kya hai. List component ke kam se kam do interesting outputs hain: empty aur ready. Har ek ko assert chahiye. Zerodha ka label([]) empty hai aur label(["a"]) ready:1 hai. Sample dono ke baad pass print karta hai. Jo test sirf ek item use kare woh empty sentence kabhi nahi dekhta. Loading aur error aur asserts ho sakte hain. Empty unka stand-in nahi hai. Bolte waqt empty ko ready se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kya assert na karein.** Behaviour woh idea hai jiska naam pehle lena chahiye. Behaviour assert karo: dikhta hua text aur action ka result. Class names aur private fields ko chhod do jab tak woh product na hon. Zerodha ki pass line Rs 50 aur paid 50 pe depend karti hai, price-lg class pe nahi. Visual refactor ke baad behaviour tests green rehne chahiye. Poore tree ka snapshot spacing pe fail hota hai. Text assert behtar hai. Bolte waqt behaviour ko class name se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Asli library.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The same asserts kya hai. Asli testing library render karti hai, Rs 50 dhoondhti hai, Pay click karti hai, aur mock check karti hai. Ideas is chapter se milte hain. Zerodha ka Node sample unhi do facts ke liye pass print karta hai, bina browser start kiye. Jab library pe jao, asserts rakho. Sirf render aur click ka tarika badlo. Yahan CI React mount nahi kar sakti, isliye concept-model khada hai. Bolte waqt asserts ko runner se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Component test kya assert karta hai?

:::answer
**Jawab:** Component test yeh assert karta hai ki diye gaye props pe output text sahi hai, aur click expected call karta hai.

1. Text Rs 50 hona chahiye.
2. Click sent return kare aur paid 50 ho.
3. Pass tab print hota hai jab teeno assert sach hon.

**Edges:** Implementation detail jaise class name hamesha assert mat karo.
:::

2. Empty branch test kyun chahiye?

:::answer
**Jawab:** Empty branch alag text dikhati hai, isliye khaali array aur ek item dono assert hone chahiye.

1. label([]) empty hai.
2. label ek item ready:1 hai.
3. Dono ke baad pass print hota hai.

**Edges:** Loading ko empty test mat banao.
:::

3. Mock click kya hai?

:::answer
**Jawab:** Mock ek function hai jo test deta hai, taaki yeh pata chale ki child ne kaun sa number bheja.

1. paid variable 0 se shuru hota hai.
2. onPay use 50 karta hai.
3. Assert paid === 50 hai.

**Edges:** Asli payment API test mein mat bulana.
:::

4. Test fail kaise dikhta hai?

:::answer
**Jawab:** Galat text throw karta hai, isliye pass print nahi hota aur command fail hoti hai.

1. assertEqual actual aur expected compare karta hai.
2. Throw message mein dono values hoti hain.
3. CI red tab hoti hai jab exit code zero na ho.

**Edges:** Catch karke pass print karna test ko jhoota bana deta hai.
:::

5. User behaviour aur style mein farak kya hai?

:::answer
**Jawab:** User jo text dekhe aur jo click kare woh stable hai. Class name refactor mein badal sakta hai.

1. Rs 50 user ko dikhta hai.
2. Click 50 bhejta hai.
3. CSS class assert kamzor hota hai.

**Edges:** Snapshot poori HTML ka har badlav pe toot sakta hai.
:::

6. Yeh model asli React test library kyun nahi hai?

:::answer
**Jawab:** CI React render nahi karti, isliye Node function props le kar text return karti hai aur pass print karti hai.

1. concept-model comment file mein hai.
2. Asserts wahi ideas hain jo library check karti.
3. pass ka matlab asserts sach hue.

**Edges:** Is file ko browser test samajhna galat hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek chhota test likho jo Rs 50 text aur click se paid 50 assert kare, aur pass print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Zerodha ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Test user ko kya dikhe yeh kaise check karta hai?
---
Seedha jawab yeh hai. Component test yeh assert karta hai ki diye gaye props pe output text sahi hai, aur click expected call karta hai. Text Rs 50 hona chahiye. Zerodha jaisa chhota scene yeh point pakad leta hai. Click sent return kare aur paid 50 ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Implementation detail jaise class name hamesha assert mat karo. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Pass tab print hota hai jab teeno assert sach hon. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price component likho, text aur click dono assert karo.
:::

:::qa
Sirf happy list test karna kyun kam hai?
---
Seedha jawab yeh hai. Empty branch alag text dikhati hai, isliye khaali array aur ek item dono assert hone chahiye. label([]) empty hai. Zerodha jaisa chhota scene yeh point pakad leta hai. label ek item ready:1 hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Loading ko empty test mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono ke baad pass print hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list component ho, empty aur ready dono likho.
:::

:::qa
onPay ko test mein kaise dekhte hain?
---
Seedha jawab yeh hai. Mock ek function hai jo test deta hai, taaki yeh pata chale ki child ne kaun sa number bheja. paid variable 0 se shuru hota hai. Zerodha jaisa chhota scene yeh point pakad leta hai. onPay use 50 karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Asli payment API test mein mat bulana. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Assert paid === 50 hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button ho, handler ko mock do aur argument assert karo.
:::

:::qa
Galat text pe kya hona chahiye?
---
Seedha jawab yeh hai. Galat text throw karta hai, isliye pass print nahi hota aur command fail hoti hai. assertEqual actual aur expected compare karta hai. Zerodha jaisa chhota scene yeh point pakad leta hai. Throw message mein dono values hoti hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Catch karke pass print karna test ko jhoota bana deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. CI red tab hoti hai jab exit code zero na ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab assert fail ho, use throw karne do.
:::

:::qa
Kaun sa assert refactor ke baad bhi bachta hai?
---
Seedha jawab yeh hai. User jo text dekhe aur jo click kare woh stable hai. Class name refactor mein badal sakta hai. Rs 50 user ko dikhta hai. Zerodha jaisa chhota scene yeh point pakad leta hai. Click 50 bhejta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Snapshot poori HTML ka har badlav pe toot sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. CSS class assert kamzor hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab test likho, text aur callback pe raho.
:::

:::qa
CI mein component test kaise chalta hai?
---
Seedha jawab yeh hai. CI React render nahi karti, isliye Node function props le kar text return karti hai aur pass print karti hai. concept-model comment file mein hai. Zerodha jaisa chhota scene yeh point pakad leta hai. Asserts wahi ideas hain jo library check karti. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Is file ko browser test samajhna galat hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. pass ka matlab asserts sach hue. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab asli app ho, wahi asserts testing library se likho.
:::

