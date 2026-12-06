---
title: "Lifting state"
slug: lifting-state
section: react
code: js
description: "Shared value parent ke state mein rehti hai. Child value aur setter props se leta hai. Jo calculate ho sake use dobara state mat banao."
tags: [react, lifting-state, props, shared]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Lifting state hai. Lifting state ka matlab useState ko us sabse nazdeek parent mein le jana hai jise value ek se zyada child ke saath share karni ho. Uber pickup parent mein Home se Airport hota hai, aur child label wahi padhta hai jo parent pakde. Agar ek edit ke baad do components alag pickup dikhayein, to har ek ne apni state rakhi thi. Child memory ka maalik nahi hai. Woh value aur setter props se leta hai. Yeh file us ownership ka concept-model hai. Bolte waqt parent ko child se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har widget pickup ko apne useState mein copy kar leta hai, isliye map aur form alag ho jaate hain. Do state do memories hain. Ek mein edit doosri ko nahi likhta. Ek pickup parent mein rakho aur neeche pass karo. Uber ka sample galat hota agar Home aur Airport alag functions mein rehte bina shared variable ke. Main state us parent mein lift karta hoon jo use share kare. Children value aur setter lete hain.

## 1. Parent yaad rakhe

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Parent yaad rakhe
subtitle: Jaise Uber pickup ek jagah kaise rehta hai dikhaye
nodes: Home | Set | Read
captions: start | Airport | child
pill: ok | focus
step: 1. Home | Shuruaat Home hai. | focus: 0
step: 2. Set | Setter Airport likhta hai. | focus: 1
step: 3. Read | Child wahi string padhta hai. | focus: 2
:::

### 1.1 Ek variable

:::steps
title: Ek variable
subtitle: Jaise Uber aur Ek variable
nodes: Home | Set | Read
captions: start | Airport | child
pill: ok | focus
step: 1. Home | Shuruaat Home hai. | focus: 0
step: 2. Set | Setter Airport likhta hai. | focus: 1
step: 3. Read | Child wahi string padhta hai. | focus: 2
:::

Single source woh idea hai jiska naam pehle lena chahiye. Parent ka ek variable source of truth hai. Children use padhte hain. Woh doosri copy nahi rakhte. Uber pickup:Home aur phir pickup:Airport usi function ke variable se print karta hai. Agar child mein pickup ka useState mile, to woh lifted nahi hai. Asli React setState ke baad parent ko dubara render karti hai taaki har child naya prop dekhe. Bolte waqt ek variable ko do copies se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Child mount pe props.pickup ko state mein rakh leta hai aur baad ke props ignore karta hai. Woh copy sirf initial value hai. Parent ka baad ka Airport kabhi nahi pahunchta. props.pickup seedha render karo. Jo Uber pin form ke Airport chunne ke baad bhi Home pe rahe usne prop ek baar copy kiya. Main lifted value props se render karta hoon. Use child state mein copy nahi karta.

Yeh file ek concept model hai, asli React ya Next runtime nahi. State parent mein hai, child sirf current pickup padhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js LiftPickup.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function screen() {
  let pickup = "Home";
  function setPickup(next) { pickup = next; }
  function label() { return "pickup:" + pickup; }
  const before = label();
  setPickup("Airport");
  const after = label();
  return [before, after];
}
const lines = screen();
console.log(lines[0]);
console.log(lines[1]);
```

**Expected output**

```output
pickup:Home
pickup:Airport
```

### 1.2 Setter prop

:::steps
title: Setter prop
subtitle: Jaise Uber aur Setter prop
nodes: Parent | Prop | Child
captions: owns | down | calls
pill: ok | focus
step: 1. Parent | Parent function setter banata hai. | focus: 0
step: 2. Prop | Setter prop bankar neeche jaata hai. | focus: 1
step: 3. Child | Child use call karta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Pass the setter hai. Parent setPickup neeche bhejta hai. Child use agli jagah ke saath call karta hai. Parent variable rakhta hai. Uber text field rider ke type karne pe prop call kar sakta hai, aur map wahi pickup padhe. Child ko doosra setter nahi banana chahiye jo alag variable likhe. Yeh phir bhi props hain. Lifting props ki jagah nahi leta. Yeh chunta hai ki state ka maalik kaun hai. Bolte waqt ownership ko prop se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Child setter leta hai aur local setState bhi call karta hai, isliye sirf child update hota hai. Local update sibling tak nahi pahunchta. Shared field ke liye sirf props wala setter call karo. Jo Uber form khud update ho aur map na ho usne local setter use kiya. Shared field ke liye main parent ka setter call karta hoon, local nahi.

## 2. Do readers

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Do readers
subtitle: Jaise Uber ek naam do jagah kaise dikhta hai dikhaye
nodes: Set | From | Note
captions: Asha | same | same
pill: ok | focus
step: 1. Set | setText Asha likhta hai. | focus: 0
step: 2. From | from field Asha dikhata hai. | focus: 1
step: 3. Note | note field bhi Asha dikhata hai. | focus: 2
:::

### 2.1 Same text

:::steps
title: Same text
subtitle: Jaise Uber aur Same text
nodes: Set | From | Note
captions: Asha | same | same
pill: ok | focus
step: 1. Set | setText Asha likhta hai. | focus: 0
step: 2. From | from field Asha dikhata hai. | focus: 1
step: 3. Note | note field bhi Asha dikhata hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two readers kya hai. Jo do fields milni chahiye woh ek variable padhein. Setter us variable ko ek baar badalta hai. Uber from:Asha, note:Asha print karta hai, phir ek setText ke baad from:Ravi. Agar note Asha rehta aur from Ravi ban jata, to woh share nahi kar rahe the. Sirf tab share karo jab product kahe ki woh ek hi fact hain. Bolte waqt ek fact ko do labels se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Rider name aur promo code ek state share karte hain kyunki dono strings hain. Same type same fact nahi hai. Naam edit karna code mita dega. Value tabhi lift karo jab do jagah wahi fact dikhana ho. Uber ko promo pickup variable mein nahi rakhna chahiye. Main state tab share karta hoon jab ek fact do jagah ho, jab do strings ittefaq se hon tab nahi.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Ek state do fields ko same text deti hai, setter dono ko badalta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ShareText.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let text = "";
function setText(next) { text = next; }
function field(label) { return label + ":" + text; }
setText("Asha");
console.log(field("from"));
console.log(field("note"));
setText("Ravi");
console.log(field("from"));
```

**Expected output**

```output
from:Asha
note:Asha
from:Ravi
```

### 2.2 Derived text

:::steps
title: Derived text
subtitle: Jaise Uber aur Derived text
nodes: Source | Label | No copy
captions: pickup | compute | state
pill: ok | focus
step: 1. Source | Pickup hi source hai. | focus: 0
step: 2. Label | Label render mein banta hai. | focus: 1
step: 3. No copy | Label ki alag state nahi hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Derive it hai. Agar label sirf Pickup: plus jagah hai, use render karte waqt nikalo. Store mat karo. Uber ka label function pickup: plus variable return karta hai. Doosra useState nahi hai. Jo stored label setPickup Airport ke baad bhi Home kahe woh stale copy hai. Render ke dauran derive karo jab tak calculation itni mehngi na ho ki memoize karni pade, jo baad ki baat hai. Bolte waqt source ko derived label se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Effect har change ke baad pickup ko label state mein copy karta hai. Woh effect ek sync bug hai jo ek update miss karne ka wait kar raha hai. Effect aur extra state hata do. Label compute karo. Jo Uber subtitle pin se ek jagah peeche ho woh stored state thi. Main derived text render ke dauran compute karta hoon. Use effect se sync nahi karta.

## 3. Kitna upar

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kitna upar
subtitle: Jaise Uber state ko sirf jitna zaroori ho utna upar le jayein dikhaye
nodes: Need | Parent | Stop
captions: share | near | there
pill: ok | focus
step: 1. Need | Pehle dekho kaun share karta hai. | focus: 0
step: 2. Parent | Unka sabse nazdeek parent chuno. | focus: 1
step: 3. Stop | Usse upar mat le jao. | focus: 2
:::

### 3.1 Nazdeek parent

:::steps
title: Nazdeek parent
subtitle: Jaise Uber aur Nazdeek parent
nodes: Need | Parent | Stop
captions: share | near | there
pill: ok | focus
step: 1. Need | Pehle dekho kaun share karta hai. | focus: 0
step: 2. Parent | Unka sabse nazdeek parent chuno. | focus: 1
step: 3. Stop | Usse upar mat le jao. | focus: 2
:::

Closest parent woh idea hai jiska naam pehle lena chahiye. Sirf un children ke sabse nazdeek parent tak lift karo jinhe value chahiye. Usse upar har update ko chauda kar deta hai. Uber pickup ko trip screen mein rakh sakta hai, poori app mein nahi, agar sirf map aur form ko chahiye. Agar settings page pickup badalne pe re-render ho, to state bahut upar chali gayi. Ek ya do level ke props normal hain. Context us value ke liye hai jise kai door ki branches padhein. Bolte waqt nazdeek parent ko app root se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Pehle din har state root component mein rakh di jaati hai. Root phir ek form ke keystroke pe poora tree render karta hai. Local shuru karo. Jab doosra component value chahe tab lift karo. Uber promo field apne form ke andar reh sakta hai jab tak receipt ko use dikhana na pade. Main sabse nazdeek parent tak lift karta hoon, aur tabhi jab doosra child value chahe.

### 3.2 Drilling

:::steps
title: Drilling
subtitle: Jaise Uber aur Drilling
nodes: Pass | Two | Many
captions: through | ok | context
pill: ok | focus
step: 1. Pass | Beech ka component prop aage deta hai. | focus: 0
step: 2. Two | Do level theek hain. | focus: 1
step: 3. Many | Bahut level context sochne ki jagah hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Prop drilling hai. Prop drilling prop ko un components se guzarna hai jo use use nahi karte, sirf taaki gehra child kar sake. Uber setPickup ko layout se guzar sakta hai jo sirf form rakhe. Woh ek extra hop phir bhi theek hai. Hops gino. Thode props us context se saaf hain jise koi trace na kar sake. Context chapter agla tool hai jab kai branches same user ya theme padhein. Bolte waqt thode props ko context se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Do siblings ke ek pickup ke liye context laga diya jaata hai. Context data flow chhupa deta hai. Parent dono children ko pehle se dekh sakta hai. Us parent tak lift karo aur props pass karo. Uber trip screen ko app-wide pickup context nahi chahiye. Chhote hop ke liye main props pass karta hoon. Context tab leta hoon jab kai door ke readers ko same value chahiye.

## 4. Kaise bolein

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Uber lift ko ek example se kaise samjhayein dikhaye
nodes: Own | Pass | One
captions: parent | props | truth
pill: ok | focus
step: 1. Own | Parent state ka maalik hai. | focus: 0
step: 2. Pass | Value aur setter props hain. | focus: 1
step: 3. One | Ek hi source of truth hai. | focus: 2
:::

### 4.1 Home se Airport

:::steps
title: Home se Airport
subtitle: Jaise Uber aur Home se Airport
nodes: Own | Pass | One
captions: parent | props | truth
pill: ok | focus
step: 1. Own | Parent state ka maalik hai. | focus: 0
step: 2. Pass | Value aur setter props hain. | focus: 1
step: 3. One | Ek hi source of truth hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The example kya hai. Kaho: pickup parent mein rehta hai, form setPickup call karta hai, aur map pickup padhta hai. Ek variable, do views. Uber ke prints Home phir Airport wahi kahani hain. Jod do ki derived label compute hota hai, store nahi. Agar woh poochein kitna upar, kaho sabse nazdeek parent. Bolte waqt ek variable ko do views se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai hum kisi bhi do components ke liye Redux use karte hain. Do children ke liye parent kaafi hai. Library optional hai. Pehle lift dikhao. Uber interview ka jawab Home aur Airport se ho sakta hai, bina library ke naam ke. Do children ek parent variable share karte hain. Main value aur setter neeche bhejta hoon.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Uber aur Model
nodes: Variable | React | Comment
captions: let | state | model
pill: ok | focus
step: 1. Variable | Model ek let variable hai. | focus: 0
step: 2. React | Asli React useState hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in outer function mein variable use karta hai. React parent component mein useState use karti hai. Ownership ki kahani milti hai. LiftPickup.js aur ShareText.js Uber models hain. Asli app mein let ko module scope mein copy mat karo. Woh har trip pe ek hi pickup share kar dega. Har parent instance ki apni state honi chahiye, jo asli useState karta hai. Bolte waqt model ko useState se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample variable ko company ka global store bata diya jaata hai. Yeh ek function ke andar ki lesson variable hai. Use parent ki state kaho. Yahan Uber do views ke beech shared pickup ki picture hai. Variable parent state ki jagah hai. Woh global store nahi hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I lift state to the parent that shares it with both children. | Map aur form ek pickup padhte hain.
line: The child calls the setter it received as a prop. | Child apni copy nahi rakhta.
line: I compute a label from pickup instead of storing it. | Doosri state sync tod sakti hai.
line: I lift only as far as the closest parent. | Root pe rakhna har keystroke pe bada render kar sakta hai.
line: A short prop hop is fine. Context is for many distant readers. | Do siblings ke liye context zaroori nahi hota.
line: Two strings are not one fact just because both are text. | Naam aur promo alag rehne chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Parent yaad rakhe.** Single source woh idea hai jiska naam pehle lena chahiye. Parent ka ek variable source of truth hai. Children use padhte hain. Woh doosri copy nahi rakhte. Uber pickup:Home aur phir pickup:Airport usi function ke variable se print karta hai. Agar child mein pickup ka useState mile, to woh lifted nahi hai. Asli React setState ke baad parent ko dubara render karti hai taaki har child naya prop dekhe. Bolte waqt ek variable ko do copies se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Do readers.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two readers kya hai. Jo do fields milni chahiye woh ek variable padhein. Setter us variable ko ek baar badalta hai. Uber from:Asha, note:Asha print karta hai, phir ek setText ke baad from:Ravi. Agar note Asha rehta aur from Ravi ban jata, to woh share nahi kar rahe the. Sirf tab share karo jab product kahe ki woh ek hi fact hain. Bolte waqt ek fact ko do labels se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kitna upar.** Closest parent woh idea hai jiska naam pehle lena chahiye. Sirf un children ke sabse nazdeek parent tak lift karo jinhe value chahiye. Usse upar har update ko chauda kar deta hai. Uber pickup ko trip screen mein rakh sakta hai, poori app mein nahi, agar sirf map aur form ko chahiye. Agar settings page pickup badalne pe re-render ho, to state bahut upar chali gayi. Ek ya do level ke props normal hain. Context us value ke liye hai jise kai door ki branches padhein. Bolte waqt nazdeek parent ko app root se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The example kya hai. Kaho: pickup parent mein rehta hai, form setPickup call karta hai, aur map pickup padhta hai. Ek variable, do views. Uber ke prints Home phir Airport wahi kahani hain. Jod do ki derived label compute hota hai, store nahi. Agar woh poochein kitna upar, kaho sabse nazdeek parent. Bolte waqt ek variable ko do views se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. State lift karna kya hai?

:::answer
**Jawab:** Lift karna matlab state us parent mein rakho jo dono children ko woh value dena chahta hai.

1. Pehle pickup Home hai.
2. Setter Airport kar deta hai.
3. Child naya label padhta hai.

**Edges:** Har child apni copy rakhe to woh sync nahi rehte.
:::

2. Child state kaise badalta hai?

:::answer
**Jawab:** Parent setter ko prop banata hai, child use call karta hai, state parent ke paas rehti hai.

1. Child pickup variable khud nahi rakhta.
2. setPickup parent ka function hai.
3. Dono prints ek hi variable se aati hain.

**Edges:** Child ko poora setState object mat do agar use sirf ek field badalni hai.
:::

3. Do fields ek text kaise share karti hain?

:::answer
**Jawab:** Jab dono ko hamesha same text chahiye, ek state kaafi hai aur setter dono ko update karta hai.

1. from:Asha aur note:Asha ek saath hain.
2. setText Ravi dono ko badalta hai.
3. Alag state tab rakho jab woh alag hon.

**Edges:** Ek setter se do unrelated cheezein jodna galat lift hai.
:::

4. Prop drilling kya hai?

:::answer
**Jawab:** Prop drilling ka matlab hai beech ke components woh props aage bhejein jinhe sirf gehra child use karta hai.

1. Parent state rakhta hai.
2. Beech wala component use nahi padhta.
3. Leaf setter call karta hai.

**Edges:** Bahut gehra drilling context ka signal ho sakta hai.
:::

5. Local state kab rakhein?

:::answer
**Jawab:** Jo value kisi aur ko nahi chahiye use local rakho, lift sirf shared value ke liye hai.

1. Ek dropdown ka khula hona local ho sakta hai.
2. Pickup do widgets mein shared hai.
3. Extra lift parent ko bhari banata hai.

**Edges:** Sab state parent mein rakhna har keystroke pe bada tree render kar sakta hai.
:::

6. Derived value state kyun nahi?

:::answer
**Jawab:** Jo value pickup se calculate ho sake use render mein nikalo, doosri state sync tod sakti hai.

1. Label pickup string se banta hai.
2. Alag label state purani jagah dikha sakti hai.
3. Ek source of truth rakho.

**Edges:** Do setters ek fact ke liye bug ka common roop hain.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek parent variable Home se Airport karo aur dono prints dikhao, phir ek text do labels ko do. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Uber ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
State ko parent mein kyun le jaate hain?
---
Seedha jawab yeh hai. Lift karna matlab state us parent mein rakho jo dono children ko woh value dena chahta hai. Pehle pickup Home hai. Uber jaisa chhota scene yeh point pakad leta hai. Setter Airport kar deta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har child apni copy rakhe to woh sync nahi rehte. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Child naya label padhta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do widgets ek pickup dikhayein, state parent mein rakho.
:::

:::qa
Setter prop kyun bhejte hain?
---
Seedha jawab yeh hai. Parent setter ko prop banata hai, child use call karta hai, state parent ke paas rehti hai. Child pickup variable khud nahi rakhta. Uber jaisa chhota scene yeh point pakad leta hai. setPickup parent ka function hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Child ko poora setState object mat do agar use sirf ek field badalni hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono prints ek hi variable se aati hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab child type kare, parent ka setter call karo.
:::

:::qa
from aur note alag state kyun nahi?
---
Seedha jawab yeh hai. Jab dono ko hamesha same text chahiye, ek state kaafi hai aur setter dono ko update karta hai. from:Asha aur note:Asha ek saath hain. Uber jaisa chhota scene yeh point pakad leta hai. setText Ravi dono ko badalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek setter se do unrelated cheezein jodna galat lift hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Alag state tab rakho jab woh alag hon. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab values sacch mein ek hon, ek state rakho.
:::

:::qa
Beech ke components setter ko aage kyun bhejte hain?
---
Seedha jawab yeh hai. Prop drilling ka matlab hai beech ke components woh props aage bhejein jinhe sirf gehra child use karta hai. Parent state rakhta hai. Uber jaisa chhota scene yeh point pakad leta hai. Beech wala component use nahi padhta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut gehra drilling context ka signal ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Leaf setter call karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf do level hon, props theek hain.
:::

:::qa
Har input ko parent mein kyun nahi uthate?
---
Seedha jawab yeh hai. Jo value kisi aur ko nahi chahiye use local rakho, lift sirf shared value ke liye hai. Ek dropdown ka khula hona local ho sakta hai. Uber jaisa chhota scene yeh point pakad leta hai. Pickup do widgets mein shared hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sab state parent mein rakhna har keystroke pe bada tree render kar sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Extra lift parent ko bhari banata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf yeh component padhe, useState yahin rakho.
:::

:::qa
Full address ko alag state mein kyun na rakhein?
---
Seedha jawab yeh hai. Jo value pickup se calculate ho sake use render mein nikalo, doosri state sync tod sakti hai. Label pickup string se banta hai. Uber jaisa chhota scene yeh point pakad leta hai. Alag label state purani jagah dikha sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do setters ek fact ke liye bug ka common roop hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Ek source of truth rakho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab text sirf pickup ka view ho, use compute karo.
:::

