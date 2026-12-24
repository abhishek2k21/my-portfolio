---
title: "Test Case Quality"
slug: test-case-quality
section: testing-basics
description: "Useful case ka title behaviour bolta hai, steps chhote hote hain, aur expected result doosra insaan judge kar sakta hai. Ek case, ek behaviour."
tags: ["test-case", "expected", "atomic"]
code: none
template: concept
---

## Why it matters

Doosra insaan aapka test case tabhi bharose ke saath chala sakta hai jab title behaviour bataye aur expected result ka sirf ek hi matlab nikle. "Works" jaise shabd pe do log do alag faisle kar lete hain, aur agar size aur price ek hi case mein mila diye jaayein to fail hone par pata nahi chalta ki kaun sa rule toota. Interviews mein ek case mein ek behaviour aur judge hone layak expected result poochha jaata hai—asli job mein `Cart line shows size S` har kisi ke liye same pass ya fail batata hai, jabki `works` kabhi nahi.

## Definition

Ek useful test case mein teen cheezein hoti hain: title jo behaviour ka naam bataye, chhote aur saaf steps, aur aisa expected result jise doosra insaan bina kisi confusion ke judge kar sake. Ek test case ek hi behaviour check karta hai—doosre behaviour ke liye doosra case banta hai.

Chhota example: title `Cart line shows size S` ho, steps mein dress kholo, `S` chuno, cart mein daalo, aur expected bhi wahi line ho. Agar expected sirf `works` likha hai to case weak hai, kyunki doosre insaan ko pata hi nahi chalega ki `S` dikha ya nahi.

## How it works

### Title behaviour bole

Title UI click ya method ka naam nahi hota—"Click the size chip" ek step hai, jabki `Cart line shows size S` fail hone ke baad bhi saaf batata hai ki kya toota. "Test size" ya "Case 1" jaise titles fail hone par kuch nahi batate, aur bahut lambe titles steps ki copy ban jaate hain. Har title ko chhota aur ek behaviour tak seedha rakho; password ya kisi aur rule ke liye alag title aur alag case banao.

Steps itne chhote aur saaf rakho ki doosra insaan bina aapke poochhe chala sake—teen steps kaafi hain: dress kholo, `S` chuno, cart mein daalo. Das clicks wale steps mein aksar kai behaviours ghul jaate hain, aur "etc." likhne ka matlab hai ki likhne wale ko khud agla click nahi pata. Demo user maujood hone jaisi setup baatein preconditions mein rakho, steps mein nahi.

### Expected judge ho sake

Expected result aisa hona chahiye jispe doosra insaan saaf haan ya naa bol sake. `Cart line shows size S` pe haan ya naa bolna aasan hai, par `works` pe nahi—koi home screen khulne ko "works" maan lega aur koi sirf button chalne ko, aur dono `M` dikhne par bhi pass likh sakte hain. Expected field sirf bhara hona kaafi nahi hai; usmein likhe shabdon ka sirf ek hi pakka matlab hona chahiye.

Expected hamesha requirement rule se likho, apni ummeed se nahi—agar rule `S` kehta hai to "correct size" ki jagah seedha `S` likho, taaki screen pe `M` dikhne par fail saaf pakda jaaye. Screenshot text ki madad kar sakta hai, par pehle expected line likhna zaroori hai; tasveer shabdon ki jagah nahi leti.

### Ek case, ek behaviour

Har failure ke peeche ek hi wajah honi chahiye. Agar size aur price ek hi case mein hon, to fail hone par yeh nahi pata chalega ki size galat thi ya price, isliye unhe do alag cases mein todo—thodi lambi list kabhi problem nahi hoti, dhundli list hoti hai.

Kal jab doosra insaan aapke bina case chalayega, tab sirf page pe likhi line bolegi, aapke dimaag ki baat nahi. Saath hi har case ko pichhle case ke side effect se azaad rakho: har case apna naya dress le kar chale, yeh na maane ki pichhla case cart mein `S` chhod gaya hoga, warna order badalte hi suite toot jayegi. Strong case wahi hai jisme title, steps, aur ek saaf judgeable expected result ho—`works` jaisa placeholder nahi.

| | Useful case | Weak case |
| --- | --- | --- |
| Kya hai | Title behaviour bole, expected judge ho | Expected ka word `works` hai |
| Syntax | `Cart line shows size S` | `works` |
| Kab use karo | Doosra insaan haan ya naa de sake | Kabhi nahi, yeh judge nahi hota |
| Speed ya memory | Ek behaviour, chhote steps | Ek shabd, do matlab |
| Common pitfall | Size aur price ek case mein gholna | `works` ko bhara hua expected maan lena |

Doosra insaan judge kar sake to useful case chuno, kyunki expected `Cart line shows size S` ek matlab rakhta hai. `works` mat chuno, kyunki do log do faisle karte hain.

## Example

Pehla table ek strong aur ek weak test case ko saamne rakhta hai. Dono mein title aur steps bhare hain, par expected result alag hai.

| Case ID | Title | Steps | Expected Result | Quality |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Cart line shows size S | 1. Open the dress<br>2. Choose `S`<br>3. Add it to cart | `Cart line shows size S` | Strong (Judgeable) |
| TC-02 | Cart line shows size S | 1. Open the dress<br>2. Choose `S`<br>3. Add it to cart | `works` | Weak (Vague) |

`TC-01` strong hai kyunki title behaviour bolta hai, steps chhote hain, aur expected `Cart line shows size S` hai. Doosra insaan cart line dekh kar haan ya naa keh sakta hai. Yeh ek behaviour hai; price is case mein nahi hai.

`TC-02` weak hai kyunki expected ka word `works` hai. Title aur steps bhare hain, phir bhi case weak hai. Do log `works` ka alag matlab nikalte hain—size `M` bhi kisi ko works lag sakti hai. `Cart line shows size S` us jhagde ko khatam karta hai.

Doosra table dikhata hai ki jab ek hi case mein do behaviours (`size` aur `price`) jod diye jaayein to kya hota hai, aur unhe kaise todna chahiye.

| Case ID | Behaviour | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-03A | Size only | 1. Open the dress<br>2. Choose `S`<br>3. Add to cart | `Cart line shows size S` | Clean |
| TC-03B | Price only | 1. Open the dress<br>2. Choose `S`<br>3. Add to cart | `Cart line shows price 100` | Clean |

Khud try karo. Expected `Cart line shows size S and price 100` hai. Yeh ek case rehne do ya todo, aur kyun?

:::answer
Todo. Size aur price do behaviours hain. Red yeh nahi batayega kaun sa toota. Ek case size S bole. Doosra price bole. Dono ke steps chhote rahenge aur expected ek matlab rakhega.
:::

## Common mistakes

- Title ko "test size" ya "case 1" rakhna.
- Expected mein `works` likhna aur use bhara hua maan lena.
- Size aur price ko ek case mein ghol dena.
- Steps mein "etc" likhna.
- Doosra case pehle case ke chhode hue cart pe chalana.

## Summary

- **Title.** Useful title behaviour ka naam hai, method ka naam nahi.
- **Steps.** Steps chhote hote hain taaki doosra insaan unhe chala sake.
- **Expected.** `Cart line shows size S` judge hota hai. `works` nahi hota.
- **Ek behaviour.** Ek case ek rule pakadta hai. Size aur price alag hain.
- **Judgeable.** Strong case woh hai jise doosra insaan bina sawaal poochhe pass ya fail bol sake.

Agla course UI Automation hai. Wahan wahi case repeat hoga jo yahan judge hone layak ban chuka hai.

## Practice

1. Title, steps, aur expected teeno bhare hain, par expected `works` hai. Yeh case strong hai ya weak, aur kyun?

:::answer
Yeh case weak hai. Bhara hona kaafi nahi. `works` do logon ke liye do matlab rakhta hai. Expected `Cart line shows size S` ho to wahi fields strong aur judgeable ho jaate hain.
:::

2. Ek case size S aur price dono maangta hai. Use kaise todoge?

:::answer
Do cases banao. Pehla expected cart line shows size S. Doosra expected price sheet se match kare. Ek red tab ek reason bolega. Steps chhote rahenge. Dono apna dress le kar aayenge.
:::

## Interview Q&A

:::qa
Useful test case mein kya hota hai?
---
Title behaviour ka naam hota hai, jaise cart line shows size S. Steps chhote hote hain, taaki doosra insaan unhe bina aapke chala sake. Expected result aisa hota hai jise woh haan ya naa mein judge kar sake. Ek case ek behaviour pakadta hai. Works us expected ki jagah nahi le sakta.
:::

:::qa
Expected result works weak kyun hai?
---
Do log works ka alag matlab nikalte hain. Ek home screen ko works kehta hai. Doosra button ko. Size M bhi kisi ko works lag sakti hai. Cart line shows size S ek matlab rakhta hai. Model isliye works pe weak print karta hai, chahe title aur steps bhare hon.
:::

:::qa
Ek case mein ek behaviour kyun rakhte ho?
---
Ek fail ka ek reason hona chahiye. Size aur price ek saath hon to red yeh nahi batata kaun sa rule toota. Do chhote cases ka reason seedha rehta hai. Har case apna dress lata hai, taaki pehle case ka cart doosre ko na hilaye.
:::

:::qa
Title aur step mein farq kya hai?
---
Title yeh bolta hai kya toota, jaise cart line shows size S. Step yeh bolta hai kya karna hai, jaise Choose S. Click size chip title nahi hai. Test size aur case 1 fail ke baad khali hain. Title itna chhota rakho ki woh steps ki copy na ban jaye.
:::
