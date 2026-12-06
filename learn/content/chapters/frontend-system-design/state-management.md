---
title: "State management"
slug: state-management
section: frontend-system-design
code: js
description: "Jo sirf ek jagah padhe woh local hai. Jo do screens padhein woh lifted hai. Theme jaisa rare value context ho sakta hai. Fare server ki hai, draft client ki. City URL mein reh sakti hai. Do copies disagree karti hain."
tags: [state, context, url, server]
---

## Introduction

State ownership woh idea hai jiska naam pehle lena chahiye. State ownership ka matlab hai yeh decide karna ki value kahan rehti hai taaki har reader same cheez dekhe. Uber screen open panel ke liye local, pickup ke liye lifted, aur theme ke liye context print karti hai. Fare server state hai. Draft address client state hai. Secret rejected hai, state bankar store nahi. City URL mein reh sakti hai taaki refresh use rakhe. Panel flag ya token query mein mat daalo. Bolte waqt ek owner ko doosri copy se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Map aur list dono apna pickup rakhte hain, isliye do alag corners dikhte hain. Do owners the. Pickup ko shared parent mein lift karo, ya server se padho. Uber ko map aur list mein ek pickup dikhana chahiye. Ek value ka ek owner hota hai. Doosri screen use padhti hai.

## 1. Kaun rakhe

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup shared between the map and the list, and a fare kept on the server. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kaun rakhe
subtitle: Jaise Uber local lifted aur context ka farak dikhaye
nodes: Local | Lifted | Context
captions: open | pickup | theme
pill: ok | focus
step: 1. Local | Open panel local hai. | focus: 0
step: 2. Lifted | Pickup lifted hai. | focus: 1
step: 3. Context | Theme context hai. | focus: 2
:::

### 1.1 Teen owners

:::steps
title: Teen owners
subtitle: Jaise Uber aur Teen owners
nodes: Local | Lifted | Context
captions: open | pickup | theme
pill: ok | focus
step: 1. Local | Open panel local hai. | focus: 0
step: 2. Lifted | Pickup lifted hai. | focus: 1
step: 3. Context | Theme context hai. | focus: 2
:::

Where it lives woh idea hai jiska naam pehle lena chahiye. Local state ek jagah padhi jaati hai. Lifted state siblings padhte hain. Context us rare value ke liye hai jo kai jagah padhi jaaye. Uber local, lifted, aur context print karta hai. Pickup ko context mein sirf props se bachne ke liye mat daalo. Do screens ke liye props saaf hain. Jo value har map move pe badle woh context ke liye kamzor hai. Bolte waqt lifted state ko context se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har field ek context mein chali jaati hai, open panel aur fare bhi. Panel ka change us context ke har reader ko dubara render karta hai. Open ko local rakho, pickup lifted, theme context mein, aur fare server pe. Uber panel ko poora trip tree dubara render nahi karna chahiye. Main sabse chhota owner chunta hoon. Context rare aur widely read values ke liye hai.

Yeh file plain Node hai. Panel ka open local hai. Pickup lifted hai kyunki do screens use padhti hain. Theme context hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js StateOwner.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function owner(kind) {
  if (kind === "open") return "local";
  if (kind === "pickup") return "lifted";
  if (kind === "theme") return "context";
  return "rejected";
}
console.log(owner("open"));
console.log(owner("pickup"));
console.log(owner("theme"));
```

**Expected output**

```output
local
lifted
context
```

### 1.2 URL

:::steps
title: URL
subtitle: Jaise Uber aur URL
nodes: City | Refresh | Noise
captions: link | keep | panel
pill: ok | focus
step: 1. City | City URL mein share ho sakti hai. | focus: 0
step: 2. Refresh | Refresh city wapas laata hai. | focus: 1
step: 3. Noise | Open panel URL mein nahi hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam URL state hai. URL state us value ke liye hai jise share karna ho ya refresh ke baad rakhna ho, jaise city. Yeh panel ya secret ke liye nahi. Uber city link wahi area dubara khol sakta hai. Query history aur logs mein dikhti hai. Token wahan mat daalo. Pickup id URL mein ho sakti hai agar support ko link chahiye. Fare phir bhi server se aati hai. Bolte waqt URL ko memory se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Access token query mein store ho jaata hai taaki refresh session rakhe. Query logs, chats, aur history mein copy ho jaati hai. Session ko safe cookie ya memory mein rakho. URL mein sirf public city rakho. Uber link city ka naam le sakta hai aur token nahi le jaana chahiye. URL shareable facts rakhta hai. Secrets nahi rakhta.

## 2. Server ya client

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup shared between the map and the list, and a fare kept on the server. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Server ya client
subtitle: Jaise Uber fare aur draft alag owners kyun hain dikhaye
nodes: Fare | Draft | Secret
captions: server | client | reject
pill: ok | focus
step: 1. Fare | Fare server hai. | focus: 0
step: 2. Draft | Draft client hai. | focus: 1
step: 3. Secret | Secret rejected hai. | focus: 2
:::

### 2.1 Source

:::steps
title: Source
subtitle: Jaise Uber aur Source
nodes: Fare | Draft | Secret
captions: server | client | reject
pill: ok | focus
step: 1. Fare | Fare server hai. | focus: 0
step: 2. Draft | Draft client hai. | focus: 1
step: 3. Secret | Secret rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Server state kya hai. Server state woh fact hai jo server decide karta hai, jaise fare. Client state woh draft hai jise server ne accept nahi kiya. Uber server, client, aur rejected print karta hai. Server reply ke baad client guess ko us reply se replace karo. Secret woh state field nahi hai jise aap render karo. Bolte waqt server state ko draft se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Client fare final dikhayi jaati hai jab rider pin hilaata hai. Server ne naye pickup ki price nahi nikali thi. Draft pin local dikhao aur server fare ka intezar karo. Uber ko woh fare charge nahi karna chahiye jo server ne return nahi ki. Pin draft ho sakta hai. Fare server state rehti hai.

Yeh file plain Node hai. Fare server se aata hai. Draft client pe rehta hai. Secret state nahi hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js StateSource.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function source(kind) {
  if (kind === "fare") return "server";
  if (kind === "draft") return "client";
  return "rejected";
}
console.log(source("fare"));
console.log(source("draft"));
console.log(source("secret"));
```

**Expected output**

```output
server
client
rejected
```

### 2.2 Optimistic

:::steps
title: Optimistic
subtitle: Jaise Uber aur Optimistic
nodes: Guess | Reply | Fail
captions: now | true | back
pill: ok | focus
step: 1. Guess | UI turant guess dikha sakti hai. | focus: 0
step: 2. Reply | Server reply us guess ko replace karti hai. | focus: 1
step: 3. Fail | Fail pe purani value laut aati hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition An optimistic update hai. Optimistic update abhi guess dikhata hai aur server reply pe use theek karta hai. Failure rollback karta hai. Uber selected car turant dikha sakta hai aur fare ko server ke jawab pe theek kar sakta hai. Payment ko success bankar optimistic update mat karo. Request id rakho taaki late reply naye guess ko overwrite na kare. Bolte waqt guess ko server reply se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Purane pin ki late fare naye pin ko overwrite kar deti hai. Reply latest request se match nahi hui. Jis reply ki id current pin se purani ho use ignore karo. Uber map ko latest pin rakhna chahiye, pichhle pin ki late fare nahi. Main guess dikhata hoon, phir matching server reply pe bharosa karta hoon.

## 3. Ek owner

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup shared between the map and the list, and a fare kept on the server. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Ek owner
subtitle: Jaise Uber do copies kaise disagree karti hain dikhaye
nodes: One | Read | Write
captions: owner | others | same
pill: ok | focus
step: 1. One | Ek value ka ek owner hota hai. | focus: 0
step: 2. Read | Baaki jagah sirf padhti hain. | focus: 1
step: 3. Write | Write usi owner pe jaati hai. | focus: 2
:::

### 3.1 Disagree

:::steps
title: Disagree
subtitle: Jaise Uber aur Disagree
nodes: One | Read | Write
captions: owner | others | same
pill: ok | focus
step: 1. One | Ek value ka ek owner hota hai. | focus: 0
step: 2. Read | Baaki jagah sirf padhti hain. | focus: 1
step: 3. Write | Write usi owner pe jaati hai. | focus: 2
:::

One owner woh idea hai jiska naam pehle lena chahiye. Agar do jagah copy badal sakein, woh disagree karenge. Ek owner chuno aur baaki sab ko padhne do. Uber ka map aur list dono lifted pickup padhein. Derived label, jaise formatted fare, doosra owner nahi hai. Use compute karo. Jab owner na pata ho, design ready nahi hai. Bolte waqt owner ko copy se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. List apna pickup edit karti hai aur map kabhi sunta nahi. Write shared owner pe nahi gayi. Write parent ya server pe bhejo, phir dono views result padhein. Uber list tap usi pin ko hilaye jo map dikhata hai. Writes owner pe jaati hain. Readers private copy nahi rakhte.

### 3.2 Derived

:::steps
title: Derived
subtitle: Jaise Uber aur Derived
nodes: Store | Label | Drift
captions: fact | compute | avoid
pill: ok | focus
step: 1. Store | Sirf fact store karo. | focus: 0
step: 2. Label | Label compute karo. | focus: 1
step: 3. Drift | Doosri stored label drift karti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Derived data hai. Fact store karo, jaise fare number. Label, jaise formatted string, render pe compute karo. Uber server se fare store kar sakta hai aur view mein format kar sakta hai. Agar number aur string dono store hon, ek stale ho jaayegi. Yahi rule stops ke count pe hai. Stops store karo, count compute karo. Bolte waqt fact ko label se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Formatted fare store ho jaati hai, phir number badalta hai aur label purana rehta hai. Do fields ek fact bata rahe the. Number store karo. Render pe format karo. Uber price label latest server number se aani chahiye. Main facts store karta hoon. Labels compute karta hoon.

## 4. Kaise bolein

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup shared between the map and the list, and a fare kept on the server. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Uber owner aur source ko kaise bolein dikhaye
nodes: Owner | Source | URL
captions: one | server | share
pill: ok | focus
step: 1. Owner | Ek value ka ek owner hota hai. | focus: 0
step: 2. Source | Fare server ki hai. | focus: 1
step: 3. URL | URL sirf shareable fact rakhta hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Uber aur Teen points
nodes: Owner | Source | URL
captions: one | server | share
pill: ok | focus
step: 1. Owner | Ek value ka ek owner hota hai. | focus: 0
step: 2. Source | Fare server ki hai. | focus: 1
step: 3. URL | URL sirf shareable fact rakhta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Owner ka naam lo, server fact ka naam lo, aur kaho URL mein kya allowed hai. Uber ki do files owner aur source cover karti hain. Kaho theme context kyun hai aur pickup kyun nahi. Agar woh moving pin poochein to late reply ka zikr karo. Bolte waqt owner ko source se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab library ka naam leta hai usse pehle ki owner ka naam le. Library yeh decide nahi karti ki pickup ka owner kaun hai. Local, lifted, context, ya server se shuru karo. Uber answer library ke naam ke bina complete ho sakta hai. Main pehle owner ka naam leta hoon. Library optional hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Uber aur Model
nodes: Labels | App | Comment
captions: owner | real | node
pill: ok | focus
step: 1. Labels | Model owner aur source print karta hai. | focus: 0
step: 2. App | Asli screen alag hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files yeh label karti hain ki value kahan rehti hai. Yeh map render nahi karti. StateOwner.js aur StateSource.js Uber lesson hain. local lesson shabd hai, framework API call nahi. App mein yahi choice component state, parent, context, ya server response ban jaati hai. Bolte waqt label ko map se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. lifted ko asli Uber internal store bata diya jaata hai. Yeh lesson label hai. Kaho ek pickup, ek owner. Unki architecture invent mat karo. Uber us map aur list ki picture hai jo agree karein. Prints ownership ke lesson labels hain, live trip nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: One place reads local state. Two screens need a lifted value. | Open panel ko upar bhejna zaroori nahi hota.
line: Context fits a rare value such as theme, not a moving pin. | Har click context ko bhaari bana sakta hai.
line: The fare is server state. A draft pin is client state. | Secret state field nahi hota.
line: A city can live in the URL. A token cannot. | Query logs mein dikhti hai.
line: An optimistic guess waits for the matching server reply. | Purani reply naye pin ko overwrite nahi karti.
line: I store the fare number and I compute the label. | Do stored copies drift karti hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Kaun rakhe.** Where it lives woh idea hai jiska naam pehle lena chahiye. Local state ek jagah padhi jaati hai. Lifted state siblings padhte hain. Context us rare value ke liye hai jo kai jagah padhi jaaye. Uber local, lifted, aur context print karta hai. Pickup ko context mein sirf props se bachne ke liye mat daalo. Do screens ke liye props saaf hain. Jo value har map move pe badle woh context ke liye kamzor hai. Bolte waqt lifted state ko context se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Server ya client.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Server state kya hai. Server state woh fact hai jo server decide karta hai, jaise fare. Client state woh draft hai jise server ne accept nahi kiya. Uber server, client, aur rejected print karta hai. Server reply ke baad client guess ko us reply se replace karo. Secret woh state field nahi hai jise aap render karo. Bolte waqt server state ko draft se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Ek owner.** One owner woh idea hai jiska naam pehle lena chahiye. Agar do jagah copy badal sakein, woh disagree karenge. Ek owner chuno aur baaki sab ko padhne do. Uber ka map aur list dono lifted pickup padhein. Derived label, jaise formatted fare, doosra owner nahi hai. Use compute karo. Jab owner na pata ho, design ready nahi hai. Bolte waqt owner ko copy se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Owner ka naam lo, server fact ka naam lo, aur kaho URL mein kya allowed hai. Uber ki do files owner aur source cover karti hain. Kaho theme context kyun hai aur pickup kyun nahi. Agar woh moving pin poochein to late reply ka zikr karo. Bolte waqt owner ko source se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Local state kab kaafi hai?

:::answer
**Jawab:** Agar sirf ek component padhta hai to state local rehti hai. Open panel doosri screen ko nahi chahiye.

1. open local hai.
2. Doosri screen use nahi padhti.
3. Upar bhejna extra renders la sakta hai.

**Edges:** Baad mein do screens chahiye to tab lift karo.
:::

2. Lifted state kab chahiye?

:::answer
**Jawab:** Jab do screens ek value padhein, state unke shared parent mein hoti hai. Pickup lifted hai.

1. pickup lifted hai.
2. Map aur list same value dekhte hain.
3. Copy alag rakhne se woh disagree karte hain.

**Edges:** Parent bahut bada ho to value ka naam clear rakho.
:::

3. Context kab use karte hain?

:::answer
**Jawab:** Context us value ke liye hai jo bahut screens padhein aur jo kam badle, jaise theme. Pickup ke liye nahi.

1. theme context hai.
2. Har click pe badalne wali value context mein bhaari hai.
3. Props tab theek hain jab sirf do screens hon.

**Edges:** Context update us tree ko dubara render kar sakta hai.
:::

4. Server state aur client state mein farak kya hai?

:::answer
**Jawab:** Fare server ki hai kyunki wahi price decide karta hai. Draft client ki hai kyunki server ne use abhi nahi dekha.

1. fare server hai.
2. draft client hai.
3. secret rejected hai.

**Edges:** Client copy purani fare dikha sakti hai.
:::

5. URL state kab useful hai?

:::answer
**Jawab:** Jo cheez share ya refresh ke baad rehni chahiye woh URL mein ho sakti hai, jaise city. Panel open URL mein nahi.

1. City URL mein reh sakti hai.
2. Refresh us city ko wapas laata hai.
3. Open panel URL ko ganda karta hai.

**Edges:** Secret ko query mein mat daalo.
:::

6. Do copies ka bug kya hai?

:::answer
**Jawab:** Agar dono ke paas apni copy ho to ek update doosre tak nahi pahunchta. Ek owner hona chahiye.

1. Ek owner lifted ya server hota hai.
2. Doosri jagah sirf padhti hai.
3. Likhte waqt wahi owner update hota hai.

**Edges:** Optimistic copy ko server reply se milao.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. open, pickup, aur theme ke owners print karo. Labels local, lifted, context hone chahiye. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Uber ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Panel open ko upar kyun nahi bhejte?
---
Seedha jawab yeh hai. Agar sirf ek component padhta hai to state local rehti hai. Open panel doosri screen ko nahi chahiye. open local hai. Uber jaisa chhota scene yeh point pakad leta hai. Doosri screen use nahi padhti. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Baad mein do screens chahiye to tab lift karo. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Upar bhejna extra renders la sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf ek jagah padhe, local rakho.
:::

:::qa
Pickup ko map aur list dono kaise padhte hain?
---
Seedha jawab yeh hai. Jab do screens ek value padhein, state unke shared parent mein hoti hai. Pickup lifted hai. pickup lifted hai. Uber jaisa chhota scene yeh point pakad leta hai. Map aur list same value dekhte hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Parent bahut bada ho to value ka naam clear rakho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Copy alag rakhne se woh disagree karte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do jagah same cheez dikhe, lift karo.
:::

:::qa
Theme ko har screen ke props se kyun nahi bhejte?
---
Seedha jawab yeh hai. Context us value ke liye hai jo bahut screens padhein aur jo kam badle, jaise theme. Pickup ke liye nahi. theme context hai. Uber jaisa chhota scene yeh point pakad leta hai. Har click pe badalne wali value context mein bhaari hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Context update us tree ko dubara render kar sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Props tab theek hain jab sirf do screens hon. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value rare ho aur bahut jagah chahiye, context socho.
:::

:::qa
Fare ko client ki copy kyun nahi maante?
---
Seedha jawab yeh hai. Fare server ki hai kyunki wahi price decide karta hai. Draft client ki hai kyunki server ne use abhi nahi dekha. fare server hai. Uber jaisa chhota scene yeh point pakad leta hai. draft client hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Client copy purani fare dikha sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. secret rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price matter kare, server ko source rakho.
:::

:::qa
Selected city ko sirf memory mein kyun nahi chhodte?
---
Seedha jawab yeh hai. Jo cheez share ya refresh ke baad rehni chahiye woh URL mein ho sakti hai, jaise city. Panel open URL mein nahi. City URL mein reh sakti hai. Uber jaisa chhota scene yeh point pakad leta hai. Refresh us city ko wapas laata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Secret ko query mein mat daalo. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Open panel URL ko ganda karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab link bhejna ho, URL use karo.
:::

:::qa
Map aur list alag pickup kyun dikha dete hain?
---
Seedha jawab yeh hai. Agar dono ke paas apni copy ho to ek update doosre tak nahi pahunchta. Ek owner hona chahiye. Ek owner lifted ya server hota hai. Uber jaisa chhota scene yeh point pakad leta hai. Doosri jagah sirf padhti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Optimistic copy ko server reply se milao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Likhte waqt wahi owner update hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do screens disagree karein, owner dhoondo.
:::

