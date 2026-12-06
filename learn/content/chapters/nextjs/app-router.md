---
title: "App router"
slug: app-router
section: nextjs
code: js
description: "app folder ki page.js URL banati hai. [id] dynamic segment hai. loading.js aur error.js alag UI hain. Folder bina page.js ke route nahi hai."
tags: [nextjs, app-router, page, routing]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The app router kya hai. App router app ke neeche ke folders ko URLs banata hai. page.js file us folder ke path ki screen hai. Myntra shop app/page.js ko / banati hai, app/orders/page.js ko /orders, aur app/orders/[id]/page.js ko /orders/:id. Bina page.js ka folder apna URL nahi banta. Woh helpers rakh sakta hai. loading.js aur error.js page ke bagal ki special files hain, extra routes nahi. Yeh lesson map ko Node mein model karta hai kyunki Next.js CI mein nahi chalta. Bolte waqt folder ko URL se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Folder ki har file ko public URL maan liya jaata hai. Sirf conventions, jaise page.js, routes banati hain. Component file folder ke liye private hai. Screen ka naam page.js rakho. Helpers ka naam kuch aur rakho. page.js ke bagal ki Myntra OrderCard.js /orders/OrderCard bankar nahi khulni chahiye. page.js route banati hai. Folder ki doosri files nahi.

## 1. Folder se URL

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Folder se URL
subtitle: Jaise Myntra orders page file se kaise banti hai dikhaye
nodes: Root | Orders | Id
captions: slash | list | one
pill: ok | focus
step: 1. Root | app/page.js home URL hai. | focus: 0
step: 2. Orders | orders/page.js list URL hai. | focus: 1
step: 3. Id | [id]/page.js ek order ka URL hai. | focus: 2
:::

### 1.1 page.js

:::steps
title: page.js
subtitle: Jaise Myntra aur page.js
nodes: Root | Orders | Id
captions: slash | list | one
pill: ok | focus
step: 1. Root | app/page.js home URL hai. | focus: 0
step: 2. Orders | orders/page.js list URL hai. | focus: 1
step: 3. Id | [id]/page.js ek order ka URL hai. | focus: 2
:::

File as route woh idea hai jiska naam pehle lena chahiye. Folder ka path, plus page.js, hi URL hai. Route ko alag list mein register karne ki zaroorat nahi. Myntra ke teen prints /, /orders, aur /orders/:id hain. Folder ka naam badlo aur URL badal jaata hai. File ke andar ka component naam URL set nahi karta. concept-model comment ka matlab hai hum Next boot nahi kar rahe. Hum map print kar rahe hain. Bolte waqt folder ko URL se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Doosri file ki route table folders ko duplicate karti hai aur drift karti hai. Rename ke baad do sources of truth alag ho jaate hain. Folder ko hi route rehne do. Doosri likhi hui list mat rakho. Myntra orders path tabhi badle jab folder badle. app folder hi route table hai. page.js screen ko mark karti hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. app folder ki file URL banati hai: home, orders, aur id. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js AppRoutes.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function route(file) {
  if (file === "app/page.js") return "/";
  if (file === "app/orders/page.js") return "/orders";
  if (file === "app/orders/[id]/page.js") return "/orders/:id";
  return "not-found";
}
console.log(route("app/page.js"));
console.log(route("app/orders/page.js"));
console.log(route("app/orders/[id]/page.js"));
```

**Expected output**

```output
/
/orders
/orders/:id
```

### 1.2 Dynamic id

:::steps
title: Dynamic id
subtitle: Jaise Myntra aur Dynamic id
nodes: Bracket | Name | Value
captions: param | id | later
pill: ok | focus
step: 1. Bracket | Square brackets param dikhate hain. | focus: 0
step: 2. Name | id us param ka naam hai. | focus: 1
step: 3. Value | Asli order id request pe aati hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A segment hai. [id] naam ka folder ek dynamic segment hai. URL use asli id se bharta hai, jaise 1042. Myntra us folder ko pattern /orders/:id se map karta hai. Page ko params.id milta hai. Poori URL string haath se mat todo agar framework params de chuka ho. Agla routing chapter us id ko padhta hai. Yeh chapter sirf dikhata hai file kahan rehti hai. Bolte waqt folder ka naam ko asli id se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Folder ka naam bina brackets ke id hai, isliye sirf literal path /orders/id maujood hai. Bina brackets ke naam fixed text hai, param nahi. Folder ka naam [id] rakho. Myntra order 1042 404 ho jayega agar folder literal id ho. Square brackets param banate hain. Plain folder naam literal hai.

## 2. Special files

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Special files
subtitle: Jaise Myntra loading aur error page se alag kaise hain dikhaye
nodes: Wait | Fail | Ok
captions: loading | error | page
pill: ok | focus
step: 1. Wait | loading.js wait UI hai. | focus: 0
step: 2. Fail | error.js failure UI hai. | focus: 1
step: 3. Ok | page.js safal screen hai. | focus: 2
:::

### 2.1 loading aur error

:::steps
title: loading aur error
subtitle: Jaise Myntra aur loading aur error
nodes: Wait | Fail | Ok
captions: loading | error | page
pill: ok | focus
step: 1. Wait | loading.js wait UI hai. | focus: 0
step: 2. Fail | error.js failure UI hai. | focus: 1
step: 3. Ok | page.js safal screen hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Special files kya hai. loading.js tab dikhti hai jab segment wait kare. error.js tab dikhti hai jab segment fail ho. page.js success UI hai. Myntra teen file names ke liye loading-ui, error-ui, aur page print karta hai. Khaali orders loading.js nahi hain. Empty khatam hua page hai jisme zero rows hon. error.js unexpected failure ke liye hai, retry ke saath. Missing order not-found ho sakta hai. Bolte waqt loading.js ko page.js se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Khaali list loading.js se render hoti hai, isliye khatam hua khaali cart phir bhi ghoomta rehta hai. loading.js ka matlab chal raha hai. Zero rows ka matlab ho gaya. Data aane ke baad empty message page.js mein rakho. Bina orders ke Myntra orders page ko cart empty kehna chahiye, loading file upar nahi rakhni chahiye. loading.js in progress hai. Empty result page pe hota hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. loading.js aur error.js page ke alag UI hain, page.js khud route hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js SpecialFiles.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function kind(file) {
  if (file.endsWith("loading.js")) return "loading-ui";
  if (file.endsWith("error.js")) return "error-ui";
  if (file.endsWith("page.js")) return "page";
  return "other";
}
console.log(kind("app/orders/loading.js"));
console.log(kind("app/orders/error.js"));
console.log(kind("app/orders/page.js"));
```

**Expected output**

```output
loading-ui
error-ui
page
```

### 2.2 Private files

:::steps
title: Private files
subtitle: Jaise Myntra aur Private files
nodes: Helper | Page | Name
captions: no url | url | careful
pill: ok | focus
step: 1. Helper | OrderCard.js URL nahi banati. | focus: 0
step: 2. Page | page.js URL banati hai. | focus: 1
step: 3. Name | Special naam jaan kar chuno. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Colocation hai. Helpers page.js ke bagal mein reh sakte hain bina route bane, kyunki file ka naam convention nahi hai. Myntra OrderCard.js page import karti hai aur uska apna URL nahi hota. Agar helper ka achanak URL ho, to aapne galti se use page.js naam diya. Parentheses wale route groups folders ko organise kar sakte hain bina URL segment jode. Yeh optional structure hai, naya public path nahi. Bolte waqt helper ko page.js se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Private component app mein rakh kar page.js naam de diya jaata hai taaki milna aasan ho. Woh naam route publish kar deta hai. Use kaam ke hisaab se naam do, jaise OrderCard.js. Myntra ko internal card ko public URL nahi banana chahiye. Sirf convention names routes bante hain. Main helpers ko unke kaam se naam deta hoon.

## 3. Missing order

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Missing order
subtitle: Jaise Myntra galat id ko blank page se kaise alag rakhein dikhaye
nodes: Look | Miss | Home
captions: id | none | no
pill: ok | focus
step: 1. Look | Id dhoondo. | focus: 0
step: 2. Miss | Na mile to not-found. | focus: 1
step: 3. Home | Use home mat bhejo. | focus: 2
:::

### 3.1 not-found

:::steps
title: not-found
subtitle: Jaise Myntra aur not-found
nodes: Look | Miss | Home
captions: id | none | no
pill: ok | focus
step: 1. Look | Id dhoondo. | focus: 0
step: 2. Miss | Na mile to not-found. | focus: 1
step: 3. Home | Use home mat bhejo. | focus: 2
:::

not-found woh idea hai jiska naam pehle lena chahiye. Missing order ek not-found screen hai jisme sentence ho, aisa redirect nahi jo link ke chalne ka natak kare. Myntra keh sakta hai yeh order maujood nahi jab id anjaan ho, home sale kholne ki jagah. not-found error.js jaisi file nahi hai. error.js crash ya failed render ke liye hai. not-found missing resource hai. Jab lookup kuch na de, page se not-found helper call karo. Bolte waqt not-found ko error.js se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Missing id throw karti hai aur error.js pe girti hai jahan retry kabhi safal nahi hoga. Retry us lookup ko dohrata hai jo sahi roop se khaali hai. Missing id ke liye not-found use karo, aur error.js us failure ke liye jise retry kar sako. Jo Myntra order kabhi bana hi nahi use retry nahi dena chahiye jaise network palak jhapka ho. Missing order not-found hai. Failed load error.js hai jisme retry ho.

### 3.2 Layout baad mein

:::steps
title: Layout baad mein
subtitle: Jaise Myntra aur Layout baad mein
nodes: Page | Layout | Next
captions: screen | wrap | chapter
pill: ok | focus
step: 1. Page | page.js screen hai. | focus: 0
step: 2. Layout | layout.js us screen ko wrap karega. | focus: 1
step: 3. Next | Agle chapter mein wrap hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam What is next hai. Layout pages ko wrap karta hai aur child page badalne pe mounted rehta hai. Yeh chapter sirf files ko URLs se map karta hai. Myntra ka header layout mein reh sakta hai jab /orders aur /orders/:id uske andar badlen. Header ko har page.js mein mat rakho agar layout use ek baar rakh sake. Server aur client components layouts ke baad aate hain. File map abhi yeh decide nahi karti. Bolte waqt page.js ko layout.js se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Header har page file mein copy ho jaata hai taaki har route poora dikhe. Copy drift karti hai, aur navigation header ko remount karta hai. Layout chapter ka wait karo aur header wahan rakho. Myntra logo ko list page aur detail page dono mein paste nahi karna chahiye. Yeh chapter page.js ko URL se map karta hai. Shared chrome layout mein hota hai.

## 4. Share aur refresh

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Share aur refresh
subtitle: Jaise Myntra file map refresh ke baad bhi wahi screen kyun kholti hai dikhaye
nodes: File | Refresh | Screen
captions: page | same | again
pill: ok | focus
step: 1. File | page.js URL ka source hai. | focus: 0
step: 2. Refresh | Refresh wahi path maangta hai. | focus: 1
step: 3. Screen | Wahi page.js phir chalti hai. | focus: 2
:::

### 4.1 URL yaad rakhta hai

:::steps
title: URL yaad rakhta hai
subtitle: Jaise Myntra aur URL yaad rakhta hai
nodes: File | Refresh | Screen
captions: page | same | again
pill: ok | focus
step: 1. File | page.js URL ka source hai. | focus: 0
step: 2. Refresh | Refresh wahi path maangta hai. | focus: 1
step: 3. Screen | Wahi page.js phir chalti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Refresh kya hai. Kyunki route folder hai, refresh us URL ko phir maangta hai aur wahi page.js jawab deti hai. Jo Myntra shopper /orders refresh kare use orders page milti hai, khaali client shell nahi jo path bhool gayi. Agar refresh hamesha home khole, to screen sirf memory mein thi, URL mein nahi. Dynamic id us URL ka hissa hai, isliye /orders/1042 refresh ke baad bhi 1042 ka naam leti hai. Bolte waqt folder ko refresh se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Khula order module variable mein rehta hai, aur URL / pe rehta hai. Naye tab ke paas module memory nahi hoti. URL wahi hai jo aap bhej aur refresh kar sako. Folder path ko hi order id rehne do, aur page.js mein use padho. Chat ki Myntra link ko woh order kholna chahiye bina pichhle click ke. File path hi URL hai, isliye refresh aur share wahi page kholte hain.

### 4.2 Model ki seema

:::steps
title: Model ki seema
subtitle: Jaise Myntra aur Model ki seema
nodes: Map | Next | Comment
captions: print | real | model
pill: ok | focus
step: 1. Map | Model file se URL print karta hai. | focus: 0
step: 2. Next | Asli Next server yahan nahi chalta. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in file name se URL tak ka pure map hai. Woh Next start nahi karta aur JSX compile nahi karta. AppRoutes.js aur SpecialFiles.js Myntra paths aur special file kinds print karte hain. In files mein JSX paste karke yeh expect mat karo ki CI use chalaye. Asli app mein wahi folders hote hain aur Next unhe serve karta hai. Lesson map hai. Bolte waqt map ko live server se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Printed paths ko Myntra ki private route list bata diya jaata hai. Woh home, orders, aur id ke lesson labels hain. Kaho ek shop folders ko aise map kar sakti hai. Myntra orders URL ki picture hai, internal diagram nahi. Prints page.js files se URLs tak ka lesson map hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A page.js file in a folder becomes that folder's URL. | Component ka naam URL nahi hota.
line: Square brackets make a dynamic segment. | Bina brackets ke naam literal hota hai.
line: loading.js means in progress. Empty belongs on the page. | Khaali cart spinner nahi hota.
line: A helper file next to page.js is not a route. | Galat naam route bana deta hai.
line: A missing order is not-found. A failed load can retry. | Dono ek file nahi hain.
line: The folder is the route table. | Doosri handwritten list drift karti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Folder se URL.** File as route woh idea hai jiska naam pehle lena chahiye. Folder ka path, plus page.js, hi URL hai. Route ko alag list mein register karne ki zaroorat nahi. Myntra ke teen prints /, /orders, aur /orders/:id hain. Folder ka naam badlo aur URL badal jaata hai. File ke andar ka component naam URL set nahi karta. concept-model comment ka matlab hai hum Next boot nahi kar rahe. Hum map print kar rahe hain. Bolte waqt folder ko URL se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Special files.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Special files kya hai. loading.js tab dikhti hai jab segment wait kare. error.js tab dikhti hai jab segment fail ho. page.js success UI hai. Myntra teen file names ke liye loading-ui, error-ui, aur page print karta hai. Khaali orders loading.js nahi hain. Empty khatam hua page hai jisme zero rows hon. error.js unexpected failure ke liye hai, retry ke saath. Missing order not-found ho sakta hai. Bolte waqt loading.js ko page.js se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Missing order.** not-found woh idea hai jiska naam pehle lena chahiye. Missing order ek not-found screen hai jisme sentence ho, aisa redirect nahi jo link ke chalne ka natak kare. Myntra keh sakta hai yeh order maujood nahi jab id anjaan ho, home sale kholne ki jagah. not-found error.js jaisi file nahi hai. error.js crash ya failed render ke liye hai. not-found missing resource hai. Jab lookup kuch na de, page se not-found helper call karo. Bolte waqt not-found ko error.js se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Share aur refresh.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Refresh kya hai. Kyunki route folder hai, refresh us URL ko phir maangta hai aur wahi page.js jawab deti hai. Jo Myntra shopper /orders refresh kare use orders page milti hai, khaali client shell nahi jo path bhool gayi. Agar refresh hamesha home khole, to screen sirf memory mein thi, URL mein nahi. Dynamic id us URL ka hissa hai, isliye /orders/1042 refresh ke baad bhi 1042 ka naam leti hai. Bolte waqt folder ko refresh se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. App router mein route kaun banata hai?

:::answer
**Jawab:** app folder mein page.js file us folder ke path ko URL banati hai.

1. app/page.js slash hai.
2. app/orders/page.js /orders hai.
3. [id] folder dynamic segment hai.

**Edges:** page.js ke bina folder route nahi banta.
:::

2. loading.js kya dikhata hai?

:::answer
**Jawab:** loading.js request ke dauran UI hai, error.js failure UI hai, page.js safal screen hai.

1. loading-ui pehli line hai.
2. error-ui doosri hai.
3. page teesri hai.

**Edges:** loading.js ko empty state mat banao.
:::

3. Dynamic segment kya hai?

:::answer
**Jawab:** Square brackets wala folder ek param hai, jaise order id, fixed naam nahi.

1. /orders/:id pattern hai.
2. Asli URL mein delhi jaisi id aati hai.
3. page.js us segment ke andar rehti hai.

**Edges:** Bracket bhoolne se id ek literal folder ban jaati hai.
:::

4. Colocation ka matlab kya hai?

:::answer
**Jawab:** Jo file page.js nahi hai woh route nahi banti, isliye helpers usi folder mein reh sakte hain.

1. page.js URL banati hai.
2. OrderCard.js URL nahi banati.
3. Special names loading aur error alag kaam karte hain.

**Edges:** Galat naam ki file achanak route ban sakti hai.
:::

5. not-found file kab chalti hai?

:::answer
**Jawab:** Jab id na mile, not-found UI dikhao, taaki user ko pata chale order gayab hai.

1. Match fail ho to not-found.
2. Blank page user ko confuse karti hai.
3. Home alag route hai.

**Edges:** Har error ko not-found mat kaho.
:::

6. App router pages router se kaise alag hai?

:::answer
**Jawab:** App router folders se routes banata hai aur layouts, loading, aur error files ko usi tree mein rakhta hai.

1. page.js screen hai.
2. loading.js wait UI hai.
3. layout agle chapter ka topic hai.

**Edges:** Purane pages folder ko is chapter ka rule mat samjho.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Teen file paths ke liye /, /orders, aur /orders/:id print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Myntra ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
page.js file URL se kaise judti hai?
---
Seedha jawab yeh hai. app folder mein page.js file us folder ke path ko URL banati hai. app/page.js slash hai. Myntra jaisa chhota scene yeh point pakad leta hai. app/orders/page.js /orders hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. page.js ke bina folder route nahi banta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. [id] folder dynamic segment hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya screen ho, uske folder mein page.js rakho.
:::

:::qa
error.js page.js se alag kyun hai?
---
Seedha jawab yeh hai. loading.js request ke dauran UI hai, error.js failure UI hai, page.js safal screen hai. loading-ui pehli line hai. Myntra jaisa chhota scene yeh point pakad leta hai. error-ui doosri hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. loading.js ko empty state mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. page teesri hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab orders load hon, loading file alag rakho.
:::

:::qa
[id] folder ordinary folder se kaise alag hai?
---
Seedha jawab yeh hai. Square brackets wala folder ek param hai, jaise order id, fixed naam nahi. /orders/:id pattern hai. Myntra jaisa chhota scene yeh point pakad leta hai. Asli URL mein delhi jaisi id aati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bracket bhoolne se id ek literal folder ban jaati hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. page.js us segment ke andar rehti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab har order ka apna URL ho, [id] folder banao.
:::

:::qa
Route ke components usi folder mein kyun rakhte hain?
---
Seedha jawab yeh hai. Jo file page.js nahi hai woh route nahi banti, isliye helpers usi folder mein reh sakte hain. page.js URL banati hai. Myntra jaisa chhota scene yeh point pakad leta hai. OrderCard.js URL nahi banati. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Galat naam ki file achanak route ban sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Special names loading aur error alag kaam karte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab helper likho, use page.js mat kaho.
:::

:::qa
Galat order id ko khaali page kyun nahi chhodte?
---
Seedha jawab yeh hai. Jab id na mile, not-found UI dikhao, taaki user ko pata chale order gayab hai. Match fail ho to not-found. Myntra jaisa chhota scene yeh point pakad leta hai. Blank page user ko confuse karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har error ko not-found mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Home alag route hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab order id invalid ho, not-found dikhao.
:::

:::qa
Naye projects folder-based app directory kyun use karte hain?
---
Seedha jawab yeh hai. App router folders se routes banata hai aur layouts, loading, aur error files ko usi tree mein rakhta hai. page.js screen hai. Myntra jaisa chhota scene yeh point pakad leta hai. loading.js wait UI hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Purane pages folder ko is chapter ka rule mat samjho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. layout agle chapter ka topic hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya app ho, app directory use karo.
:::

