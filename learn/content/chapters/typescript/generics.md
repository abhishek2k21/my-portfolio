---
title: Generics
slug: generics
section: typescript
code: js
description: "Type parameter call ka type yaad rakhta hai. any se alag hai. Constraint minimum shape maangta hai, aur runtime pe type erase ho jaata hai."
tags: [typescript, generics, constraint, erasure]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A generic hai. Generic ek type parameter hai, aksar T, jo ek function ko caller ka type rakhne deta hai, any pe girne ki jagah. Flipkart helper pehli SKU string ya pehli numeric price return kar sakta hai, aur checker phir bhi jaanta hai kaun si call kaun si hai. Agar parameter ko any se badalne pe safety na ghatे, to generic ki zaroorat nahi thi. Agar calls alag hon, to zaroorat thi. Parameter compile time hai. Erasure ke baad JavaScript mein sirf values hoti hain, isliye network ki list ko runtime guard chahiye. Bolte waqt caller ka type ko any se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har function pe generic laga diya jaata hai taaki file advanced lage. Ek concrete type padhna aasan hai, aur bekaar parameter shor ban jaata hai. Pehle asli type likho. T tab lao jab doosri call ko alag type chahiye aur input aur output ka link matter kare. Jo Flipkart formatter sirf SKU strings leta hai use string kehna chahiye, ek hi use wala type parameter nahi. Generic input type ko output type se jodta hai. Agar sirf ek type ho to main wahi type likhta hoon.

## 1. any ki jagah

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: any ki jagah
subtitle: Jaise Flipkart ek helper kai lists ka type kaise yaad rakhta hai dikhaye
nodes: List | any | Bug
captions: items | open | later
pill: ok | focus
step: 1. List | List string ho sakti hai ya number. | focus: 0
step: 2. any | any dono ko khula chhod deta hai. | focus: 1
step: 3. Bug | Galat use baad mein bina mark ke nikal jaata hai. | focus: 2
:::

### 1.1 Problem any ke saath

:::steps
title: Problem any ke saath
subtitle: Jaise Flipkart aur Problem any ke saath
nodes: List | any | Bug
captions: items | open | later
pill: ok | focus
step: 1. List | List string ho sakti hai ya number. | focus: 0
step: 2. any | any dono ko khula chhod deta hai. | focus: 1
step: 3. Bug | Galat use baad mein bina mark ke nikal jaata hai. | focus: 2
:::

any loses the link woh idea hai jiska naam pehle lena chahiye. Agar first any return kare, to SKU string aur price number call ke baad ek hi unknown mush ban jaate hain. Jo Flipkart row SKU print kare aur jo price jode, woh any result bina extra checks ke share nahi kar sakte. Result ko dimagh mein string variable pe assign karo. any use allow karta hai chahe list numbers ki ho. Yahi bug any compile time pe chhupata hai. Types galat hone ke liye runtime exception zaroori nahi. Bolte waqt linked type ko any se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Helper ko any annotate kar diya jaata hai kyunki author chahta tha ki woh aaj dono lists le le. Maqsad accept karna tha, aur return type ka nuksan baad ki line tak nazar nahi aaya. Type parameter use karo taaki return item se match kare, aur helper pe any mat rakho. Catalogue helper string caller ko string SKU de aur number caller ko number, yahi sahi hai. any har list accept karta hai aur item bhool jaata hai. Generic list accept karta hai aur item yaad rakhta hai.

### 1.2 Type parameter

:::steps
title: Type parameter
subtitle: Jaise Flipkart aur Type parameter
nodes: T | Return | Empty
captions: item | same | reject
pill: ok | focus
step: 1. T | T list ki item ka type hai. | focus: 0
step: 2. Return | Return bhi T hota hai. | focus: 1
step: 3. Empty | Khaali list rejected print karti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam T hai. T is call ki item type ke liye khada hai. String list pe T string hai, aur number list pe T number hai. Flipkart sample string list ke liye narrowed:sku-a print karta hai aur number list ke liye narrowed:2. Khaali list rejected print karti hai, kyunki pehli item hai hi nahi jiska type return ho sake. Checker T ko compile time pe use karta hai. Sample runtime length test use karta hai taaki print safe branch se mile. Bolte waqt is call ka T ko jo value print hoti hai se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. first items[0] return kar deta hai jab length zero ho, aur caller undefined ko SKU maan leta hai. Type parameter item invent nahi karta. Khaali list ke paas dene ke liye koi T nahi hota. Length check karo, saaf empty case return karo, aur tab index zero padho. Sample ki teesri line rejected hai, jo blank SKU ko product row se door rakhti hai. Generic first ka empty-list case phir bhi hota hai. T ka matlab yeh nahi ki item maujood hai.

Yeh file plain Node hai. Pehli item tab print hoti hai jab list khaali na ho. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FirstItem.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function first(items) {
  if (!Array.isArray(items) || items.length === 0) return "rejected";
  return "narrowed:" + items[0];
}
console.log(first(["sku-a", "sku-b"]));
console.log(first([2, 4]));
console.log(first([]));
```

**Expected output**

```output
narrowed:sku-a
narrowed:2
rejected
```

## 2. Box

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Box
subtitle: Jaise Flipkart wrapper andar ki type kaise yaad rakhta hai dikhaye
nodes: In | Hold | Out
captions: value | box | same
pill: ok | focus
step: 1. In | Jo value andar gayi uska type T hai. | focus: 0
step: 2. Hold | Box us type ko hold karta hai. | focus: 1
step: 3. Out | Bahar nikalte waqt type wahi rehta hai. | focus: 2
:::

### 2.1 Wrap aur read

:::steps
title: Wrap aur read
subtitle: Jaise Flipkart aur Wrap aur read
nodes: In | Hold | Out
captions: value | box | same
pill: ok | focus
step: 1. In | Jo value andar gayi uska type T hai. | focus: 0
step: 2. Hold | Box us type ko hold karta hai. | focus: 1
step: 3. Out | Bahar nikalte waqt type wahi rehta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A generic box kya hai. Generic box T store karta hai aur T return karta hai, isliye box ki string number bankar bahar nahi aati. Flipkart cart line SKU string ko box kar sakti hai, aur jo code box khole woh phir bhi string dekhta hai. Agar get method any ho to box apna promise bhool gaya. Agar woh T ho to promise barkarar hai. Yeh compile-time promise hai. Runtime pe box sirf ek object hai jo value pakde hai. Bolte waqt andar ki value ko bahar ki value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Box ko number store karne ke liye reuse kar diya jaata hai jab woh string SKU ke liye bana tha. Ek variable imaandari se dono promises nahi ho sakta jab tak type any na ho. Number ke liye naya box banao, ya jaan kar box ko union banao agar dono legal hon. Flipkart card pe SKU box aur price box do values honi chahiye, ek overwrite hota hua slot nahi. T ka box T return karta hai. Agar mujhe doosri type chahiye to main doosra box use karta hoon.

### 2.2 List helper

:::steps
title: List helper
subtitle: Jaise Flipkart aur List helper
nodes: Input | Output | Link
captions: T array | T | same
pill: ok | focus
step: 1. Input | Input T ki array hoti hai. | focus: 0
step: 2. Output | Output ek T hota hai. | focus: 1
step: 3. Link | Dono ka link hi generic hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The link hai. Generic helper ka useful hissa link hai: output type is call ke input type se decide hoti hai. Jo Flipkart search products ko ids mein map kare use id type ki array return karni chahiye, nayi any array nahi. Function body ko dhak kar sirf signature dekho. Aapko phir bhi pata hona chahiye ki bahar kya aayega. Agar signature any kahe, body careful ho sakti hai aur caller phir bhi unsafe rehta hai. Bolte waqt signature ko call site se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Input T hai aur output hard-coded string hai, isliye number list text return karne ka natak karti hai. Link jaan kar toot gaya, aur parameter return ko describe nahi karta. T return karo, ya alag named parameter return karo agar output transformed type ho. Product ko uski id string mein map karna transformation hai. Agar types alag hon to input type aur output type alag naam do. Generic tab apni jagah kamata hai jab signature dikhaye ki input aur output kaise jude hain.

## 3. Constraint

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Constraint
subtitle: Jaise Flipkart id wali minimum shape helper ko kaise milti hai dikhaye
nodes: Need | Found | Miss
captions: id | sku-2 | missing
pill: ok | focus
step: 1. Need | Helper ko kam se kam id chahiye. | focus: 0
step: 2. Found | Milti hui id narrowed print hoti hai. | focus: 1
step: 3. Miss | Na milne pe missing print hota hai. | focus: 2
:::

### 3.1 extends shape

:::steps
title: extends shape
subtitle: Jaise Flipkart aur extends shape
nodes: Need | Found | Miss
captions: id | sku-2 | missing
pill: ok | focus
step: 1. Need | Helper ko kam se kam id chahiye. | focus: 0
step: 2. Found | Milti hui id narrowed print hoti hai. | focus: 1
step: 3. Miss | Na milne pe missing print hota hai. | focus: 2
:::

A constraint woh idea hai jiska naam pehle lena chahiye. Constraint jaise id wali shape extends, kehta hai T zyada ameer ho sakta hai, lekin jin fields ko aap padho woh honi chahiye. Flipkart sample sku-2 isliye dhundhta hai kyunki us object ki id match karti hai, aur narrowed:sku-2 print karta hai. Jahan array chahiye wahan string bhejo. Sample rejected print karta hai, jo fail hue constraint ka runtime roop hai. Compile time pe constraint aapko aise items pe find call karne se rokta hai jinpe id na ho. any call ko allow kar deta. Bolte waqt minimum shape ko ameer product se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Constraint poori product maangta hai, price aur title samet, jab helper sirf id compare karta hai. Chhote id object wale callers us helper ko use nahi kar paate jo unke kaam aa sakta tha. Sirf un fields ko constrain karo jo aap padhte ho. Product ka baaki hissa flexible rehne do. Wishlist row aur cart row dono id se mil sakti hain agar dono ke paas id ho, chahe baaki fields alag hon. Constraint utni chhoti shape honi chahiye jitni main sach mein padhta hoon, app ka sabse bada object nahi.

Yeh file plain Node hai. Constraint jaisa check id tabhi padhta hai jab item object ho. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FindById.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function findById(items, id) {
  if (!Array.isArray(items)) return "rejected";
  for (const item of items) {
    if (item && typeof item === "object" && item.id === id) return "narrowed:" + item.id;
  }
  return "missing";
}
console.log(findById([{ id: "sku-1" }, { id: "sku-2" }], "sku-2"));
console.log(findById([{ id: "sku-1" }], "sku-9"));
console.log(findById("nope", "sku-1"));
```

**Expected output**

```output
narrowed:sku-2
missing
rejected
```

### 3.2 Buri value bahar

:::steps
title: Buri value bahar
subtitle: Jaise Flipkart aur Buri value bahar
nodes: Call | Guard | Id
captions: check | runtime | narrow
pill: ok | focus
step: 1. Call | Galat call compile time pe rukti hai. | focus: 0
step: 2. Guard | Bahar ki list ko runtime guard chahiye. | focus: 1
step: 3. Id | id tab padho jab item object ho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Two gates hai. Constraint compile-time gate hai, aur runtime guard doosra gate hai us data ke liye jise checker ne kabhi nahi dekha. FindById string nope ko loop se pehle reject karta hai, aur missing tab deta hai jab id list mein na ho. Yeh alag results hain. rejected ka matlab container galat tha. missing ka matlab container sahi tha aur id gayab thi. Generic us doosre gate ki jagah nahi le sakta, kyunki erasure ne T ko JSON aane se pehle hata diya. Bolte waqt rejected ko missing se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Missing id aur kharab container dono null return karte hain, isliye caller unhe alag nahi kar pata. Ek empty result do causes chhupa deta hai, aur UI dono ke liye wahi blank dikhati hai. Alag results use karo, jaise rejected aur missing, aur screen pe har ek ko handle karo. Flipkart search ko kehna chahiye ki query kharab thi, ya yeh ki SKU catalogue mein nahi hai. Yeh alag sentences hain. Main rejected aur missing ko alag rakhta hoon, kyunki kharab container aur gayab id alag events hain.

## 4. Kab likhein

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kab likhein
subtitle: Jaise Flipkart generic tab likho jab link sach mein ho dikhaye
nodes: Identity | First | Link
captions: same | item | T
pill: ok | focus
step: 1. Identity | Identity wahi value lautati hai. | focus: 0
step: 2. First | first pehli item lautati hai. | focus: 1
step: 3. Link | Dono mein output input se juda hai. | focus: 2
:::

### 4.1 Identity aur first

:::steps
title: Identity aur first
subtitle: Jaise Flipkart aur Identity aur first
nodes: Identity | First | Link
captions: same | item | T
pill: ok | focus
step: 1. Identity | Identity wahi value lautati hai. | focus: 0
step: 2. First | first pehli item lautati hai. | focus: 1
step: 3. Link | Dono mein output input se juda hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Small generics kya hai. Identity aur first woh chhote generics hain jo jaanne layak hain, kyunki dono mein input se output ka link saaf hai. Jo Flipkart debug helper SKU ko echo kare use us SKU ka type return karna chahiye, jo chhoti identity hai. Agar aap link ek sentence mein na keh sako, to generic shayad jaldi hai. Yahi idea array map mein milega. Callback ka return output item ka type ban jaata hai. Bolte waqt identity ko first se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Beginner library page se generic signature copy kar leta hai bina doosri call site ke. Signature legal hai aur unused hai, isliye woh doosri type ke bina extra shabd jodti hai. Tab tak ruko jab do call sites ko link chahiye. Phir concrete type ko T mein uthao. Ek Flipkart page jo sirf SKU strings list kare use abhi generic catalogue helper nahi chahiye. Main generic tab jodta hoon jab doosri type aaye aur output ko input ke peeche chalna ho.

### 4.2 Kab na jodein

:::steps
title: Kab na jodein
subtitle: Jaise Flipkart aur Kab na jodein
nodes: One | Two | Guard
captions: type | calls | still
pill: ok | focus
step: 1. One | Ek type ho to use seedha likho. | focus: 0
step: 2. Two | Do calls alag types laayein tab T socho. | focus: 1
step: 3. Guard | Network data pe guard phir bhi likho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Skip the parameter hai. Type parameter tab chhodo jab function ke types concrete aur stable hon, kyunki reader ko string ya number seedha dikhna chahiye. Jo Flipkart label hamesha rupee number format kare use signature mein number in aur string out hona chahiye, bina T ke. Signature zor se padho. Agar T ek baar aaye aur kahani na badle, to use hata do. Generics compile-time tool hain. Woh JSON validate nahi karte, aur empty-list check ki jagah nahi lete. Bolte waqt concrete signature ko sajawat wala T se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Teen type parameters jod diye jaate hain taaki simple price formatter library jaisa lage. Har extra parameter ek sawal hai jiska caller ko jawab dena hai, chahe sirf ek jawab ho. Jin parameters ka sirf ek real choice ho unhe hatao, aur constraint sirf un fields pe rakho jo aap padhte ho. Teen parameters wala rupee formatter har Flipkart call site ko shor pass karne pe majboor karta hai. Main generic asli link ke liye use karta hoon. Sajawat ke liye nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A generic remembers the caller's type, and any forgets it. | any check band karta hai, generic nahi.
line: An empty list has no first item to return. | T item invent nahi karta.
line: A box of T returns T. | Andar jo gaya bahar wahi aana chahiye.
line: A constraint is the smallest shape I read. | Sirf id chahiye to poori product mat maango.
line: rejected and missing are different results. | Kharab container aur gayab id alag hain.
line: I add a generic when a second type needs the same link. | Ek type ho to use seedha likho, yeh kaafi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. any ki jagah.** any loses the link woh idea hai jiska naam pehle lena chahiye. Agar first any return kare, to SKU string aur price number call ke baad ek hi unknown mush ban jaate hain. Jo Flipkart row SKU print kare aur jo price jode, woh any result bina extra checks ke share nahi kar sakte. Result ko dimagh mein string variable pe assign karo. any use allow karta hai chahe list numbers ki ho. Yahi bug any compile time pe chhupata hai. Types galat hone ke liye runtime exception zaroori nahi. Bolte waqt linked type ko any se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Box.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A generic box kya hai. Generic box T store karta hai aur T return karta hai, isliye box ki string number bankar bahar nahi aati. Flipkart cart line SKU string ko box kar sakti hai, aur jo code box khole woh phir bhi string dekhta hai. Agar get method any ho to box apna promise bhool gaya. Agar woh T ho to promise barkarar hai. Yeh compile-time promise hai. Runtime pe box sirf ek object hai jo value pakde hai. Bolte waqt andar ki value ko bahar ki value se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Constraint.** A constraint woh idea hai jiska naam pehle lena chahiye. Constraint jaise id wali shape extends, kehta hai T zyada ameer ho sakta hai, lekin jin fields ko aap padho woh honi chahiye. Flipkart sample sku-2 isliye dhundhta hai kyunki us object ki id match karti hai, aur narrowed:sku-2 print karta hai. Jahan array chahiye wahan string bhejo. Sample rejected print karta hai, jo fail hue constraint ka runtime roop hai. Compile time pe constraint aapko aise items pe find call karne se rokta hai jinpe id na ho. any call ko allow kar deta. Bolte waqt minimum shape ko ameer product se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kab likhein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Small generics kya hai. Identity aur first woh chhote generics hain jo jaanne layak hain, kyunki dono mein input se output ka link saaf hai. Jo Flipkart debug helper SKU ko echo kare use us SKU ka type return karna chahiye, jo chhoti identity hai. Agar aap link ek sentence mein na keh sako, to generic shayad jaldi hai. Yahi idea array map mein milega. Callback ka return output item ka type ban jaata hai. Bolte waqt identity ko first se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Generic any se alag kaise hai?

:::answer
**Jawab:** Generic ek type parameter hai jo call ke type ko yaad rakhta hai, any check band kar deta hai.

1. first strings pe string rakhta hai aur numbers pe number.
2. any dono ko ek hi khula type bana deta hai.
3. Khaali list ko alag se reject karo.

**Edges:** Generic runtime pe type ko wapas nahi laata.
:::

2. first function kya promise karti hai?

:::answer
**Jawab:** first pehli item ka wahi type rakhti hai jo list ka item type hai, agar list khaali na ho.

1. sku-a string list ki pehli item hai.
2. 2 number list ki pehli item hai.
3. Khaali list pe rejected print hota hai.

**Edges:** Bina length check ke pehli item undefined ho sakti hai.
:::

3. Box generic ka kya matlab hai?

:::answer
**Jawab:** Box type parameter yaad rakhta hai, isliye andar ki value bahar nikalte waqt wahi type rehti hai.

1. Andar string gayi to bahar string aani chahiye.
2. any box yeh yaad nahi rakhta.
3. Yeh compile-time yaad hai, runtime pe sirf value hoti hai.

**Edges:** Box ke andar type badal dena promise todta hai.
:::

4. Constraint kya rokta hai?

:::answer
**Jawab:** Constraint kehta hai type parameter kam se kam id rakhe, tabhi find us field ko padh sake.

1. sku-2 milta hai kyunki object pe id hai.
2. Gayab id missing print karti hai.
3. String list rejected hoti hai kyunki woh array nahi hai.

**Edges:** Bina constraint ke id padhna any jaisa khula ho jaata hai.
:::

5. Generic kab nahi likhna chahiye?

:::answer
**Jawab:** Agar helper hamesha string hi leta hai to seedha string likho, type parameter mat jodo.

1. Parameter tab useful hai jab do calls alag types laayein.
2. Ek hi type pe naam T padhne wale ko thakata hai.
3. Pehle concrete type likho, baad mein generic banao jab doosri type aaye.

**Edges:** Generic se file serious nahi hoti, zaroorat se hoti hai.
:::

6. Runtime pe generic kahan hota hai?

:::answer
**Jawab:** Generic compile time pe rehta hai, emitted JavaScript mein type parameter nahi hota.

1. Checker galat push ko source mein rokta hai.
2. Runtime pe list ki values hoti hain, T nahi.
3. Bahar se aayi list ko phir bhi guard chahiye.

**Edges:** JSON array generic promise ko tod sakti hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek first function likho jo string list aur number list dono ki pehli item print kare, aur khaali list ko reject kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Flipkart ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Generic ka interview definition kya hai?
---
Seedha jawab yeh hai. Generic ek type parameter hai jo call ke type ko yaad rakhta hai, any check band kar deta hai. first strings pe string rakhta hai aur numbers pe number. Flipkart jaisa chhota scene yeh point pakad leta hai. any dono ko ek hi khula type bana deta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Generic runtime pe type ko wapas nahi laata. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali list ko alag se reject karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab ek helper kai lists pe chale, generic use karo aur any mat likho.
:::

:::qa
Empty list generic helper mein kya karti hai?
---
Seedha jawab yeh hai. first pehli item ka wahi type rakhti hai jo list ka item type hai, agar list khaali na ho. sku-a string list ki pehli item hai. Flipkart jaisa chhota scene yeh point pakad leta hai. 2 number list ki pehli item hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina length check ke pehli item undefined ho sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali list pe rejected print hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list khaali ho, placeholder dikhao aur item ko format mat karo.
:::

:::qa
Ek hi box class string aur number dono ke liye kaise kaam karti hai?
---
Seedha jawab yeh hai. Box type parameter yaad rakhta hai, isliye andar ki value bahar nikalte waqt wahi type rehti hai. Andar string gayi to bahar string aani chahiye. Flipkart jaisa chhota scene yeh point pakad leta hai. any box yeh yaad nahi rakhta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Box ke andar type badal dena promise todta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh compile-time yaad hai, runtime pe sirf value hoti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab wrapper likho, input type aur output type ko same parameter se jodo.
:::

:::qa
extends id wali shape ka kya matlab hai?
---
Seedha jawab yeh hai. Constraint kehta hai type parameter kam se kam id rakhe, tabhi find us field ko padh sake. sku-2 milta hai kyunki object pe id hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Gayab id missing print karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina constraint ke id padhna any jaisa khula ho jaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. String list rejected hoti hai kyunki woh array nahi hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf id chahiye, poori product shape mat maango.
:::

:::qa
Ek hi type ho to generic kyun extra hai?
---
Seedha jawab yeh hai. Agar helper hamesha string hi leta hai to seedha string likho, type parameter mat jodo. Parameter tab useful hai jab do calls alag types laayein. Flipkart jaisa chhota scene yeh point pakad leta hai. Ek hi type pe naam T padhne wale ko thakata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Generic se file serious nahi hoti, zaroorat se hoti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Pehle concrete type likho, baad mein generic banao jab doosri type aaye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf SKU strings hon, function ko string array do.
:::

:::qa
Generic aur erasure ko ek saath kaise samjhaoge?
---
Seedha jawab yeh hai. Generic compile time pe rehta hai, emitted JavaScript mein type parameter nahi hota. Checker galat push ko source mein rokta hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Runtime pe list ki values hoti hain, T nahi. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. JSON array generic promise ko tod sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bahar se aayi list ko phir bhi guard chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab data network se aaye, unknown rakho aur id ko narrow karo.
:::

