---
title: Props
slug: props
section: react
code: js
description: "Props parent se child ko milne wala input hai. Child use padhta hai, badalta nahi. Missing field ka default alag se likha jaata hai."
tags: [react, props, parent, default]
---

## Introduction

Props woh input object hai jo parent component ko deta hai, aur component un fields ko padh kar apna UI description banata hai. Swiggy dish card naam, price aur `veg` flag leta hai, aur hamara sample `Idli:40:veg` print karta hai. JSX mein `name="Idli"` `props.name` ban jaata hai, jabki number ke liye curly braces chahiye hote hain—jaise `price={40}`—taaki woh text na reh jaye. Child ko `props` ko read-only maanna chahiye, kyunki unhe badalna us parent ke liye problem khadi kar sakta hai jiske paas abhi bhi wahi object hai. Hamesha parent ki ownership aur child ke read-only view ko alag rakho.

Agar price missing ho to child mein `props.price = 0` mat likho, kyunki isse parent ka shared object mutate ho jaata hai aur badlav child ke bahar bhi dikhne lagta hai. Uski jagah ek local variable mein value padho aur default wahin lagao, bina `props` par wapas likhe. Fallback sample pass kiye gaye object ko mutate kiye bina `Idli:0:no-note` print karta hai.

## 1. Input object

### 1.1 Props padhna

Child function ek single object leti hai, jise aam taur par `props` kehte hain, aur returned description mein uski fields use karti hai. `Idli` ka Swiggy card `veg` print karta hai aur `Omlette` ka `not-veg` kyunki flag alag hai; agar aap `Idli` ke liye `veg` ko `false` kar do to teesra hissa `not-veg` ban jayega. Yeh bilkul ek plain function ke input jaisa hai, aur jab bhi parent naye props bhejta hai React aapke component ko phir se call karta hai. `props` object ko uske andar ki individual fields se alag samjho.

Component ko kabhi aise mat likho ki woh alag-alag positional arguments `(name, price)` expect kare, kyunki React hamesha ek hi `props` object pass karta hai. `props.name` aur `props.price` padho, ya function ke parameter list mein hi us ek object ko destructure kar lo. Agar Swiggy sample koi doosra argument padhta jise kisi ne pass hi nahi kiya, to price `undefined` print hota.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Props parent se aane wala input object hai, child use padhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js DishCard.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function DishCard(props) {
  return props.name + ":" + props.price + ":" + (props.veg ? "veg" : "not-veg");
}
console.log(DishCard({ name: "Idli", price: 40, veg: true }));
console.log(DishCard({ name: "Omlette", price: 60, veg: false }));
```

**Expected output**

```output
Idli:40:veg
Omlette:60:not-veg
```

### 1.2 Attribute se field

Quotes mein likha JSX attribute ek string prop banta hai, jabki curly braces mein likha attribute ek JavaScript expression hota hai jo numbers, booleans aur objects ko unke asli type mein rakhta hai. Swiggy menu `name="Idli"` aur `price={40}` likhega, jo hamare sample mein haath se pass kiye gaye object se match karta hai. Agar price ke aage zero text ki tarah chipak kar aaye, to shayad attribute string ke roop mein pass hua tha. Hamara Node model JSX skip karke seedha object pass karta hai, isliye comment mein `concept-model` likha hai.

Jab child number expect kare to `price="40"` quotes mein mat likho, kyunki baad mein arithmetic jodne ki bajaye strings ko concatenate kar degi. String price jodne wala Swiggy total `50` ki jagah `4010` dikha sakta hai. Number pass karne ke liye hamesha `price={40}` jaise curly braces use karo.

## 2. Read only

### 2.1 Wapas mat likho

Child ke nazariye se `props` read-only hote hain, kyunki object ka maalik parent hai aur woh use kahin aur bhi use kar sakta hai. Swiggy cart row aur dish card dono ek hi price object ko dekh sakte hain, isliye card mein kiya gaya badlav cart ko kharab kar dega. Fallback sample `price` ko ek local `const` mein nikalta hai aur kabhi `props.price` ko assign nahi karta. Agar screen par koi value badalni ho, to woh state ka kaam hai (jo agle chapter mein hai)—props sirf is render ki values hain.

Yeh soch kar `props.toppings` mein topping push mat karo ki array private hai. Kyunki arrays bhi objects hote hain, `.push()` parent ke array ko mutate kar deta hai. Agar derived list chahiye to nayi array banao ya copy karo, aur `props.toppings` ko bilkul mat chhedo—Swiggy customisation preview ko display ke liye toppings copy karni chahiye, cart ke array mein push karne ki jagah.

### 2.2 Default

Default woh local fallback value hai jo tab use hoti hai jab koi prop missing ho, bina us value ko `props` object par wapas likhe. Swiggy sample dono fields hone par `Dosa:80:crisp` print karta hai, aur missing hone par `Idli:0:no-note`. Dhyan do ki `typeof props.price === "number"` check karne se asli `0` price bacha rehta hai, jabki `if (props.price)` jaisa truthy check `0` ko bhi missing maan lega. Missing prop aur asli zero ko hamesha alag rakho.

Code review mein `if (props.note)` ya `if (props.price)` jaise patterns par nazar rakho jo empty string, `0` aur `undefined` ko ek hi branch mein daal dete hain. Wahi exact condition test karo jo aap chahte ho: absence ke liye `undefined`, aur value ke liye `typeof` ya `length`. Price `0` wali free Swiggy item par `0` hi dikhna chahiye, missing field wala default nahi.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Missing price zero ban jaati hai aur missing note no-note ban jaata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js DishFallback.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function DishCard(props) {
  const price = typeof props.price === "number" ? props.price : 0;
  const noteText = props.note ? props.note : "no-note";
  return props.name + ":" + price + ":" + noteText;
}
console.log(DishCard({ name: "Dosa", price: 80, note: "crisp" }));
console.log(DishCard({ name: "Idli" }));
```

**Expected output**

```output
Dosa:80:crisp
Idli:0:no-note
```

## 3. children

### 3.1 Andar ka content

`props.children` woh content hai jo component ke opening aur closing tags ke beech likha jaata hai, aur yeh kisi bhi doosre prop ki tarah pass hota hai. Jis Swiggy button ke tags ke beech `Pay` likha ho, use `props.children` mein `"Pay"` milta hai. Kyunki `children` text, ek element, ya elements ka array kuch bhi ho sakta hai, kabhi yeh mat maano ki woh hamesha ek string hi hoga—aur attributes ko `children` se alag rakho.

Aisa wrapper component mat banao jo hardcoded label dikhaye aur `props.children` ko ignore kar de, warna parent ka tags ke beech likha content chupchap gayab ho jayega. Hamesha `props.children` ko wahan rakho jahan inner content dikhna chahiye, taaki Swiggy button `Pay` aur `Track` dono ke liye sahi kaam kare.

### 3.2 Sirf jaani hui fields

Child component ko sirf wahi fields padhni chahiye jinhe woh samajhta hai, aur object ki extra fields ko ignore kar dena chahiye. Swiggy card dish object ke tracking token ko ignore karke sirf naam aur price print kar sakta hai. Agar card DOM par internal fields leak karne lage, to aam taur par woh host tag par `{...props}` spread kar raha hota hai. Agle component ko sirf wahi named fields pass karo jinhe uski zaroorat hai.

DOM node par bina soche `{...props}` spread mat karo, kyunki non-standard fields faltu HTML attributes ban jaati hain. Description banate waqt `name` aur `price` ko explicitly chuno, taaki Swiggy dish node ko poora server payload nahi balki sirf title aur price mile.

## 4. Naya render

### 4.1 Phir se call

Jab parent ke paas naya data aata hai, React child ko naye `props` object ke saath phir se call karta hai—function purane props khud yaad nahi rakhta. `DishCard` ko pehle `Idli` aur baad mein `Dosa` ke saath call karna do alag calls hain jinka output sirf us call ke argument par depend karta hai. Renders ke beech values yaad rakhna state ka kaam hai, props ka nahi, isliye memory dikhane ke liye props ko kabhi bahar ke variable mein store mat karo.

Pichhle price se compare karne ke liye last props ko module-level variable mein save mat karo. Woh variable page ke har card ke beech share hota hai, isliye ek page par do Swiggy cards ek-doosre ke `lastPrice` ko overwrite kar denge. Har render ko sirf apne `props` padhne do.

### 4.2 Naam se padho

`props.name` aur `props.price` ko explicitly naam se padhne se agle reader ke liye component ka contract turant saaf ho jaata hai. Swiggy reviewer bina koi spread trace kiye dekh sakta hai ki card ko naam aur price chahiye. Agar aapko network ki key ke saath `props[key]` dikhe, to ruk kar check karo ki woh field sach mein card ka hissa hai ya nahi.

Code review mein un debug dumps par nazar rakho jo poora `props` object card par print karke chhod dete hain. Payload mein phone number ya auth token ho sakta hai jo dish card par kabhi nahi dikhna chahiye—hamesha sirf wahi named fields print karo jo dikhani hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Props are the input object from the parent. | Child unhe padhta hai, yeh description banati hai.
line: Quotes make a string. Braces pass an expression. | Number ke liye braces chahiye.
line: I do not assign back onto props. | Parent ka object share hota hai.
line: A missing price can default to zero. A real zero stays zero. | Truthy check zero ko missing bana deta hai.
line: props.children is the content between the tags. | Wrapper us content ko dikhana chahta hai.
line: Each call receives its own props. | Shared outer variable do cards ko lada deti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Input object.** Reading props woh idea hai jiska naam pehle lena chahiye. Child function ek object leti hai, jise aam taur pe props kehte hain, aur uski fields returned description mein use karti hai. Idli ka Swiggy card veg print karta hai, aur Omlette ka not-veg, kyunki flag alag tha. Idli ke liye dimagh mein veg ko false kar do. Line ka teesra tukda not-veg banna chahiye. Yahi input idea plain function ka hai. React aapke component ko phir call karegi jab parent naye props de. Bolte waqt object ko fields se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Read only.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Read-only props kya hai. Child ke nazariye se props read-only hain, kyunki parent object ka maalik hai aur use kahin aur bhi use kar sakta hai. Swiggy cart row aur dish card dono wahi price object dekh sakte hain, isliye card ki write cart ko badal degi. Fallback sample price ko local const mein nikalta hai aur props.price pe kabhi assign nahi karta. Agar screen ko badalna hai, woh state hai, agla chapter. Props is render ki values hain. Bolte waqt props ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. children.** props.children woh idea hai jiska naam pehle lena chahiye. props.children opening aur closing tags ke beech ka content hai, jo kisi aur prop ki tarah pass hota hai. Swiggy button jiske tags ke beech Pay shabd ho, Pay ko props.children ki tarah leta hai. Jo wrapper children ko place karna bhoole woh khaali button render karta hai chahe parent ne label likha ho. children text ya elements ho sakte hain. Yeh mat maano ki woh hamesha ek string hai. Bolte waqt attributes ko children se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Naya render.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A new call kya hai. Jab parent ke paas naya data ho, React child ko naye props ke saath phir call karti hai. Function purane props apne aap nahi rakhti. Swiggy card pehle Idli aur baad mein Dosa ke saath do calls hain, aur har description usi call ke object se milti hai. Sample ke DishCard ke andar koi chhupa hua box nahi hai. Text sirf argument se aata hai. Calls ke beech value yaad rakhna state hai, props nahi. Memory ka natak karne ke liye props ko function ke bahar variable mein mat chhupao. Bolte waqt is call ke props ko agli call se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Child props ko apna private state mat samjhe.

## Practice Questions

1. Props kya hain?

:::answer
**Jawab:** Props woh input object hai jo parent child ko deta hai, aur child usse screen ka description banata hai.

1. DishCard name, price, aur veg padhta hai.
2. Idli line veg print karti hai.
3. Omlette line not-veg print karti hai.

**Edges:** Child props ko apna private state mat samjhe.
:::

2. Parent props kaise bhejta hai?

:::answer
**Jawab:** JSX attribute props object ki key ban jaata hai, jaise name="Idli" props.name hota hai.

1. Attribute ka naam field ka naam hai.
2. Attribute ki value field ki value hai.
3. Model wahi object seedha pass karta hai.

**Edges:** String attribute aur expression attribute alag hote hain.
:::

3. Child props ko change kyun nahi karta?

:::answer
**Jawab:** Props parent ka data hai, isliye child use badle to parent ka view bhi chupchap badal sakta hai.

1. Child sirf padhe.
2. Naya object banana ho to naya banao.
3. State agle chapter ka topic hai.

**Edges:** Object prop ke andar push karna bhi change hai.
:::

4. Default value kab lagti hai?

:::answer
**Jawab:** Default tab lagta hai jab field gayab ho, sample mein missing price 0 aur missing note no-note banta hai.

1. Dosa ke paas price aur note dono hain.
2. Idli ke paas dono missing hain.
3. typeof number check galat string ko zero banne se rok sakti hai.

**Edges:** Zero ek asli price ho sakti hai, missing se alag.
:::

5. children prop kya hai?

:::answer
**Jawab:** children woh prop hai jisme tag ke andar ka content aata hai, jaise button ka label.

1. Opening aur closing tag ke beech child hota hai.
2. Parent us content ko props.children se padhta hai.
3. Yeh ordinary prop hai, magic store nahi.

**Edges:** children ko hamesha string mat maano, woh element bhi ho sakta hai.
:::

6. Extra prop ignore hota hai ya nahi?

:::answer
**Jawab:** Child sirf woh fields padhe jinhe woh jaanta hai, extra field ko chupchap render karna zaroori nahi.

1. Known fields name aur price hain.
2. Extra tracking id card pe nahi chahiye.
3. Parent extra field tab bheje jab child use dikhana chahe.

**Edges:** Rest syntax se saare extra props neeche bhej dena leak ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek DishCard function likho jo name aur price print kare, aur price missing ho to 0 likhe. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Swiggy ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Props ko interview mein kaise define karoge?
---
Seedha jawab yeh hai. Props woh input object hai jo parent child ko deta hai, aur child usse screen ka description banata hai. DishCard name, price, aur veg padhta hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Idli line veg print karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Child props ko apna private state mat samjhe. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Omlette line not-veg print karti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab data neeche jaye, use props ke roop mein bhejo.
:::

:::qa
JSX attribute aur props object ka rishta kya hai?
---
Seedha jawab yeh hai. JSX attribute props object ki key ban jaata hai, jaise name="Idli" props.name hota hai. Attribute ka naam field ka naam hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Attribute ki value field ki value hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. String attribute aur expression attribute alag hote hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model wahi object seedha pass karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab number bhejo, use braces mein rakho.
:::

:::qa
Props read-only kyun maane jaate hain?
---
Seedha jawab yeh hai. Props parent ka data hai, isliye child use badle to parent ka view bhi chupchap badal sakta hai. Child sirf padhe. Swiggy jaisa chhota scene yeh point pakad leta hai. Naya object banana ho to naya banao. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Object prop ke andar push karna bhi change hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. State agle chapter ka topic hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list badalni ho, parent ko naya data do.
:::

:::qa
Missing price ko zero kaise dikhaoge?
---
Seedha jawab yeh hai. Default tab lagta hai jab field gayab ho, sample mein missing price 0 aur missing note no-note banta hai. Dosa ke paas price aur note dono hain. Swiggy jaisa chhota scene yeh point pakad leta hai. Idli ke paas dono missing hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Zero ek asli price ho sakti hai, missing se alag. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. typeof number check galat string ko zero banne se rok sakti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price number na ho, tabhi default lagao.
:::

:::qa
Tags ke beech ka content props.children kyun hota hai?
---
Seedha jawab yeh hai. children woh prop hai jisme tag ke andar ka content aata hai, jaise button ka label. Opening aur closing tag ke beech child hota hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Parent us content ko props.children se padhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. children ko hamesha string mat maano, woh element bhi ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh ordinary prop hai, magic store nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab wrapper likho, children ko description mein rakho.
:::

:::qa
Child ko anjaan field mil jaye to kya kare?
---
Seedha jawab yeh hai. Child sirf woh fields padhe jinhe woh jaanta hai, extra field ko chupchap render karna zaroori nahi. Known fields name aur price hain. Swiggy jaisa chhota scene yeh point pakad leta hai. Extra tracking id card pe nahi chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Rest syntax se saare extra props neeche bhej dena leak ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Parent extra field tab bheje jab child use dikhana chahe. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab field dikhani ho, use naam se padho.
:::

