---
title: "Types kyun"
slug: why-types
section: typescript
code: js
description: "Compile time aur runtime alag pal hain. TypeScript check pehle karta hai, aur browser baad mein plain JavaScript chalata hai."
tags: [typescript, compile-time, runtime, narrowing]
---

## Introduction

Compile time woh idea hai jiska naam pehle lena chahiye. Compile time woh pal hai jab checker file padhta hai aur mismatch batata hai, aur program abhi ruka hota hai. Swiggy jaisi cart text price ko mark kar sakti hai, usse pehle ki customer ke phone pe fee judti hai. File save karke pehle editor dekho, kyunki terminal abhi khaali hona chahiye. TypeScript yeh checks JavaScript pe jodta hai, aur build step browser ke liye plain JavaScript nikaalta hai. Bolte waqt check ko run se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Log laal underline ko aise lete hain jaise browser pehle hi crash ho gaya ho. Dono events failure jaise lagte hain, isliye check aur run ek hi kahani ban jaate hain. Pocho ki koi code chala hai ya nahi. Khaali terminal ka matlab hai ki aap abhi check mein ho. Cart page pe editor mark dikh sakta hai jab live site kal ka bundle abhi bhi de rahi ho. Types program chalne se pehle check hote hain, aur jo file chalti hai woh plain JavaScript hoti hai.

## 1. Do pal

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Do pal
subtitle: Jaise Swiggy check run se pehle kaise baithta hai dikhaye
nodes: File | Checker | Mark
captions: source | before run | editor
pill: ok | focus
step: 1. File | Source file mein types likhe hote hain. | focus: 0
step: 2. Checker | Checker mismatch dhoondhta hai jab program ruka hota hai. | focus: 1
step: 3. Mark | Editor laal mark dikhata hai aur console khali rehti hai. | focus: 2
:::

### 1.1 Compile time kya hai

:::steps
title: Compile time kya hai
subtitle: Jaise Swiggy aur Compile time kya hai
nodes: File | Checker | Mark
captions: source | before run | editor
pill: ok | focus
step: 1. File | Source file mein types likhe hote hain. | focus: 0
step: 2. Checker | Checker mismatch dhoondhta hai jab program ruka hota hai. | focus: 1
step: 3. Mark | Editor laal mark dikhata hai aur console khali rehti hai. | focus: 2
:::

The checker woh idea hai jiska naam pehle lena chahiye. Checker woh program hai jo annotations padhta hai aur unhe value ke use se compare karta hai. Swiggy cart ki file mein number wali price parameter ko text coupon galti se pass nahi karna chahiye. Agar mark save pe dikhe, to aapne compile time apni aankhon se dekh liya hai. Abhi total mein kuch juda nahi hai, isliye customer is failure se galat fee nahi dekh sakta. Bolte waqt annotation ko chalta hua total se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Learner console message ka wait karta hai, tabhi maanta hai ki type galat hai. JavaScript ne unhe sikhaya ki failure sirf run ke baad dikhti hai, isliye khamoshi success lagti hai. Editor mark ko hi result samjho. Is stage pe print ka na hona expected hai. Cart total ki file checker se reject ho sakti hai jab food app khula aur shaant ho. Compile time ka result hota hai chahe terminal kuch print na kare.

### 1.2 Runtime kya hai

:::steps
title: Runtime kya hai
subtitle: Jaise Swiggy aur Runtime kya hai
nodes: JavaScript | Run | Branch
captions: emitted | node | narrowed
pill: ok | focus
step: 1. JavaScript | Build ke baad plain JavaScript rehti hai. | focus: 0
step: 2. Run | Node ya browser us file ko chalata hai. | focus: 1
step: 3. Branch | Guard ek branch chhodta hai aur wahi print hoti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Runtime hai. Runtime woh baad ka pal hai jab Node ya browser us JavaScript ko chalata hai jo build ne nikali hai. Swiggy ka total tab screen pe aata hai, aur buri value throw kar sakti hai ya galat rupee dikha sakti hai. Stack trace, printed line, ya badli hui screen is baat ka saboot hai ki runtime shuru ho chuka hai. Sample guard typeof use karta hai, jo runtime test hai, aur woh bachi hui branch print karta hai. Bolte waqt thrown error ko type mark se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Log expect karte hain ki checker woh price pakad lega jo baad mein text field se aati hai. Checker ne source dekha tha, woh keystrokes nahi jo customer kal type karega. Boundary pe narrow karo. Field padho, type test karo, phir maths karo. Cart ka coupon box text deta hai, isliye fee ki maths use tab tak reject kare jab tak woh number na bane. Jo values bahar se aati hain unhe runtime narrowing chahiye, kyunki checker ne unhe kabhi nahi dekha.

Yeh file plain Node hai. Guard number aur string ko alag branch mein bhejta hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js KindBranch.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function kind(value) {
  if (typeof value === "number") return "narrowed:number:" + value;
  if (typeof value === "string") return "narrowed:string:" + value;
  return "rejected";
}
console.log(kind(199));
console.log(kind("199"));
console.log(kind(null));
```

**Expected output**

```output
narrowed:number:199
narrowed:string:199
rejected
```

## 2. Text price

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Text price
subtitle: Jaise Swiggy text aur number ki jod galat total kaise banati hai dikhaye
nodes: Text | Plus | Total
captions: 199 | concat | wrong
pill: ok | focus
step: 1. Text | Price text ke roop mein aati hai. | focus: 0
step: 2. Plus | JavaScript text ke aage number chipka deta hai. | focus: 1
step: 3. Total | Total 219 nahi, 19920 jaisa ban sakta hai. | focus: 2
:::

### 2.1 String plus number

:::steps
title: String plus number
subtitle: Jaise Swiggy aur String plus number
nodes: Text | Plus | Total
captions: 199 | concat | wrong
pill: ok | focus
step: 1. Text | Price text ke roop mein aati hai. | focus: 0
step: 2. Plus | JavaScript text ke aage number chipka deta hai. | focus: 1
step: 3. Total | Total 219 nahi, 19920 jaisa ban sakta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Concatenation kya hai. Jab plus ki ek side text hoti hai, JavaScript maths ki jagah concatenate karta hai. Swiggy ki 20 ki fee text 199 pe chipak kar 19920 ban sakti hai, jo payable total nahi hai. Result print karke uski length dekho. Teen digit price se chaar digit string ek clue hai. Program crash nahi hota. Galat total shaant dikhta hai, isliye bug zinda rehta hai. Bolte waqt arithmetic ko concatenation se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Learner price + fee likh kar plus sign pe addition ka bharosa kar leta hai. Wahi symbol do kaam karta hai, aur text wala kaam jeet jaata hai jaise hi ek side string ho. Explicit number parse karo, ya text ko plus se pehle reject kar do. Cart ki row jo 19920 rupee dikhati hai woh shaant concatenation se aayi, kisi thrown error se nahi. Plus concatenate karta hai jab koi bhi side text ho, isliye main dono side narrow karke jodta hoon.

### 2.2 Jodne se pehle narrow

:::steps
title: Jodne se pehle narrow
subtitle: Jaise Swiggy aur Jodne se pehle narrow
nodes: Input | Test | Sum
captions: unknown | typeof | 219
pill: ok | focus
step: 1. Input | Price abhi number hai ya text, yeh pata nahi hota. | focus: 0
step: 2. Test | typeof test runtime pe branch chunta hai. | focus: 1
step: 3. Sum | Sirf number branch 199 aur 20 ko 219 banati hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Narrowing hai. Narrowing woh check hai jo ek shape chhodta hai aur aage ki lines ke liye baaki shapes hata deta hai. Swiggy ka total function text 199 ke liye rejected deta hai, aur 219 tab deta hai jab dono inputs number hon. Printed word narrowed padho. Woh word saboot hai ki maths safe branch ke andar baithi thi. Agar parameter type number hota to checker galat call refuse karta. Sample wahi idea runtime test se dikhata hai. Bolte waqt rejected branch ko number branch se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Jo guard hamesha true return kare, woh kuch narrow nahi karta. Branch ka structure safe dikhta hai, lekin dono shapes plus tak pahunch jaati hain. typeof ko string number se test karo, aur addition ko usi block ke andar rakho. Jo fee line if ke bahar ho woh concatenate karti rehti hai, chahe if ke andar wali line careful ho. Safe maths ko narrowed branch ke andar rehna chahiye, uske bagal mein nahi.

Yeh file plain Node hai. Jod sirf tab hoti hai jab dono values number hon. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PriceSum.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function total(price, fee) {
  if (typeof price !== "number" || typeof fee !== "number") return "rejected";
  return "narrowed:" + (price + fee);
}
console.log(total("199", 20));
console.log(total(199, 20));
```

**Expected output**

```output
rejected
narrowed:219
```

## 3. Kya ship hota hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kya ship hota hai
subtitle: Jaise Swiggy types erase hone ke baad kaun si file chalti hai dikhaye
nodes: Annotation | Erase | Ship
captions: source | build | browser
pill: ok | focus
step: 1. Annotation | Annotation sirf source mein hoti hai. | focus: 0
step: 2. Erase | Build annotation hata kar JavaScript chhodta hai. | focus: 1
step: 3. Ship | Browser ke paas type ka naam nahi hota. | focus: 2
:::

### 3.1 Types erase hote hain

:::steps
title: Types erase hote hain
subtitle: Jaise Swiggy aur Types erase hote hain
nodes: Annotation | Erase | Ship
captions: source | build | browser
pill: ok | focus
step: 1. Annotation | Annotation sirf source mein hoti hai. | focus: 0
step: 2. Erase | Build annotation hata kar JavaScript chhodta hai. | focus: 1
step: 3. Ship | Browser ke paas type ka naam nahi hota. | focus: 2
:::

Erasure woh idea hai jiska naam pehle lena chahiye. Erasure ka matlab hai ki emitted JavaScript mein woh type annotations nahi rehte jo checker ne use kiye. Browser mein Swiggy ka bundle JavaScript hota hai, isliye customer ka phone number shabd ko type ki tarah execute nahi karta. Emitted file kholo aur annotation dhoondo. Annotation ka na milna erasure hai, koi tooti hui build nahi. Isliye type error baad mein browser ka khaas message nahi banta jisme type ka naam ho. Bolte waqt source ko bundle se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Learner runtime pe typeof se type padhne ki koshish karta hai aur annotation se jawab expect karta hai. typeof JavaScript value ka tag batata hai, jo erased annotation se alag fact hai. Annotation ke liye checker use karo, aur typeof sirf us value ke liye jo runtime pe sach mein maujood ho. 199 ki price ka typeof runtime pe number hota hai, chahe source annotation zyada wide thi aur phir erase ho gayi. Annotations checker ke liye hain. Runtime tests values dekhte hain, kyunki annotations erase ho chuki hoti hain.

### 3.2 any ek escape hai

:::steps
title: any ek escape hai
subtitle: Jaise Swiggy aur any ek escape hai
nodes: any | unknown | Choice
captions: off | on | habit
pill: ok | focus
step: 1. any | any us value pe check band kar deta hai. | focus: 0
step: 2. unknown | unknown use se pehle check maangta hai. | focus: 1
step: 3. Choice | Roz ki choice unknown hoti hai jab shape pata na ho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam any hai. any checker se kehta hai ki is value ki comparison band karo, isliye baad ka galat use paar ho jaata hai. Swiggy ki price agar any ho to fee ke saath text ki tarah jud sakti hai, aur editor shaant rehta hai. File mein any shabd dhoondo. Har hit woh jagah hai jahan checker se doosri taraf dekhne ko kaha gaya. unknown uska strict padosi hai. Value rakh sakte ho, lekin field padhne ya jodne se pehle narrow karna hota hai. Bolte waqt any ko unknown se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jo file any se bhari ho woh typed lagti hai kyunki filename ts pe khatam hota hai. Tool maujood hai, lekin jo lines matter karti hain unpe escape hatch khula hai. Boundaries pe any ki jagah unknown rakho, phir narrow karo, aur any sirf documented bridge ke liye chhod do. JSON se aaya cart payload unknown ke liye strong jagah hai, kyunki network lagbhag kuch bhi bhej sakta hai. any check ko band karta hai. unknown value rakhta hai aur use se pehle narrowing force karta hai.

## 4. Kaise bolna hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kaise bolna hai
subtitle: Jaise Swiggy interview mein do pal ka naam kaise lena hai dikhaye
nodes: Check | Erase | Run
captions: first | middle | last
pill: ok | focus
step: 1. Check | Pehle check ka naam lo. | focus: 0
step: 2. Erase | Beech mein bolo ki types erase ho jaati hain. | focus: 1
step: 3. Run | Aakhir mein bolo ki JavaScript chalti hai. | focus: 2
:::

### 4.1 Ek sentence

:::steps
title: Ek sentence
subtitle: Jaise Swiggy aur Ek sentence
nodes: Check | Erase | Run
captions: first | middle | last
pill: ok | focus
step: 1. Check | Pehle check ka naam lo. | focus: 0
step: 2. Erase | Beech mein bolo ki types erase ho jaati hain. | focus: 1
step: 3. Run | Aakhir mein bolo ki JavaScript chalti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Ek useful interview sentence check, erasure, aur run ka naam isi order mein leti hai. Aap keh sakte ho ki Swiggy ki price editor mein check hoti hai, bundle mein erase hoti hai, aur runtime guard ke baad hi judti hai. Sentence ek baar bina dekhe bolo. Agar erasure chhoot gayi to kahani abhi aadhi gayab hai. Private metric ya company diagram ki zaroorat nahi hai. Teen shabdon ka order hi jawab hai. Bolte waqt check ko run se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Har TypeScript flag ki lambi speech teen step ki kahani ko chhupa deti hai. Interviewer ne poocha ki failure kahan rehti hai, aur flag list kisi aur sawal ka jawab hai. Pehle teen step wali sentence do. Flag ka naam tab do jab woh poochen ki strict mode kya badalta hai. Cart bug ki kahani saaf rehti hai jab aap check, erase, phir run kaho, aur ruk jao. Pehle check, bundle mein erase, aur baad mein JavaScript ki tarah run.

### 4.2 Galat picture

:::steps
title: Galat picture
subtitle: Jaise Swiggy aur Galat picture
nodes: Picture | Split | Habit
captions: one clock | two clocks | boundary
pill: ok | focus
step: 1. Picture | Galat picture mein ek hi clock hoti hai. | focus: 0
step: 2. Split | Sahi picture mein check aur run alag hain. | focus: 1
step: 3. Habit | Bahar se aayi value pe guard likhne ki aadat rakho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The wrong picture hai. Galat picture kehti hai ki type error aur thrown exception ek hi time pe ek hi event hain. Jo Swiggy interview answer editor underline ke liye browser ko blame kare, woh yahi galat picture use kar raha hai. Agar aapki sentence mein sirf ek verb run ho, to aapne checker shayad chhod diya hai. Paper pe do boxes banao, unpe check aur run likho, aur beech ke arrow pe erasure rakho. Bolte waqt ek clock ko do clocks se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Strict mode ko magic switch bola jaata hai jo har bug pakad leta hai, server ke galat data ko bhi. Strict mode checker ko badalta hai. Page ship hone ke baad woh network ko nahi dekhta. Kaho ki strict mode source mein zyada mismatches pakadta hai, aur boundary guards bahar ki values pakadte hain. Cart ko typed coupon ke liye runtime test chahiye rehta hai, chahe project strict settings use kare. Strict mode check ko mazboot karta hai. Woh boundary ke runtime guard ki jagah nahi leta.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Types are checked before the program runs. | Yeh line check aur run ka order batati hai.
line: The running file is plain JavaScript. | Bundle mein annotations nahi rehti, yeh erasure hai.
line: A red underline is not a stack trace. | Editor ki mark console ki galti nahi hoti.
line: I narrow a string before I add it. | Text ko jodne se pehle narrow karna hota hai.
line: any turns the check off for that value. | any checker ko us value se door kar deta hai.
line: unknown forces a check before use. | unknown use se pehle check maangta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do pal.** The checker woh idea hai jiska naam pehle lena chahiye. Checker woh program hai jo annotations padhta hai aur unhe value ke use se compare karta hai. Swiggy cart ki file mein number wali price parameter ko text coupon galti se pass nahi karna chahiye. Agar mark save pe dikhe, to aapne compile time apni aankhon se dekh liya hai. Abhi total mein kuch juda nahi hai, isliye customer is failure se galat fee nahi dekh sakta. Bolte waqt annotation ko chalta hua total se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Text price.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Concatenation kya hai. Jab plus ki ek side text hoti hai, JavaScript maths ki jagah concatenate karta hai. Swiggy ki 20 ki fee text 199 pe chipak kar 19920 ban sakti hai, jo payable total nahi hai. Result print karke uski length dekho. Teen digit price se chaar digit string ek clue hai. Program crash nahi hota. Galat total shaant dikhta hai, isliye bug zinda rehta hai. Bolte waqt arithmetic ko concatenation se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kya ship hota hai.** Erasure woh idea hai jiska naam pehle lena chahiye. Erasure ka matlab hai ki emitted JavaScript mein woh type annotations nahi rehte jo checker ne use kiye. Browser mein Swiggy ka bundle JavaScript hota hai, isliye customer ka phone number shabd ko type ki tarah execute nahi karta. Emitted file kholo aur annotation dhoondo. Annotation ka na milna erasure hai, koi tooti hui build nahi. Isliye type error baad mein browser ka khaas message nahi banta jisme type ka naam ho. Bolte waqt source ko bundle se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolna hai.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Ek useful interview sentence check, erasure, aur run ka naam isi order mein leti hai. Aap keh sakte ho ki Swiggy ki price editor mein check hoti hai, bundle mein erase hoti hai, aur runtime guard ke baad hi judti hai. Sentence ek baar bina dekhe bolo. Agar erasure chhoot gayi to kahani abhi aadhi gayab hai. Private metric ya company diagram ki zaroorat nahi hai. Teen shabdon ka order hi jawab hai. Bolte waqt check ko run se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Compile time ka matlab kya hai?

:::answer
**Jawab:** Compile time woh pal hai jab checker file padhta hai aur program chala nahi hota.

1. Pehle yeh dekho ki terminal khaali hai ya nahi.
2. Editor ki laal line ko result maano, yeh check hai.
3. Is mark ko stack trace mat kaho, woh baad mein hoti hai.

**Edges:** Network se aayi value is pal maujood nahi hoti.
:::

2. Runtime kab shuru hota hai?

:::answer
**Jawab:** Runtime tab shuru hota hai jab Node ya browser emitted JavaScript ko sach mein chalata hai.

1. Build ke baad wali file ko dekho, types wahan nahi hoti.
2. Print ya stack trace yeh saboot hai ki run shuru ho gaya.
3. typeof ko runtime test samjho, yeh annotation nahi hai.

**Edges:** Agar program throw kare to yeh runtime hai, compile time nahi.
:::

3. 199 text aur 20 number ki jod kya karti hai?

:::answer
**Jawab:** JavaScript unhe jod kar 219 nahi banata, balki text 19920 bana sakta hai.

1. Plus tab concatenate karta hai jab ek side text ho.
2. Result ki length dekho, yeh clue hai.
3. Crash ka wait mat karo, galat total shaant hota hai.

**Edges:** Dono side number hon to result 219 hota hai.
:::

4. Narrowing ka matlab kya hai?

:::answer
**Jawab:** Narrowing woh check hai jo aage ki lines ke liye ek hi shape chhodta hai.

1. typeof se branch chuno, yeh runtime pe hota hai.
2. Maths ko usi branch ke andar rakho.
3. Print mein narrowed shabd ko saboot maano.

**Edges:** Hamesha true wala guard kuch narrow nahi karta.
:::

5. Erasure ka matlab kya hai?

:::answer
**Jawab:** Erasure ka matlab hai ki emitted JavaScript mein type annotations ab nahi rehte.

1. Source mein annotation dekho, woh checker ke liye hai.
2. Bundle mein wahi annotation dhoondo, woh nahi milegi.
3. typeof se annotation wapas pane ki koshish mat karo.

**Edges:** Browser type ka naam execute nahi karta.
:::

6. any aur unknown mein farak kya hai?

:::answer
**Jawab:** any check band karta hai, aur unknown use se pehle narrowing maangta hai.

1. File mein any dhoondo, wahan checker ne doosri taraf dekha hai.
2. JSON boundary pe unknown rakho, yeh safer hai.
3. Use se pehle typeof lagao, phir maths karo.

**Edges:** Filename ts ho to bhi any check ko band kar deta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek function likho jo text price ko reject kare aur number price mein fee jod kar print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Swiggy ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Compile time aur runtime mein farak kya hai?
---
Seedha jawab yeh hai. Compile time check hai, aur runtime woh baad ka pal hai jab JavaScript sach mein chalti hai. Type mark tab bhi ho sakta hai jab terminal khaali ho, isliye yeh dono failure ek event nahi hain. Swiggy jaisa chhota scene yeh point pakad leta hai. Text price editor mein mark hoti hai, usse pehle ki koi customer cart pe galat fee dekhe. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Thrown exception runtime ka event hota hai, chahe checker source ko pehle hi accept kar chuka ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Checker woh value nahi dekh sakta jo sirf network call ya keystroke ke baad aati hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab price text field se aaye, fee jodne se pehle us boundary pe use narrow karo.
:::

:::qa
Kya browser TypeScript chalata hai?
---
Seedha jawab yeh hai. Browser us JavaScript ko chalata hai jo build emit karti hai, source ki annotations ko nahi. Annotations erase ho jaati hain, isliye phone number shabd ko type ki tarah execute nahi karta. Swiggy jaisa chhota scene yeh point pakad leta hai. Cart bundle do numbers tab jod pata hai kyunki emitted code mein values rehti hain, types nahi. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Page load ke baad customer jo text likhe, uske liye runtime typeof test phir bhi chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Erasure checker ka knowledge hata deti hai, aur naya input source mein kabhi tha hi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab live cart debug karo, bundle mein values aur guards dhoondo, type names nahi.
:::

:::qa
String aur number ka plus itna khatarnak kyun hai?
---
Seedha jawab yeh hai. Plus concatenate karta hai jab koi bhi side text ho, isliye 199 aur 20 text 19920 ban sakte hain. Program throw nahi karta, aur shaant galat total review mein aasani se chhoot jaata hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Text price pe chipki delivery fee ek bada rupee figure dikhati hai jo kisi ne order nahi kiya. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Jo guard plus ke bagal mein ho, uske around nahi, woh text ko phir bhi paar kar deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf narrowed branch ke andar ki lines us test se protected hoti hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab field text ho sakti ho, plus chalne se pehle use reject karo ya parse karo.
:::

:::qa
any ko kyun avoid karte hain?
---
Seedha jawab yeh hai. any checker se doosri taraf dekhne ko kehta hai, isliye us value ka galat use allowed ho jaata hai. File phir bhi ts pe khatam ho sakti hai aur typed lag sakti hai, jabki important lines unchecked hon. Swiggy jaisa chhota scene yeh point pakad leta hai. any wali price fee ke saath concatenate ho sakti hai aur editor shaant reh jayega. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. unknown wahi escape nahi hai. Woh value rakhta hai aur use se pehle narrowing maangta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. JSON payload mein lagbhag kuch bhi ho sakta hai, isliye boundary any nahi honi chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab untyped JavaScript se paar jana ho, bridge ko document karo aur use chhota rakho.
:::

:::qa
Strict mode kya pakadta hai aur kya nahi?
---
Seedha jawab yeh hai. Strict mode checker se kehta hai ki jo source aapne likhi hai usme zyada mismatches reject karo. Bundle ship hone ke baad woh keystrokes ya network payloads nahi dekhta. Swiggy jaisa chhota scene yeh point pakad leta hai. Cart project strict ho sakta hai aur phir bhi coupon box pe guard chahiye jo text return karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Strict mode ko har bug ka finder kehna, server ke galat data samet, galat picture hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Checker aur runtime alag facts dekhte hain, aur strict mode sirf pehle wale ko mazboot karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value boundary paar kare, runtime narrowing jodo chahe strict mode on ho.
:::

:::qa
Interview mein types ko ek line mein kaise samjhaoge?
---
Seedha jawab yeh hai. Types pehle check hote hain, bundle se erase ho jaate hain, aur browser baad mein plain JavaScript chalata hai. Yeh order batata hai ki failure kahan rehti hai, bina har compiler flag ke tour ke. Swiggy jaisa chhota scene yeh point pakad leta hai. Cart price editor mein mark hoti hai, bundle mein gayab hoti hai, aur guard ke baad hi judti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Jo speech sirf run kahe woh checker chhod deti hai, aur jo sirf check kahe woh naya input chhod deti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bahar ki values ko runtime test chahiye rehta hai, kyunki erasure ne annotations hata di hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab woh case maangen, text 199 plus 20 ki fee chalao, aur 19920 ko 219 ke saamne dikhao.
:::

