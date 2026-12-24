---
title: Context
slug: context
section: react
code: js
description: "Context provider ke neeche value deta hai, beech ke components ke bina. Fallback tab milta hai jab provider na ho. Theme aur user alag contexts rehne chahiye."
tags: [react, context, provider, theme]
---

## Introduction

Context aapko kisi provider ke neeche ke components tak value pahunchane deta hai, bina us prop ko beech ke har component se guzare. LinkedIn theme provider ke bahar `light` aur andar `dark` padhta hai, jise hamara sample `theme:light`, `theme:dark`, aur `theme:light` print karta hai. Jab sirf ek parent aur do paas ke children ko value chahiye ho, to state lift karke props pass karo; Context un values ke liye hai jinhe kai door ke components padhte hain. Kyunki `useContext` ek hook hai, use hamesha top level par call karo. Props aur Context ko alag-alag samjho.

Apni poori app ki har value ko ek hi bade context object mein mat daalo, warna ek field badalne par har consumer re-render ho jayega. Jab bhi context ki padhi hui value badalti hai, consumers jaag jaate hain—theme aur user jaisi alag-alag badalne wali cheezon ko alag contexts mein baanto taaki LinkedIn theme toggle karne par sirf naam padhne wala profile badge re-render na ho.

## 1. Provider

### 1.1 Andar aur bahar

`provide` child subtree ke liye current value set karta hai aur baad mein pichhli value wapas restore kar deta hai taaki bahar kuch na badle. LinkedIn pehle `theme:light`, phir `provide` ke andar `theme:dark`, aur bahar phir se `theme:light` print karta hai—jo dikhata hai ki provider leak nahi karta. Asli React `<Provider>` component aur `useContext` use karta hai, jabki hamara Node model function use karta hai taaki CI chala sake.

Provider ki value ke roop mein har render par naya object literal pass mat karo, warna theme na badalne par bhi har consumer re-render hoga. Context values ko reference se compare karta hai, isliye naya object hamesha change lagta hai—`"dark"` jaisi stable primitive value pass karo, ya fields na badalne par object ko memoise karo.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Provider andar dark dikhata hai, bahar fallback light rehti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ThemeContext.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createContext(fallback) {
  let current = fallback;
  return {
    provide(value, child) {
      const previous = current;
      current = value;
      const result = child();
      current = previous;
      return result;
    },
    use() {
      return current;
    },
  };
}
const Theme = createContext("light");
function label() {
  return "theme:" + Theme.use();
}
console.log(label());
console.log(Theme.provide("dark", label));
console.log(label());
```

**Expected output**

```output
theme:light
theme:dark
theme:light
```

### 1.2 Fallback

`createContext` ko diya gaya argument fallback value hoti hai jo sirf tab use hoti hai jab reader ke upar koi provider na ho. Hamara LinkedIn sample `signed-out`, phir `user:Asha`, aur khaali object ke liye phir se `signed-out` print karta hai kyunki missing `name` signed-in user nahi hai. Fallback aur live provider value ko alag-alag samjho.

`createContext({ name: "Guest" })` ko fallback banakar use har jagah asli signed-in user ki tarah treat mat karo. Aisa fallback tests aur bhooli hui subtrees mein missing providers ko chhupa deta hai—fallback `null` rakho aur `name` missing hone par `"signed-out"` dikhao taaki LinkedIn header galti se kisi visitor ko `"Guest"` na keh de.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Bina name ke user signed-out hai, name hone par user:Asha hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js UserContext.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createContext(fallback) {
  let current = fallback;
  return {
    provide(value, child) {
      const previous = current;
      current = value;
      const result = child();
      current = previous;
      return result;
    },
    use() { return current; },
  };
}
const User = createContext(null);
function badge() {
  const value = User.use();
  if (!value || !value.name) return "signed-out";
  return "user:" + value.name;
}
console.log(badge());
console.log(User.provide({ name: "Asha" }, badge));
console.log(User.provide({}, badge));
```

**Expected output**

```output
signed-out
user:Asha
signed-out
```

## 2. Kab use karein

### 2.1 Door ke readers

Context tab sabse sahi baithta hai jab tree mein door-door faile kai components ek hi value padhte hon aur beech ke layout components ko usse koi matlab na ho. LinkedIn theme ko buttons, cards aur composer sab padhte hain, jabki layout wrappers sirf unhe position karte hain. Agar sirf do paas ke children ko value chahiye, to unke common parent se props pass karo.

Sirf ek map aur form ke beech share hone wale `pickup` ko Context mein mat daalo jab unka paas wala parent dono ko dekh sakta ho. Props chhote range ka data flow saaf dikhate hain—Context ko kai door ke readers ke liye bacha kar rakho.

### 2.2 Alag values

Jo values alag-alag waqt par badalti hain unhe alag contexts mein rakho, taaki theme toggle karne par user-only UI ko dubara render na hona pade. LinkedIn `theme` aur signed-in user ko do alag providers mein rakh kar ek ke andar ek wrap kar sakta hai.

Code review mein har render par dubara banaye jane wale `{ theme, user }` object par nazar rakho. Dono mein se koi bhi field badalne par har consumer re-render hoga—contexts ko update hone ki wajah ke hisaab se alag rakho aur har value ko stable banao.

## 3. Hook

### 3.1 Top level

`useContext` ek hook hai, isliye use component ke top level par bina kisi shart ke call karo aur phir uski returned value par branch karo. LinkedIn badge pehle user hook call karta hai aur `name` missing hone par `"signed-out"` return karta hai. `useContext` ko kabhi `if (signedIn)` ke andar mat rakho—effects chapter ke Rules of Hooks yahan bhi lagte hain.

Early `if (loading) return` check ke baad `useContext` call mat karo. Loading render par hook skip hone se call order toot jaata hai—pehle `useContext` call karo, phir loading spinner return karo.

### 3.2 Update

Context state ki jagah nahi leta: provider khud `useState` rakhta hai aur current value neeche bhejta hai, aur state badalne par consumers re-render hote hain. LinkedIn theme button provider mein `setTheme` call karta hai, aur readers agle render par `"dark"` dekhte hain. `theme` aur `setTheme` dono pass karne (ya chhota custom hook dene) se consumers aasani se update trigger kar sakte hain.

Gehre nested button se provider ke setter ko call karne ki bajaye module-level global variable mat likho. Global variable React ke render cycle ko bypass kar deta hai jisse readers update nahi hote—Context ko hamesha provider ke andar state set karke hi update karo.

## 4. Kaise bolein

### 4.1 Ek sentence

Aap Context ko saaf shabdon mein samjha sakte ho: yeh kai door ke consumers ke liye beech ke components ko skip karta hai, jabki parent paas hone par props zyada saaf rehte hain. LinkedIn ki theme (Context) aur Uber ke do widgets ke pickup (props) ka farq batao, aur yeh bhi jodo ki `createContext` ka argument sirf fallback hota hai aur `useContext` Rules of Hooks maanta hai.

Yeh mat kaho ki "har prop pass karne ka modern tarika Context hai." Har jagah Context lagane se data flow chhup jaata hai aur faltu re-renders badhte hain—pehle distant-reader test lagao.

### 4.2 Model

Yeh Node stand-in child function call ke aas-paas ek `current` value save aur restore karta hai, jabki asli React provider state badalne par consumers ko dubara render karta hai. `ThemeContext.js` aur `UserContext.js` bina browser ke inside, outside, fallback aur missing-name cases dikhate hain.

Is `let current` pattern ko asli module mein copy karke use Context mat kaho—woh ek shared global ban jayega. Saath hi in teaching examples (`light`, `dark`, `Asha`) ko LinkedIn ka private theme implementation mat batao.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Context lets distant components read a value without middle props. | Beech ke layouts theme nahi padhte.
line: Outside the provider I get the fallback. | light fallback hai, dark provider ki value hai.
line: A missing name is signed-out, not a guest user. | Fallback asli session nahi hai.
line: I split theme and user so they do not wake each other. | Ek object har reader ko jaga deta hai.
line: useContext is a hook, so I call it at the top. | Condition value pe lagti hai, call pe nahi.
line: Two close children should use props, not context. | Pickup lift tha, context nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Provider.** Provide woh idea hai jiska naam pehle lena chahiye. provide child function ke liye current value set karta hai, phir pichhli value wapas laata hai taaki bahar na badle. LinkedIn theme:light print karta hai, phir provide ke andar theme:dark, phir phir se theme:light. Teesri line saboot hai ki provide leak nahi karta. Asli React provider component aur useContext use karti hai. Model function use karta hai taaki CI chala sake. Bolte waqt andar ko bahar se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Kab use karein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Distant readers kya hai. Context tab fit hai jab kai door ke components same value padhein, aur beech walon ko farak na pade. LinkedIn theme buttons, cards, aur composer padhte hain, jabki layouts sirf unhe rakhte hain. Agar aap sirf do children ka naam le sako, unke parent se props behtar hain. Lifting chapter nazdeek parent wala case pehle hi cover kar chuka hai. Bolte waqt kai readers ko do children se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Hook.** useContext woh idea hai jiska naam pehle lena chahiye. useContext ek hook hai. Use top pe bina shart ke call karo, phir jo value mili uspe branch karo. LinkedIn badge hamesha user hook call karta hai, phir name missing ho to signed-out return karta hai. Hook call ko if (signedIn) mein mat lapeto. Effects chapter ke rules of hooks yahan bhi lagte hain. Bolte waqt call ko value se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Context beech ko chhod kar value un kai door ke components tak pahunchata hai jo use padhein. Props tab saaf hain jab parent nazdeek ho. LinkedIn theme context ka example hai. Do Uber widgets ka pickup props ka example tha. Fallback ka zikr karo taaki use provider value se confuse na karo. Yeh bhi kaho ki useContext hook rules follow karta hai. Bolte waqt context ko props se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Do siblings ke liye context zaroori nahi hota.

## Practice Questions

1. Context kya hai?

:::answer
**Jawab:** Context ek value hai jo provider ke neeche ke readers padh sakte hain, bina har beech ke component se guzre.

1. Bahar theme:light hai.
2. Provider ke andar theme:dark hai.
3. Provider ke baad phir light hai.

**Edges:** Do siblings ke liye context zaroori nahi hota.
:::

2. Fallback kab dikhta hai?

:::answer
**Jawab:** Bina provider ke use fallback deta hai, isliye signed-out aur light default ho sakte hain.

1. Pehli badge line signed-out hai.
2. Asha provider ke andar user:Asha hai.
3. Khaali object signed-out rehta hai.

**Edges:** Fallback ko asal user mat samjho.
:::

3. Provider value change pe kya hota hai?

:::answer
**Jawab:** Provider ki value badalne pe uske neeche ke consumers naya value dekhte hain aur render ho sakte hain.

1. dark sirf provider ke andar hai.
2. Bahar wala call light hi padhta hai.
3. Alag values alag providers mein rakh sakte ho.

**Edges:** Ek badi value har consumer ko jaga sakti hai.
:::

4. Context hook kahan call hota hai?

:::answer
**Jawab:** useContext ek hook hai, isliye use top level pe call karo, if ke andar nahi.

1. Naam use se shuru hota hai.
2. Order har render same rehna chahiye.
3. Condition value pe lagao, call pe nahi.

**Edges:** Kabhi kabhi call karna slot khiska deta hai.
:::

5. Default value aur provider value mein farak kya hai?

:::answer
**Jawab:** createContext ka argument fallback hai jab provider na ho. Provider ki value alag se aati hai.

1. light fallback hai.
2. dark provider ki value hai.
3. Dono ko ek mat samjho.

**Edges:** Fallback change karne se jo tree provider ke andar hai woh nahi badalta.
:::

6. Context kab nahi chahiye?

:::answer
**Jawab:** Agar nazdeek parent dono children ko dekh sake to props kaafi hain, context chhupata hai.

1. Do level ke props saaf hote hain.
2. Theme kai screens mein context ho sakta hai.
3. Pickup do widgets ka lift tha, context nahi.

**Edges:** Har prop ke liye context banana flow mita deta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek chhota context banao jo bahar light aur andar dark print kare, phir bina name ke signed-out dikhao. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh LinkedIn ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Context props se kab alag hai?
---
Seedha jawab yeh hai. Context ek value hai jo provider ke neeche ke readers padh sakte hain, bina har beech ke component se guzre. Bahar theme:light hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. Provider ke andar theme:dark hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do siblings ke liye context zaroori nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Provider ke baad phir light hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab kai door ke components theme padhein, context socho.
:::

:::qa
Provider na ho to use kya return karta hai?
---
Seedha jawab yeh hai. Bina provider ke use fallback deta hai, isliye signed-out aur light default ho sakte hain. Pehli badge line signed-out hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. Asha provider ke andar user:Asha hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Fallback ko asal user mat samjho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali object signed-out rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab name na ho, signed-out dikhao.
:::

:::qa
Kyun saare consumers render ho sakte hain?
---
Seedha jawab yeh hai. Provider ki value badalne pe uske neeche ke consumers naya value dekhte hain aur render ho sakte hain. dark sirf provider ke andar hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. Bahar wala call light hi padhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek badi value har consumer ko jaga sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Alag values alag providers mein rakh sakte ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf theme badle, theme context ko user se alag rakho.
:::

:::qa
useContext rules of hooks mein kaise aata hai?
---
Seedha jawab yeh hai. useContext ek hook hai, isliye use top level pe call karo, if ke andar nahi. Naam use se shuru hota hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. Order har render same rehna chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Kabhi kabhi call karna slot khiska deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Condition value pe lagao, call pe nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab theme padhni ho, hook hamesha top pe rakho.
:::

:::qa
createContext ka argument provider ki value kyun nahi?
---
Seedha jawab yeh hai. createContext ka argument fallback hai jab provider na ho. Provider ki value alag se aati hai. light fallback hai. LinkedIn jaisa chhota scene yeh point pakad leta hai. dark provider ki value hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Fallback change karne se jo tree provider ke andar hai woh nahi badalta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono ko ek mat samjho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab default chahiye, use createContext mein do, aur asli value provider pe.
:::

:::qa
Parent do children ko value de to context kyun extra hai?
---
Seedha jawab yeh hai. Agar nazdeek parent dono children ko dekh sake to props kaafi hain, context chhupata hai. Do level ke props saaf hote hain. LinkedIn jaisa chhota scene yeh point pakad leta hai. Theme kai screens mein context ho sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har prop ke liye context banana flow mita deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Pickup do widgets ka lift tha, context nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf do children hon, state lift karke props do.
:::

