---
title: "Lists aur keys"
slug: lists-and-keys
section: react
code: js
description: "map har item ka element banata hai. key stable id honi chahiye, index nahi, jab list reorder ho. Random key state mita deti hai."
tags: [react, list, key, map]
---

## Introduction

React mein list elements ka ek array hoti hai—aam taur par `.map()` se bani hui—jahan har element ko ek `key` chahiye taaki React renders ke beech same item ko pehchan sake. `Idli` aur `Dosa` wali Flipkart cart `a:Idli,b:Dosa` print karti hai, aur list ko reverse karne ke baad bhi woh IDs unhi product naamon ke saath rehti hain. `key` screen par nahi dikhti; yeh React ke liye ek internal hint hai, isliye agar ID screen par dikhani ho to use normal prop ki tarah alag se pass karo. `.map()` ke andar kabhi hook call mat karo kyunki hooks top level par rehte hain—agar har row ko apni state chahiye to uska apna component banao.

Aisi list mein kabhi array index ko `key` mat banao jo sort, filter ya reorder ho sakti ho, warna quantity input kisi doosre product par chala jayega. React component state ko key ke hisaab se reuse karta hai, aur index product ko nahi balki position ko track karta hai. Jaisa hamara index sample reverse karne par `0:Idli` ke baad `0:Dosa` print karke dikhata hai, position `0` ki identity badal gayi—hamesha data ki stable ID use karo, aur index sirf tab rakho jab list kabhi reorder, beech mein insert ya delete na ho.

## 1. map

### 1.1 Ek array

`.map()` array par chalta hai aur UI descriptions ki ek nayi array return karta hai—har item ke liye ek—jise React children ki tarah render karta hai. Flipkart `a:Idli,b:Dosa` aur phir `b:Dosa,a:Idli` print karta hai, yani identity product ke saath chalti hai. Mapped list ke bahar phir bhi ek single parent element chahiye. Asli JSX mein yeh `items.map((item) => <Row key={item.id} name={item.name} />)` jaisa dikhta hai, jahan raw data array aur mapped element array alag-alag rehte hain.

`.map()` ko side effects ke liye—jaise kisi bahar ke array mein push karna aur return value ignore karna—kabhi use mat karo. `.map()` nayi array banane ke liye hai (render ke bahar side effects ke liye `forEach` hota hai), isliye `.map()` callback se hamesha har row ka element return karo.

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

`.map()` ke andar hook call karne se list ki length badalne par chalne wale hooks ki ginti badal jaati hai, jo rules of hooks todta hai. Flipkart page ko filter ke liye `useState` upar top level par call karna chahiye, aur phir bina callback mein `useState` call kiye products map karne chahiye. Agar har row ko apni quantity state chahiye, to ek `Row` component banao aur har `Row` mein ek baar `useState` call karo—har component instance ki apni hook list hoti hai, jabki `.map()` callback koi component nahi hota.

Parent function ke andar har product ki quantity yaad rakhne ke liye `.map()` ke andar `useState` call mat karo. Koi product add ya remove hone par hook calls ki ginti badal jayegi aur React purane slots match nahi kar payega—per-item state ko ek child `Row` component mein le jao.

## 2. Stable key

### 2.1 Id key

Stable key woh ID hai jo item ki position badalne par bhi wahi rehti hai, taaki React us row ki state bacha sake. Flipkart ka stable sample `b:Dosa` ko aage laata hai aur uski key `b` hi rehti hai. Keys loop counter se nahi balki data se aani chahiye (jaise `item.id`), aur unhe sirf siblings ke beech unique hona hota hai—do alag lists apni-apni IDs use kar sakti hain.

`item.name` ko key mat banao, kyunki duplicate naamon se takrav hota hai—do `Dosa` items ya `Case` naam ki do Flipkart rows par React warning dega aur galat row reuse kar sakta hai. Hamesha siblings mein unique aur stable ID chuno, jaise SKU ya database ID.

### 2.2 Index key

Array index ko key banane ka matlab hai ki React ko lagta hai position `0` par jo bhi item hai woh data reorder hone ke baad bhi wahi item hai. Hamara Flipkart index sample `0:Idli,1:Dosa` aur phir `0:Dosa,1:Idli` print karta hai: position `0` ka product badal gaya. Agar sort karne ke baad bhi pehli row par likhi quantity pehli row par hi atki rahe, to key index par lagi thi. Index keys sirf un static ya append-only lists ke liye rakho jinmein rows ki koi local state na ho.

Code review mein kisi tutorial se copy kiye gaye `key={index}` par dhyan rakho jo sortable cart par chhoot gaya ho. Kyunki tutorial ki list kabhi reorder nahi hui, bug chhupa raha—list mein sorting, filtering ya deleting aane se pehle `index` ko `item.id` se badal do.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Index key position se judi hai, naam badalne par wahi index reh jaata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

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

### 3.1 Random

Unstable key har render par badal jaati hai bhale hi item na badla ho, jisse React purani row tod kar har baar nayi row banata hai. Agar row ke andar Flipkart search box ki key `Math.random()` ho, to har keystroke par likha hua text gayab ho jayega. Same item ke liye key har render par bilkul same rehni chahiye—`Math.random()` aur `Date.now()` unstable hain, jabki API se aayi ID stable hoti hai.

Sirf missing-key console warning chup karane ke liye `key={Math.random()}` kabhi mat lagao. Warning to chali jayegi lekin usse kahin zyada kharab state-loss bugs shuru ho jayenge—data ko ek asli ID do aur wahi use karo.

### 3.2 key prop nahi hai

React `key` ko andar reconciliation ke liye use karta hai aur use aapke component mein `props.key` ke roop mein pass nahi karta. Jis Flipkart row ko apna SKU dikhana ho, use `key={item.id}` ke saath-saath ek alag prop jaise `sku={item.id}` bhi pass karo; row ke andar `props.key` padhne par `undefined` milega. `key` ko hamesha `.map()` callback se return hone wale sabse bahari element par lagao.

`key` ko `Row` ke andar kisi `div` par mat lagao jabki `.map()` mein `<Row />` ke paas koi key na ho. React mapped array ke sabse bahari element ki key dekhta hai, isliye missing-key warning tab tak rahegi jab tak aap `<Row key={item.id} />` nahi likhte.

## 4. Khaali list

### 4.1 Empty alag hai

Khaali list zero items ke saath ek successful response hai—yeh na to loading state hai aur na hi error. Jo Flipkart filter kuch match na kare use "no products" dikhana chahiye, na ki spinner chalate rehna ya network failure batana. `length` dekhne se pehle `status` check karo: khaali array par `.map()` apne aap kuch render nahi karta, isliye jab `status` ready ho aur `length === 0` ho to condition lagakar empty message dikhao.

`items === null` aur `items.length === 0` ko ek hi branch mein mat milao. `null` ka matlab abhi load nahi hua ho sakta hai, jabki `[]` ka matlab load ho chuka hai aur koi item nahi mila—dono ko milane se Flipkart page request chalte waqt hi "no products" dikha dega.

### 4.2 Bolo kaise

Aap lists aur keys ko ek saaf sentence mein samjha sakte ho: items ko elements mein map karo aur unhe stable ID se key karo taaki list reorder hone par component state item ke saath bani rahe. Flipkart ke stable vs. index outputs is baat ko saaf dikhate hain, aur saath mein jod sakte ho ki `key` `props.key` nahi hota aur hooks `.map()` ke andar nahi aate.

Sirf "keys list ko fast banati hain" keh kar mat ruko. Speed ek side detail hai—keys ka asli kaam reorder ke baad bhi state identity ko banaye rakhna hai. Flipkart quantity ka doosri row par koodna identity bug hai, slow render nahi.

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
- **5. Edge.** map ke andar hook call karna rules todta hai.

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

