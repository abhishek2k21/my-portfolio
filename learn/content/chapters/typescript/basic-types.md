---
title: "Basic types"
slug: basic-types
section: typescript
code: js
description: "string, number, boolean, null, undefined, array, aur object. any check band karta hai, unknown pehle narrow maangta hai."
tags: [typescript, string, number, unknown]
---

## Introduction

A basic type woh idea hai jiska naam pehle lena chahiye. Basic type ek chhota label hai, jaise string ya number, jo checker ko batata hai ki naam kis tarah ki value rakh sakta hai. Zomato dish ko string naam, number price, aur boolean veg flag chahiye, aur yeh teen labels pehle se hi useful file hain. Ek field pe ungli rakho aur sample output padhne se pehle uska label bolo. Labels compile-time notes hain. Sample runtime pe typeof isliye use karta hai kyunki emitted JavaScript mein sirf values hoti hain. Bolte waqt label ko value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. null aur undefined ko ek hi tarah ki khaali value maan liya jaata hai. Dono confuse karne wale andaaz mein print hote hain, lekin missing field aur explicit empty alag facts hain. Jo field set hi nahi hui uske liye undefined rakho, aur null tab rakho jab aapne jaan kar khaali chuna ho. Jis dish ki photo nahi hai uski photo undefined hoti hai, aur jaan kar hatayi gayi photo null ho sakti hai. undefined ka matlab missing hai. null ka matlab present aur khaali hai, aur main dono ko padhne se pehle narrow karta hoon.

## 1. Roz ke types

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Roz ke types
subtitle: Jaise Zomato naam price aur veg flag alag labels kaise rakhte hain dikhaye
nodes: string | number | boolean
captions: name | price | veg
pill: ok | focus
step: 1. string | Naam text hota hai, jaise idli. | focus: 0
step: 2. number | Price number hoti hai, jaise 40. | focus: 1
step: 3. boolean | Veg flag true ya false hota hai. | focus: 2
:::

### 1.1 string, number, boolean

:::steps
title: string, number, boolean
subtitle: Jaise Zomato aur string, number, boolean
nodes: string | number | boolean
captions: name | price | veg
pill: ok | focus
step: 1. string | Naam text hota hai, jaise idli. | focus: 0
step: 2. number | Price number hoti hai, jaise 40. | focus: 1
step: 3. boolean | Veg flag true ya false hota hai. | focus: 2
:::

Three labels woh idea hai jiska naam pehle lena chahiye. string text hai, number numeric value hai, aur boolean sirf true ya false hai. Zomato card idli ko text dikhata hai, 40 ko rupee ka number, aur true jab dish vegetarian ho. Sample teen lines pe narrowed:string, narrowed:number, aur narrowed:boolean print karta hai. Checker us call ko flag karega jo number ki jagah text bheje, usse pehle ki Node file chalaye. Bolte waqt text ko number se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Price string 40 bankar store ho jaati hai kyunki input box ne text diya. Screen ka label aur file ka type confuse ho jaate hain jab dono digits jaise dikhen. Raw field ko edge pe text rehne do, phir kisi bhi arithmetic se pehle use number mein narrow karo. Menu editor box mein 40 dikha sakta hai aur guard ke baad saved price ko number hi rakh sakta hai. Screen pe digits tab tak text hain jab tak koi guard unhe number mein narrow na kare.

Yeh file plain Node hai. Har value apni branch mein jaati hai, photo missing hai isliye undefined. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js MenuKinds.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function describe(value) {
  if (typeof value === "string") return "narrowed:string:" + value;
  if (typeof value === "number") return "narrowed:number:" + value;
  if (typeof value === "boolean") return "narrowed:boolean:" + value;
  if (value === null) return "narrowed:null";
  if (value === undefined) return "narrowed:undefined";
  return "rejected";
}
const dish = { name: "idli", price: 40, veg: true };
console.log(describe(dish.name));
console.log(describe(dish.price));
console.log(describe(dish.veg));
console.log(describe(dish.photo));
console.log(describe(null));
```

**Expected output**

```output
narrowed:string:idli
narrowed:number:40
narrowed:boolean:true
narrowed:undefined
narrowed:null
```

### 1.2 null aur undefined

:::steps
title: null aur undefined
subtitle: Jaise Zomato aur null aur undefined
nodes: Missing | Empty | Guard
captions: undefined | null | both
pill: ok | focus
step: 1. Missing | Jo field hai hi nahi woh undefined hoti hai. | focus: 0
step: 2. Empty | Jaan kar khaali ki gayi value null hoti hai. | focus: 1
step: 3. Guard | Dono ko padhne se pehle alag test chahiye. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Empty values hai. undefined ka matlab hai value di hi nahi gayi, aur null ka matlab hai kisi ne explicit empty store ki. Jis Zomato dish ki photo nahi hai woh undefined padhti hai, aur sample us missing field ke liye narrowed:undefined print karta hai. Aisi key padho jo object pe nahi hai. Agar result undefined ho to key gayab thi. null ek asli value hai jo aapne assign ki. Checker null check bhi maang sakta hai, jaise undefined check maangta hai. Bolte waqt missing ko explicit empty se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Code us photo pe method call kar deta hai jo null ho sakti hai. Testing mein happy path pe hamesha photo thi, isliye empty path chali hi nahi. Us value pe property padhne se pehle null aur undefined ko narrow karke hata do. Menu card ko placeholder dikhana chahiye jab photo null ho, aur image tag tab jab string bachi ho. Main property padhne se pehle null aur undefined ko narrow karta hoon, kyunki empty pe method hota nahi hai.

## 2. Groups

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Groups
subtitle: Jaise Zomato kai dishes aur ek dish ke fields kaise type hote hain dikhaye
nodes: List | Index | Empty
captions: dishes | zero | length
pill: ok | focus
step: 1. List | Array ek hi tarah ki values ki line hoti hai. | focus: 0
step: 2. Index | Pehli item index zero pe hoti hai. | focus: 1
step: 3. Empty | Khaali list ki length zero hoti hai. | focus: 2
:::

### 2.1 Arrays

:::steps
title: Arrays
subtitle: Jaise Zomato aur Arrays
nodes: List | Index | Empty
captions: dishes | zero | length
pill: ok | focus
step: 1. List | Array ek hi tarah ki values ki line hoti hai. | focus: 0
step: 2. Index | Pehli item index zero pe hoti hai. | focus: 1
step: 3. Empty | Khaali list ki length zero hoti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki An array type kya hai. Array type kehta hai ki har item ek hi label share karti hai, jaise topping names ke liye strings ki array. Zomato ki customisation list strings ki array ho sakti hai, aur price list ko usi array mein ghusna nahi chahiye. Pehli item padho aur poocho ki uska label array ke label se milta hai ya nahi. Khaali array ka type phir bhi hota hai. Khaali hona length zero hai, jise aap runtime pe handle karte ho. Bolte waqt item ka label ko length se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. List ko any array bana diya jaata hai, isliye number dish name ke bagal mein baith sakta hai. Brackets type jaise dikhte hain chahe item ka label likha hi na gaya ho. Item ka label likho, jaise string array, aur aise push ko reject karo jo match na kare. Jo toppings list sirf strings leti hai woh galti se rupee amount store nahi karegi. Array type item ka naam leti hai. Length alag runtime fact hai.

### 2.2 Objects

:::steps
title: Objects
subtitle: Jaise Zomato aur Objects
nodes: Field | Key | Shape
captions: name | price | whole
pill: ok | focus
step: 1. Field | Har field ka apna type hota hai. | focus: 0
step: 2. Key | Key se aap us field tak pahunchte ho. | focus: 1
step: 3. Shape | Poora object un fields ka shape hota hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition An object type hai. Object type field names aur har field ka type likhta hai, aur milkar yahi shape hota hai. Zomato dish ki shape name ko string, price ko number, aur veg ko boolean maang sakti hai. Ek field ko dhak kar uska type yaad se bolo. Phir khol kar compare karo. Missing key runtime pe undefined hoti hai. Checker yeh bhi keh sakta hai ki key shape ka hissa nahi hai. Bolte waqt field ko poori shape se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Nayi key padh li jaati hai, jaise calories, chahe shape ne use list kiya hi na ho. JavaScript unknown key ke liye undefined deta hai, isliye code chalta hua lagta hai. Agar field asli hai to use shape mein jodo, warna aisi key mat padho jo shape mein nahi hai. Jo menu card har dish pe calories padhe, use calories ko shape pe rakhna chahiye, chahe woh optional ho. Agar main koi key padhta hoon to woh key shape pe honi chahiye, warna main guess kar raha hoon.

## 3. Annotations

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Annotations
subtitle: Jaise Zomato variable aur return pe type kaise likhte hain dikhaye
nodes: Name | Colon | Value
captions: price | number | 40
pill: ok | focus
step: 1. Name | Variable ka naam price ho sakta hai. | focus: 0
step: 2. Colon | Colon ke baad type likha hota hai. | focus: 1
step: 3. Value | Value ko us type se match karna hota hai. | focus: 2
:::

### 3.1 Variable annotation

:::steps
title: Variable annotation
subtitle: Jaise Zomato aur Variable annotation
nodes: Name | Colon | Value
captions: price | number | 40
pill: ok | focus
step: 1. Name | Variable ka naam price ho sakta hai. | focus: 0
step: 2. Colon | Colon ke baad type likha hota hai. | focus: 1
step: 3. Value | Value ko us type se match karna hota hai. | focus: 2
:::

A variable annotation woh idea hai jiska naam pehle lena chahiye. Variable annotation naam ke bagal mein colon aur type hai, taaki checker pehli assignment ko test kar sake. Zomato ki price ko number likha ja sakta hai, aur text forty phir compile-time mismatch hogi. Dimagh mein assigned value ko text bana do. Agar checker use mark kare to annotation apna kaam kar rahi hai. Inference yeh bhi dekh sakti hai ki 40 number hai. Annotation tab bhi useful hai jab pehli value khaali ya late ho. Bolte waqt inference ko annotation se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Annotation number kehti hai, aur value form se aayi string 40 hi rehti hai. Annotation source expression check karti hai. Jo form read loosely typed ho use guard chahiye rehta hai. Saved price ko number annotate karo, aur assign karne se pehle form text ko narrow karo. Menu form input ko string rakh sakta hai aur number tab assign kare jab parse safal ho. Annotation us expression ko check karti hai jo main assign karta hoon. Form ke input ko runtime narrow chahiye rehta hai.

### 3.2 Return annotation

:::steps
title: Return annotation
subtitle: Jaise Zomato aur Return annotation
nodes: Function | Return | Body
captions: priceOf | number | match
pill: ok | focus
step: 1. Function | Function ka naam priceOf ho sakta hai. | focus: 0
step: 2. Return | Return type colon ke baad likha hota hai. | focus: 1
step: 3. Body | Body ko wahi type return karna hota hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A return annotation hai. Return annotation checker ko batati hai ki function ko kya wapas dena hai, jo woh accept karta hai usse alag. Jo Zomato helper dish padhe use number price return karni chahiye, poori dish nahi, agar wahi promise hai. Sochho body name string return karti hai. Agar annotation number kehti hai to checker us return ko mark karega. Callers phir label pe bharosa karte hain. Jo return annotation ne fix kar diya use unhe dubara check karne ki zaroorat nahi honi chahiye. Bolte waqt parameters ko return se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Function kabhi undefined return karti hai jab dish missing ho, lekin annotation number kehti hai. Happy return number tha, isliye missing-dish path author ke dimagh mein untyped reh gaya. Ya to har path pe number return karo, ya annotation mein undefined jodo aur call pe use handle karo. Sold-out dish ki price lookup ko yeh pretend nahi karna chahiye ki undefined rupee ka number hai. Har return path ko annotation se match karna hota hai, us path ko bhi jahan dish missing ho.

## 4. Loose aur strict

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Loose aur strict
subtitle: Jaise Zomato any aur unknown mein check ka farak kaise dikhta hai dikhaye
nodes: any | Misuse | Search
captions: silent | passes | hits
pill: ok | focus
step: 1. any | any pe checker chup ho jaata hai. | focus: 0
step: 2. Misuse | Galat use bina mark ke paar ho jaata hai. | focus: 1
step: 3. Search | File mein any dhoondhna pehla review hai. | focus: 2
:::

### 4.1 any check band karta hai

:::steps
title: any check band karta hai
subtitle: Jaise Zomato aur any check band karta hai
nodes: any | Misuse | Search
captions: silent | passes | hits
pill: ok | focus
step: 1. any | any pe checker chup ho jaata hai. | focus: 0
step: 2. Misuse | Galat use bina mark ke paar ho jaata hai. | focus: 1
step: 3. Search | File mein any dhoondhna pehla review hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki any kya hai. any ek escape hai jo us value ki checking band kar deta hai, isliye baad ki lines use galat use kar sakti hain. Zomato topping agar any ho to woh number ho sakti hai, aur editor us call ko mark nahi karega jo text expect karta hai. File mein any hits gino. Badi ginti ka matlab hai ki un lines pe checker gayab hai. Yeh phir bhi compile time hai. any runtime pe throw nahi karta. Woh sirf warn karne se inkaar karta hai. Bolte waqt warning ko silence se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Poori dish pe any laga diya jaata hai taaki file jaldi khatam ho. Laal marks gayab ho jaate hain, jo progress lagta hai, lekin mismatches source mein ab bhi hain. Jo fields pata hon unhe type karo, aur sach mein unknown hissa baad ke narrow ke liye chhod do. Dish ka naam aur price typed ho sakte hain chahe server ka ek extra blob abhi shaped na ho. any warnings hata deta hai. Woh value ko theek nahi karta, aur koi code nahi chalata.

### 4.2 unknown pehle narrow maangta hai

:::steps
title: unknown pehle narrow maangta hai
subtitle: Jaise Zomato aur unknown pehle narrow maangta hai
nodes: Hold | Test | Name
captions: unknown | string | podi
pill: ok | focus
step: 1. Hold | unknown value ko rakhne deta hai. | focus: 0
step: 2. Test | Use se pehle string test hota hai. | focus: 1
step: 3. Name | Sirf khaali na hone wali string naam banti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition unknown hai. unknown ka matlab hai checker value store karega aur use tab tak use nahi karne dega jab tak aap narrow na karo. Loose payload se aayi Zomato topping text ke liye narrowed:podi print karti hai, aur number ya khaali string ke liye rejected. if se pehle property padhne ki koshish karo. Asli checker mein woh line mark ho jayegi. Sample us idea ka runtime version hai. Print woh branch hai jo test ke baad bachi. Bolte waqt value rakhna ko value use karna se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Narrow typeof string test karta hai aur phir khaali string ko topping name bana deta hai. Khaali text phir bhi string hai, isliye type test pass ho jaata hai aur product name blank ho jaata hai. Naam accept karne se pehle string aur zero se badi length dono maango. Sample khaali string ke liye rejected print karta hai, jisse blank topping dish pe nahi chadhati. unknown narrow force karta hai, aur jab naam chahiye ho to narrow ko khaali string bhi reject karni chahiye.

Yeh file plain Node hai. unknown jaisi value tabhi naam banegi jab woh khaali string na ho. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js UnknownTopping.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function toppingName(value) {
  if (typeof value === "string" && value.length > 0) return "narrowed:" + value;
  return "rejected";
}
console.log(toppingName("podi"));
console.log(toppingName(3));
console.log(toppingName(""));
```

**Expected output**

```output
narrowed:podi
rejected
rejected
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A name is text, a price is a number, and veg is true or false. | Teen labels alag hain, yeh menu item ka base hai.
line: undefined means missing, and null means empty on purpose. | Dono khaali lagte hain, lekin matlab alag hota hai.
line: An array type names the item, and the length is separate. | Item ka type aur length alag hain, unhe milao mat.
line: If I read a key, that key belongs on the shape. | Jo key padho woh shape mein honi chahiye.
line: Every return path has to match the annotation. | Happy path akeli annotation ko sach nahi banati.
line: unknown makes me narrow before I use the value. | any check band karta hai, unknown nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Roz ke types.** Three labels woh idea hai jiska naam pehle lena chahiye. string text hai, number numeric value hai, aur boolean sirf true ya false hai. Zomato card idli ko text dikhata hai, 40 ko rupee ka number, aur true jab dish vegetarian ho. Sample teen lines pe narrowed:string, narrowed:number, aur narrowed:boolean print karta hai. Checker us call ko flag karega jo number ki jagah text bheje, usse pehle ki Node file chalaye. Bolte waqt text ko number se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Groups.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki An array type kya hai. Array type kehta hai ki har item ek hi label share karti hai, jaise topping names ke liye strings ki array. Zomato ki customisation list strings ki array ho sakti hai, aur price list ko usi array mein ghusna nahi chahiye. Pehli item padho aur poocho ki uska label array ke label se milta hai ya nahi. Khaali array ka type phir bhi hota hai. Khaali hona length zero hai, jise aap runtime pe handle karte ho. Bolte waqt item ka label ko length se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Annotations.** A variable annotation woh idea hai jiska naam pehle lena chahiye. Variable annotation naam ke bagal mein colon aur type hai, taaki checker pehli assignment ko test kar sake. Zomato ki price ko number likha ja sakta hai, aur text forty phir compile-time mismatch hogi. Dimagh mein assigned value ko text bana do. Agar checker use mark kare to annotation apna kaam kar rahi hai. Inference yeh bhi dekh sakti hai ki 40 number hai. Annotation tab bhi useful hai jab pehli value khaali ya late ho. Bolte waqt inference ko annotation se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Loose aur strict.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki any kya hai. any ek escape hai jo us value ki checking band kar deta hai, isliye baad ki lines use galat use kar sakti hain. Zomato topping agar any ho to woh number ho sakti hai, aur editor us call ko mark nahi karega jo text expect karta hai. File mein any hits gino. Badi ginti ka matlab hai ki un lines pe checker gayab hai. Yeh phir bhi compile time hai. any runtime pe throw nahi karta. Woh sirf warn karne se inkaar karta hai. Bolte waqt warning ko silence se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. string, number, aur boolean ka farak kya hai?

:::answer
**Jawab:** string text hai, number numeric value hai, aur boolean sirf true ya false hai.

1. Naam ko string rakho, yeh text hota hai.
2. Price ko number rakho, digits ki string nahi.
3. Veg flag ko boolean rakho, yeh do hi value leti hai.

**Edges:** Screen pe 40 dikhna uske number hone ka saboot nahi hai.
:::

2. null aur undefined alag kyun hain?

:::answer
**Jawab:** undefined missing hai, aur null jaan kar rakhi gayi khaali value hai.

1. Jo key object pe nahi hai woh undefined hoti hai.
2. null tab likho jab khaali hona ek decision ho.
3. Dono pe method call se pehle narrow karo.

**Edges:** Happy path pe photo hona empty path ko test nahi karta.
:::

3. Array type kya kehti hai?

:::answer
**Jawab:** Array type kehti hai ki har item ek hi label share karti hai, length alag hoti hai.

1. Item ka label likho, jaise string.
2. Alag type ki value push mat karo.
3. Length zero ko runtime pe alag se handle karo.

**Edges:** Khaali array ka type phir bhi maujood hota hai.
:::

4. Object shape kya hoti hai?

:::answer
**Jawab:** Object shape field names aur har field ke type ki list hoti hai.

1. Jo key padhni hai use shape mein rakho.
2. Missing key runtime pe undefined deti hai.
3. Calories jaisi nayi field ko shape mein jodo.

**Edges:** Unknown key pe JavaScript undefined de kar chalta rehta hai.
:::

5. Return annotation kya check karti hai?

:::answer
**Jawab:** Return annotation har path ko dekhti hai aur wahi type maangti hai jo likha hai.

1. Happy return aur missing return dono ko dekho.
2. Agar undefined aa sake to use annotation mein likho.
3. Caller ko us extra case ko handle karna hota hai.

**Edges:** Sirf happy path number ho to annotation jhooth ho sakti hai.
:::

6. unknown any se safer kyun hai?

:::answer
**Jawab:** unknown value rakhta hai aur use se pehle narrowing force karta hai, any check band kar deta hai.

1. any ko search karo, wahan warning nahi hoti.
2. Loose payload ko unknown rakho.
3. Khaali string ko naam mat banao.

**Edges:** typeof string pass ho sakta hai aur naam phir bhi blank ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek dish object banao aur naam, price, veg, missing photo, aur null ko alag line mein print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Zomato ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Menu item pe kaun se basic types lagte hain?
---
Seedha jawab yeh hai. Naam string hota hai, price number hoti hai, aur veg flag boolean hota hai. Yeh teen labels checker ko text price reject karne dete hain, usse pehle ki koi total compute ho. Zomato jaisa chhota scene yeh point pakad leta hai. Sample idli, 40, aur true ke liye narrowed lines print karta hai, jo teen labels hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Form aapko digits text ki tarah de sakta hai, isliye saved number ko guard chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Screen aur type alag facts hain chahe dono 40 digits jaise dikhen. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab box text de, price store karne se pehle use number mein narrow karo.
:::

:::qa
Missing photo ko null likhein ya undefined?
---
Seedha jawab yeh hai. undefined tab use karo jab photo set hi nahi hui, aur null tab jab use jaan kar hataya gaya. Yeh alag facts hain, aur method call dono pe unsafe hai jab tak aap narrow na karo. Zomato jaisa chhota scene yeh point pakad leta hai. Jis dish object pe photo key nahi hai sample uske liye narrowed:undefined print karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. null pe method call runtime pe throw karta hai chahe happy dishes pe photo ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Jo tests sirf full dishes banate hain woh empty path mein jaate hi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab photo null ho, placeholder dikhao, aur image sirf string ke liye render karo.
:::

:::qa
Array type aur length mein farak kya hai?
---
Seedha jawab yeh hai. Array type item ka naam leti hai, aur length runtime count hai jo zero ho sakti hai. Khaali list phir bhi wahi type hoti hai. Khaali hona item label ko erase nahi karta. Zomato jaisa chhota scene yeh point pakad leta hai. Topping names strings ki array ho sakte hain, aur rupee amount us list mein nahi baithta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. any array likhne se brackets reh jaate hain aur item ka label chhoot jaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Code brackets ki wajah se typed lagta hai, jabki any ne item check band kar diya hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab push karo, nayi item ko item label se match karna hota hai, warna push reject karo.
:::

:::qa
Shape mein na hone wali key padhna kya karta hai?
---
Seedha jawab yeh hai. JavaScript runtime pe undefined deta hai, aur checker read ko mark kar sakta hai agar key shape pe nahi hai. Undefined shaant success lagta hai, isliye bug tab tak chhupa rehta hai jab tak UI blank na dikhaye. Zomato jaisa chhota scene yeh point pakad leta hai. Har dish pe calories padhna ka matlab hai calories shape pe honi chahiye, chahe optional field ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Optional field missing ho sakti hai, aur format karne se pehle aap use narrow karte ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Optional ka matlab hai key gayab ho sakti hai. Iska matlab yeh nahi ki missing value ready string hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab field missing ho, fallback dikhao, aur value ko tab format karo jab woh present ho.
:::

:::qa
Return type number ho aur dish missing ho to kya karna chahiye?
---
Seedha jawab yeh hai. Ya to har path number return kare, ya annotation mein undefined ho aur caller use handle kare. Ek happy return us path ko describe nahi karti jahan lookup kuch na paaye. Zomato jaisa chhota scene yeh point pakad leta hai. Sold-out dish ko yeh pretend nahi karna chahiye ki undefined rupee mein price hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Jo caller undefined case bhool jaye woh menu card pe blank format kar dega. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Annotation caller se ek promise hai. Chhupa hua undefined us promise ko todta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab dish missing ho, saaf empty case return karo aur card ko sold-out line dikhane do.
:::

:::qa
any aur unknown ko ek sentence mein kaise alag karoge?
---
Seedha jawab yeh hai. any check band kar deta hai, aur unknown value ko tab tak rakhta hai jab tak aap narrow na karo. Dono loose boundary pe aa sakte hain, lekin sirf unknown checker ko involved rakhta hai. Zomato jaisa chhota scene yeh point pakad leta hai. Topping sample podi ko accept karta hai aur number aur khaali string ko reject karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf string test blank text ko bhi accept kar leta hai, isliye naam ko length bhi chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. string type mein khaali string bhi aati hai, jo topping name ke liye kharab hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab payload loose ho, use unknown rakho, phir non-empty string mein narrow karo.
:::

