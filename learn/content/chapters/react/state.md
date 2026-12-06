---
title: State
slug: state
section: react
code: js
description: "Hook use se shuru hone wala function hai. useState value aur setter deta hai. React setter ke baad render dobara chalati hai. Order of hooks top level pe rehta hai."
tags: [react, state, useState, hook]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A hook hai. Hook ek function hai jiska naam use se shuru hota hai. Woh component ko value yaad rakhne ya render ke bahar se judne deta hai, aur React in calls ke order pe bharosa karti hai. Zomato quantity control useState hook use karti hai taaki count ek render se agle tak zinda rahe. Sample 1, phir 2, phir 3 print karta hai. Getter aur setter ka yahi pair useState ka teaching model hai. Hooks ko component ke top level pe call karo, if ke andar nahi. Effects wala chapter poore rules chalata hai, kyunki order hi memory hai. Bolte waqt hook ko ordinary helper se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. useState ko aise variable ki tarah bataya jaata hai jise aap qty = 2 assign karo, aur screen ke update ki ummeed ho. Local assignment function return hote hi gayab ho jaati hai. Setter hi React se yaad rakhne aur dubara render karne ko kehta hai. Setter call karo. State variable ko assign mat karo. Zomato plus button ko setQty call karna chahiye. Sirf qty = qty + 1 agli render pe kuch nahi badalta. Hook ka naam use se shuru hota hai. useState value yaad rakhta hai, aur main use setter se badalta hoon.

## 1. Hook

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Hook
subtitle: Jaise Zomato useState quantity ko kaise yaad rakhta hai dikhaye
nodes: use | Order | Memory
captions: name | top | list
pill: ok | focus
step: 1. use | Naam use se shuru hota hai. | focus: 0
step: 2. Order | Call top level pe rehti hai. | focus: 1
step: 3. Memory | React order se memory jodti hai. | focus: 2
:::

### 1.1 Naam use se

:::steps
title: Naam use se
subtitle: Jaise Zomato aur Naam use se
nodes: use | Order | Memory
captions: name | top | list
pill: ok | focus
step: 1. use | Naam use se shuru hota hai. | focus: 0
step: 2. Order | Call top level pe rehti hai. | focus: 1
step: 3. Memory | React order se memory jodti hai. | focus: 2
:::

Hook order woh idea hai jiska naam pehle lena chahiye. React hook data ko ek list mein rakhti hai jo hook calls ke order pe chalti hai, isliye pehla useState hamesha wahi slot hota hai. Jo Zomato card quantity ke liye useState hamesha pehle call kare, woh us slot pe count ka bharosa kar sakta hai. Agar hook if ke andar chala jaye, list khisak jaati hai aur agla hook galat slot padhta hai. Isliye rule seedha hai: hooks ko top level pe call karo, har render, same order mein. Details effects chapter mein aage hain. Bolte waqt call order ko memory slot se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. useState skip ho jaata hai jab quantity chhupi ho, isliye baad wala hook quantity ke slot mein ghus jaata hai. React hooks ke is model mein slots ka naam nahi rakhti. Woh position use karti hai. Hook ko har baar call karo, aur dikhane ka faisla value se karo. Zomato card quantity text chhupa sakta hai aur phir bhi useState call kar sakta hai taaki count bhool na jaye. Main hooks ko har render pe top level pe same order mein call karta hoon.

### 1.2 Value aur setter

:::steps
title: Value aur setter
subtitle: Jaise Zomato aur Value aur setter
nodes: Start | Set | Plus
captions: 1 | 2 | 3
pill: ok | focus
step: 1. Start | Pehli value 1 hai. | focus: 0
step: 2. Set | Setter 2 likhta hai. | focus: 1
step: 3. Plus | Function form 3 banati hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam useState hai. useState current value aur setter return karta hai. Setter call karna React se agla value yaad rakhne aur dubara render karne ko kehta hai. Zomato sample 1 print karta hai, phir setQty(2) ke baad 2, phir function updater ke baad 3. Model ek box rakhta hai taaki pair dikhe. Asli React component ko dubara chalati hai, jo yeh file nahi karti. concept-model comment isliye hai taaki aap box ko React ke renderer se confuse na karo. Bolte waqt value ko setter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Code qty ko assignment se badalta hai aur setQty kabhi call nahi karta. Local naam is render ki value hai. Use assign karna agla render schedule nahi karta. Setter ko agla number do, ya pichhle number ka function do. Jo Zomato plus control sirf local assign kare woh screen pe purani quantity pe ruk jaata hai. Main state setter call karke badalta hoon. Assignment render nahi karti.

Yeh file ek concept model hai, asli React ya Next runtime nahi. useState value aur setter ka pair deta hai. Asli React render dobara chalata hai, yeh model sirf pair dikhata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js QtyState.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function useState(initial) {
  const box = { current: initial };
  function setState(next) {
    box.current = typeof next === "function" ? next(box.current) : next;
  }
  return [() => box.current, setState];
}
const pair = useState(1);
const getQty = pair[0];
const setQty = pair[1];
console.log(getQty());
setQty(2);
console.log(getQty());
setQty((n) => n + 1);
console.log(getQty());
```

**Expected output**

```output
1
2
3
```

## 2. Do values

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Do values
subtitle: Jaise Zomato quantity aur spice alag kaise rehti hain dikhaye
nodes: Qty | Spice | Hot
captions: 2 | mild | later
pill: ok | focus
step: 1. Qty | Quantity 2 ho jaati hai. | focus: 0
step: 2. Spice | Spice abhi mild rehti hai. | focus: 1
step: 3. Hot | Baad mein spice hot hoti hai. | focus: 2
:::

### 2.1 Alag slots

:::steps
title: Alag slots
subtitle: Jaise Zomato aur Alag slots
nodes: Qty | Spice | Hot
captions: 2 | mild | later
pill: ok | focus
step: 1. Qty | Quantity 2 ho jaati hai. | focus: 0
step: 2. Spice | Spice abhi mild rehti hai. | focus: 1
step: 3. Hot | Baad mein spice hot hoti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two hooks kya hai. Do useState calls do slots hain. Ek ko update karna doosre ko rewrite nahi karta. Zomato sample 2:mild aur phir 2:hot print karta hai, quantity 2 rahi aur spice badli. Agar dono numbers saath badlen, to aapne unhe ek object mein rakha aur poora object replace kiya. Ek object theek hai jab fields hamesha saath badlen. Alag hooks tab saaf hain jab woh saath na badlen. Bolte waqt quantity ko spice se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Ek state object setOrder({ qty: 2 }) se update hota hai aur spice field gayab ho jaati hai. Setter state value ko replace karta hai. Woh fields merge nahi karta jab tak aap merge na karo. Function setter ke andar pichhla object spread karo, ya do hooks use karo. Jo Zomato order quantity badalne pe spice kho de, woh doosri field copy karna bhool gaya. Object state replace karne se woh fields gir jaati hain jinhe main copy na karun. Alag hooks yeh bachate hain.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Do state values alag hain, ek ko badalne se doosra nahi badalta. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js TwoStates.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function makeState(initial) {
  const box = { current: initial };
  return {
    get() { return box.current; },
    set(next) { box.current = next; },
  };
}
const qtyState = makeState(1);
const spice = makeState("mild");
qtyState.set(2);
console.log(qtyState.get() + ":" + spice.get());
spice.set("hot");
console.log(qtyState.get() + ":" + spice.get());
```

**Expected output**

```output
2:mild
2:hot
```

### 2.2 Function setter

:::steps
title: Function setter
subtitle: Jaise Zomato aur Function setter
nodes: Old | Next | Stale
captions: value | plus | avoid
pill: ok | focus
step: 1. Old | Setter ko purani value milti hai. | focus: 0
step: 2. Next | Function agla number return karti hai. | focus: 1
step: 3. Stale | Bahar ki purani copy se jodna galat ho sakta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Updater function hai. Agar aap setter ko function dete ho, React use latest state ke saath call karti hai aur return value ko agla state banati hai. Quantity sample setQty((n) => n + 1) se 2 se 3 jaata hai, jo purane n ko close over nahi karta. Yeh form tab use karo jab agla value pichhle pe depend kare, jaise plus ya minus. setQty(qty + 1) simple click mein theek ho sakta hai agar qty is render ki ho. Function form tez updates ke liye safe aadat hai. Bolte waqt latest value ko stale copy se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Do plus clicks dono usi qty se compute karte hain jo unhone render pe dekhi, isliye do clicks sirf ek jodte hain. Har handler ne wahi number close over kiya, aur kisi ne doosre ka update nahi dekha. n => n + 1 pass karo taaki har update latest value padhe. Jo Zomato stepper double tap ke baad ek se peeche rahe, woh stale quantity jod raha tha. Jab agla state pichhle state pe depend kare, main setter ko function deta hoon.

## 3. Props aur state

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Props aur state
subtitle: Jaise Zomato naam prop hai aur quantity state hai dikhaye
nodes: Props | State | Render
captions: parent | self | again
pill: ok | focus
step: 1. Props | Naam parent deta hai. | focus: 0
step: 2. State | Quantity yeh component rakhta hai. | focus: 1
step: 3. Render | Setter naya render maangta hai. | focus: 2
:::

### 3.1 Kaun yaad rakhta hai

:::steps
title: Kaun yaad rakhta hai
subtitle: Jaise Zomato aur Kaun yaad rakhta hai
nodes: Props | State | Render
captions: parent | self | again
pill: ok | focus
step: 1. Props | Naam parent deta hai. | focus: 0
step: 2. State | Quantity yeh component rakhta hai. | focus: 1
step: 3. Render | Setter naya render maangta hai. | focus: 2
:::

Ownership woh idea hai jiska naam pehle lena chahiye. Props is render ke liye parent ke hain. State is component ka hai, renders ke paar. Zomato dish ka naam menu se prop ho sakta hai, jabki guest jo quantity chune woh state hai. Agar value har naye dish pe reset honi chahiye, to woh prop ya key better ho sakti hai, bhooli hui state nahi. Lifting state, baad ka chapter, tab hota hai jab parent ko bhi quantity rakhni ho. Bolte waqt props ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Dish ka naam pehli render pe state mein copy ho jaata hai aur parent dish badle tab bhi update nahi hota. State ek baar initialise hoti hai. Woh baad ke props ke peeche nahi chalti jab tak aap jaan kar sync na likho. Naam props se render karo. State us quantity ke liye rakho jo user badalta hai. Jo Zomato page parent ke Dosa pe switch ke baad bhi Idli dikhaye, usne naam state mein copy kar liya tha. Aane wale facts main props se render karta hoon. State us cheez ke liye hai jo yeh component badalta hai.

### 3.2 Pehli value

:::steps
title: Pehli value
subtitle: Jaise Zomato aur Pehli value
nodes: First | Later | Lazy
captions: once | kept | function
pill: ok | focus
step: 1. First | Initial sirf pehli baar lagti hai. | focus: 0
step: 2. Later | Baad ki render purani value rakhti hai. | focus: 1
step: 3. Lazy | Mehngi initial value function se ek baar ban sakti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Initial state hai. useState ka argument initial state hai. React use tab use karti hai jab slot banta hai, har render pe reset ki tarah nahi. Jo Zomato quantity 1 se shuru ho woh plus clicks ke baad 3 pe rehti hai, chahe source mein useState(1) ab bhi likha ho. Agar dish id badle pe reset chahiye, component pe key lagao ya id badalne pe setter call karo. Initial argument se memory ke dobara chalne ki ummeed mat rakho. Function pass karna, useState(() => expensive()), ka matlab React use sirf initial value ke liye call kare. Bolte waqt initial argument ko yaad rakhi value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. useState(props.qty) ko live binding ki tarah use kiya jaata hai, aur parent update kabhi dikhta nahi. Prop sirf initial value ke liye padi jaati hai. Agar parent quantity ka maalik hai, use copy mat karo. Use prop aur change callback ki tarah lo. Jo Zomato cart quantity ka maalik ho use number neeche bhejna chahiye, jo lifting state hai, ek baar ka useState nahi. useState(initial) initial ko ek baar use karta hai. Baad ki values setter se aati hain.

## 4. Screen update

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Screen update
subtitle: Jaise Zomato setter render ko kaise maangta hai dikhaye
nodes: Set | Remember | Run
captions: call | slot | again
pill: ok | focus
step: 1. Set | Button setter call karta hai. | focus: 0
step: 2. Remember | React slot mein naya value rakhti hai. | focus: 1
step: 3. Run | Component dubara chalta hai. | focus: 2
:::

### 4.1 Naya render

:::steps
title: Naya render
subtitle: Jaise Zomato aur Naya render
nodes: Set | Remember | Run
captions: call | slot | again
pill: ok | focus
step: 1. Set | Button setter call karta hai. | focus: 0
step: 2. Remember | React slot mein naya value rakhti hai. | focus: 1
step: 3. Run | Component dubara chalta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Re-render kya hai. setState ke baad React component ko dubara render karti hai taaki description nayi value use kare. Zomato quantity label is render ka number dikhati hai. Agli render woh number dikhati hai jo setter ne rakha. Node model box update karta hai bina component body dubara chalaye. Ise zor se bolo taaki limit saaf rahe. Aap number ko khud DOM mein nahi dhakelte. Aap use agli render ki description mein return karte ho. Bolte waqt setter ko agli description se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Setter render ke dauran call ho jaata hai taaki value theek rahe, aur loop ban jaata hai. Render ke dauran set agla render schedule karta hai, aur bina condition ke yeh rukta nahi. Setter ko event se call karo, agla chapter, ya effect se jab aap bahar ke data ko sync kar rahe ho. Zomato plus button ka onClick setQty ki sahi jagah hai, component ki body nahi. Setter render schedule karta hai. Main use event se call karta hoon, render body se nahi.

### 4.2 Model ki seema

:::steps
title: Model ki seema
subtitle: Jaise Zomato aur Model ki seema
nodes: Box | React | Comment
captions: local | list | mark
pill: ok | focus
step: 1. Box | Model ek local box hai. | focus: 0
step: 2. React | React order wali list rakhti hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in pair aur updates dikhata hai. Woh React ki list, batching, ya re-render implement nahi karta. Zomato lesson bina browser ke QtyState.js se 1 phir 2 phir 3 seekh sakti hai. Box ko app mein copy karne se pehle concept-model comment padho. Asli component mein aap React se useState call karte ho aur JSX return karte ho jo value padhe. Bolte waqt model ko React se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Box ko global store maan liya jaata hai jo har dish card share kare. Har component instance ke apne hook slots hote hain. Shared box har card ko jod dega. Yaad rakho asli useState ki memory us component instance ki hai jisne use call kiya. Do Zomato cards ko do quantities chahiye, ek module-level number nahi. File ek pair ko model karti hai. Asli state har component instance ki hoti hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A hook is a function whose name starts with use. | React in calls ka order yaad rakhti hai.
line: useState gives me the value and a setter. | Assignment agla render nahi mangti.
line: I call hooks at the top level, in the same order. | if ke andar hook slot ko khiska deta hai.
line: Two useState calls are two slots. | Quantity badalne se spice nahi badalti.
line: If the next value depends on the previous one, I pass a function. | Tez clicks purani copy padh sakte hain.
line: Props come from the parent. State is what this component remembers. | Naam prop hai, quantity state hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Hook.** Hook order woh idea hai jiska naam pehle lena chahiye. React hook data ko ek list mein rakhti hai jo hook calls ke order pe chalti hai, isliye pehla useState hamesha wahi slot hota hai. Jo Zomato card quantity ke liye useState hamesha pehle call kare, woh us slot pe count ka bharosa kar sakta hai. Agar hook if ke andar chala jaye, list khisak jaati hai aur agla hook galat slot padhta hai. Isliye rule seedha hai: hooks ko top level pe call karo, har render, same order mein. Details effects chapter mein aage hain. Bolte waqt call order ko memory slot se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Do values.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two hooks kya hai. Do useState calls do slots hain. Ek ko update karna doosre ko rewrite nahi karta. Zomato sample 2:mild aur phir 2:hot print karta hai, quantity 2 rahi aur spice badli. Agar dono numbers saath badlen, to aapne unhe ek object mein rakha aur poora object replace kiya. Ek object theek hai jab fields hamesha saath badlen. Alag hooks tab saaf hain jab woh saath na badlen. Bolte waqt quantity ko spice se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Props aur state.** Ownership woh idea hai jiska naam pehle lena chahiye. Props is render ke liye parent ke hain. State is component ka hai, renders ke paar. Zomato dish ka naam menu se prop ho sakta hai, jabki guest jo quantity chune woh state hai. Agar value har naye dish pe reset honi chahiye, to woh prop ya key better ho sakti hai, bhooli hui state nahi. Lifting state, baad ka chapter, tab hota hai jab parent ko bhi quantity rakhni ho. Bolte waqt props ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Screen update.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Re-render kya hai. setState ke baad React component ko dubara render karti hai taaki description nayi value use kare. Zomato quantity label is render ka number dikhati hai. Agli render woh number dikhati hai jo setter ne rakha. Node model box update karta hai bina component body dubara chalaye. Ise zor se bolo taaki limit saaf rahe. Aap number ko khud DOM mein nahi dhakelte. Aap use agli render ki description mein return karte ho. Bolte waqt setter ko agli description se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Hook kya hai?

:::answer
**Jawab:** Hook ek function hai jiska naam use se shuru hota hai, aur woh component ko value yaad rakhne ya bahar se judne deta hai.

1. useState ek hook hai.
2. React in calls ka order yaad rakhti hai.
3. Poora rules of hooks effects wale chapter mein hai.

**Edges:** Hook ko if ke andar nahi bulana chahiye.
:::

2. useState kya return karta hai?

:::answer
**Jawab:** useState current value aur ek setter return karta hai, sample 1 phir 2 phir 3 print karta hai.

1. Pehli print initial 1 hai.
2. setQty(2) value ko 2 karta hai.
3. Function wala setter purani value se agla number banata hai.

**Edges:** Model render dobara nahi chalata, asli React chalati hai.
:::

3. Do states alag kaise rehti hain?

:::answer
**Jawab:** Har useState apni value rakhta hai, isliye quantity 2 hone pe spice mild hi rehti hai jab tak use set na karo.

1. Pehli line 2:mild hai.
2. spice.set hot ke baad line 2:hot hai.
3. Ek object mein dono rakhna kabhi useful hai, kabhi nahi.

**Edges:** Ek hi state mein do fields rakhoge to dono ek saath update karni padegi.
:::

4. Setter ko function kyun dete hain?

:::answer
**Jawab:** Function wala setter latest value se agla number banata hai, taaki purani copy ke saath jod na ho.

1. Sample teesri print 3 hai.
2. Stale qty 1 ho to qty + 1 galat 2 de sakta hai.
3. Plus one ke liye function form use karo.

**Edges:** Do tez clicks purani value dono baar padh sakte hain.
:::

5. State props se kaise alag hai?

:::answer
**Jawab:** Props parent se aate hain, state component khud yaad rakhta hai aur setter se badalta hai.

1. Dish ka naam prop ho sakta hai.
2. Quantity state ho sakti hai.
3. State badalne pe naya render hota hai.

**Edges:** Prop ko state ki copy bana ke chhod dena sync tod sakta hai.
:::

6. Initial value sirf pehli baar kyun maani jaati hai?

:::answer
**Jawab:** Initial value pehli call pe set hoti hai, baad ki renders purani state rakhte hain.

1. Pehli print 1 initial hai.
2. Setter ke baad 2 rehta hai.
3. Model yeh box se dikhata hai, React apni list se.

**Edges:** Initial expression har render pe chal sakti hai, value phir bhi pehli rehti hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek chhota useState model likho jo 1 se shuru ho, 2 set kare, phir ek se badhe, aur teen lines print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Zomato ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
use se shuru hone wale function ko kya kehte hain?
---
Seedha jawab yeh hai. Hook ek function hai jiska naam use se shuru hota hai, aur woh component ko value yaad rakhne ya bahar se judne deta hai. useState ek hook hai. Zomato jaisa chhota scene yeh point pakad leta hai. React in calls ka order yaad rakhti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hook ko if ke andar nahi bulana chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Poora rules of hooks effects wale chapter mein hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naam use se shuru ho, use top level pe rakho.
:::

:::qa
Value aur setter ka pair kyun hota hai?
---
Seedha jawab yeh hai. useState current value aur ek setter return karta hai, sample 1 phir 2 phir 3 print karta hai. Pehli print initial 1 hai. Zomato jaisa chhota scene yeh point pakad leta hai. setQty(2) value ko 2 karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Model render dobara nahi chalata, asli React chalati hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Function wala setter purani value se agla number banata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab quantity badle, setter call karo aur React ko naya render karne do.
:::

:::qa
Quantity badalne se spice kyun nahi badalti?
---
Seedha jawab yeh hai. Har useState apni value rakhta hai, isliye quantity 2 hone pe spice mild hi rehti hai jab tak use set na karo. Pehli line 2:mild hai. Zomato jaisa chhota scene yeh point pakad leta hai. spice.set hot ke baad line 2:hot hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek hi state mein do fields rakhoge to dono ek saath update karni padegi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Ek object mein dono rakhna kabhi useful hai, kabhi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab values alag hon, alag useState rakho.
:::

:::qa
setQty(n => n + 1) seedhe setQty(qty + 1) se kab better hai?
---
Seedha jawab yeh hai. Function wala setter latest value se agla number banata hai, taaki purani copy ke saath jod na ho. Sample teesri print 3 hai. Zomato jaisa chhota scene yeh point pakad leta hai. Stale qty 1 ho to qty + 1 galat 2 de sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do tez clicks purani value dono baar padh sakte hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Plus one ke liye function form use karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya value purane pe depend kare, function setter do.
:::

:::qa
Kaun si value parent deta hai aur kaun si component yaad rakhta hai?
---
Seedha jawab yeh hai. Props parent se aate hain, state component khud yaad rakhta hai aur setter se badalta hai. Dish ka naam prop ho sakta hai. Zomato jaisa chhota scene yeh point pakad leta hai. Quantity state ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Prop ko state ki copy bana ke chhod dena sync tod sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. State badalne pe naya render hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value sirf is component ki ho, useState use karo.
:::

:::qa
useState(1) har render pe 1 kyun nahi karta?
---
Seedha jawab yeh hai. Initial value pehli call pe set hoti hai, baad ki renders purani state rakhte hain. Pehli print 1 initial hai. Zomato jaisa chhota scene yeh point pakad leta hai. Setter ke baad 2 rehta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Initial expression har render pe chal sakti hai, value phir bhi pehli rehti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model yeh box se dikhata hai, React apni list se. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab initial mehnga ho, lazy function form use karo.
:::

