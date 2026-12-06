---
title: Layouts
slug: layouts
section: nextjs
code: js
description: "layout.js child page ke bahar ka UI hai aur page badalne pe mounted rehta hai. Nested layout section chrome rakhta hai. Root layout html aur body rakhta hai."
tags: [nextjs, layout, children, nested]
---

## Introduction

A layout woh idea hai jiska naam pehle lena chahiye. Layout woh component hai jo child page ko wrap karta hai aur uske andar ke pages ke beech navigate karte waqt mounted rehta hai. Amazon shop header shop-header rehta hai jab child orders se order:9 ho jaata hai. Agar header har click pe flash kare, to woh har page mein copy tha, layout mein nahi. children prop current page ka slot hai. Yeh file us wrap ka concept-model hai, chalta hua Next server nahi. Bolte waqt layout ko page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Header har page.js mein paste ho jaata hai taaki har route khatam dikhe. Copies drift karti hain, aur navigation header ko remount karke uski state mita deta hai. Header ko ek baar layout.js mein rakho aur children ko uske bagal mein render karo. Amazon ko logo list page aur detail page dono mein paste nahi karna chahiye. Layout pages ko wrap karta hai aur mounted rehta hai. Main header ko har page mein copy nahi karta.

## 1. Wrap

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Wrap
subtitle: Jaise Amazon header child ke badalne pe kaise rehta hai dikhaye
nodes: Header | List | Detail
captions: shop | orders | order
pill: ok | focus
step: 1. Header | Header shop-header rehta hai. | focus: 0
step: 2. List | Pehla child orders hai. | focus: 1
step: 3. Detail | Doosra child order:9 hai. | focus: 2
:::

### 1.1 Same header

:::steps
title: Same header
subtitle: Jaise Amazon aur Same header
nodes: Header | List | Detail
captions: shop | orders | order
pill: ok | focus
step: 1. Header | Header shop-header rehta hai. | focus: 0
step: 2. List | Pehla child orders hai. | focus: 1
step: 3. Detail | Doosra child order:9 hai. | focus: 2
:::

Shared chrome woh idea hai jiska naam pehle lena chahiye. Shared chrome layout mein hota hai. Page file sirf woh rakhti hai jo route ke saath badle. Amazon shop-header+orders aur shop-header+order:9 print karta hai. Header string mein order id nahi hai. Child mein hai. Kyunki layout mounted rehta hai, header ka search box apna text rakh sakta hai. Bolte waqt chrome ko page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Order id root layout mein store ho jaati hai kyunki woh convenient thi. Woh state unrelated pages mein bhi reh jaati hai aur galat order dikhati hai. Id ko page mein rakho, URL se. Header ko layout mein rakho. Amazon header ko order 9 yaad nahi rakhna chahiye jab aap us page se nikal jao. Layout chrome rakhta hai. Page route ka apna data rakhta hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Layout header same rehta hai jab child page badalta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js LayoutWrap.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function layout(header, child) {
  return { header: header, child: child };
}
function render(path) {
  const page = path === "/orders/9" ? "order:9" : "orders";
  return layout("shop-header", page);
}
const home = render("/orders");
const detail = render("/orders/9");
console.log(home.header + "+" + home.child);
console.log(detail.header + "+" + detail.child);
```

**Expected output**

```output
shop-header+orders
shop-header+order:9
```

### 1.2 children

:::steps
title: children
subtitle: Jaise Amazon aur children
nodes: Slot | Around | Must
captions: page | chrome | render
pill: ok | focus
step: 1. Slot | children current page ka slot hai. | focus: 0
step: 2. Around | Layout us slot ke aas paas hai. | focus: 1
step: 3. Must | children ko render karna zaroori hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam children hai. Layout children leta hai aur unhe render karta hai. Page chrome ke andar aise hi dikhta hai. Amazon ka object header aur child ko saath rakhta hai. child hataane se orders gir jayenge. Khaali content area ka matlab aksar yeh hota hai ki layout children bhool gaya. Yahan children wahi idea hai jo React children prop ka hai, router use bharta hai. Bolte waqt slot ko chrome se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Layout hardcoded orders list render karta hai aur children ignore karta hai. Detail route kabhi nahi dikhta, kyunki slot unused hai. children ko wahan render karo jahan page dikhna chahiye. Jo Amazon layout hamesha list dikhaye woh order 9 nahi khol sakta. Main layout mein children render karta hoon. Woh slot current page hai.

## 2. Nested

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Nested
subtitle: Jaise Amazon account nav root ke andar kaise rehta hai dikhaye
nodes: Root | Section | Page
captions: shop | account | changes
pill: ok | focus
step: 1. Root | root sabse bahar hai. | focus: 0
step: 2. Section | account section beech mein hai. | focus: 1
step: 3. Page | page orders se order:9 hota hai. | focus: 2
:::

### 2.1 Do layers

:::steps
title: Do layers
subtitle: Jaise Amazon aur Do layers
nodes: Root | Section | Page
captions: shop | account | changes
pill: ok | focus
step: 1. Root | root sabse bahar hai. | focus: 0
step: 2. Section | account section beech mein hai. | focus: 1
step: 3. Page | page orders se order:9 hota hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Nested layouts kya hai. Nested layout sirf apne folder ke routes ko wrap karta hai, root layout ke andar. Amazon root>account>orders aur root>account>order:9 print karta hai. root aur section rehte hain. Sirf aakhri segment badalta hai. Har folder mein layout zaroori nahi. Jab us section ka chrome ho tab jodo. Bolte waqt root ko section se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Nested layout html aur body tags dohrata hai. Sirf root layout document shell ka maalik hai. Doosra html tag invalid hai. Nested layouts fragment ya div plus children return karein, naya document nahi. Amazon account layout nav plus children hona chahiye, doosra html tag nahi. Sirf root layout mein html aur body hain. Nested layouts andar ka chrome hain.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Nested layout root aur section ko page ke bahar rakhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js NestedLayout.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function nest(root, section, page) {
  return root + ">" + section + ">" + page;
}
console.log(nest("root", "account", "orders"));
console.log(nest("root", "account", "order:9"));
```

**Expected output**

```output
root>account>orders
root>account>order:9
```

### 2.2 State kahan

:::steps
title: State kahan
subtitle: Jaise Amazon aur State kahan
nodes: Header | Page | Reset
captions: lives | own | template
pill: ok | focus
step: 1. Header | Shop search layout state ho sakti hai. | focus: 0
step: 2. Page | Order draft page ka state hai. | focus: 1
step: 3. Reset | Reset chahiye to template socho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition State lifetime hai. Layout ki state us layout ke neeche navigation se bachi rehti hai. Page ki state page chhodne pe reset hoti hai. Amazon header ki search shoes shabd rakh sakti hai jab aap product kholo. Draft address root layout mein nahi rehni chahiye warna woh agle order pe dikhegi. Template navigation pe remount hota hai agar aap sacch mein draft clear karna chahte ho. Bolte waqt layout state ko page state se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Checkout draft root layout mein store ho jaata hai taaki pahunchna aasan ho. Checkout chhod kar wapas aane pe purana card number field phir bhi dikhta hai. Draft ko page mein rakho, ya template mein jo remount ho. Amazon checkout ko aadha typed card site header mein nahi rakhna chahiye. Layout state navigation se bachi rehti hai. Page state tab reset honi chahiye jab aap nikal jao.

## 3. Root

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Root
subtitle: Jaise Amazon html tag sirf root mein kyun hai dikhaye
nodes: One | Html | Inner
captions: root | body | div
pill: ok | focus
step: 1. One | Ek root layout hota hai. | focus: 0
step: 2. Html | html aur body usi mein hain. | focus: 1
step: 3. Inner | Andar ke layouts div ya fragment hain. | focus: 2
:::

### 3.1 Document

:::steps
title: Document
subtitle: Jaise Amazon aur Document
nodes: One | Html | Inner
captions: root | body | div
pill: ok | focus
step: 1. One | Ek root layout hota hai. | focus: 0
step: 2. Html | html aur body usi mein hain. | focus: 1
step: 3. Inner | Andar ke layouts div ya fragment hain. | focus: 2
:::

Root layout woh idea hai jiska naam pehle lena chahiye. Root layout document ka shell hai: html aur body, fonts, aur children. Woh har route ko wrap karta hai. Amazon ka root skip link aur html lang rakh sakta hai, jabki account chrome nested rahe. Nested layout mein doosra html tag invalid markup hai. html element pe lang accessibility ki detail hai jo root ek baar set kar sakta hai. Bolte waqt root ko nested layout se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har section layout html aur body copy karta hai taaki poora document lage. Browser phir nested documents dekhta hai, jo outline aur styles todte hain. html aur body sirf root layout mein likho. Amazon account folder ko apna html tag nahi dena chahiye. html aur body sirf root layout mein rehte hain.

### 3.2 Kaise bolein

:::steps
title: Kaise bolein
subtitle: Jaise Amazon aur Kaise bolein
nodes: Wrap | Child | Root
captions: stay | changes | shell
pill: ok | focus
step: 1. Wrap | Layout wrap karta hai aur rehta hai. | focus: 0
step: 2. Child | Child page badalti hai. | focus: 1
step: 3. Root | Root document shell hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam The sentence hai. Layout page ko wrap karta hai aur mounted rehta hai. Nested layouts section chrome jodte hain. Sirf root mein html aur body hain. Amazon ke do prints header ko rehte hue dikhate hain aur nest root, account, phir page. children ka zikr karo warna slot jawab se gayab hai. Agar woh state poochein, kaho layout state bachi rehti hai aur page state reset hoti hai. Bolte waqt wrap ko shell se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai layout sirf ek CSS file hai. Layout children wala React component hai, stylesheet nahi. Component, children, aur mounted kaho. Amazon ka header ek component hai jo rehta hai, sirf css class ka naam nahi. Layout ek component hai jo children ko wrap karta hai aur un pages pe mounted rehta hai.

## 4. Skip link

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Skip link
subtitle: Jaise Amazon root layout keyboard user ko content tak kaise le jaata hai dikhaye
nodes: Root | Target | Stay
captions: once | main | nav
pill: ok | focus
step: 1. Root | Skip link root layout mein ek baar hai. | focus: 0
step: 2. Target | Target page ka main area hai. | focus: 1
step: 3. Stay | Nav layout ke saath rehti hai. | focus: 2
:::

### 4.1 Pehla control

:::steps
title: Pehla control
subtitle: Jaise Amazon aur Pehla control
nodes: Root | Target | Stay
captions: once | main | nav
pill: ok | focus
step: 1. Root | Skip link root layout mein ek baar hai. | focus: 0
step: 2. Target | Target page ka main area hai. | focus: 1
step: 3. Stay | Nav layout ke saath rehti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A skip link kya hai. Skip link root layout ka pehla control hai. Woh focus ko main content pe le jaata hai taaki keyboard user lambi nav ko paar kar sake. Kai links wala Amazon header phir bhi order list tak skip de sakta hai, aur link root mein ek baar rehta hai. Target woh main element hona chahiye jo children ko wrap kare, koi random div nahi. Kyunki layout mounted rehta hai, skip link ko har page mein copy karne ki zaroorat nahi. Bolte waqt skip link ko main slot se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Skip link us nested layout ke andar hai jo har route pe nahi hota. Kuch pages ke paas root nav ke paar jaane ka raasta nahi rehta. Skip link ko root layout mein, nav se pehle rakho. Amazon checkout page ko skip dena chahiye chahe woh account nav chhupa de. Skip link root layout mein ek baar rehta hai aur main ki taraf point karta hai.

### 4.2 Focus mat churao

:::steps
title: Focus mat churao
subtitle: Jaise Amazon aur Focus mat churao
nodes: Stay | Page | Focus
captions: header | swaps | keep
pill: ok | focus
step: 1. Stay | Header mounted rehta hai. | focus: 0
step: 2. Page | Sirf child page badalta hai. | focus: 1
step: 3. Focus | Bevajah focus header pe mat le jao. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Focus hai. Kyunki layout remount nahi hota, focus wahan reh sakta hai jahan user ne chhoda, jab tak aap use jaan kar naye page heading pe na le jao. Jo Amazon shopper header tab kare use har order khulne pe logo pe nahi phenkna chahiye. Focus ko naye heading pe tabhi le jao jab navigation poora context change ho, aur jaan kar karo. Jo layout galti se remount ho woh focus reset karta hai aur poore reload jaisa dikhta hai. Bolte waqt stable focus ko chhina hua focus se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har navigation headerRef.focus() chalata hai isliye user shuru se start karta hai. Header badla nahi. Focus chhinna keyboard path ko lamba karta hai. Focus ko rehne do jab tak naye page ko heading pe announcement na chahiye. Amazon order kholna focus ko order title pe le ja sakta hai, site logo pe nahi. Stable layout ko har child navigation pe focus nahi chhinna chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A layout wraps the page and stays mounted. | Header har click pe flash nahi hona chahiye.
line: I render children. That slot is the current page. | children bhoolne se page khaali ho jaata hai.
line: Nested layouts add section chrome inside the root. | html tag sirf root mein hota hai.
line: Layout state survives navigation. Page state resets when you leave. | Draft ko header mein mat chhupao.
line: I do not copy the header into every page file. | Copy drift karti hai.
line: A template remounts when I want state to reset. | Layout reset nahi karta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Wrap.** Shared chrome woh idea hai jiska naam pehle lena chahiye. Shared chrome layout mein hota hai. Page file sirf woh rakhti hai jo route ke saath badle. Amazon shop-header+orders aur shop-header+order:9 print karta hai. Header string mein order id nahi hai. Child mein hai. Kyunki layout mounted rehta hai, header ka search box apna text rakh sakta hai. Bolte waqt chrome ko page se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Nested.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Nested layouts kya hai. Nested layout sirf apne folder ke routes ko wrap karta hai, root layout ke andar. Amazon root>account>orders aur root>account>order:9 print karta hai. root aur section rehte hain. Sirf aakhri segment badalta hai. Har folder mein layout zaroori nahi. Jab us section ka chrome ho tab jodo. Bolte waqt root ko section se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Root.** Root layout woh idea hai jiska naam pehle lena chahiye. Root layout document ka shell hai: html aur body, fonts, aur children. Woh har route ko wrap karta hai. Amazon ka root skip link aur html lang rakh sakta hai, jabki account chrome nested rahe. Nested layout mein doosra html tag invalid markup hai. html element pe lang accessibility ki detail hai jo root ek baar set kar sakta hai. Bolte waqt root ko nested layout se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Skip link.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A skip link kya hai. Skip link root layout ka pehla control hai. Woh focus ko main content pe le jaata hai taaki keyboard user lambi nav ko paar kar sake. Kai links wala Amazon header phir bhi order list tak skip de sakta hai, aur link root mein ek baar rehta hai. Target woh main element hona chahiye jo children ko wrap kare, koi random div nahi. Kyunki layout mounted rehta hai, skip link ko har page mein copy karne ki zaroorat nahi. Bolte waqt skip link ko main slot se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Layout kya hai?

:::answer
**Jawab:** Layout woh UI hai jo child page ke bahar rehti hai, jaise header, aur page badalne pe mounted rehti hai.

1. Dono lines shop-header se shuru hoti hain.
2. Child orders se order:9 ho jaata hai.
3. Header dubara mount nahi hota.

**Edges:** Header ko har page.js mein copy karna layout nahi hai.
:::

2. children prop layout mein kya hai?

:::answer
**Jawab:** children woh slot hai jahan current page render hota hai, layout uske aas paas ka chrome hai.

1. Header chrome hai.
2. orders ya order:9 child hai.
3. Layout child ko replace nahi karta, use rakhta hai.

**Edges:** children ko ignore karna blank page banata hai.
:::

3. Nested layout kab chahiye?

:::answer
**Jawab:** Nested layout section ka chrome root ke andar rakhta hai, jaise account nav jo orders aur detail dono pe rahe.

1. root>account>orders pehli line hai.
2. Detail pe root aur account same rehte hain.
3. Sirf page segment badalta hai.

**Edges:** Har folder mein layout.js rakhna zaroori nahi.
:::

4. Layout state kyun reset nahi hota?

:::answer
**Jawab:** Layout remount nahi hota jab child page badle, isliye uska state bacha rehta hai.

1. Header same string rehta hai.
2. Child badalta hai.
3. Agar state header mein ho to woh bhi rehta hai.

**Edges:** Page ka state layout mein rakhna galat share ho sakta hai.
:::

5. Template layout se kaise alag hai?

:::answer
**Jawab:** Template har navigation pe naya mount hota hai, layout nahi. Use tab chuno jab state reset chahiye.

1. Layout header same rehta hai.
2. Template naya instance hota hai.
3. Order form ko template chahiye ho sakta hai agar purana draft na chahiye.

**Edges:** Template ko layout samajhna state ko galat jagah bachata hai.
:::

6. Root layout kya zaroor rakhta hai?

:::answer
**Jawab:** Root layout document ka html aur body rakhta hai, aur baaki layouts sirf andar ka chrome rakhte hain.

1. Ek hi root layout hota hai.
2. Nested layout html dobara nahi likhta.
3. children root ke andar bhi hota hai.

**Edges:** Nested layout mein html tag daalna invalid document banata hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek layout function likho jo shop-header ke saath orders aur order:9 print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Amazon ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
layout.js page.js se kaise alag hai?
---
Seedha jawab yeh hai. Layout woh UI hai jo child page ke bahar rehti hai, jaise header, aur page badalne pe mounted rehti hai. Dono lines shop-header se shuru hoti hain. Amazon jaisa chhota scene yeh point pakad leta hai. Child orders se order:9 ho jaata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Header ko har page.js mein copy karna layout nahi hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Header dubara mount nahi hota. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab header shared ho, layout.js mein rakho.
:::

:::qa
Layout child page ko kahan rakhta hai?
---
Seedha jawab yeh hai. children woh slot hai jahan current page render hota hai, layout uske aas paas ka chrome hai. Header chrome hai. Amazon jaisa chhota scene yeh point pakad leta hai. orders ya order:9 child hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. children ko ignore karna blank page banata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Layout child ko replace nahi karta, use rakhta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab layout likho, children ko slot mein rakho.
:::

:::qa
Account section ka header root se alag kyun hai?
---
Seedha jawab yeh hai. Nested layout section ka chrome root ke andar rakhta hai, jaise account nav jo orders aur detail dono pe rahe. root>account>orders pehli line hai. Amazon jaisa chhota scene yeh point pakad leta hai. Detail pe root aur account same rehte hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har folder mein layout.js rakhna zaroori nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf page segment badalta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab section ka apna nav ho, nested layout banao.
:::

:::qa
Search box page change pe khali kyun nahi hota?
---
Seedha jawab yeh hai. Layout remount nahi hota jab child page badle, isliye uska state bacha rehta hai. Header same string rehta hai. Amazon jaisa chhota scene yeh point pakad leta hai. Child badalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Page ka state layout mein rakhna galat share ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Agar state header mein ho to woh bhi rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab search poori shop ka ho, use layout mein rakho.
:::

:::qa
Kab UI ko har navigation pe remount karna hai?
---
Seedha jawab yeh hai. Template har navigation pe naya mount hota hai, layout nahi. Use tab chuno jab state reset chahiye. Layout header same rehta hai. Amazon jaisa chhota scene yeh point pakad leta hai. Template naya instance hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Template ko layout samajhna state ko galat jagah bachata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Order form ko template chahiye ho sakta hai agar purana draft na chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab draft reset chahiye, template socho.
:::

:::qa
html aur body tag kahan hote hain?
---
Seedha jawab yeh hai. Root layout document ka html aur body rakhta hai, aur baaki layouts sirf andar ka chrome rakhte hain. Ek hi root layout hota hai. Amazon jaisa chhota scene yeh point pakad leta hai. Nested layout html dobara nahi likhta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Nested layout mein html tag daalna invalid document banata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. children root ke andar bhi hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab root likho, html aur body usi file mein rakho.
:::

