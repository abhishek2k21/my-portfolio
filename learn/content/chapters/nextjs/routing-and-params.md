---
title: "Routing aur params"
slug: routing-and-params
section: nextjs
code: js
description: "params.id path ki train identity hai. searchParams filter hai aur array ho sakta hai. Khaali id not-found hai. Client ko id prop se milti hai."
tags: [nextjs, params, searchParams, not-found]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki params kya hai. params is page ke dynamic path segments ka object hai, jaise folder [id] se id. IRCTC page asli id ke liye train:12001 print karti hai, aur not-found jab id khaali ya missing ho. searchParams alag hai. Woh optional filters rakhta hai jaise q, aur pehli value wahi hai jise aap trim karte ho. Server page dono padh sakti hai aur client button ko string id de sakti hai. Yeh file us read ka concept-model hai. Bolte waqt params ko searchParams se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Train number sirf query se pada jaata hai, isliye bina query ka shared link galat page kholta hai. Identity path mein hoti hai. Query girna aasan hai. 12001 ko params.id mein rakho aur station text ko searchParams mein. IRCTC /train/12001?q=delhi share kar sakta hai, train plus optional station filter. Path id train hai. Query optional filter hai.

## 1. Path id

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Path id
subtitle: Jaise IRCTC 12001 segment se page tak kaise aati hai dikhaye
nodes: Id | Blank | Missing
captions: 12001 | space | none
pill: ok | focus
step: 1. Id | 12001 train:12001 hai. | focus: 0
step: 2. Blank | Sirf spaces not-found hai. | focus: 1
step: 3. Missing | Bina id ke bhi not-found hai. | focus: 2
:::

### 1.1 params.id

:::steps
title: params.id
subtitle: Jaise IRCTC aur params.id
nodes: Id | Blank | Missing
captions: 12001 | space | none
pill: ok | focus
step: 1. Id | 12001 train:12001 hai. | focus: 0
step: 2. Blank | Sirf spaces not-found hai. | focus: 1
step: 3. Missing | Bina id ke bhi not-found hai. | focus: 2
:::

Read the id woh idea hai jiska naam pehle lena chahiye. params.id ko string ki tarah padho, trim karo, aur blank ko mana karo. Wahi string train hai jise aap dhoondte ho. IRCTC train:12001, not-found, aur not-found print karta hai. Agar leading zeros ya lamba code matter kare to id pe Number() mat lagao. String rakho. Asli lookup ke baad missing train phir bhi not-found hai, timeout nahi. Bolte waqt string id ko not-found se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. params.id bina type check ke use hota hai, aur kharab link se array ghus aati hai. Non-string pe trim call karna throw karta hai. Sirf non-empty string accept karo. IRCTC page ko isliye crash nahi hona chahiye ki id string nahi thi. Main string id trim karta hoon. Baaki sab not-found hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Train id string honi chahiye, khaali id not-found hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js TrainParams.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readParams(params) {
  const id = params && params.id;
  if (typeof id !== "string" || !id.trim()) return "not-found";
  return "train:" + id.trim();
}
console.log(readParams({ id: "12001" }));
console.log(readParams({ id: "  " }));
console.log(readParams({}));
```

**Expected output**

```output
train:12001
not-found
not-found
```

### 1.2 Page ko id

:::steps
title: Page ko id
subtitle: Jaise IRCTC aur Page ko id
nodes: Server | Prop | Fetch
captions: read | down | id
pill: ok | focus
step: 1. Server | Server page params padhti hai. | focus: 0
step: 2. Prop | Client ko string prop milti hai. | focus: 1
step: 3. Fetch | Lookup us string se hota hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Pass the id hai. Server page params padhti hai aur id us client child ko deti hai jise button chahiye. Child URL parse nahi karta. IRCTC book button train 12001 prop se le sakta hai aur phir bhi client component reh sakta hai. Agar button window.location padhe, to woh router ka kaam do baar kar raha hai. Hydration phir click jodti hai. Id server render mein pehle se thi. Bolte waqt server read ko client prop se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Client component khud params import karta hai aur build shikayat karti hai. Server request params ka maalik hai. Client wahi leta hai jo aap pass karo. Server pe padho, string prop pass karo. IRCTC client button ko /train/12001 dobara parse nahi karna chahiye. Server params.id padhta hai aur client ko string deta hai.

## 2. Query

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Query
subtitle: Jaise IRCTC station text id se alag kaise rehta hai dikhaye
nodes: None | One | Many
captions: empty | delhi | first
pill: ok | focus
step: 1. None | Bina q ke empty hai. | focus: 0
step: 2. One | delhi q:delhi hai. | focus: 1
step: 3. Many | Array ki pehli value jeetti hai. | focus: 2
:::

### 2.1 Pehli value

:::steps
title: Pehli value
subtitle: Jaise IRCTC aur Pehli value
nodes: None | One | Many
captions: empty | delhi | first
pill: ok | focus
step: 1. None | Bina q ke empty hai. | focus: 0
step: 2. One | delhi q:delhi hai. | focus: 1
step: 3. Many | Array ki pehli value jeetti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki searchParams kya hai. searchParams query rakhta hai. Key string ya array ho sakti hai agar woh dohraayi gayi. Pehli lo, phir trim karo. IRCTC empty, q:delhi, aur q:delhi print karta hai jab q dohraaye. Array object render mat karo. Jo string chuni use render karo. Trim ke baad blank empty hai, isliye aap spaces search nahi karte. Bolte waqt string ko array se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Code searchParams.q pe bina array check ke trim call karta hai. Array ke paas trim nahi hota, isliye page throw karti hai. Agar array ho, pehla item lo, phir string trim karo. Dohrayi IRCTC station query results page ko crash nahi karni chahiye. Search se pehle main q ko ek trimmed string banata hoon.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Query ek string ya array ho sakti hai, pehli value trim hoti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js TrainSearch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readSearch(searchParams) {
  const raw = searchParams && searchParams.q;
  const text = Array.isArray(raw) ? raw[0] : raw || "";
  if (!String(text).trim()) return "empty";
  return "q:" + String(text).trim();
}
console.log(readSearch({}));
console.log(readSearch({ q: "delhi" }));
console.log(readSearch({ q: ["delhi", "mumbai"] }));
```

**Expected output**

```output
empty
q:delhi
q:delhi
```

### 2.2 Filter vs train

:::steps
title: Filter vs train
subtitle: Jaise IRCTC aur Filter vs train
nodes: Train | Station | Drop
captions: path | query | ok
pill: ok | focus
step: 1. Train | 12001 path identity hai. | focus: 0
step: 2. Station | delhi query filter hai. | focus: 1
step: 3. Drop | q hataane pe train rehni chahiye. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Two objects hai. params train ka naam leta hai. searchParams optional filters ka naam leta hai. Filter hatane se train nahi hatni chahiye. IRCTC train 12001 q=delhi ke saath ya bina uske dikha sakta hai. Agar search box clear karne se train id badle, to id galti se query mein thi. Date filter q ke bagal mein baith sakta hai. Woh phir bhi train id nahi hai. Bolte waqt train ko filter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Akeli identity ?train=12001 hai, aur khali /train page missing train jaisa dikhta hai. Queries optional hain. Path required identity honi chahiye. 12001 ko path mein rakho. IRCTC share link ko train ka naam rakhna chahiye jab station filter clear ho. Train id path param hai. Station text search param hai.

## 3. Build time

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Build time
subtitle: Jaise IRCTC kuch trains pehle se HTML kyun hain dikhaye
nodes: List | Build | Rest
captions: ids | html | request
pill: ok | focus
step: 1. List | Popular ids ki list banao. | focus: 0
step: 2. Build | Build unke liye HTML bana sakti hai. | focus: 1
step: 3. Rest | Baaki ids request pe ban sakti hain. | focus: 2
:::

### 3.1 Known ids

:::steps
title: Known ids
subtitle: Jaise IRCTC aur Known ids
nodes: List | Build | Rest
captions: ids | html | request
pill: ok | focus
step: 1. List | Popular ids ki list banao. | focus: 0
step: 2. Build | Build unke liye HTML bana sakti hai. | focus: 1
step: 3. Rest | Baaki ids request pe ban sakti hain. | focus: 2
:::

generateStaticParams woh idea hai jiska naam pehle lena chahiye. generateStaticParams woh ids return karta hai jinhe aap pehle se build karna chahte ho. Baaki ids request pe render ho sakti hain. IRCTC kuch busy trains pehle se bana sakta hai aur 12001 ko demand pe khol sakta hai agar woh list mein na ho. Har possible train number list mat karo. Build bahut badi ho jayegi. Yeh build-time choice hai. Runtime page phir bhi id check karti hai aur not-found de sakti hai. Bolte waqt pehle se ko request pe se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Unknown id ko maujood maan liya jaata hai kyunki build safal rahi. Build ne sirf listed ids cover ki. Typo ko phir bhi not-found chahiye. Request time pe id dhoondo aur missing ho to not-found call karo. IRCTC train 00000 ko khaali coach list nahi dikhani chahiye. Kuch ids pehle se banana kharab id ke not-found check ko skip nahi karta.

### 3.2 Cache ka joda

:::steps
title: Cache ka joda
subtitle: Jaise IRCTC aur Cache ka joda
nodes: Html | Fresh | Chapter
captions: ready | later | cache
pill: ok | focus
step: 1. Html | Pehle se bana HTML ready ho sakta hai. | focus: 0
step: 2. Fresh | Baad mein data refresh ho sakta hai. | focus: 1
step: 3. Chapter | Cache chapter us refresh ko cover karega. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Static and fresh hai. Pehle se bana page tez hai, aur woh baad mein revalidate ho sakta hai taaki cancelled train hamesha list mein na rahe. IRCTC 12001 ko jaldi de sakta hai aur baad ki request pe coach status update kar sakta hai. Build-time HTML ko yeh promise mat samjho ki train kabhi nahi badlegi. Caching chapter revalidate ka naam leti hai. Yahan sirf yaad rakho ki params phir bhi train ko identify karte hain. Bolte waqt bana hua page ko baad ka refresh se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Train page hamesha ke liye cache ho jaati hai, isliye cancelled service phir bhi bookable dikhti hai. Id stable hai. Availability nahi. Id path mein rakho aur data ko refresh hone do. IRCTC ko woh coach nahi bechna chahiye jo kal cancel hua kyunki purana HTML page use open keh raha tha. Param stable hai. Uske peeche ka data phir bhi refresh ho sakta hai.

## 4. Kaise bolein

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Kaise bolein
subtitle: Jaise IRCTC id aur query ko alag sentence mein kaise bolein dikhaye
nodes: Path | Query | Client
captions: id | filter | prop
pill: ok | focus
step: 1. Path | params train id hai. | focus: 0
step: 2. Query | searchParams filter hai. | focus: 1
step: 3. Client | Client ko string prop do. | focus: 2
:::

### 4.1 Do objects

:::steps
title: Do objects
subtitle: Jaise IRCTC aur Do objects
nodes: Path | Query | Client
captions: id | filter | prop
pill: ok | focus
step: 1. Path | params train id hai. | focus: 0
step: 2. Query | searchParams filter hai. | focus: 1
step: 3. Client | Client ko string prop do. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two objects kya hai. Train ke liye params kaho aur filter ke liye searchParams, phir kaho client ko string milti hai. IRCTC ke prints train:12001 aur q:delhi do objects hain. Khaali id ke liye not-found ka zikr karo. Agar woh build time poochein, ids ki chhoti list ka zikr karo, har number ka nahi. Bolte waqt params ko searchParams se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai dono objects sirf props hain aur ruk jaata hai. Woh URL se aate hain, aur identity versus filter hi point hai. Path aur query ko alag naam do. Bina 12001 ki IRCTC link bina delhi ki link jaisi nahi hai. params.id train hai. searchParams optional filter hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise IRCTC aur Model
nodes: Pure | Router | Comment
captions: read | real | model
pill: ok | focus
step: 1. Pure | Functions objects padhti hain. | focus: 0
step: 2. Router | Asli router URL se objects banata hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in plain objects padhta hai. Next request se params aur searchParams bharta hai. CI Next nahi chalati. TrainParams.js aur TrainSearch.js IRCTC cases print karte hain. 12001 lesson id hai, live train status nahi. App mein wahi checks asli params object pe chalte hain. Bolte waqt model ko request se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample id ko IRCTC ka private train feed bata diya jaata hai. Yeh chhoti lesson string hai. Kaho booking page id aise padh sakti hai. IRCTC URL mein train number ki picture hai. Prints string id, blank id, aur query dikhate hain. Woh lesson labels hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: params.id is the train number from the path. | Khaali id not-found hoti hai.
line: searchParams is an optional filter, and I take the first value. | Array pe seedha trim nahi karte.
line: I pass the id as a string prop into the client button. | Client URL khud parse nahi karta.
line: I might prebuild a few ids, and I still check not-found. | Har number build mein nahi jaata.
line: The id can stay stable while the data refreshes. | Cancelled coach purane HTML pe nahi bikna chahiye.
line: Clearing the station filter does not remove the train id. | Identity path mein rehti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Path id.** Read the id woh idea hai jiska naam pehle lena chahiye. params.id ko string ki tarah padho, trim karo, aur blank ko mana karo. Wahi string train hai jise aap dhoondte ho. IRCTC train:12001, not-found, aur not-found print karta hai. Agar leading zeros ya lamba code matter kare to id pe Number() mat lagao. String rakho. Asli lookup ke baad missing train phir bhi not-found hai, timeout nahi. Bolte waqt string id ko not-found se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Query.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki searchParams kya hai. searchParams query rakhta hai. Key string ya array ho sakti hai agar woh dohraayi gayi. Pehli lo, phir trim karo. IRCTC empty, q:delhi, aur q:delhi print karta hai jab q dohraaye. Array object render mat karo. Jo string chuni use render karo. Trim ke baad blank empty hai, isliye aap spaces search nahi karte. Bolte waqt string ko array se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Build time.** generateStaticParams woh idea hai jiska naam pehle lena chahiye. generateStaticParams woh ids return karta hai jinhe aap pehle se build karna chahte ho. Baaki ids request pe render ho sakti hain. IRCTC kuch busy trains pehle se bana sakta hai aur 12001 ko demand pe khol sakta hai agar woh list mein na ho. Har possible train number list mat karo. Build bahut badi ho jayegi. Yeh build-time choice hai. Runtime page phir bhi id check karti hai aur not-found de sakti hai. Bolte waqt pehle se ko request pe se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two objects kya hai. Train ke liye params kaho aur filter ke liye searchParams, phir kaho client ko string milti hai. IRCTC ke prints train:12001 aur q:delhi do objects hain. Khaali id ke liye not-found ka zikr karo. Agar woh build time poochein, ids ki chhoti list ka zikr karo, har number ka nahi. Bolte waqt params ko searchParams se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. params.id kya hai?

:::answer
**Jawab:** params.id URL ke [id] segment se aata hai, aur page usi se train dhoondhti hai.

1. 12001 train:12001 hai.
2. Sirf spaces not-found hai.
3. Missing id bhi not-found hai.

**Edges:** id ko number maan lena string 12001 ko tod sakta hai.
:::

2. searchParams q kya hai?

:::answer
**Jawab:** searchParams optional filter hai. q string ya array ho sakti hai, pehli value use karo.

1. Bina q ke empty hai.
2. delhi q:delhi hai.
3. Do values mein se pehli jeetti hai.

**Edges:** Poori array ko seedha UI mein mat chipkao.
:::

3. params aur searchParams ek saath kaise rehte hain?

:::answer
**Jawab:** Train id path identity hai. Date jaisa filter searchParams mein rehta hai aur gayab ho sakta hai.

1. 12001 ke bina page not-found hai.
2. q ke bina search empty hai, train reh sakti hai.
3. Dono alag objects hain.

**Edges:** Date ko hi id bana dena link ko todta hai.
:::

4. generateStaticParams kis cheez ka hint hai?

:::answer
**Jawab:** generateStaticParams woh ids batata hai jinhe build time pe pages bana sakte ho, baaki request pe ban sakte hain.

1. Known trains pehle se HTML ho sakte hain.
2. Nayi id request pe ban sakti hai.
3. Yeh cache chapter se judta hai.

**Edges:** Har possible id ko build pe rakhna build ko bhari karta hai.
:::

5. Galat id pe kya dikhana hai?

:::answer
**Jawab:** Khaali ya unknown id not-found hai. Server failure error.js hai jisme retry ho.

1. Spaces not-found hain.
2. Timeout retry maang sakta hai.
3. Home pe redirect mat karo.

**Edges:** Unknown train ko timeout mat kaho.
:::

6. Client component params kaise leta hai?

:::answer
**Jawab:** Server page params padh kar client child ko id prop deti hai, client URL khud parse na kare.

1. Server params.id padhta hai.
2. Client ko string prop milti hai.
3. Click wala button client file mein rehta hai.

**Edges:** Client mein window.location se id padhna refresh se pehle galat ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. readParams likho jo 12001 ko train:12001 kare aur khaali id ko not-found. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh IRCTC ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Dynamic segment page ko id kaise deta hai?
---
Seedha jawab yeh hai. params.id URL ke [id] segment se aata hai, aur page usi se train dhoondhti hai. 12001 train:12001 hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Sirf spaces not-found hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. id ko number maan lena string 12001 ko tod sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Missing id bhi not-found hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab train kholo, params.id trim karke padho.
:::

:::qa
Query array kyun ban sakti hai?
---
Seedha jawab yeh hai. searchParams optional filter hai. q string ya array ho sakti hai, pehli value use karo. Bina q ke empty hai. IRCTC jaisa chhota scene yeh point pakad leta hai. delhi q:delhi hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Poori array ko seedha UI mein mat chipkao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Do values mein se pehli jeetti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab station search ho, pehli q trim karo.
:::

:::qa
Train id path mein hai aur date query mein kyun?
---
Seedha jawab yeh hai. Train id path identity hai. Date jaisa filter searchParams mein rehta hai aur gayab ho sakta hai. 12001 ke bina page not-found hai. IRCTC jaisa chhota scene yeh point pakad leta hai. q ke bina search empty hai, train reh sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Date ko hi id bana dena link ko todta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono alag objects hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab date optional ho, use query mein rakho.
:::

:::qa
Kai train pages build time pe kaise ban sakti hain?
---
Seedha jawab yeh hai. generateStaticParams woh ids batata hai jinhe build time pe pages bana sakte ho, baaki request pe ban sakte hain. Known trains pehle se HTML ho sakte hain. IRCTC jaisa chhota scene yeh point pakad leta hai. Nayi id request pe ban sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har possible id ko build pe rakhna build ko bhari karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh cache chapter se judta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab kuch trains popular hon, unki ids list karo.
:::

:::qa
not-found aur error.js mein farak kya hai?
---
Seedha jawab yeh hai. Khaali ya unknown id not-found hai. Server failure error.js hai jisme retry ho. Spaces not-found hain. IRCTC jaisa chhota scene yeh point pakad leta hai. Timeout retry maang sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Unknown train ko timeout mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Home pe redirect mat karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id trim ke baad khaali ho, not-found dikhao.
:::

:::qa
use client page ko id prop kyun chahiye?
---
Seedha jawab yeh hai. Server page params padh kar client child ko id prop deti hai, client URL khud parse na kare. Server params.id padhta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Client ko string prop milti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Client mein window.location se id padhna refresh se pehle galat ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Click wala button client file mein rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button ko train id chahiye, prop se do.
:::

