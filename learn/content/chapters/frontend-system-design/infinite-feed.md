---
title: "Infinite feed"
slug: infinite-feed
section: frontend-system-design
code: js
description: "Feed cursor se agli page maangta hai. Client items, cursor, status, aur request id rakhta hai. Purani request stale hai. Pehli khaali page empty hai. Pehli error error hai, baad ki error purani rows rakhti hai. next na ho to end hai."
tags: [feed, cursor, stale, pagination]
---

## Introduction

An infinite feed woh idea hai jiska naam pehle lena chahiye. Infinite feed agli page tab jodta hai jab user end ke kareeb ho, shifting offset ki jagah cursor se. LinkedIn feed purani request ke liye stale, latest page ke liye ok:2:c3, aur bina rows aur cursor ke empty print karta hai. Client state items, next cursor, status, aur latest request id rakhta hai. Zero items wali view loading, error, ya empty hai. Agar items pehle se hon, error unhe rakhta hai aur retry deta hai. next cursor na ho to ruko, ek aur spinner nahi. Bolte waqt cursor ko offset se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Slow pehli response nayi page ke baad aati hai aur list ko replace kar deti hai. Client ne stale id apply kar di. Latest id rakho aur baaki har response ignore karo, stale error bhi. LinkedIn ko c3 wali page rakhni chahiye aur pehli id ki late page chhodni chahiye. Main sirf latest request apply karta hoon. Purani response stale hai.

## 1. Requirements

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Requirements
subtitle: Jaise LinkedIn lambi list ko kaun se cases chahiye dikhaye
nodes: Next | Stop | First
captions: page | end | empty
pill: ok | focus
step: 1. Next | End ke kareeb agli page aati hai. | focus: 0
step: 2. Stop | next na ho to ruk jao. | focus: 1
step: 3. First | Pehli khaali page empty hai. | focus: 2
:::

### 1.1 Cases

:::steps
title: Cases
subtitle: Jaise LinkedIn aur Cases
nodes: Next | Stop | First
captions: page | end | empty
pill: ok | focus
step: 1. Next | End ke kareeb agli page aati hai. | focus: 0
step: 2. Stop | next na ho to ruk jao. | focus: 1
step: 3. First | Pehli khaali page empty hai. | focus: 2
:::

The requirements woh idea hai jiska naam pehle lena chahiye. Feed ko agli page load karni hai, end pe rukna hai, empty dikhana hai, error dikhana hai, aur stale request ignore karni hai. Rows duplicate nahi honi chahiye. LinkedIn home feed picture hai: posts judte hain, phir rukte hain. Library ka naam lene se pehle yeh cases kaho. Fast scroll do requests overlap kar sakta hai. Yeh requirement ka hissa hai, surprise nahi. Bolte waqt agli page ko end se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Design sirf happy scroll batata hai aur empty ya error kabhi nahi kehta. Pehla din bina posts, ya fail network, asli screen hai. Empty, pehli page ki error, baad ki page ki error, aur end ko alag screens rakho. Bina posts ka LinkedIn feed crash jaisa nahi lagna chahiye. Main pixels se pehle next, end, empty, error, aur stale cover karta hoon.

### 1.2 Near the end

:::steps
title: Near the end
subtitle: Jaise LinkedIn aur Near the end
nodes: Sentinel | Lock | End
captions: see | one | stop
pill: ok | focus
step: 1. Sentinel | Neeche ka marker dikhe to load karo. | focus: 0
step: 2. Lock | Ek load chal rahi ho to doosri mat bhejo. | focus: 1
step: 3. End | End pe marker spinner nahi rehta. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam The trigger hai. Neeche ka sentinel agli request start karta hai. Agar request chal rahi ho to doosri mat shuru karo. End pe spinner hata do. LinkedIn agli posts tab la sakta hai jab last card viewport ke kareeb ho. Lock tab khulta hai jab latest request settle ho, stale wali pe nahi. Har second chalne wala timer mat use karo. Load ko sentinel se jodo. Bolte waqt sentinel ko timer se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har scroll event request bhejta hai, isliye same cursor kai baar fetch hota hai. In-flight lock nahi tha. Next cursor ke liye ek waqt pe ek request, plus latest id. LinkedIn scroll ko same page paanch baar download nahi karni chahiye. Main sentinel se load karta hoon, ek waqt pe ek request, aur end pe rukta hoon.

## 2. API

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: API
subtitle: Jaise LinkedIn cursor response ka shape kya hai dikhaye
nodes: Stale | Page | None
captions: old | next | empty
pill: ok | focus
step: 1. Stale | Purani id stale hai. | focus: 0
step: 2. Page | Do items aur c3 ok hain. | focus: 1
step: 3. None | Khaali rows bina cursor empty hain. | focus: 2
:::

### 2.1 Cursor

:::steps
title: Cursor
subtitle: Jaise LinkedIn aur Cursor
nodes: Stale | Page | None
captions: old | next | empty
pill: ok | focus
step: 1. Stale | Purani id stale hai. | focus: 0
step: 2. Page | Do items aur c3 ok hain. | focus: 1
step: 3. None | Khaali rows bina cursor empty hain. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The response kya hai. Response items plus optional next cursor hai. Null rows error hain. Pehli page pe bina rows aur cursor empty hai. Rows ke baad bina cursor end hai. LinkedIn stale, ok:2:c3, aur empty print karta hai. Offset upar naya post aane pe posts skip ya repeat karta hai. Cursor opaque hai. Client use store karke wapas bhejta hai. Use parse nahi karta. Bolte waqt cursor ko offset se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Client naya post aane ke baad page=2 use karta hai, isliye ek post skip ho jaata hai. Offset ne maan liya ki list nahi badli. Woh next cursor maango jo server ne return kiya. LinkedIn feed ko post skip nahi karni chahiye kyunki kisi ne upar publish kiya. API items aur next cursor return karti hai. Main offset se page nahi karta.

Yeh file plain Node hai. Purani request stale hai. Nayi page ok hai jab next cursor ho. Khaali rows aur koi cursor empty hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FeedPage.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
let latest = 0;
function begin() { latest += 1; return latest; }
function apply(id, rows, next) {
  if (id !== latest) return "stale";
  if (rows === null) return "error";
  if (!rows.length && !next) return "empty";
  if (!next) return "end:" + rows.length;
  return "ok:" + rows.length + ":" + next;
}
const first = begin();
const second = begin();
console.log(apply(first, ["p"], "c2"));
console.log(apply(second, ["p", "q"], "c3"));
console.log(apply(second, [], null));
```

**Expected output**

```output
stale
ok:2:c3
empty
```

### 2.2 Ids

:::steps
title: Ids
subtitle: Jaise LinkedIn aur Ids
nodes: Id | Merge | Order
captions: key | one | server
pill: ok | focus
step: 1. Id | Har post ki stable id hoti hai. | focus: 0
step: 2. Merge | Same id ek row rehti hai. | focus: 1
step: 3. Order | Order server ka hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Stable ids hai. Har item ki id hoti hai. Ids merge karke append karo taaki do baar aayi post ek baar dikhe. Server order rakho. LinkedIn post do baar render nahi honi chahiye agar do pages overlap karein. Array index ko id mat banao. Index prepend pe badalta hai. Agar server id na bheje, maango. Har response pe random id invent mat karo. Bolte waqt id ko index se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har response nayi keys banati hai, isliye same post remount hoti hai aur open comment box kho deti hai. Key stable nahi thi. Row ko server id se key karo. LinkedIn comment box khula rehna chahiye agar agli page aaye. Main posts ko server id se key karta hoon aur duplicates merge karta hoon.

## 3. Client state

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Client state
subtitle: Jaise LinkedIn items cursor status aur id kaise rehte hain dikhaye
nodes: Wait | Keep | None
captions: loading | error | empty
pill: ok | focus
step: 1. Wait | Zero items loading hain. | focus: 0
step: 2. Keep | Error with items error-keep hai. | focus: 1
step: 3. None | Ok with zero empty hai. | focus: 2
:::

### 3.1 View

:::steps
title: View
subtitle: Jaise LinkedIn aur View
nodes: Wait | Keep | None
captions: loading | error | empty
pill: ok | focus
step: 1. Wait | Zero items loading hain. | focus: 0
step: 2. Keep | Error with items error-keep hai. | focus: 1
step: 3. None | Ok with zero empty hai. | focus: 2
:::

The view state woh idea hai jiska naam pehle lena chahiye. Status plus count screen chunta hai: loading, error, error-keep, empty, ya ready. Empty successful page hai jisme items nahi. LinkedIn loading, error-keep, aur empty print karta hai. Pehli request chalte hue empty illustration mat dikhao. error-keep posts screen pe chhodta hai aur retry list ke neeche rakhta hai. Bolte waqt empty ko error se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Pehli load empty dikhati hai, phir posts aa jaate hain, isliye user samajhta hai kuch nahi tha. Loading aur empty same screen the. Pehli response tak loading dikhao, phir empty sirf tab jab count zero ho. LinkedIn feed ko posts aane se pehle empty state flash nahi karna chahiye. Loading, empty, aur error alag hain. Main ek picture reuse nahi karta.

Yeh file plain Node hai. Pehli load loading hai. Items ke saath error unhe rakhta hai. Zero items empty hain. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FeedView.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function view(status, count) {
  if (status === "loading" && count === 0) return "loading";
  if (status === "error" && count === 0) return "error";
  if (status === "error" && count > 0) return "error-keep";
  if (count === 0) return "empty";
  return "ready:" + count;
}
console.log(view("loading", 0));
console.log(view("error", 2));
console.log(view("ok", 0));
```

**Expected output**

```output
loading
error-keep
empty
```

### 3.2 Fields

:::steps
title: Fields
subtitle: Jaise LinkedIn aur Fields
nodes: Items | Cursor | Id
captions: list | next | latest
pill: ok | focus
step: 1. Items | Items ab tak ki posts hain. | focus: 0
step: 2. Cursor | Cursor agli request ki key hai. | focus: 1
step: 3. Id | Request id latest call hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Four fields hai. Items, next cursor, status, aur latest request id rakho. Append, stop, retry, aur stale ignore ke liye yahi kaafi hai. LinkedIn client c3 ki posts tabhi append kare jab id match kare. Har card ke andar items ki alag copy mat rakho. Retry same cursor aur nayi request id use karta hai. Bolte waqt cursor ko request id se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Retry purani request id reuse karti hai, isliye uski success stale maan li jaati hai. Id aage nahi badhi. Retry ke liye nayi id banao aur jo purana ho use ignore karo. LinkedIn retry ko list update karne dena chahiye. Retry ko nayi request id aur wahi cursor milta hai.

## 4. Edges

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Edges
subtitle: Jaise LinkedIn stale empty aur error ko kaise alag rakhein dikhaye
nodes: Old | New | Err
captions: drop | keep | ignore
pill: ok | focus
step: 1. Old | Purani id drop hoti hai. | focus: 0
step: 2. New | Latest id list badalti hai. | focus: 1
step: 3. Err | Stale error latest ko nahi chhuata. | focus: 2
:::

### 4.1 Stale

:::steps
title: Stale
subtitle: Jaise LinkedIn aur Stale
nodes: Old | New | Err
captions: drop | keep | ignore
pill: ok | focus
step: 1. Old | Purani id drop hoti hai. | focus: 0
step: 2. New | Latest id list badalti hai. | focus: 1
step: 3. Err | Stale error latest ko nahi chhuata. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A stale response kya hai. Stale response woh reply hai jiski id latest nahi. Use drop karo chahe data ho ya error. LinkedIn pehli id drop kar deta hai jab doosri request start ho chuki ho. Ids compare karo. Sirf arrival time mat compare karo agar latest id pehle se store hai. Filter change id badlaye aur items clear kare, warna naya filter purane posts ke neeche jud jaayega. Bolte waqt latest id ko late reply se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Filter badalne pe naye posts puranon ke neeche jud jaate hain. Items clear nahi hue aur purana cursor reuse hua. Items aur cursor reset karo, phir nayi id shuru karo. LinkedIn filter ko do feeds ek scroll mein nahi milani chahiye. Naya filter list aur cursor reset karta hai. Sirf latest id likh sakti hai.

### 4.2 Empty aur error

:::steps
title: Empty aur error
subtitle: Jaise LinkedIn aur Empty aur error
nodes: Empty | Boom | Keep
captions: ok | first | later
pill: ok | focus
step: 1. Empty | Empty successful zero hai. | focus: 0
step: 2. Boom | Pehli error poori screen hai. | focus: 1
step: 3. Keep | Baad ki error rows rakhti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Empty versus error hai. Empty ka matlab server succeed hua aur items nahi. Error ka matlab request fail hui. Agar items hon, unhe rakho aur sirf agli page retry karo. LinkedIn loading dikhata hai, phir empty, ya error-keep agar posts pehle se screen pe hon. Jo list khaali nahi uska end empty nahi hai. Woh end marker hai. Pehli error ka retry button bina cursor nayi id start karta hai. Bolte waqt empty ko end se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Baad ki page ki error un posts ko mita deti hai jo user padh chuka hai. Error ne poori state replace kar di, sirf in-flight page nahi. Items rakho aur retry list ke neeche dikhao. LinkedIn reader ko pehli posts nahi khoni chahiye kyunki page two fail ho gayi. Pehli failure poori error hai. Baad ki failure posts rakhti hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The feed needs next, end, empty, error, and a stale request. | Happy scroll akela design nahi hota.
line: The API returns items and a next cursor. I do not use an offset. | Naya post offset ko shift kar sakta hai.
line: Client state is items, cursor, status, and the latest request id. | Same id ek hi row rehti hai.
line: I ignore a response that is not the latest id. | Stale error latest page ko nahi chhuata.
line: Empty is a successful zero. Loading is still waiting. | Pehli error aur baad ki error alag hain.
line: No next cursor means stop. I do not keep a spinner. | Filter badalne pe list reset hoti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** The requirements woh idea hai jiska naam pehle lena chahiye. Feed ko agli page load karni hai, end pe rukna hai, empty dikhana hai, error dikhana hai, aur stale request ignore karni hai. Rows duplicate nahi honi chahiye. LinkedIn home feed picture hai: posts judte hain, phir rukte hain. Library ka naam lene se pehle yeh cases kaho. Fast scroll do requests overlap kar sakta hai. Yeh requirement ka hissa hai, surprise nahi. Bolte waqt agli page ko end se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. API.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The response kya hai. Response items plus optional next cursor hai. Null rows error hain. Pehli page pe bina rows aur cursor empty hai. Rows ke baad bina cursor end hai. LinkedIn stale, ok:2:c3, aur empty print karta hai. Offset upar naya post aane pe posts skip ya repeat karta hai. Cursor opaque hai. Client use store karke wapas bhejta hai. Use parse nahi karta. Bolte waqt cursor ko offset se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Client state.** The view state woh idea hai jiska naam pehle lena chahiye. Status plus count screen chunta hai: loading, error, error-keep, empty, ya ready. Empty successful page hai jisme items nahi. LinkedIn loading, error-keep, aur empty print karta hai. Pehli request chalte hue empty illustration mat dikhao. error-keep posts screen pe chhodta hai aur retry list ke neeche rakhta hai. Bolte waqt empty ko error se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Edges.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A stale response kya hai. Stale response woh reply hai jiski id latest nahi. Use drop karo chahe data ho ya error. LinkedIn pehli id drop kar deta hai jab doosri request start ho chuki ho. Ids compare karo. Sirf arrival time mat compare karo agar latest id pehle se store hai. Filter change id badlaye aur items clear kare, warna naya filter purane posts ke neeche jud jaayega. Bolte waqt latest id ko late reply se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Feed ko kaun si requirements chahiye?

:::answer
**Jawab:** Feed ko next page, end, empty, error, aur stale request cover karni hai. User ko duplicate posts nahi dikhne chahiye.

1. Near the end pe agli page maango.
2. End pe aur request mat bhejo.
3. Pehli page khaali ho to empty dikhao.

**Edges:** Fast scroll do requests ek saath bhej sakta hai.
:::

2. API shape kya hai?

:::answer
**Jawab:** Response mein items aur next cursor hota hai. next na ho to end hai. Offset naya post aane pe page ko shift kar sakta hai.

1. ok:2:c3 ka matlab do items aur next c3 hai.
2. next na ho to end hai.
3. rows null error hai.

**Edges:** Cursor expire ho to pehli page se shuru karna pad sakta hai.
:::

3. Client state mein kya rehta hai?

:::answer
**Jawab:** Client items, next cursor, status, aur latest request id rakhta hai. Nayi page items ke end mein judti hai, id se duplicate hata kar.

1. loading tab hai jab count 0 ho.
2. error-keep purane items rakhta hai.
3. ready count dikhata hai.

**Edges:** Same id do pages mein aaye to ek hi row dikhao.
:::

4. Stale request kya hai?

:::answer
**Jawab:** Jo request latest id nahi hai woh stale hai. Use ignore karo taaki purana page naye cursor ke upar na likhe.

1. Pehli id stale print hoti hai jab doosri start ho chuki ho.
2. Latest id apply hoti hai.
3. Stale error bhi ignore hota hai.

**Edges:** Stale error asli latest page ko error nahi banana chahiye.
:::

5. Empty aur error alag kaise dikhte hain?

:::answer
**Jawab:** Count 0 aur error poori screen error hai. Count ke saath error purani rows rakhta hai aur neeche retry dikhata hai. Count 0 ready empty hai.

1. loading khaali screen hai.
2. error-keep rows rakhta hai.
3. ok with 0 empty hai.

**Edges:** Empty ko error mat kaho.
:::

6. End of list kaise rukte ho?

:::answer
**Jawab:** Jab next na ho, aur request nahi jaati. User ko chhota end marker dikh sakta hai, spinner nahi.

1. end count ke saath aata hai.
2. Spinner band hota hai.
3. Scroll dobara fetch nahi karta.

**Edges:** End ko empty mat samjho agar items pehle se hain.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Do overlapping requests likho. Purani stale honi chahiye, nayi ok, aur khaali page empty. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh LinkedIn ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Infinite list ko pehle kaun se cases cover karne hain?
---
Seedha jawab yeh hai. Feed ko next page, end, empty, error, aur stale request cover karni hai. User ko duplicate posts nahi dikhne chahiye. Near the end pe agli page maango. LinkedIn jaisa chhota scene yeh point pakad leta hai. End pe aur request mat bhejo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Fast scroll do requests ek saath bhej sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Pehli page khaali ho to empty dikhao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list lambi ho, cursor aur request id rakho.
:::

:::qa
Offset ki jagah cursor kyun?
---
Seedha jawab yeh hai. Response mein items aur next cursor hota hai. next na ho to end hai. Offset naya post aane pe page ko shift kar sakta hai. ok:2:c3 ka matlab do items aur next c3 hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. next na ho to end hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Cursor expire ho to pehli page se shuru karna pad sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. rows null error hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list insert hoti rahe, cursor use karo.
:::

:::qa
Pages ko kaise ek list mein jodte ho?
---
Seedha jawab yeh hai. Client items, next cursor, status, aur latest request id rakhta hai. Nayi page items ke end mein judti hai, id se duplicate hata kar. loading tab hai jab count 0 ho. LinkedIn jaisa chhota scene yeh point pakad leta hai. error-keep purane items rakhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Same id do pages mein aaye to ek hi row dikhao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ready count dikhata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab append karo, id se merge karo.
:::

:::qa
Purani response nayi list ko kyun nahi badalti?
---
Seedha jawab yeh hai. Jo request latest id nahi hai woh stale hai. Use ignore karo taaki purana page naye cursor ke upar na likhe. Pehli id stale print hoti hai jab doosri start ho chuki ho. LinkedIn jaisa chhota scene yeh point pakad leta hai. Latest id apply hoti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Stale error asli latest page ko error nahi banana chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Stale error bhi ignore hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do loads overlap karein, latest id rakho.
:::

:::qa
Pehli fail aur beech ki fail same kyun nahi?
---
Seedha jawab yeh hai. Count 0 aur error poori screen error hai. Count ke saath error purani rows rakhta hai aur neeche retry dikhata hai. Count 0 ready empty hai. loading khaali screen hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. error-keep rows rakhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Empty ko error mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ok with 0 empty hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab pehli page fail ho, retry dikhao. Jab baad ki fail ho, list rakho.
:::

:::qa
next cursor na ho to scroll kya karta hai?
---
Seedha jawab yeh hai. Jab next na ho, aur request nahi jaati. User ko chhota end marker dikh sakta hai, spinner nahi. end count ke saath aata hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. Spinner band hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. End ko empty mat samjho agar items pehle se hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Scroll dobara fetch nahi karta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab next null ho, loading band karo.
:::

