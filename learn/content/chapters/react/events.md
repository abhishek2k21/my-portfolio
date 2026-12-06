---
title: Events
slug: events
section: react
code: js
description: "Event handler user ke click ya submit pe chalta hai. onClick ko function do, use call mat karo. Form pe preventDefault reload rokta hai."
tags: [react, events, onClick, preventDefault]
---

## Introduction

Tools se pehle picture ka naam lo. Naam An event handler hai. Event handler woh function hai jise React tab call karti hai jab user kuch kare, jaise click ya submit, jab screen pehle se describe ho chuki ho. Paytm pay button click event pass karta hai, aur sample narrowed:click:pay tabhi print karta hai jab type click ho. onClick={pay} function pass karta hai. onClick={pay()} render ke dauran call kar deta hai, jo bahut jaldi hai. Yeh effect nahi hai. Effect paint ke baad sync karta hai. Handler user ka wait karta hai. File us wait ka concept-model hai. Bolte waqt handler ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. pay function JSX attribute mein call ho jaati hai, isliye payment render ke dauran shuru ho jaati hai. Braces expression abhi chalate hain. Parentheses function ko abhi call karte hain. pay pass karo, ya () => pay(amount) pass karo jab value include karni ho. Jo Paytm button har render pe charge kare woh onClick={pay()} likha gaya tha, onClick={pay} nahi. Main onClick ko function pass karta hoon. Attribute mein use call nahi karta.

## 1. Click

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Click
subtitle: Jaise Paytm pay button sirf click ko kaise accept karta hai dikhaye
nodes: Event | Id | Other
captions: type | pay | reject
pill: ok | focus
step: 1. Event | Event ka type click hona chahiye. | focus: 0
step: 2. Id | Id pay print hoti hai. | focus: 1
step: 3. Other | Submit is handler se reject hota hai. | focus: 2
:::

### 1.1 Handler

:::steps
title: Handler
subtitle: Jaise Paytm aur Handler
nodes: Event | Id | Other
captions: type | pay | reject
pill: ok | focus
step: 1. Event | Event ka type click hona chahiye. | focus: 0
step: 2. Id | Id pay print hoti hai. | focus: 1
step: 3. Other | Submit is handler se reject hota hai. | focus: 2
:::

onClick woh idea hai jiska naam pehle lena chahiye. onClick ek function leta hai. React us function ko event ke saath tab call karti hai jab user click kare. Paytm sample click ke liye narrowed:click:pay print karta hai aur submit ke liye rejected. id pe bharosa karne se pehle event.type pe narrow karo. Alag type is button ka action nahi hai. Model plain object hai. Asli React synthetic event pass karti hai jisme aisa hi type field hota hai. Bolte waqt function ko event se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Handler type ko ignore karke hamesha pay kar deta hai. Wahi function reuse ho sakti hai, aur non-click bhi paisa hila dega. Jab tak event.type click na ho, jaldi return karo. Jo Paytm control click aur keyboard ke beech function share kare use phir bhi us type ko check karna chahiye jise woh handle karta hai. Main action se pehle event type narrow karta hoon. Click handler click handle karta hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Click handler sirf click type ko aage badhne deta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PayClick.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onClick(event) {
  if (!event || event.type !== "click") return "rejected";
  return "narrowed:click:" + event.id;
}
console.log(onClick({ type: "click", id: "pay" }));
console.log(onClick({ type: "submit", id: "pay" }));
```

**Expected output**

```output
narrowed:click:pay
rejected
```

### 1.2 Function pass karo

:::steps
title: Function pass karo
subtitle: Jaise Paytm aur Function pass karo
nodes: Pass | Call | Arrow
captions: pay | now | later
pill: ok | focus
step: 1. Pass | onClick={pay} function deta hai. | focus: 0
step: 2. Call | onClick={pay()} abhi chalta hai. | focus: 1
step: 3. Arrow | () => pay(50) baad ke click ke liye hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Pass, do not call hai. Attribute ko function value chahiye. Attribute mein function call karna use render ke dauran chala deta hai. Paytm amount button onClick={() => pay(50)} hona chahiye jab 50 include karni ho, onClick={pay(50)} nahi. Agar payment page dikhte hi chale, onClick expression mein parentheses dhoondo. Yahi braces ka rule JSX expressions wala hai. Expression ka result pass hota hai, aur woh result function hona chahiye. Bolte waqt function value ko call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. List ke andar onClick={pay(id)} likh diya jaata hai, isliye har row render pe pay kar deti hai. Har row call ko tab evaluate karti hai jab React description bana rahi hoti hai. onClick={() => pay(id)} likho taaki id capture ho aur call wait kare. Paytm ki bills ki list us bill ko charge kare jispe aap click karo, screen ke har bill ko nahi. Jab handler ko id chahiye main () => pay(id) pass karta hoon. Main onClick={pay(id)} kabhi nahi likhta.

## 2. Submit

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Submit
subtitle: Jaise Paytm form reload ko preventDefault kaise rokta hai dikhaye
nodes: Submit | Prevent | Amount
captions: type | flag | 50
pill: ok | focus
step: 1. Submit | Type submit honi chahiye. | focus: 0
step: 2. Prevent | preventDefault flag true karta hai. | focus: 1
step: 3. Amount | Amount 50 print hota hai. | focus: 2
:::

### 2.1 Default action

:::steps
title: Default action
subtitle: Jaise Paytm aur Default action
nodes: Submit | Prevent | Amount
captions: type | flag | 50
pill: ok | focus
step: 1. Submit | Type submit honi chahiye. | focus: 0
step: 2. Prevent | preventDefault flag true karta hai. | focus: 1
step: 3. Amount | Amount 50 print hota hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki preventDefault kya hai. preventDefault us event ki browser wali built-in action rokta hai. Submit pe built-in action poora page navigation hai. Paytm sample narrowed:submit:50 aur prevented:true print karta hai, phir click ke liye rejected. Agar pay ke baad page white flash kare, to default submit ab bhi chala. Submit event pe preventDefault call karo, phir apna payment state update chalao. Bolte waqt browser default ko aapka handler se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. preventDefault click pe call ho jaata hai aur team samajhti hai ki page ka har link ruk gaya. Yeh sirf us event ka default cancel karta hai jo aapko mila. Use us form ke submit event pe use karo jise aap handle karte ho. Paytm form apna submit prevent kare. Paas ka help link phir bhi navigate kar sakta hai. preventDefault is event ki default action rokta hai, jaise form reload.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Submit pe preventDefault form ko browser reload se rokta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PaySubmit.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onSubmit(event) {
  if (!event || event.type !== "submit") return "rejected";
  if (typeof event.preventDefault === "function") event.preventDefault();
  return "narrowed:submit:" + event.amount;
}
let prevented = false;
const event = {
  type: "submit",
  amount: 50,
  preventDefault() { prevented = true; },
};
console.log(onSubmit(event));
console.log(prevented ? "prevented:true" : "prevented:false");
console.log(onSubmit({ type: "click", amount: 50, preventDefault() {} }));
```

**Expected output**

```output
narrowed:submit:50
prevented:true
rejected
```

### 2.2 Amount turant lo

:::steps
title: Amount turant lo
subtitle: Jaise Paytm aur Amount turant lo
nodes: Read | Local | Later
captions: now | keep | use
pill: ok | focus
step: 1. Read | Amount event se abhi padho. | focus: 0
step: 2. Local | Use local variable mein rakho. | focus: 1
step: 3. Later | Baad ki async call local use kare. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Read now hai. Jo fields chahiye unhe event se turant padho, aur kisi bhi await se pehle locals mein rakho. Paytm handler amount 50 ko local mein copy kar sakta hai, phir request ka await kare, aur amount phir bhi jaane. Purane React events pool karke clear kar deta tha. Pehle copy karna ab bhi saaf aadat hai. Sample event.amount tab padhta hai jab type submit pe narrow ho chuka ho. Bolte waqt local copy ko baad ka event se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Handler pehle await karta hai aur phir event.amount padhta hai. Event object action ka snapshot hai. Read ko late karna flow ko trust karna mushkil banata hai. Top pe const amount = event.amount, phir await. Paytm pay call wahi amount bheje jo user ne submit kiya, slow network hop ke baad padi field nahi. Main await se pehle event fields copy karta hoon. Type pehle hi narrow ho chuka hota hai.

## 3. State se jod

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: State se jod
subtitle: Jaise Paytm click setter ko kaise bulata hai dikhaye
nodes: Click | Set | Show
captions: user | next | next render
pill: ok | focus
step: 1. Click | User button dabata hai. | focus: 0
step: 2. Set | Handler setter call karta hai. | focus: 1
step: 3. Show | Agli render naya amount dikhati hai. | focus: 2
:::

### 3.1 Setter handler mein

:::steps
title: Setter handler mein
subtitle: Jaise Paytm aur Setter handler mein
nodes: Click | Set | Show
captions: user | next | next render
pill: ok | focus
step: 1. Click | User button dabata hai. | focus: 0
step: 2. Set | Handler setter call karta hai. | focus: 1
step: 3. Show | Agli render naya amount dikhati hai. | focus: 2
:::

Handler updates state woh idea hai jiska naam pehle lena chahiye. Handler setter call karta hai. React value rakhti hai aur dubara render karti hai taaki description use dikhaye. Paytm amount jo 50 se 60 jaye woh onClick mein karta hai, component body mein nahi. Agar number bina click ke badle, render ke dauran setState dhoondo. Jab agla amount pichhle amount pe depend kare, function form use karo. Bolte waqt click ko agli render se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Handler amount ko query selector se DOM mein likh deta hai. React agli render pe us node ko overwrite kar degi us state se jo kabhi badli nahi. Handler mein setAmount karo, aur amount state se render karo. Paytm label JSX mein state value padhe, woh node nahi jise handler ne haath se edit kiya. Handlers setters call karte hain. Agli render value dikhati hai. Main DOM haath se edit nahi karta.

### 3.2 Bubble

:::steps
title: Bubble
subtitle: Jaise Paytm aur Bubble
nodes: Child | Parent | Stop
captions: button | row | when
pill: ok | focus
step: 1. Child | Button pehle apna handler chalata hai. | focus: 0
step: 2. Parent | Event parent tak ja sakta hai. | focus: 1
step: 3. Stop | stopPropagation tab jab parent ko nahi sunna. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Bubbling hai. Child pe click parent handlers bhi sun sakte hain, kyunki event tree ke upar jaata hai. Paytm row jo details khole aur uske andar pay button, dono wahi click sun sakte hain jab tak aap use na roko. Agar pay click row ko bhi navigate kar de, to event bubble hua. stopPropagation travel rokta hai. preventDefault browser action rokta hai. Yeh alag hain. Bolte waqt stopPropagation ko preventDefault se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har button stopPropagation call karta hai, isliye document-level shortcut click kabhi nahi dekhta. Aadat se bubble rokna un parents se clicks chhupa deta hai jinhe unki zaroorat thi. Propagation tabhi roko jab parent handler galat kaam karega. Clickable row ke andar Paytm pay button ko bubble rokna chahiye taaki row bhi na khule. Main propagation tabhi rokta hoon jab parent ko wahi click handle nahi karna chahiye.

## 4. Kaise bolen

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Kaise bolen
subtitle: Jaise Paytm handler aur effect ko alag sentence mein kaise bolein dikhaye
nodes: User | Pass | Effect
captions: click | function | other
pill: ok | focus
step: 1. User | Pehle user ka action bolo. | focus: 0
step: 2. Pass | Phir function pass karna bolo. | focus: 1
step: 3. Effect | Effect ko alag sentence do. | focus: 2
:::

### 4.1 Do sentences

:::steps
title: Do sentences
subtitle: Jaise Paytm aur Do sentences
nodes: User | Pass | Effect
captions: click | function | other
pill: ok | focus
step: 1. User | Pehle user ka action bolo. | focus: 0
step: 2. Pass | Phir function pass karna bolo. | focus: 1
step: 3. Effect | Effect ko alag sentence do. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence: handler isliye chalta hai kyunki user ne action kiya, aur main function pass karta hoon use call karne ki jagah. Doosri sentence: effect paint ke baad sync karta hai. Paytm pay pehli sentence hai. Balance subscription doosri hai. Agar aapka jawab sirf useEffect kahe, to aapne button describe nahi kiya. Samples narrowed type aur preventDefault dikhate hain. Woh socket nahi kholte. Bolte waqt handler ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Interview answer payment ko useEffect mein rakh deta hai taaki woh ek baar chale. Mount pe ek baar chalna phir bhi click nahi hai. User ne pay nahi dabaya. Kaho button ka onClick pay call karta hai, form pe preventDefault ke baad. Jo Paytm checkout mount pe pay kare woh user ko dara dega jisne sirf page khola. Pay click handler mein hai. Effect sync ke liye hai, payment ke liye nahi.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Paytm aur Model
nodes: Object | React | Comment
captions: event | wrapper | model
pill: ok | focus
step: 1. Object | Event ek plain object hai. | focus: 0
step: 2. React | Asli React wrapper deti hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in ek function hai jo event.type narrow karti hai aur preventDefault call karti hai. Yeh browser nahi hai. PayClick.js aur PaySubmit.js woh branches print karte hain jo Paytm handler lega. CI mein koi asli click nahi hai. Object hi event hai. App mein JSX attribute usi function ko button se jodta hai. Bolte waqt model ko button se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample object asli onClick mein copy kar diya jaata hai aur React ke event ki jagah expect kiya jaata hai. React apna event pass karegi. Aapka handler jo bhi mile uspe type aur preventDefault padhe. Branches yahan seekho, aur app mein us event argument ko padho jo React de. Paytm onClick={(event) => ...} React ka event use karta hai, sample literal nahi. File branches ko model karti hai. App React ka event leti hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I pass a function to onClick. I do not call it there. | Parentheses render ke dauran call kar dete hain.
line: I narrow the event type before I act. | Submit click handler ka kaam nahi hota.
line: preventDefault stops the form from reloading. | Yeh sirf is event ka default rokta hai.
line: I copy event fields before I await. | Amount local variable mein rehna chahiye.
line: A click is a handler. A socket is an effect. | Page khulte hi pay nahi hona chahiye.
line: I update state in the handler and let the next render show it. | DOM ko haath se mat likho, yeh React se ladta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Click.** onClick woh idea hai jiska naam pehle lena chahiye. onClick ek function leta hai. React us function ko event ke saath tab call karti hai jab user click kare. Paytm sample click ke liye narrowed:click:pay print karta hai aur submit ke liye rejected. id pe bharosa karne se pehle event.type pe narrow karo. Alag type is button ka action nahi hai. Model plain object hai. Asli React synthetic event pass karti hai jisme aisa hi type field hota hai. Bolte waqt function ko event se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Submit.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki preventDefault kya hai. preventDefault us event ki browser wali built-in action rokta hai. Submit pe built-in action poora page navigation hai. Paytm sample narrowed:submit:50 aur prevented:true print karta hai, phir click ke liye rejected. Agar pay ke baad page white flash kare, to default submit ab bhi chala. Submit event pe preventDefault call karo, phir apna payment state update chalao. Bolte waqt browser default ko aapka handler se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. State se jod.** Handler updates state woh idea hai jiska naam pehle lena chahiye. Handler setter call karta hai. React value rakhti hai aur dubara render karti hai taaki description use dikhaye. Paytm amount jo 50 se 60 jaye woh onClick mein karta hai, component body mein nahi. Agar number bina click ke badle, render ke dauran setState dhoondo. Jab agla amount pichhle amount pe depend kare, function form use karo. Bolte waqt click ko agli render se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolen.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence: handler isliye chalta hai kyunki user ne action kiya, aur main function pass karta hoon use call karne ki jagah. Doosri sentence: effect paint ke baad sync karta hai. Paytm pay pehli sentence hai. Balance subscription doosri hai. Agar aapka jawab sirf useEffect kahe, to aapne button describe nahi kiya. Samples narrowed type aur preventDefault dikhate hain. Woh socket nahi kholte. Bolte waqt handler ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Event handler kya hai?

:::answer
**Jawab:** Event handler woh function hai jo user ke action pe chalti hai, jaise Paytm pay button ka click.

1. Click type narrowed:click:pay print karta hai.
2. Submit type rejected hota hai.
3. Handler render ke dauran nahi, action pe chalta hai.

**Edges:** Handler ko render body mein call kar dena turant chala deta hai.
:::

2. preventDefault kyun chahiye?

:::answer
**Jawab:** Browser form submit pe page reload karta hai, preventDefault us default ko rokta hai.

1. Submit event narrowed:submit:50 deta hai.
2. Flag prevented:true hota hai.
3. Click type is handler se rejected hota hai.

**Edges:** preventDefault click ke navigation ko hamesha nahi rokta, sirf us event ka default.
:::

3. Synthetic event kya idea hai?

:::answer
**Jawab:** React ek wrapper event deti hai jisme type aur preventDefault hote hain, taaki browsers ek jaise lagen.

1. type field branch chunti hai.
2. preventDefault function ho sakti hai.
3. Model plain object use karta hai.

**Edges:** Event ko async callback mein baad mein padhna purane React mein khali ho sakta tha.
:::

4. onClick={pay()} galat kyun hai?

:::answer
**Jawab:** onClick={pay()} render ke dauran pay chala deta hai. onClick={pay} function baad ke click ke liye deta hai.

1. Braces expression turant evaluate hoti hai.
2. pay() ek call hai.
3. pay ya () => pay(50) ek function hai.

**Edges:** Arrow ke bina argument pass karna bhi turant call ho sakta hai.
:::

5. Event aur effect ka farak kya hai?

:::answer
**Jawab:** Click user ki wajah se hota hai. Effect paint ke baad sync ke liye hota hai, user ke faisle ke liye nahi.

1. Pay button handler hai.
2. Socket effect hai.
3. Handler se payment state set kar sakte ho.

**Edges:** Effect se pay karna page khulte hi paisa bhej sakta hai.
:::

6. Handler state ko kaise badalta hai?

:::answer
**Jawab:** Handler setter call karta hai, React naya value yaad rakhti hai aur component dubara render hota hai.

1. Setter render body mein nahi, handler mein hota hai.
2. Plus ke liye function form use kar sakte ho.
3. Description agle render pe naya amount dikhati hai.

**Edges:** Handler ke andar DOM ko seedha likhna React se ladta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek onClick likho jo type click aur id pay ko narrowed print kare, aur submit ko reject kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Paytm ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
onClick component ke andar kya karta hai?
---
Seedha jawab yeh hai. Event handler woh function hai jo user ke action pe chalti hai, jaise Paytm pay button ka click. Click type narrowed:click:pay print karta hai. Paytm jaisa chhota scene yeh point pakad leta hai. Submit type rejected hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Handler ko render body mein call kar dena turant chala deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Handler render ke dauran nahi, action pe chalta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button likho, onClick ko function do, use call mat karo.
:::

:::qa
Form submit page ko reload kyun kar deta hai?
---
Seedha jawab yeh hai. Browser form submit pe page reload karta hai, preventDefault us default ko rokta hai. Submit event narrowed:submit:50 deta hai. Paytm jaisa chhota scene yeh point pakad leta hai. Flag prevented:true hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. preventDefault click ke navigation ko hamesha nahi rokta, sirf us event ka default. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Click type is handler se rejected hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab form React se handle karo, submit pe preventDefault call karo.
:::

:::qa
React event browser event se kaise judta hai?
---
Seedha jawab yeh hai. React ek wrapper event deti hai jisme type aur preventDefault hote hain, taaki browsers ek jaise lagen. type field branch chunti hai. Paytm jaisa chhota scene yeh point pakad leta hai. preventDefault function ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Event ko async callback mein baad mein padhna purane React mein khali ho sakta tha. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model plain object use karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab amount chahiye, use event se turant local variable mein rakho.
:::

:::qa
Function pass karna aur function call karna mein farak kya hai?
---
Seedha jawab yeh hai. onClick={pay()} render ke dauran pay chala deta hai. onClick={pay} function baad ke click ke liye deta hai. Braces expression turant evaluate hoti hai. Paytm jaisa chhota scene yeh point pakad leta hai. pay() ek call hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Arrow ke bina argument pass karna bhi turant call ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. pay ya () => pay(50) ek function hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id deni ho, () => pay(id) likho.
:::

:::qa
Pay click ko useEffect mein kyun nahi rakhte?
---
Seedha jawab yeh hai. Click user ki wajah se hota hai. Effect paint ke baad sync ke liye hota hai, user ke faisle ke liye nahi. Pay button handler hai. Paytm jaisa chhota scene yeh point pakad leta hai. Socket effect hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Effect se pay karna page khulte hi paisa bhej sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Handler se payment state set kar sakte ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user ne button dabaya, handler likho.
:::

:::qa
Click ke andar setState kya karta hai?
---
Seedha jawab yeh hai. Handler setter call karta hai, React naya value yaad rakhti hai aur component dubara render hota hai. Setter render body mein nahi, handler mein hota hai. Paytm jaisa chhota scene yeh point pakad leta hai. Plus ke liye function form use kar sakte ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Handler ke andar DOM ko seedha likhna React se ladta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Description agle render pe naya amount dikhati hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab amount badle, setter call karo aur JSX ko naya value dikhane do.
:::

