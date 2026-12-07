---
title: Context
slug: context
section: react
code: js
description: "Context provider ke neeche value deta hai, beech ke components ke bina. Fallback tab milta hai jab provider na ho. Theme aur user alag contexts rehne chahiye."
tags: [react, context, provider, theme]
---

## Introduction

Tools se pehle picture ka naam lo. Naam Context hai. Context ek tarika hai value ko provider ke neeche ke components tak pahunchane ka, bina us prop ko har beech ke component se guzare. LinkedIn theme provider ke bahar light aur andar dark padhta hai, jo sample theme:light, theme:dark, theme:light print karta hai. Agar sirf parent aur uske do children ko value chahiye, state lift karke props do. Context kai door ke readers ke liye hai. useContext ek hook hai, isliye use top level pe call karo. Yeh file provide aur read ka concept-model hai, React ka renderer nahi. Bolte waqt props ko context se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. App ki har value ek context object mein rakh di jaati hai, isliye koi bhi change har reader ko re-render kar deta hai. Consumers tab jagte hain jab unki padhi hui value badle. Ek bada object aksar badalta hai. Theme aur user ko alag contexts mein todo. LinkedIn theme toggle ko profile badge re-render nahi karna chahiye jo sirf naam padhe, agar woh alag hon. Main context us shared value ke liye use karta hoon jise kai door ke components padhein, aur alag badalne wali values ko alag rakhta hoon.

## 1. Provider

### 1.1 Andar aur bahar

Provide woh idea hai jiska naam pehle lena chahiye. provide child function ke liye current value set karta hai, phir pichhli value wapas laata hai taaki bahar na badle. LinkedIn theme:light print karta hai, phir provide ke andar theme:dark, phir phir se theme:light. Teesri line saboot hai ki provide leak nahi karta. Asli React provider component aur useContext use karti hai. Model function use karta hai taaki CI chala sake. Bolte waqt andar ko bahar se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Provider ki value har render naya object hoti hai, isliye har consumer render hota hai chahe theme ka naam na badla ho. Context value compare karta hai. Naya object hamesha change hai. Stable value pass karo, jaise string dark, ya object ko memoize karo jab uski fields na badli hon. LinkedIn theme string ko har render naya wrapper object nahi chahiye. Main stable context value pass karta hoon. Har render naya object har consumer ko jaga deta hai.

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

Tools se pehle picture ka naam lo. Naam Fallback hai. createContext ka argument fallback hai jo tab use hota hai jab reader ke upar koi provider na ho. LinkedIn signed-out, phir user:Asha, phir khaali object ke liye signed-out print karta hai. Missing name signed-in user nahi hai. Badge value.name check karta hai. Fallback mein asal default user rakh kar provider mat bhoolo. Tests aur bhooli hui trees signed in dikhengi. Bolte waqt fallback ko provider value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. createContext({ name: "Guest" }) ko har jagah signed-in user maan liya jaata hai. Woh object sirf fallback hai. Provider ko asli session deni chahiye. Fallback null rakho aur name missing ho to signed-out render karo. LinkedIn header ko visitor ko Guest nahi kehna chahiye sirf isliye ki provider bhool gaya. createContext ka argument fallback hai. Asli user provider se aata hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Bina name ke user signed-out hai, name hone pe user:Asha hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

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

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Distant readers kya hai. Context tab fit hai jab kai door ke components same value padhein, aur beech walon ko farak na pade. LinkedIn theme buttons, cards, aur composer padhte hain, jabki layouts sirf unhe rakhte hain. Agar aap sirf do children ka naam le sako, unke parent se props behtar hain. Lifting chapter nazdeek parent wala case pehle hi cover kar chuka hai. Bolte waqt kai readers ko do children se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Map aur form ka shared pickup context mein rakh diya jaata hai. Unka parent dono ko dekh sakta hai. Props data flow dikhate hain. Pickup ko us parent tak lift karo. LinkedIn ko ek comment box aur uske submit button ke liye context nahi chahiye. Context kai door ke readers ke liye hai. Nazdeek parent ko props dena chahiye.

### 2.2 Alag values

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Split contexts hai. Jo values alag waqt badlen woh alag contexts honi chahiye, taaki theme toggle user-only UI ko dubara na kare. LinkedIn theme aur signed-in naam ko do providers mein rakh sakta hai. Agar naam ka badge har theme click pe re-render ho, to woh combined object padh raha hai. Aap providers ko compose kar sakte ho: ek doosre ko wrap kare. Bolte waqt theme ko user se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Ek context value { theme, user } hai, jo har render dubara banti hai. Har consumer ki nazar mein dono fields saath badalti hain, aur naya object hamesha naya dikhta hai. Unhe alag karo, aur har value ko stable rakho. LinkedIn avatar ko theme string badalne ki wajah se repaint nahi hona chahiye, agar use sirf naam chahiye. Main un context values ko alag karta hoon jo alag reasons se badalti hain.

## 3. Hook

### 3.1 Top level

useContext woh idea hai jiska naam pehle lena chahiye. useContext ek hook hai. Use top pe bina shart ke call karo, phir jo value mili uspe branch karo. LinkedIn badge hamesha user hook call karta hai, phir name missing ho to signed-out return karta hai. Hook call ko if (signedIn) mein mat lapeto. Effects chapter ke rules of hooks yahan bhi lagte hain. Bolte waqt call ko value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. useContext loading check ke return ke baad call hota hai. loading render pe hook skip hota hai aur order toot jaata hai. Pehle hook call karo, phir loading return karo. LinkedIn page spinner dikha sakti hai aur phir bhi useContext call kar chuki ho. Main useContext top pe call karta hoon, phir uski value pe branch karta hoon.

### 3.2 Update

Tools se pehle picture ka naam lo. Naam Updates hai. Context state ki jagah nahi leta. Provider state rakhta hai aur current value neeche deta hai. Consumers tab render hote hain jab woh value badle. LinkedIn theme button provider mein setTheme call karta hai, aur readers agli render pe dark dekhte hain. Consumer context set nahi kar sakta jab tak aapne value mein setter bhi na diya ho. theme aur setTheme dono pass karna theek hai. Us pair ko stable rakho ya setter alag karo agar updates shor hon. Bolte waqt provider state ko consumer se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Gehra button provider setter ki jagah module global likhta hai. Global render ko chhod deta hai, isliye kuch readers kabhi update nahi hote. setTheme ko provider value mein rakho ya chhote custom hook mein jo context use kare. Jo LinkedIn toggle global badle lekin badge na badle usne provider miss kiya. Main context ko provider ki state set karke update karta hoon, global likh kar nahi.

## 4. Kaise bolein

### 4.1 Ek sentence

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Context beech ko chhod kar value un kai door ke components tak pahunchata hai jo use padhein. Props tab saaf hain jab parent nazdeek ho. LinkedIn theme context ka example hai. Do Uber widgets ka pickup props ka example tha. Fallback ka zikr karo taaki use provider value se confuse na karo. Yeh bhi kaho ki useContext hook rules follow karta hai. Bolte waqt context ko props se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai context har prop pass karne ka modern tarika hai. Yeh data flow chhupata hai aur extra renders jaga deta hai. Door ke reader wala test do. LinkedIn button label ko context nahi chahiye agar uske parent ke paas pehle se text ho. Main context door ki shared values ke liye use karta hoon. Props tab use karta hoon jab parent wahin ho.

### 4.2 Model

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in child function ke aas paas current value save aur restore karta hai. React uski jagah consumers ko dubara render karti hai. ThemeContext.js aur UserContext.js LinkedIn cases print karte hain. Is let ko asli module mein copy karke context mat kaho. Woh global ban jayega. Prints andar, bahar, fallback, aur missing name dikhate hain. Bolte waqt model ko React context se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample ko LinkedIn ka private theme implementation bata diya jaata hai. Yeh light, dark, aur naam wali lesson hai. Kaho ek product theme aise pass kar sakta hai. LinkedIn signed-in naam aur theme ki picture hai, internal design nahi. File provide aur fallback ko model karti hai. Yeh private product design nahi hai.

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

