---
title: "Testing components"
slug: testing-components
section: react
code: js
description: "Component test yeh assert karta hai ki props se sahi text bane aur click expected call kare. Empty branch alag assert hai. Sample pass print karta hai."
tags: [react, testing, assert, props]
---

## Introduction

Component test woh cheez assert karta hai jo user khud dekhta aur mehsoos karta hai: in props par screen par yeh text aata hai, aur click karne par yeh callback sahi argument ke saath chalta hai. Zerodha par `50` rupaye ka quote `Rs 50` dikhna chahiye, aur Pay dabane par `onPay` `50` ke saath call hona chahiye; hamara sample tabhi `pass` print karta hai jab dono baatein sach hon. Agar aap text badal kar `Rs 51` kar do, to assertion error throw karega aur `pass` print nahi hoga. Asli testing library component ko DOM mein mount karti hai, lekin assertions ka logic bilkul yahi rehta hai. Visible text assertions aur callback assertions ko alag-alag samjho.

Kabhi bhi private variable naamon ya internal CSS classes ko assert mat karo, kyunki woh implementation details hain jo styling badalne par toot jaati hain bhale hi user ko ab bhi `Rs 50` dikh raha ho aur Pay `50` bhej raha ho. Visible text aur callback arguments assert karo taaki visual refactor ke baad bhi tests pass rahein.

## 1. Text aur click

### 1.1 Output text

Arrange, Act, Assert follow karo: pehle props arrange karo, component call karke act karo, aur phir assert karo ki returned text wahi hai jo user ko dikhna chahiye. Zerodha ka `Price({ rupees: 50 })` `"Rs 50"` ke barabar hona chahiye, warna script `pass` print karne se pehle hi throw kar degi. Ek assertion mein ek hi baat check karo, na ki do expectations ko ek dhundhli statement mein chhupao.

Sirf itna check mat karo ki function ne koi truthy value return ki hai. `"Rs 0"` aur `"Rs 50"` dono truthy strings hain, isliye loose truthy check se zero-price bug aasani se nikal jayega—hamesha exact text `"Rs 50"` assert karo.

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

Component ko ek mock `onPay` function do, click trigger karo, aur yeh assert karo ki callback ko sahi argument mila aur usne `"sent"` return kiya. Hamara Zerodha sample `paid` ko `50` set karta hai, `"sent"` return karta hai, aur `pass` print karta hai; agar `paid` `0` reh jaye to test throw kar dega. Mock use karne se test component boundary par isolated rehta hai aur asli broker call nahi hota.

Test mein click trigger karke `onPay` ke baare mein assert karna kabhi mat bhoolo. Agar button ka handler kuch na kare to bina assertion ke test phir bhi pass ho jayega—argument record karo aur assert karo ki Zerodha Pay button sahi amount ke saath `onPay` call karta hai.

## 2. Empty branch

### 2.1 Do calls

Ek list component mein kam se kam do main branches hoti hain—empty aur ready—aur dono ke liye apna alag assertion chahiye. Zerodha ka `label([])` `"empty"` aur `label(["a"])` `"ready:1"` return karta hai, aur hamara sample dono check karne ke baad hi `pass` print karta hai. Loading aur error states ke liye bhi unke apne alag assertions hone chahiye.

Jab zero items ke liye UI design mein `"empty"` likha ho to `"ready:0"` expect mat karo. Hamesha wahi exact branch aur shabd assert karo jo Zerodha watchlist screen par sach mein dikhati hai.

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

Fail hone wala assertion error throw karta hai aur non-zero exit deta hai, isliye `pass` sirf aakhri line par tabhi print hota hai jab saare checks sahi hon. Agar `label([])` `"ready:0"` return kare, to `EmptyTest.js` turant throw karega aur `pass` print nahi karega. CI uncaught throw ko failed test aur `pass` ke saath clean exit ko green test maanti hai.

Assertions ko kabhi aise `catch` block mein mat band karo jo phir bhi `pass` print karke `0` exit kare. Jo test suite fail hi na ho sake woh kuch protect nahi karta—throw ko bahar aane do taaki failure saaf aur turant dikhe.

## 3. Kya assert na karein

### 3.1 User ka nazar

User ko dikhne wala behaviour—visible text aur action ka result—assert karo, aur CSS class naamon ya private fields ko chhod do jab tak woh product contract ka hissa na hon. Zerodha ka `pass` `"Rs 50"` aur `paid === 50` par depend karta hai, kisi `price-lg` class par nahi, isliye visual refactor ke baad bhi behaviour tests green rehte hain.

Elements ko `.btn_a1b2` jaise generated CSS module hashes se query mat karo, jo build badalne par toot jaate hain. `"Rs 50"` jaise visible text ya accessible role se query karo—Zerodha Pay button ko ek button ke roop mein dhoondo, hashed class name se nahi.

### 3.2 Ek cheez

Ek focused test kisi ek hi wajah se fail hota hai. Price aur click checks ko `PriceTest.js` mein aur empty-vs-ready checks ko `EmptyTest.js` mein alag rakhne se har failure seedha batata hai ki kya toota hai.

Price, empty state, login aur colour sab ko ek hi lambi test script mein mat bharo jahan failure beech mein kahin chhup jaye. Har test ko ek behaviour par focused rakho aur `Rs 51!=Rs 50` jaise saaf actual-vs-expected error messages do.

## 4. Asli library

### 4.1 Wahi ideas

Ek asli testing library component ko render karti hai, `"Rs 50"` dhoondhti hai, Pay par click karti hai, aur mock check karti hai—bilkul wahi assertions jo hamara Node model bina browser ke dikhata hai. Jab aap asli test runner par jaate ho, to sirf render aur click karne ka tarika badalta hai jabki assertions bilkul same rehti hain.

Component assertions likhne ke liye poore browser lab ka wait mat karo. Aap core contract—props in, text out, click invokes callback—abhi likh sakte ho aur baad mein kisi bhi runner par port kar sakte ho.

### 4.2 pass ka matlab

`pass` ka matlab sirf itna hai ki us test file ke saare assertions sahi nikle; iska matlab yeh nahi ki kisi insaan ne poori app click karke test ki hai. `PriceTest.js` `"Rs 50"` aur pay click verify karta hai, jabki `EmptyTest.js` `"empty"` aur `"ready:1"` verify karta hai.

Upar ke assertions padhe bina sirf `pass` log par bharosa mat karo. `pass` to bas aakhri output hai—uske upar likhe `if` statements aur `assertEqual` calls hi asli specification hain.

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
- **5. Edge.** Implementation detail jaise class name hamesha assert mat karo.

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

