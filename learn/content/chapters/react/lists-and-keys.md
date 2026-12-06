---
title: "Lists aur keys"
slug: lists-and-keys
section: react
code: js
description: "map har item ka element banata hai. key stable id honi chahiye, index nahi, jab list reorder ho. Random key state mita deti hai."
tags: [react, list, key, map]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A list kya hai. React mein list elements ki array hai, aam taur pe map se bani, aur har element ko key chahiye taaki React same item ko renders ke beech pehchane. Idli aur Dosa ki Flipkart cart a:Idli,b:Dosa print karti hai, aur ulta karne ke baad bhi ids unhi names pe rehti hain. key screen pe nahi dikhti. Woh React ko hint hai. Agar id dikhani ho to use normal prop bhi bhejo. map ke andar hook call mat karo. Hooks top level pe rehte hain. Row component ke apne hooks ho sakte hain kyunki har row ek component hai. Bolte waqt array ko key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. key array index hai, aur sort quantity ko doosre product pe kuda deta hai. React us index wale component ko reuse karti hai. Index product nahi hai. Data ki stable id use karo. Index sirf us list ke liye rakho jo reorder, beech mein insert, ya delete na kare. Index sample 0:Idli print karta hai aur ulta hone pe 0:Dosa, isliye position 0 ki identity badal gayi. Main list items ki key stable id rakhta hoon. Index key tab toot ti hai jab order badle.

## 1. map

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: map
subtitle: Jaise Flipkart har product ek row kaise banta hai dikhaye
nodes: Item | Map | Order
captions: id | row | same
pill: ok | focus
step: 1. Item | Har item ke paas id aur name hai. | focus: 0
step: 2. Map | map har item ki line banata hai. | focus: 1
step: 3. Order | Ulti list mein id naam ke saath rehti hai. | focus: 2
:::

### 1.1 Ek array

:::steps
title: Ek array
subtitle: Jaise Flipkart aur Ek array
nodes: Item | Map | Order
captions: id | row | same
pill: ok | focus
step: 1. Item | Har item ke paas id aur name hai. | focus: 0
step: 2. Map | map har item ki line banata hai. | focus: 1
step: 3. Order | Ulti list mein id naam ke saath rehti hai. | focus: 2
:::

map woh idea hai jiska naam pehle lena chahiye. map array pe chalta hai aur descriptions ki nayi array return karta hai, ek per item, jise React children maanti hai. Flipkart a:Idli,b:Dosa aur phir b:Dosa,a:Idli print karta hai, identity product ke saath gayi. Parent ek element hai. Children mapped array hain. List ke gird phir bhi ek parent chahiye. Yeh file concept-model hai. Asli JSX aisi dikhti hai: items.map((item) => <Row key={item.id} name={item.name} />). Bolte waqt data array ko element array se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. map side effect ke liye use hota hai, jaise doosri array mein push, aur return ignore ho jaata hai. map nayi array banane ke liye hai. forEach side effects ke liye hai, aur koi bhi chhupe roop mein nahi hona chahiye. map se element return karo. map ko sirf loop ke liye mat use karo. Flipkart render rows return kare, map ke dauran DOM nodes push na kare. map elements ki list banata hai. Main callback se har row return karta hoon.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Stable id naam ke saath rehti hai jab list ulti ho. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js StableKeys.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function line(items) {
  return items.map((item) => item.id + ":" + item.name).join(",");
}
const items = [{ id: "a", name: "Idli" }, { id: "b", name: "Dosa" }];
console.log(line(items));
console.log(line([items[1], items[0]]));
```

**Expected output**

```output
a:Idli,b:Dosa
b:Dosa,a:Idli
```

### 1.2 Hook map mein nahi

:::steps
title: Hook map mein nahi
subtitle: Jaise Flipkart aur Hook map mein nahi
nodes: Top | Map | Row
captions: once | data | own
pill: ok | focus
step: 1. Top | Hooks parent ke top pe hain. | focus: 0
step: 2. Map | map sirf data chalata hai. | focus: 1
step: 3. Row | Row component ke apne hooks ho sakte hain. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Hooks and lists hai. map ke andar hook list ki length badalne pe hooks ki ginti badal deta hai, jo rules of hooks todta hai. Flipkart page filter ke liye useState top pe call kare, phir products map kare bina callback mein useState ke. Agar har row ko quantity state chahiye, Row component banao aur har Row useState ek baar call kare. Yeh isliye chalta hai kyunki har component instance ki apni hook list hoti hai. map callback component nahi hai. Bolte waqt parent hooks ko row component se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. useState map ke andar call hota hai taaki har product parent function mein quantity yaad rakhe. Product jodne se hook calls ki ginti badalti hai, aur React purane slots match nahi kar pati. State ko child component mein le jao jo har item pe ek baar render ho. Flipkart cart row component apni quantity rakh sakta hai. Parent sirf rows map karta hai. Main map ke andar hooks call nahi karta. Child component kar sakta hai.

## 2. Stable key

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Stable key
subtitle: Jaise Flipkart id reorder ke baad bhi naam ke saath kaise rehti hai dikhaye
nodes: Id | Move | Same
captions: a | front | name
pill: ok | focus
step: 1. Id | Id a Idli ke saath hai. | focus: 0
step: 2. Move | Ulta karne pe b pehle aa jaata hai. | focus: 1
step: 3. Same | b ab bhi Dosa hai. | focus: 2
:::

### 2.1 Id key

:::steps
title: Id key
subtitle: Jaise Flipkart aur Id key
nodes: Id | Move | Same
captions: a | front | name
pill: ok | focus
step: 1. Id | Id a Idli ke saath hai. | focus: 0
step: 2. Move | Ulta karne pe b pehle aa jaata hai. | focus: 1
step: 3. Same | b ab bhi Dosa hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A stable key kya hai. Stable key woh id hai jo item ke hilne pe nahi badalti, taaki React us row ki state rakh sake. Flipkart ka stable print b:Dosa ko aage le jaata hai aur id phir bhi b hai. key data se aani chahiye, jaise item.id, loop counter se nahi. Keys siblings mein unique honi chahiye, poori app mein nahi. Do lists apni apni ids use kar sakti hain. Bolte waqt item.id ko index se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. key item.name hai, aur do Dosa takra jaati hain. Names dohraate hain. React warn karti hai aur galat row reuse kar sakti hai. Aisi id use karo jo siblings mein unique ho. Case naam ki do Flipkart rows ko alag sku keys chahiye. key siblings mein stable unique id hai, aam taur pe data ki id.

### 2.2 Index key

:::steps
title: Index key
subtitle: Jaise Flipkart aur Index key
nodes: Before | After | State
captions: 0 Idli | 0 Dosa | stuck
pill: ok | focus
step: 1. Before | Index 0 Idli hai. | focus: 0
step: 2. After | Ulta hone pe index 0 Dosa hai. | focus: 1
step: 3. State | Position ki state purane index pe atak sakti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Index as key hai. Index ko key banana React ko kehta hai ki position 0 wala item data hilne ke baad bhi wahi item hai. Flipkart index sample 0:Idli,1:Dosa aur phir 0:Dosa,1:Idli print karta hai. Position 0 ka product badal gaya. Agar pehli row pe likhi quantity sort ke baad pehli row pe rahe, to key index thi. Index tabhi theek hai jab list static ya sirf append ho aur rows ke paas state na ho. Bolte waqt position ko identity se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. key={index} tutorial se copy ho kar sortable cart pe reh jaata hai. Tutorial ki list kabhi reorder nahi hui, isliye bug chhupa raha. List ke sort, filter, ya delete se pehle index ko item.id se badal do. Jo Flipkart cart price se sort kare use typed quantity galat sku pe nahi rakhni chahiye. Index key state ko position se jodti hai. Main use tabhi karta hoon jab order kabhi na badle.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Index key position se judi hai, naam badalne pe wahi index reh jaata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js IndexKeys.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function line(items) {
  return items.map((item, index) => index + ":" + item.name).join(",");
}
const items = [{ id: "a", name: "Idli" }, { id: "b", name: "Dosa" }];
console.log(line(items));
console.log(line([items[1], items[0]]));
```

**Expected output**

```output
0:Idli,1:Dosa
0:Dosa,1:Idli
```

## 3. Kharab keys

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kharab keys
subtitle: Jaise Flipkart random key state ko kaise mitati hai dikhaye
nodes: New | New item | Wipe
captions: every | looks | state
pill: ok | focus
step: 1. New | Har render nayi random key banti hai. | focus: 0
step: 2. New item | React item ko naya samajhti hai. | focus: 1
step: 3. Wipe | Row ki state mit jaati hai. | focus: 2
:::

### 3.1 Random

:::steps
title: Random
subtitle: Jaise Flipkart aur Random
nodes: New | New item | Wipe
captions: every | looks | state
pill: ok | focus
step: 1. New | Har render nayi random key banti hai. | focus: 0
step: 2. New item | React item ko naya samajhti hai. | focus: 1
step: 3. Wipe | Row ki state mit jaati hai. | focus: 2
:::

Unstable key woh idea hai jiska naam pehle lena chahiye. Unstable key tab bhi badalti hai jab item na badla ho, isliye React row ko hata kar doosri bana deti hai. Row ke andar Flipkart search box apna typed text kho dega agar key Math.random() ho. key agle render pe same item ke liye wahi string honi chahiye. Math.random aur Date.now unstable hain. API ki id stable hai. Bolte waqt stable id ko random key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. key={Math.random()} missing-key warning chup karane ke liye laga diya jaata hai. Warning chali jaati hai aur state bugs shuru ho jaate hain, jo bekar saudai hai. Data ko id do, aur wahi id use karo. Har render nayi key mat banao. Jo Flipkart filter row har keystroke pe checkbox khoye uski key random thi. Main Math.random ko key kabhi nahi banata. Main stable id use karta hoon.

### 3.2 key prop nahi hai

:::steps
title: key prop nahi hai
subtitle: Jaise Flipkart aur key prop nahi hai
nodes: Hint | Prop | Both
captions: react | id | same
pill: ok | focus
step: 1. Hint | key React ke liye hint hai. | focus: 0
step: 2. Prop | Dikhane ke liye id prop bhejo. | focus: 1
step: 3. Both | Dono ki value same ho sakti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam key versus prop hai. React key ko matching ke liye use karti hai aur use component mein props.key ki tarah pass nahi karti. Jo Flipkart row sku dikhaye use sku={item.id} aur key={item.id} milna chahiye. Row ke andar props.key padhna undefined deta hai. props.sku ya props.id padho. key phir bhi map ke element pe honi chahiye, callback se return hue outermost element pe. Bolte waqt key ko visible prop se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. key Row ke andar div pe lagi hai, jabki map mein Row ke paas key nahi. React array wale element ki key dekhti hai, andar chhupe tag ki nahi. key map mein <Row key={item.id} /> pe lagao. Flipkart list ki warning tab tak rehti hai jab tak key mapped component pe na ho, inner div pe nahi. Main key map wale element pe lagata hoon. Agar child id dikhaye to alag prop bhejta hoon.

## 4. Khaali list

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Khaali list
subtitle: Jaise Flipkart zero items ko empty kaise kahen dikhaye
nodes: Load | Empty | Error
captions: wait | zero | fail
pill: ok | focus
step: 1. Load | Loading ka matlab data abhi aa raha hai. | focus: 0
step: 2. Empty | Empty ka matlab load khatam aur length zero. | focus: 1
step: 3. Error | Error alag failure hai. | focus: 2
:::

### 4.1 Empty alag hai

:::steps
title: Empty alag hai
subtitle: Jaise Flipkart aur Empty alag hai
nodes: Load | Empty | Error
captions: wait | zero | fail
pill: ok | focus
step: 1. Load | Loading ka matlab data abhi aa raha hai. | focus: 0
step: 2. Empty | Empty ka matlab load khatam aur length zero. | focus: 1
step: 3. Error | Error alag failure hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Empty kya hai. Khaali list successful response hai jisme zero items hon. Yeh loading state nahi aur error nahi. Jo Flipkart filter kuch match na kare use no products kehna chahiye, spinner nahi, aur network failed bhi nahi. Pehle status dekho. Agar status loading ho, length mat dekho. Agar status ready ho aur length 0 ho, empty dikhao. Khaali array ka map kuch render nahi karta. Message condition se jodte ho. Bolte waqt loading ko empty se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Code items === null aur items.length === 0 ko ek hi branch maanta hai. null ka matlab abhi load nahi hua ho sakta hai. Khaali array ka matlab load ho gaya aur kuch nahi. status field use karo, ya null ko loading aur [] ko empty maano. Jo Flipkart page request chalte hue no products kahe woh loading aur empty mila raha hai. Empty ka matlab khatam hui request aur zero items hai. Loading aur error alag hain.

### 4.2 Bolo kaise

:::steps
title: Bolo kaise
subtitle: Jaise Flipkart aur Bolo kaise
nodes: Map | Key | Index
captions: rows | id | careful
pill: ok | focus
step: 1. Map | map rows banata hai. | focus: 0
step: 2. Key | key stable id hai. | focus: 1
step: 3. Index | Index sirf static list ke liye hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The sentence hai. Main items ko elements mein map karta hoon aur unhe stable id se key karta hoon taaki list reorder pe state item pe rahe. Flipkart ke do prints, stable aur index, woh picture hain jo aap whiteboard pe bana sakte ho. Yeh bolo ki key props.key nahi hai, aur hooks map ke andar nahi hain. Agar woh empty poochein, loading, empty, aur error ko ek extra sentence mein alag karo. Bolte waqt map ko key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Jawab kehta hai keys list ko tez karti hain aur wahin ruk jaata hai. Speed side story hai. Asli story state ki identity hai. Pehle reorder ki baat karo. Reuse ka zikr tab karo jab identity saaf ho. Jo Flipkart quantity rows ke beech kude woh identity bug hai, slow render nahi. Keys React ko batati hain kaun sa item kaun sa hai. Main stable id use karta hoon taaki reorder pe state bachi rahe.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I map items to elements and key them with a stable id. | Id naam ke saath rehti hai.
line: An index key sticks state to a position. | Sort ke baad quantity galat row pe ja sakti hai.
line: I do not use Math.random as a key. | Har render nayi key state mita deti hai.
line: The key is not props.key. I pass a separate prop to display the id. | React key ko andar nahi bhejti.
line: I do not call hooks inside map. | Row component ke apne hooks ho sakte hain.
line: Empty means zero items after a finished load. | Loading aur error alag states hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. map.** map woh idea hai jiska naam pehle lena chahiye. map array pe chalta hai aur descriptions ki nayi array return karta hai, ek per item, jise React children maanti hai. Flipkart a:Idli,b:Dosa aur phir b:Dosa,a:Idli print karta hai, identity product ke saath gayi. Parent ek element hai. Children mapped array hain. List ke gird phir bhi ek parent chahiye. Yeh file concept-model hai. Asli JSX aisi dikhti hai: items.map((item) => <Row key={item.id} name={item.name} />). Bolte waqt data array ko element array se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Stable key.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A stable key kya hai. Stable key woh id hai jo item ke hilne pe nahi badalti, taaki React us row ki state rakh sake. Flipkart ka stable print b:Dosa ko aage le jaata hai aur id phir bhi b hai. key data se aani chahiye, jaise item.id, loop counter se nahi. Keys siblings mein unique honi chahiye, poori app mein nahi. Do lists apni apni ids use kar sakti hain. Bolte waqt item.id ko index se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kharab keys.** Unstable key woh idea hai jiska naam pehle lena chahiye. Unstable key tab bhi badalti hai jab item na badla ho, isliye React row ko hata kar doosri bana deti hai. Row ke andar Flipkart search box apna typed text kho dega agar key Math.random() ho. key agle render pe same item ke liye wahi string honi chahiye. Math.random aur Date.now unstable hain. API ki id stable hai. Bolte waqt stable id ko random key se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Khaali list.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Empty kya hai. Khaali list successful response hai jisme zero items hon. Yeh loading state nahi aur error nahi. Jo Flipkart filter kuch match na kare use no products kehna chahiye, spinner nahi, aur network failed bhi nahi. Pehle status dekho. Agar status loading ho, length mat dekho. Agar status ready ho aur length 0 ho, empty dikhao. Khaali array ka map kuch render nahi karta. Message condition se jodte ho. Bolte waqt loading ko empty se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. List ko map se kaise dikhate hain?

:::answer
**Jawab:** map har item ke liye ek element return karta hai, aur woh array children ban jaati hai.

1. Idli aur Dosa alag items hain.
2. Har item ka id uske naam ke saath hai.
3. Parent ek list hai.

**Edges:** map ke andar hook call karna rules todta hai.
:::

2. key kyun chahiye?

:::answer
**Jawab:** key React ko batati hai kaun sa item wahi item hai jab list badle, taaki state sahi row pe rahe.

1. Stable print b:Dosa pehle aata hai jab list ulti ho.
2. Id naam ke saath jaati hai.
3. Bina key ke React position se guess karta hai.

**Edges:** key screen pe text nahi hoti.
:::

3. Index key kab toot ti hai?

:::answer
**Jawab:** Index key position ko identity maan leti hai, isliye sort ke baad state purani position pe reh sakti hai.

1. Pehli line 0:Idli,1:Dosa hai.
2. Ulti list 0:Dosa,1:Idli hai.
3. Index 0 ab doosra naam hai.

**Edges:** Sirf append hone wali list mein index kabhi chal jaata hai.
:::

4. Math.random key kyun kharab hai?

:::answer
**Jawab:** Har render nayi key React ko lagti hai ki item naya hai, isliye state aur focus mit jaate hain.

1. Key render ke beech stable honi chahiye.
2. Random har baar badalta hai.
3. Id server se aayi stable value hai.

**Edges:** Index se random behtar nahi hota.
:::

5. key prop kyun nahi padhte?

:::answer
**Jawab:** key React ke liye hai, component ke props mein nahi aati, isliye id ko alag prop bhi do agar child use dikhaye.

1. key list reconciliation ke liye hai.
2. id prop text ke liye hai.
3. Dono same value ho sakti hain.

**Edges:** props.key undefined hota hai.
:::

6. Empty list kya dikhaye?

:::answer
**Jawab:** Khaali array map se khaali children deti hai, isliye alag empty message dikhana chahiye.

1. length zero check karo.
2. map ko empty message ki jagah mat chhodo.
3. Error alag state hai.

**Edges:** Loading ko empty mat kaho.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Do items ki list ko id ke saath print karo, phir ulta karke phir print karo, aur dekho id naam ke saath rehti hai. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Flipkart ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
map kya return karta hai?
---
Seedha jawab yeh hai. map har item ke liye ek element return karta hai, aur woh array children ban jaati hai. Idli aur Dosa alag items hain. Flipkart jaisa chhota scene yeh point pakad leta hai. Har item ka id uske naam ke saath hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. map ke andar hook call karna rules todta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Parent ek list hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab products hon, map se rows banao aur key id se do.
:::

:::qa
React key se kya pehchanta hai?
---
Seedha jawab yeh hai. key React ko batati hai kaun sa item wahi item hai jab list badle, taaki state sahi row pe rahe. Stable print b:Dosa pehle aata hai jab list ulti ho. Flipkart jaisa chhota scene yeh point pakad leta hai. Id naam ke saath jaati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. key screen pe text nahi hoti. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bina key ke React position se guess karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab row ke paas apni quantity ho, key id honi chahiye.
:::

:::qa
Sort karne pe index key kya karti hai?
---
Seedha jawab yeh hai. Index key position ko identity maan leti hai, isliye sort ke baad state purani position pe reh sakti hai. Pehli line 0:Idli,1:Dosa hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Ulti list 0:Dosa,1:Idli hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf append hone wali list mein index kabhi chal jaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Index 0 ab doosra naam hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab reorder ya delete ho, id key use karo.
:::

:::qa
Har render nayi key kya karti hai?
---
Seedha jawab yeh hai. Har render nayi key React ko lagti hai ki item naya hai, isliye state aur focus mit jaate hain. Key render ke beech stable honi chahiye. Flipkart jaisa chhota scene yeh point pakad leta hai. Random har baar badalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Index se random behtar nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Id server se aayi stable value hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id na ho, data mein stable id jodo, random mat lagao.
:::

:::qa
React key ko component tak kyun nahi pahunchata?
---
Seedha jawab yeh hai. key React ke liye hai, component ke props mein nahi aati, isliye id ko alag prop bhi do agar child use dikhaye. key list reconciliation ke liye hai. Flipkart jaisa chhota scene yeh point pakad leta hai. id prop text ke liye hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. props.key undefined hota hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono same value ho sakti hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sku dikhana ho, sku prop bhejo aur key bhi sku rakho.
:::

:::qa
map khaali array pe kya karta hai?
---
Seedha jawab yeh hai. Khaali array map se khaali children deti hai, isliye alag empty message dikhana chahiye. length zero check karo. Flipkart jaisa chhota scene yeh point pakad leta hai. map ko empty message ki jagah mat chhodo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Loading ko empty mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Error alag state hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab items ki length zero ho aur load khatam ho, empty likho.
:::

