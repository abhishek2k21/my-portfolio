---
title: Props
slug: props
section: react
code: js
description: "Props parent se child ko milne wala input hai. Child use padhta hai, badalta nahi. Missing field ka default alag se likha jaata hai."
tags: [react, props, parent, default]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Props kya hai. Props woh input object hai jo parent component ko deta hai, aur component un fields ko padh kar apna description banata hai. Swiggy dish card naam, price, aur veg flag leta hai, aur sample Idli:40:veg print karta hai. JSX mein name="Idli" props.name ban jaata hai. Number ko braces chahiye, jaise price={40}, warna woh text reh jaata hai. Child props ko read-only maanta hai. Unhe badalna us parent ko surprise dega jo wahi object ab bhi pakde hai. Bolte waqt parent ko child se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Child props.price = 0 likh deta hai jab price missing ho, aur parent ka object mutate ho jaata hai. Wahi object share hai, isliye write child ke bahar bhi dikhti hai. Local variable mein padho, aur default wahin lagao, props pe wapas mat likho. Fallback sample Idli:0:no-note print karta hai, bina us object pe assign kiye jo pass hua tha. Props parent se aate hain. Main unhe padhta hoon. Unpe wapas assign nahi karta.

## 1. Input object

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Input object
subtitle: Jaise Swiggy dish card naam aur price kaise padhta hai dikhaye
nodes: Parent | Child | Line
captions: passes | reads | print
pill: ok | focus
step: 1. Parent | Parent object bhejta hai. | focus: 0
step: 2. Child | Child props.name padhta hai. | focus: 1
step: 3. Line | Print Idli:40:veg hai. | focus: 2
:::

### 1.1 Props padhna

:::steps
title: Props padhna
subtitle: Jaise Swiggy aur Props padhna
nodes: Parent | Child | Line
captions: passes | reads | print
pill: ok | focus
step: 1. Parent | Parent object bhejta hai. | focus: 0
step: 2. Child | Child props.name padhta hai. | focus: 1
step: 3. Line | Print Idli:40:veg hai. | focus: 2
:::

Reading props woh idea hai jiska naam pehle lena chahiye. Child function ek object leti hai, jise aam taur pe props kehte hain, aur uski fields returned description mein use karti hai. Idli ka Swiggy card veg print karta hai, aur Omlette ka not-veg, kyunki flag alag tha. Idli ke liye dimagh mein veg ko false kar do. Line ka teesra tukda not-veg banna chahiye. Yahi input idea plain function ka hai. React aapke component ko phir call karegi jab parent naye props de. Bolte waqt object ko fields se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Component alag arguments expect karta hai, pehle name phir price, lekin React hamesha ek props object pass karti hai. Call ki shape fixed hai: ek object andar. JSX attributes doosre positional argument se nahi aate. props.name aur props.price padho, ya function ke top pe usi ek object ko destructure karo. Swiggy sample undefined prices print karta agar woh doosra argument padhta jise kisi ne pass nahi kiya. Component ek props object leta hai. Main usi object ki fields padhta hoon.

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

:::steps
title: Attribute se field
subtitle: Jaise Swiggy aur Attribute se field
nodes: Name | Number | Field
captions: string | braces | props
pill: ok | focus
step: 1. Name | Quotes wala attribute string hota hai. | focus: 0
step: 2. Number | Number braces ke andar hota hai. | focus: 1
step: 3. Field | Dono props ki fields ban jaate hain. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Attributes hai. Quotes wala attribute string prop hai. Braces wala attribute JavaScript expression hai, jisse number number rehta hai. Swiggy menu name="Idli" aur price={40} likhega, jo us object se milta hai jo sample haath se pass karta hai. Agar price text ki tarah chipka hua zero dikhaye, to attribute shayad string thi. Model JSX ko chhod kar object seedha pass karta hai, isliye comment concept-model kehta hai. Bolte waqt quoted string ko expression se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. price="40" quotes ke saath likh diya jaata hai, aur baad ki arithmetic jodne ki jagah concatenate karti hai. Quotes string banati hain, chahe characters digits hon. price={40} likho jab child number expect kare. Jo Swiggy total string price jode woh 50 ki jagah 4010 dikha sakta hai, wahi bug jo TypeScript chapter mein tha. Quotes ka matlab string hai. Braces ka matlab expression hai, main number aise hi pass karta hoon.

## 2. Read only

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read only
subtitle: Jaise Swiggy child parent ka object kyun nahi badalta dikhaye
nodes: Read | Local | Parent
captions: field | copy | same
pill: ok | focus
step: 1. Read | Child field padhta hai. | focus: 0
step: 2. Local | Default local variable pe lagta hai. | focus: 1
step: 3. Parent | Parent ka object waisa hi rehta hai. | focus: 2
:::

### 2.1 Wapas mat likho

:::steps
title: Wapas mat likho
subtitle: Jaise Swiggy aur Wapas mat likho
nodes: Read | Local | Parent
captions: field | copy | same
pill: ok | focus
step: 1. Read | Child field padhta hai. | focus: 0
step: 2. Local | Default local variable pe lagta hai. | focus: 1
step: 3. Parent | Parent ka object waisa hi rehta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Read-only props kya hai. Child ke nazariye se props read-only hain, kyunki parent object ka maalik hai aur use kahin aur bhi use kar sakta hai. Swiggy cart row aur dish card dono wahi price object dekh sakte hain, isliye card ki write cart ko badal degi. Fallback sample price ko local const mein nikalta hai aur props.price pe kabhi assign nahi karta. Agar screen ko badalna hai, woh state hai, agla chapter. Props is render ki values hain. Bolte waqt props ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Child props.toppings mein topping push kar deta hai, yeh soch kar ki array private hai. Arrays objects hain. push parent ki array ko mutate karta hai. Agar derived list chahiye to nayi array banao, aur props.toppings ko mat chhedo. Swiggy customisation preview ko toppings display ke liye copy karni chahiye, cart ki array mein push karne ki jagah. Main props mutate nahi karta, unke andar ki arrays aur objects ko bhi nahi.

### 2.2 Default

:::steps
title: Default
subtitle: Jaise Swiggy aur Default
nodes: Missing | Default | Note
captions: price | zero | text
pill: ok | focus
step: 1. Missing | Price gayab ho sakti hai. | focus: 0
step: 2. Default | Local price zero ban jaati hai. | focus: 1
step: 3. Note | Missing note no-note ban jaata hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A default hai. Default woh local value hai jo aap tab use karte ho jab prop missing ho, bina us value ko props object pe likhe. Swiggy sample Dosa:80:crisp print karta hai jab dono fields hon, aur Idli:0:no-note jab na hon. Jaan kar price 0 bhejo. typeof number wala check 0 rakhta hai, jabki truthy check 0 ko missing maan lega. Isliye sample typeof test karta hai, dhila if (props.price) nahi. Bolte waqt missing ko asli zero se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. if (props.note) khaali string ko missing maanta hai aur price pe use hone par number 0 ko bhi missing maan leta hai. Truthy test empty, zero, aur absent ko ek hi branch mein mila deta hai. Wahi condition test karo jo aap chahte ho: absence ke liye undefined, aur value ke liye length ya typeof. Price 0 wali free Swiggy item ko 0 dikhana chahiye, missing field wala default nahi. Main sirf missing case ko default deta hoon. Zero asli price hai aur zero rehti hai.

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

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: children
subtitle: Jaise Swiggy button ke andar ka label prop kaise banta hai dikhaye
nodes: Open | Middle | Use
captions: tag | children | place
pill: ok | focus
step: 1. Open | Opening tag attributes props hain. | focus: 0
step: 2. Middle | Beech ka content children hai. | focus: 1
step: 3. Use | Wrapper us content ko description mein rakhta hai. | focus: 2
:::

### 3.1 Andar ka content

:::steps
title: Andar ka content
subtitle: Jaise Swiggy aur Andar ka content
nodes: Open | Middle | Use
captions: tag | children | place
pill: ok | focus
step: 1. Open | Opening tag attributes props hain. | focus: 0
step: 2. Middle | Beech ka content children hai. | focus: 1
step: 3. Use | Wrapper us content ko description mein rakhta hai. | focus: 2
:::

props.children woh idea hai jiska naam pehle lena chahiye. props.children opening aur closing tags ke beech ka content hai, jo kisi aur prop ki tarah pass hota hai. Swiggy button jiske tags ke beech Pay shabd ho, Pay ko props.children ki tarah leta hai. Jo wrapper children ko place karna bhoole woh khaali button render karta hai chahe parent ne label likha ho. children text ya elements ho sakte hain. Yeh mat maano ki woh hamesha ek string hai. Bolte waqt attributes ko children se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Wrapper fixed label render karta hai aur props.children ko ignore kar deta hai. Parent maanta hai tags ke beech ka text dikhega, aur screen kuch aur dikhati hai. props.children ko description mein wahan rakho jahan label dikhna chahiye. Swiggy button component jo Pay aur Track dono ke roop mein use ho, use wahi shabd dikhana chahiye jo parent ne likha. Agar main wrapper likhun, to main props.children render karta hoon. Wahi tags ke beech ka content hai.

### 3.2 Sirf jaani hui fields

:::steps
title: Sirf jaani hui fields
subtitle: Jaise Swiggy aur Sirf jaani hui fields
nodes: Known | Extra | Leak
captions: name | ignore | careful
pill: ok | focus
step: 1. Known | Card naam aur price jaanta hai. | focus: 0
step: 2. Extra | Anjaan field ko render karna zaroori nahi. | focus: 1
step: 3. Leak | Saare props neeche bhejna leak ho sakta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Known fields hai. Child ko woh fields padhni chahiye jinhe woh samajhta hai. Extra field object pe baithe bina dikhe reh sakti hai. Swiggy card dish object ka tracking token ignore kar sakta hai aur phir bhi naam aur price print kar sakta hai. Agar card secrets print karne lage, to woh props ko DOM tag pe spread kar raha hai. Agle component ko sirf woh fields naam se do jo use chahiye. Bolte waqt known fields ko sab ka spread se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Card {...props} DOM node pe laga deta hai, aur non-standard field attribute ban jaati hai. Spread aasan hai aur woh fields bhi copy kar deta hai jo DOM ke liye kabhi nahi thi. Description banate waqt name aur price ko explicitly chuno. Swiggy dish node ko title aur price milni chahiye, poora server payload nahi. Main named fields pass karta hoon. Anjaan object ko DOM pe spread nahi karta.

## 4. Naya render

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Naya render
subtitle: Jaise Swiggy naye props par function phir kaise chalti hai dikhaye
nodes: Old | New | No store
captions: Idli | Dosa | props
pill: ok | focus
step: 1. Old | Pehli call Idli dikhati hai. | focus: 0
step: 2. New | Doosri call naye props se hoti hai. | focus: 1
step: 3. No store | Props function ke andar store nahi hote. | focus: 2
:::

### 4.1 Phir se call

:::steps
title: Phir se call
subtitle: Jaise Swiggy aur Phir se call
nodes: Old | New | No store
captions: Idli | Dosa | props
pill: ok | focus
step: 1. Old | Pehli call Idli dikhati hai. | focus: 0
step: 2. New | Doosri call naye props se hoti hai. | focus: 1
step: 3. No store | Props function ke andar store nahi hote. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A new call kya hai. Jab parent ke paas naya data ho, React child ko naye props ke saath phir call karti hai. Function purane props apne aap nahi rakhti. Swiggy card pehle Idli aur baad mein Dosa ke saath do calls hain, aur har description usi call ke object se milti hai. Sample ke DishCard ke andar koi chhupa hua box nahi hai. Text sirf argument se aata hai. Calls ke beech value yaad rakhna state hai, props nahi. Memory ka natak karne ke liye props ko function ke bahar variable mein mat chhupao. Bolte waqt is call ke props ko agli call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Module-level variable last props save kar leta hai taaki component pichhli price yaad rakhe. Woh variable har card se share hota hai, isliye ek dish doosri ko overwrite kar deti hai. Har call sirf apne props use kare. Baad mein state use karo agar ek component ko yaad rakhna ho. Ek page pe do Swiggy cards shared lastPrice variable pe ladenge. Har render ko apne props milte hain. Main unhe shared outer variable mein store nahi karta.

### 4.2 Naam se padho

:::steps
title: Naam se padho
subtitle: Jaise Swiggy aur Naam se padho
nodes: Name | Type | Default
captions: field | check | local
pill: ok | focus
step: 1. Name | Field ka naam code mein dikhe. | focus: 0
step: 2. Type | Number ko typeof se check karo. | focus: 1
step: 3. Default | Default local rahe. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Named reads hai. props.name aur props.price ko naam se padhna agle reader ke liye contract saaf karta hai. Swiggy reviewer bina spread padhe dekh sakta hai ki card ko naam aur price chahiye. Agar koi line network ki key se props[key] use kare, ruko aur poocho ki woh field card ka hissa hai ya nahi. Naam interview mein bolne ka tarika bhi hain: parent price pass karta hai, child props.price padhta hai. Bolte waqt named field ko mystery key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Poora props object debug ke liye card pe print kar diya jaata hai aur wahi chhod diya jaata hai. Payload mein phone number ya token ho sakta hai jo dish card pe nahi hona chahiye. Woh named fields print karo jinhe aap dikhana chahte ho, aur debug dumps hata do. Swiggy dish card Idli aur 40 dikhata hai, menu API ka raw object nahi. Main props ko naam se padhta hoon. Poora object render nahi karta.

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

