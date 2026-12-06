---
title: Caching
slug: caching
section: nextjs
code: js
description: "Public catalogue cache ho sakta hai jab tak ttl khatam na ho. Cart aur token cache nahi hote. revalidate purana price hamesha nahi chhodta. Router cache back ko tez karta hai."
tags: [nextjs, cache, revalidate, static]
---

## Introduction

A cache woh idea hai jiska naam pehle lena chahiye. Cache result ko thodi der rakhta hai taaki agla request source ko dubara padhne ki jagah use reuse kar sake. Flipkart catalogue miss:menu-v1 print karta hai, phir ttl ke andar hit:menu-v1, aur expire ke baad miss:menu-v2. Hit thoda purana ho sakta hai. Yahi speed ka sauda hai. Cart ya token cache mat karo. revalidate yeh hai ki purani copy kitni der theek hai. Yeh file clock ka concept-model hai, Next ka poora cache nahi. Bolte waqt hit ko miss se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Cart ka HTML catalogue ki tarah cache ho kar agle shopper ko dikh jaata hai. Shared cache nahi jaanta ki cart ek insaan ki hai jab tak aap use store karne se mana na karo. Public catalogue cache karo. Cart ko cache:no mark karo. Flipkart catalogue ke liye cache:yes aur cart ke liye cache:no print karta hai. Main public pages cache karta hoon. Cart, balance, ya token cache nahi karta.

## 1. Hit aur miss

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Hit aur miss
subtitle: Jaise Flipkart menu doosri baar store se kaise aata hai dikhaye
nodes: Miss | Hit | Expire
captions: v1 | same | v2
pill: ok | focus
step: 1. Miss | Pehli call loader chalati hai. | focus: 0
step: 2. Hit | Time 5 purana body deta hai. | focus: 1
step: 3. Expire | Time 11 naya body leta hai. | focus: 2
:::

### 1.1 TTL

:::steps
title: TTL
subtitle: Jaise Flipkart aur TTL
nodes: Miss | Hit | Expire
captions: v1 | same | v2
pill: ok | focus
step: 1. Miss | Pehli call loader chalati hai. | focus: 0
step: 2. Hit | Time 5 purana body deta hai. | focus: 1
step: 3. Expire | Time 11 naya body leta hai. | focus: 2
:::

Time to live woh idea hai jiska naam pehle lena chahiye. TTL yeh hai ki stored body kitni der valid rahe. Us window ke andar call hit hai. Uske baad call miss hai aur loader chalti hai. Flipkart ka menu time 0 aur 5 pe menu-v1 hai, aur time 11 pe menu-v2. expires now plus ttl hai. Jo baad ka now barabar ya bada ho use miss hona chahiye. Sample Map use karta hai. Asli host CDN ya framework cache use kar sakta hai. Clock ka idea wahi hai. Bolte waqt hit ko miss se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. ttl ek saal hai, isliye price change mahino galat rehti hai. Lambi window speed ko favour karti hai aur updates chhupati hai. Prices ke liye chhota revalidate chuno, ya price save hone pe tag invalidate karo. Flipkart sale price ko dikhne ke liye saal nahi rukna chahiye. Hit tez hai aur thoda purana ho sakta hai. Main ttl jaan kar chunta hoon.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Pehli call miss hai, time 5 pe hit hai, ttl ke baad naya miss hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js MenuCache.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
const store = new Map();
function fetchCached(key, loader, now, ttl) {
  const hit = store.get(key);
  if (hit && now < hit.expires) return "hit:" + hit.body;
  const body = loader();
  store.set(key, { body: body, expires: now + ttl });
  return "miss:" + body;
}
const load = () => "menu-v1";
console.log(fetchCached("menu", load, 0, 10));
console.log(fetchCached("menu", load, 5, 10));
console.log(fetchCached("menu", () => "menu-v2", 11, 10));
```

**Expected output**

```output
miss:menu-v1
hit:menu-v1
miss:menu-v2
```

### 1.2 revalidate

:::steps
title: revalidate
subtitle: Jaise Flipkart aur revalidate
nodes: Window | Fresh | Zero
captions: ttl | after | always
pill: ok | focus
step: 1. Window | revalidate window ki length hai. | focus: 0
step: 2. Fresh | Window ke baad naya read hota hai. | focus: 1
step: 3. Zero | Zero har request ko fresh rakh sakta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam revalidate hai. revalidate woh seconds hain jin tak aap cached copy doge, usse pehle ki naya read maango. Flipkart catalogue ko kuch minute pe revalidate kar sakta hai aur price page ko jaldi. revalidate 0 ka matlab hai aap lambi shared copy nahi chahte. Yeh browser ke back-button cache jaisa nahi hai. Woh router cache hai. Bolte waqt revalidate ko router cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har page revalidate ko bahut bada number isliye set karti hai kyunki demo tez ho gaya. Demo ne cost chhupa di: purani prices aur purana stock. revalidate har page pe us hisaab se rakho jitni jaldi woh data badle. Flipkart stock count help article se jaldi refresh hona chahiye. revalidate us speed se milta hai jitni jaldi data badle. Ek bahut bada number default nahi hai.

## 2. Kya cache na karein

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kya cache na karein
subtitle: Jaise Flipkart cart ko catalogue se alag kaise rakhein dikhaye
nodes: Public | Cart | Token
captions: yes | no | reject
pill: ok | focus
step: 1. Public | Catalogue cache:yes hai. | focus: 0
step: 2. Cart | Cart cache:no hai. | focus: 1
step: 3. Token | Token rejected hai. | focus: 2
:::

### 2.1 Private data

:::steps
title: Private data
subtitle: Jaise Flipkart aur Private data
nodes: Public | Cart | Token
captions: yes | no | reject
pill: ok | focus
step: 1. Public | Catalogue cache:yes hai. | focus: 0
step: 2. Cart | Cart cache:no hai. | focus: 1
step: 3. Token | Token rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Public only kya hai. Woh response cache karo jo kai logon ke liye same ho. Cart, balance, ya token cache mat karo. Flipkart cache:yes, cache:no, aur rejected print karta hai. Agar HTML mein kisi ka naam ho, to woh shared cache entry nahi honi chahiye. Cookies aur authorisation headers page ko aksar dynamic bana dete hain. Bolte waqt public ko private se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Cart page cache ho gayi kyunki ek user ke test mein woh tez thi. Agla user pehle user ki items paa sakta hai. Cart ko dynamic aur uncached rakho. Flipkart cart kabhi shared HTML file nahi honi chahiye. Main catalogue cache karta hoon. Cart cache nahi karta.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Catalogue cache ho sakta hai, cart aur token nahi. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js CacheKind.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function cacheable(kind) {
  if (kind === "catalogue") return "cache:yes";
  if (kind === "cart") return "cache:no";
  return "rejected";
}
console.log(cacheable("catalogue"));
console.log(cacheable("cart"));
console.log(cacheable("token"));
```

**Expected output**

```output
cache:yes
cache:no
rejected
```

### 2.2 Tag

:::steps
title: Tag
subtitle: Jaise Flipkart aur Tag
nodes: Group | Save | Next
captions: menu | price | miss
pill: ok | focus
step: 1. Group | Tag menu pages ko group karta hai. | focus: 0
step: 2. Save | Price save us tag ko expire karti hai. | focus: 1
step: 3. Next | Agli request miss hoti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A cache tag hai. Tag cached entries ke group ka naam hai. Tag revalidate karna unhe gira deta hai taaki agla read fresh ho. Flipkart catalogue ko menu tag de sakta hai aur price save hone pe menu revalidate kar sakta hai. Narrow tag use karo. all naam ka tag poori site clear kar dega. ttl phir bhi hai. Tag us window ka jaldi ant hai. Bolte waqt tag ko ttl se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har product ek tag share karta hai, isliye ek price edit poora catalogue ek saath dubara banati hai. Group bahut chauda tha. Ek section ko tag karo, jaise shoes, ya ek product id. Flipkart shoe price ko har book page ko miss nahi karana chahiye. Jab woh data badle main narrow tag revalidate karta hoon.

## 3. Router cache

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Router cache
subtitle: Jaise Flipkart back button server se alag cache kaise hai dikhaye
nodes: Visit | Back | Refresh
captions: store | fast | server
pill: ok | focus
step: 1. Visit | Visit payload browser mein reh sakta hai. | focus: 0
step: 2. Back | Back turant dikha sakta hai. | focus: 1
step: 3. Refresh | Refresh server se naya la sakta hai. | focus: 2
:::

### 3.1 Browser mein

:::steps
title: Browser mein
subtitle: Jaise Flipkart aur Browser mein
nodes: Visit | Back | Refresh
captions: store | fast | server
pill: ok | focus
step: 1. Visit | Visit payload browser mein reh sakta hai. | focus: 0
step: 2. Back | Back turant dikha sakta hai. | focus: 1
step: 3. Refresh | Refresh server se naya la sakta hai. | focus: 2
:::

Router cache woh idea hai jiska naam pehle lena chahiye. Router cache recent page ko browser mein rakhta hai taaki back aur forward instant lagen. Yeh server CDN cache nahi hai. Jo Flipkart shopper product khol kar back dabaye woh list router cache se dekh sakta hai. Poora refresh server ko hit karne de. Cart total ke liye router cache pe bharosa mat karo. Woh tab mein stale ho sakta hai. Bolte waqt router cache ko server cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Private order page router cache mein rehti hai aur shared computer ka agla insaan use dekh leta hai. Payload personal tha aur cache browser mein tha. Private pages ko lambi router cache se bahar rakho, aur shared server cache se bhi bacho. Flipkart order confirmation back-button surprise bankar nahi rukni chahiye. Router cache browser mein hai. Main private pages ko wahan der tak nahi chhodta.

### 3.2 Static ya dynamic

:::steps
title: Static ya dynamic
subtitle: Jaise Flipkart aur Static ya dynamic
nodes: Same | User | Cookie
captions: html | request | dynamic
pill: ok | focus
step: 1. Same | Static HTML kai logon ke liye same hai. | focus: 0
step: 2. User | Dynamic HTML request pe user ke liye banta hai. | focus: 1
step: 3. Cookie | Cookie padhna page ko dynamic bana sakta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Static or dynamic hai. Static page kai users ke liye ek HTML hai. Dynamic page request ke liye banta hai, aksar kyunki woh cookies ya cart padhta hai. Flipkart ka catalogue static ho sakta hai. Cart page dynamic hai. Agar layout mein cookies padho, to kai pages dynamic ho sakte hain. Cookie reads un pages mein rakho jinhe zaroorat ho, aadat se root layout mein nahi. Bolte waqt static ko dynamic se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Root layout session cookie padhta hai, isliye poori shop dynamic ho jaati hai. Us layout ke neeche har page ab user pe depend karta hai. Session sirf un pages pe padho jo private data dikhate hain. Flipkart help article static rehna chahiye chahe cart dynamic ho. Main public pages static rakhta hoon. Cookies sirf wahan padhta hoon jahan page personal ho.

## 4. Kaise bolein

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Flipkart hit miss aur private data ko kaise bolein dikhaye
nodes: Hit | Private | Tag
captions: fast | no | fresh
pill: ok | focus
step: 1. Hit | Hit tez aur thoda purana ho sakta hai. | focus: 0
step: 2. Private | Cart cache nahi hota. | focus: 1
step: 3. Tag | Tag se jaldi fresh kar sakte ho. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Flipkart aur Teen points
nodes: Hit | Private | Tag
captions: fast | no | fresh
pill: ok | focus
step: 1. Hit | Hit tez aur thoda purana ho sakta hai. | focus: 0
step: 2. Private | Cart cache nahi hota. | focus: 1
step: 3. Tag | Tag se jaldi fresh kar sakte ho. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Hit versus miss kaho, kya cache nahi karoge woh kaho, aur revalidate kaise karoge woh kaho. Flipkart ki do files clock aur yes ya no cover karti hain. Company hit rate quote mat karo. Aapke paas nahi hai. Router cache ka zikr sirf browser back button ki tarah karo, server se alag. Bolte waqt server cache ko router cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai hum speed ke liye sab cache karte hain. Sab mein cart aur token bhi aate hain. Public catalogue aur private cart ka naam lo. Flipkart interview fail ho jaati hai agar cart tez dikhne ke liye cache ho. Main public data ko chuni hui der ke liye cache karta hoon. Private data cache nahi karta.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Flipkart aur Model
nodes: Map | Next | Comment
captions: clock | more | model
pill: ok | focus
step: 1. Map | Model Map aur clock hai. | focus: 0
step: 2. Next | Asli Next cache isse bada hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in hit, miss, aur woh dikhata hai jo store nahi karna. Yeh framework ka poora cache nahi hai. MenuCache.js aur CacheKind.js Flipkart lesson hain. menu-v1 label hai, live catalogue nahi. App mein public fetch pe revalidate ya tag lagao aur cart ko dynamic rakho. Bolte waqt model ko framework cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. ttl 10 ko Flipkart ki asli setting bata diya jaata hai. Yeh chhota number hai taaki teen prints ek example mein aa jayein. Kaho window ek choice hai. Company number quote mat karo. Flipkart catalogue versus cart ki picture hai. Sample ke numbers lesson clocks hain, kisi company ki cache settings nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A hit reuses the stored body until the ttl ends. | Uske baad miss naya body leta hai.
line: I cache the public catalogue. I do not cache the cart. | Token cache mein nahi jata.
line: revalidate is how long the old copy is acceptable. | Price ke liye window chhoti honi chahiye.
line: A tag can end the window early when the data is saved. | Bahut chauda tag poori site gira sakta hai.
line: The router cache is the browser back button, not the server CDN. | Private page wahan der tak nahi rukni chahiye.
line: A static page is the same HTML for many people. | Cookie padhna page ko dynamic bana sakta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Hit aur miss.** Time to live woh idea hai jiska naam pehle lena chahiye. TTL yeh hai ki stored body kitni der valid rahe. Us window ke andar call hit hai. Uske baad call miss hai aur loader chalti hai. Flipkart ka menu time 0 aur 5 pe menu-v1 hai, aur time 11 pe menu-v2. expires now plus ttl hai. Jo baad ka now barabar ya bada ho use miss hona chahiye. Sample Map use karta hai. Asli host CDN ya framework cache use kar sakta hai. Clock ka idea wahi hai. Bolte waqt hit ko miss se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Kya cache na karein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Public only kya hai. Woh response cache karo jo kai logon ke liye same ho. Cart, balance, ya token cache mat karo. Flipkart cache:yes, cache:no, aur rejected print karta hai. Agar HTML mein kisi ka naam ho, to woh shared cache entry nahi honi chahiye. Cookies aur authorisation headers page ko aksar dynamic bana dete hain. Bolte waqt public ko private se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Router cache.** Router cache woh idea hai jiska naam pehle lena chahiye. Router cache recent page ko browser mein rakhta hai taaki back aur forward instant lagen. Yeh server CDN cache nahi hai. Jo Flipkart shopper product khol kar back dabaye woh list router cache se dekh sakta hai. Poora refresh server ko hit karne de. Cart total ke liye router cache pe bharosa mat karo. Woh tab mein stale ho sakta hai. Bolte waqt router cache ko server cache se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Hit versus miss kaho, kya cache nahi karoge woh kaho, aur revalidate kaise karoge woh kaho. Flipkart ki do files clock aur yes ya no cover karti hain. Company hit rate quote mat karo. Aapke paas nahi hai. Router cache ka zikr sirf browser back button ki tarah karo, server se alag. Bolte waqt server cache ko router cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Cache hit aur miss kya hain?

:::answer
**Jawab:** Miss loader chalata hai aur store karta hai. Hit us stored body ko tab tak deta hai jab tak expires na ho.

1. time 0 miss:menu-v1 hai.
2. time 5 hit:menu-v1 hai.
3. time 11 miss:menu-v2 hai.

**Edges:** Hit purana menu dikha sakta hai jab tak ttl khatam na ho.
:::

2. Cart cache kyun nahi hota?

:::answer
**Jawab:** Catalogue public hai isliye cache ho sakta hai. Cart ek user ka hai, shared cache use doosre user ko de sakti hai.

1. catalogue cache:yes hai.
2. cart cache:no hai.
3. token rejected hai.

**Edges:** User id query mein hone se page private ho jaati hai.
:::

3. revalidate ka matlab kya hai?

:::answer
**Jawab:** revalidate batata hai kitni der baad naya read ho, taaki price hamesha purani na rahe.

1. ttl 10 time 5 pe hit hai.
2. time 11 naya body leta hai.
3. Price change us window ke andar late dikh sakta hai.

**Edges:** revalidate 0 matlab har request fresh ho sakti hai.
:::

4. Router cache kya idea hai?

:::answer
**Jawab:** Router cache browser mein pichhle page ka payload rakh sakta hai, taaki back turant dikhe.

1. Yeh server data cache se alag hai.
2. Personal page ko der tak mat rakho.
3. Refresh ab bhi server se naya data la sakta hai.

**Edges:** Router cache purana cart dikha sakta hai.
:::

5. Tag se cache kaise todte hain?

:::answer
**Jawab:** Cache tag se group hota hai, price save hone pe us tag ko revalidate karke naya read mangte hain.

1. menu tag catalogue ko naam deta hai.
2. Save ke baad tag expire hota hai.
3. Agli request miss ban kar naya body leti hai.

**Edges:** Galat tag sab pages ko ek saath gira sakta hai.
:::

6. Static aur dynamic page mein farak kya hai?

:::answer
**Jawab:** Static page kai users ke liye same HTML hai. Dynamic page request pe user ke hisaab se banti hai.

1. Catalogue static ho sakta hai.
2. Cart dynamic hai.
3. Cookies wala page aksar dynamic hota hai.

**Edges:** Cookie padhna page ko cache se bahar nikaal sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek chhota cache likho jo pehli call miss, doosri hit, aur ttl ke baad naya miss print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Flipkart ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
TTL ke andar doosri call data kahan se aati hai?
---
Seedha jawab yeh hai. Miss loader chalata hai aur store karta hai. Hit us stored body ko tab tak deta hai jab tak expires na ho. time 0 miss:menu-v1 hai. Flipkart jaisa chhota scene yeh point pakad leta hai. time 5 hit:menu-v1 hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hit purana menu dikha sakta hai jab tak ttl khatam na ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. time 11 miss:menu-v2 hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab catalogue tez chahiye, chhota ttl rakho.
:::

:::qa
Personal data ko shared cache mein kyun nahi rakhte?
---
Seedha jawab yeh hai. Catalogue public hai isliye cache ho sakta hai. Cart ek user ka hai, shared cache use doosre user ko de sakti hai. catalogue cache:yes hai. Flipkart jaisa chhota scene yeh point pakad leta hai. cart cache:no hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. User id query mein hone se page private ho jaati hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. token rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab data ek user ka ho, cache:no rakho.
:::

:::qa
Purana HTML hamesha kyun nahi chalega?
---
Seedha jawab yeh hai. revalidate batata hai kitni der baad naya read ho, taaki price hamesha purani na rahe. ttl 10 time 5 pe hit hai. Flipkart jaisa chhota scene yeh point pakad leta hai. time 11 naya body leta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. revalidate 0 matlab har request fresh ho sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Price change us window ke andar late dikh sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price jaldi badle, chhota revalidate rakho.
:::

:::qa
Back button instant kyun lag sakta hai?
---
Seedha jawab yeh hai. Router cache browser mein pichhle page ka payload rakh sakta hai, taaki back turant dikhe. Yeh server data cache se alag hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Personal page ko der tak mat rakho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Router cache purana cart dikha sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Refresh ab bhi server se naya data la sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab page private ho, use router cache mein der tak mat chhodo.
:::

:::qa
Price update ke baad purana menu kaise hatate hain?
---
Seedha jawab yeh hai. Cache tag se group hota hai, price save hone pe us tag ko revalidate karke naya read mangte hain. menu tag catalogue ko naam deta hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Save ke baad tag expire hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Galat tag sab pages ko ek saath gira sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Agli request miss ban kar naya body leti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price badlo, sirf menu tag revalidate karo.
:::

:::qa
Cart page static kyun nahi ho sakti?
---
Seedha jawab yeh hai. Static page kai users ke liye same HTML hai. Dynamic page request pe user ke hisaab se banti hai. Catalogue static ho sakta hai. Flipkart jaisa chhota scene yeh point pakad leta hai. Cart dynamic hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Cookie padhna page ko cache se bahar nikaal sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Cookies wala page aksar dynamic hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab HTML sabke liye same ho, static rakho.
:::

