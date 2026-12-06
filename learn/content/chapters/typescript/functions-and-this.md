---
title: "Functions aur this"
slug: functions-and-this
section: typescript
code: js
description: "Function type parameters aur return likhti hai. Optional tip ka default hota hai. this call style se banta hai, annotation se nahi."
tags: [typescript, functions, this, optional]
---

## Introduction

A function type woh idea hai jiska naam pehle lena chahiye. Function type arguments aur return ka naam leti hai, taaki checker fare compute hone se pehle galat call reject kar sake. Jo Ola fare kilometres ko number maange use text 3 reject karna chahiye, jo sample rejected print karta hai. Body se pehle signature padho. Agar yeh na pata chale ki bahar kya aayega, to type khatam nahi hui. Signature compile time hai aur erase ho jaati hai. Sample ke andar ka typeof test woh runtime partner hai jo sach mein branch karta hai. Bolte waqt signature ko runtime guard se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. this ko aisi compile-time value maan liya jaata hai jo call ke style se kabhi bigdegi nahi. Annotation expected this ko describe kar sakti hai, lekin call expression hi use runtime pe bind karti hai. Methods ko method ki tarah call karo, ya bind karo, aur arrow tab use karo jab aap surrounding value chahte ho. Ola sample method:5 print karta hai, phir bare call pe TypeError, phir bound:6, phir arrow:6. Function type arguments check karti hai. this is baat se decide hota hai ki function kaise call hui.

## 1. Function ki shape

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Function ki shape
subtitle: Jaise Ola km aur tip fare ko kaise milte hain dikhaye
nodes: km | Tip | Out
captions: number | optional | total
pill: ok | focus
step: 1. km | Kilometres number hone chahiye. | focus: 0
step: 2. Tip | Tip optional hai aur number ho sakti hai. | focus: 1
step: 3. Out | Return narrowed total hota hai. | focus: 2
:::

### 1.1 Parameters aur return

:::steps
title: Parameters aur return
subtitle: Jaise Ola aur Parameters aur return
nodes: km | Tip | Out
captions: number | optional | total
pill: ok | focus
step: 1. km | Kilometres number hone chahiye. | focus: 0
step: 2. Tip | Tip optional hai aur number ho sakti hai. | focus: 1
step: 3. Out | Return narrowed total hota hai. | focus: 2
:::

Fare signature woh idea hai jiska naam pehle lena chahiye. Fare signature kehti hai kilometres number hai, tip gayab ho sakti hai, aur safal return number hai. Teen Ola kilometres bina tip ke narrowed:30 print karte hain, aur tip 5 ke saath narrowed:35. Text 3 bhejo. Sample rejected print karta hai, jo woh branch hai jisne text ko multiply karne se mana kiya. Agar parameter number hota to checker us text call ko mark karta. Guard wahi hai jo erasure ke baad rehta hai. Bolte waqt parameters ko return se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Tip optional hai, isliye text samet koi bhi value accept karke jod di jaati hai. Optional ka matlab hai argument gayab ho sakta hai. Iska matlab yeh nahi ki argument koi bhi type ho sakta hai. Sirf undefined case ko zero default do, aur jo tip number na ho use reject karo. Ola fare pe text tip shaant zero nahi banni chahiye, warna rider ka charge bina nishaan ke kam ho jayega. Optional ka matlab absent ya present hai. Present ko phir bhi type se match karna hota hai.

Yeh file plain Node hai. Optional tip missing ho to zero maana jaata hai, text km reject hota hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FareTip.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function fare(km, tip) {
  const extra = tip === undefined ? 0 : tip;
  if (typeof km !== "number" || typeof extra !== "number") return "rejected";
  return "narrowed:" + (km * 10 + extra);
}
console.log(fare(3));
console.log(fare(3, 5));
console.log(fare("3", 5));
```

**Expected output**

```output
narrowed:30
narrowed:35
rejected
```

### 1.2 Default aur galat type

:::steps
title: Default aur galat type
subtitle: Jaise Ola aur Default aur galat type
nodes: Absent | Number | Text
captions: zero | add | stop
pill: ok | focus
step: 1. Absent | Tip na ho to extra zero hota hai. | focus: 0
step: 2. Number | Number tip total mein judti hai. | focus: 1
step: 3. Text | Text tip rejected hoti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A default hai. Default gayab argument ko bharta hai. Use present galat type ko chupchap rewrite nahi karna chahiye. Jo Ola caller tip na de woh 10 per kilometre deta hai. Jo 5 de woh extra jaan kar deta hai. undefined ko string se compare karo. Is lesson mein sirf undefined ko default lena chahiye. Woh comparison runtime hai. Parameter pe question mark compile-time tarika hai yeh kehne ka ki argument gayab ho sakta hai. Bolte waqt absent ko galat type se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Sab kuch pe Number(tip) laga diya jaata hai, isliye text five NaN ban jaata hai aur total NaN. Jo conversion zor se fail na ho woh buri tip ko shaant not-a-number result mein chhupa deta hai. typeof number test karo, ya parse karke NaN reject karo, aur buri tip pe rejected print karo. Rider ko buri tip pe saaf error dikhni chahiye, Ola receipt pe NaN fare nahi. Main sirf undefined ko default deta hoon. Jo present value number na ho use reject karta hoon.

## 2. this

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: this
subtitle: Jaise Ola method call aur nangi call ka farak dikhaye
nodes: Call | Bare | Bind
captions: method | throw | back
pill: ok | focus
step: 1. Call | ride.add() this ko ride pe set karti hai. | focus: 0
step: 2. Bare | Alag function strict mode mein throw karti hai. | focus: 1
step: 3. Bind | bind object ko wapas laata hai. | focus: 2
:::

### 2.1 Method call

:::steps
title: Method call
subtitle: Jaise Ola aur Method call
nodes: Call | Bare | Bind
captions: method | throw | back
pill: ok | focus
step: 1. Call | ride.add() this ko ride pe set karti hai. | focus: 0
step: 2. Bare | Alag function strict mode mein throw karti hai. | focus: 1
step: 3. Bind | bind object ko wapas laata hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Method this kya hai. Jab aap function ko method ki tarah call karte ho, this dot se pehle wala object hota hai. Yeh runtime rule hai. Ola ride 4 km se shuru hoti hai. ride.add() method:5 print karti hai kyunki this ride thi. Function ko fn mein copy karke fn() call karo. Sample strict mode mein lost:TypeError print karta hai. bind us call ko theek karta hai. Agli line bound:6 print karti hai, matlab this phir ride thi aur kilometre badha. Bolte waqt method call ko bare call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. this: Ride annotation pe bharosa kar liya jaata hai ki timer callback ke andar this sahi rahega. Annotation erase ho jaati hai. Timer function ko bina ride ke, dot ke bina, call karta hai. Bound function pass karo, ya aisa arrow jo surrounding scope se ride padhe. Jo Ola meter callback bound na ho woh throw karta hai ya galat target update karta hai, chahe source mein this: Ride likha ho. this annotation checker ki madad karti hai. bind ya arrow runtime target decide karte hain.

Yeh file plain Node hai. Method call this set karti hai, nangi call throw karti hai, bind aur arrow alag hain. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js RideThis.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
const ride = {
  km: 4,
  add() {
    this.km += 1;
    return this.km;
  },
};
console.log("method:" + ride.add());
let lost = "ok";
try {
  const fn = ride.add;
  fn();
} catch (error) {
  lost = error.name;
}
console.log("lost:" + lost);
console.log("bound:" + ride.add.bind(ride)());
const arrow = () => "arrow:" + ride.km;
console.log(arrow());
```

**Expected output**

```output
method:5
lost:TypeError
bound:6
arrow:6
```

### 2.2 Arrow

:::steps
title: Arrow
subtitle: Jaise Ola aur Arrow
nodes: Outer | Move | Method
captions: ride | same | own
pill: ok | focus
step: 1. Outer | Arrow bahar ki ride ko pakadti hai. | focus: 0
step: 2. Move | Use alag variable mein rakhne se km nahi badalta. | focus: 1
step: 3. Method | Method ko alag karne se this toot jaata hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition An arrow hai. Arrow this call se nahi leti. Woh us jagah ke this ya variables use karti hai jahan woh likhi gayi. Sample ki arrow arrow:6 print karti hai kyunki woh bound call ke baad outer variable ride.km padhti hai. Arrow ko doosre variable mein dekar call karo. Printed kilometres ride se jude rehte hain, naye variable se nahi. Isliye arrows un object methods ke liye kamzor hain jinhe apna this chahiye, aur un callbacks ke liye acchi hain jinhe outer ride chahiye. Bolte waqt arrow callback ko method se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Object method ko arrow se likh diya jaata hai, phir this.km padha jaata hai aur object target nahi hota. Arrow ne outer this ko pakad liya, jo woh ride nahi hai jise aap update karna chahte the. Object methods ko methods ki tarah likho. Arrows un callbacks ke liye rakho jo outer ride variable dekhein. Ola ride object ko add() method ki tarah use karna chahiye, aur button callback arrow ho sakta hai jo ride.add() call kare. Methods this call se lete hain. Arrows surrounding binding rakhte hain.

## 3. Callbacks

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Callbacks
subtitle: Jaise Ola handler ko number dena aur return ko chhodna dikhaye
nodes: Arg | void | Call
captions: number | ignore | site
pill: ok | focus
step: 1. Arg | Handler ko fare number milta hai. | focus: 0
step: 2. void | void ka matlab return ignore karo. | focus: 1
step: 3. Call | Call site return ko assign nahi karti. | focus: 2
:::

### 3.1 Callback ka type

:::steps
title: Callback ka type
subtitle: Jaise Ola aur Callback ka type
nodes: Arg | void | Call
captions: number | ignore | site
pill: ok | focus
step: 1. Arg | Handler ko fare number milta hai. | focus: 0
step: 2. void | void ka matlab return ignore karo. | focus: 1
step: 3. Call | Call site return ko assign nahi karti. | focus: 2
:::

A callback type woh idea hai jiska naam pehle lena chahiye. Callback type batati hai handler ko kaun sa argument milega aur kya koi uske return ko use karega. Ola pay button number fare handler ko de sakta hai, aur button ko wapas value ki zaroorat nahi. Agar handler type void kahe, to jo line call ka result store kare woh us value ko use kar rahi hai jise type ne ignore karne ko kaha. void ka matlab yeh nahi ki function return kar hi na sake. Matlab yeh hai ki caller us return pe depend na kare. Bolte waqt argument ko ignored return se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Click handler ko fare number return karte hue type kiya jaata hai, aur button us return se screen update karta hai. Event handlers aksar void hote hain. Return pe depend karna button ko us value se jodta hai jo use mil hi na sake. Handler ko khud state update karne do, ya result tabhi return karo jab type kahe ki caller use karega. Ola button void handler ko fare dekar call kar sakta hai, aur handler number wapas diye bina receipt set kar sakta hai. Agar callback type void ho to main return nahi padhta. Argument type hi woh hissa hai jise main maanta hoon.

### 3.2 Call style

:::steps
title: Call style
subtitle: Jaise Ola aur Call style
nodes: Dot | Bare | Fix
captions: method | loose | bind
pill: ok | focus
step: 1. Dot | Dot wali call method style hai. | focus: 0
step: 2. Bare | Bina dot ki call bare style hai. | focus: 1
step: 3. Fix | bind bare call ko method jaisa banata hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Call style hai. Call style call ka runtime roop hai: object dot method, ya bare function call, aur this usi roop ke peeche chalti hai. Jo Ola timer ride.add store karke baad mein call kare woh bare call hai jab tak aapne bound function store na kiya ho. Dot call pe dhoondo, function ki janam jagah pe nahi. Call site this decide karti hai. TypeScript compile time pe this parameter check kar sakta hai, aur woh check timer chalne se pehle erase ho jaata hai. Bolte waqt call site ko annotation se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Function unit test mein sahi hai jo ride.add() call kare, aur us button mein toot jaati hai jo ride.add pass kare. Test ne method style use kiya. Button ne bare style. add ka source text nahi badla. Bare call ko bhi test karo, aur ride.add.bind(ride) pass karo ya chhota arrow jo ride.add() call kare. Ola pay button ko aisi function milni chahiye jo button ke bina dot ke call karne pe bhi ride update kare. Main method call aur bare call dono test karta hoon, kyunki this call site ke peeche chalti hai.

## 4. Bolne ka tarika

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Bolne ka tarika
subtitle: Jaise Ola signature aur this ko alag sentence mein kaise bolein dikhaye
nodes: Args | This | Guard
captions: first | second | third
pill: ok | focus
step: 1. Args | Pehle arguments aur return bolo. | focus: 0
step: 2. This | Phir this ko call style se jodo. | focus: 1
step: 3. Guard | Aakhir mein runtime guard ka naam lo. | focus: 2
:::

### 4.1 Do sentences

:::steps
title: Do sentences
subtitle: Jaise Ola aur Do sentences
nodes: Args | This | Guard
captions: first | second | third
pill: ok | focus
step: 1. Args | Pehle arguments aur return bolo. | focus: 0
step: 2. This | Phir this ko call style se jodo. | focus: 1
step: 3. Guard | Aakhir mein runtime guard ka naam lo. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence function type cover karti hai. Doosri this cover karti hai, kyunki woh alag jagah fail hote hain. Aap keh sakte ho Ola fare number leta hai aur number deta hai, aur phir keh sakte ho meter method ko method call ya bind chahiye. Agar aapka jawab sirf types bole, to rukne se pehle call-style wali sentence jodo. Sample hi saboot hai: text kilometres pe rejected, bare method pe TypeError, aur bind ke baad number. Bolte waqt function type ko call style se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Ek hi sentence kehti hai TypeScript this ko theek kar deta hai, isliye interview answer wahin ruk jaata hai. Checker this parameter ke baare mein warn kar sakta hai. Woh runtime pe timer ke andar nahi baithta. Kaho checker warn karta hai, aur kaho bind ya arrow wahi hai jo chalte callback ko chahiye. Ola callback ki kahani adhuri hai agar aap yeh na batao ki button function ko kaise call karega. Types arguments check karte hain. Call site this decide karti hai.

### 4.2 Galat this

:::steps
title: Galat this
subtitle: Jaise Ola aur Galat this
nodes: Test | Button | Both
captions: dot | bare | check
pill: ok | focus
step: 1. Test | Test dot ke saath pass ho sakta hai. | focus: 0
step: 2. Button | Button bina dot ke fail ho sakta hai. | focus: 1
step: 3. Both | Dono call styles ko check karo. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The mismatch hai. Aam mismatch woh method hai jo seedhe test mein chalti hai aur tab fail hoti hai jab button wahi function baad mein call kare. Jo Ola pay button ride.add bina bind ke le, woh TypeError path pe jayega jise sample lost:TypeError print karta hai. Test mein button wali call dohrao: function ko object se utaro, phir call karo. Button banne se pehle ise theek karo. Bound function store karo, ya aisa arrow store karo jo method ko dot ke saath call kare. Bolte waqt seedha test ko button call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Catch block TypeError ko chhupa deta hai aur screen successful payment dikha deti hai. Error ko nigal lena galat this ko completed fare jaisa dikha deta hai. Development mein bare call ko fail hone do, aur production button ko bound function do taaki woh throw na kare. Ola receipt kilometres tab update kare jab call ka this sahi ho, nigli hui exception ke baad nahi. Main lost this ko chhupata nahi. Main function bind karta hoon ya method ko dot ke saath call karta hoon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A function type names the arguments and the return. | Signature compile time pe check karti hai.
line: Optional means the argument may be absent, not that it may be any type. | Tip gayab ho sakti hai, text nahi honi chahiye.
line: A method call sets this to the object before the dot. | Bare call strict mode mein throw karti hai.
line: An arrow keeps the surrounding binding. | Arrow apna this nahi banati.
line: If the callback is void, I do not read the return. | Argument use hota hai, return nahi.
line: I test the method call and the bare call. | Button aksar bina dot ke call karta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Function ki shape.** Fare signature woh idea hai jiska naam pehle lena chahiye. Fare signature kehti hai kilometres number hai, tip gayab ho sakti hai, aur safal return number hai. Teen Ola kilometres bina tip ke narrowed:30 print karte hain, aur tip 5 ke saath narrowed:35. Text 3 bhejo. Sample rejected print karta hai, jo woh branch hai jisne text ko multiply karne se mana kiya. Agar parameter number hota to checker us text call ko mark karta. Guard wahi hai jo erasure ke baad rehta hai. Bolte waqt parameters ko return se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. this.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Method this kya hai. Jab aap function ko method ki tarah call karte ho, this dot se pehle wala object hota hai. Yeh runtime rule hai. Ola ride 4 km se shuru hoti hai. ride.add() method:5 print karti hai kyunki this ride thi. Function ko fn mein copy karke fn() call karo. Sample strict mode mein lost:TypeError print karta hai. bind us call ko theek karta hai. Agli line bound:6 print karti hai, matlab this phir ride thi aur kilometre badha. Bolte waqt method call ko bare call se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Callbacks.** A callback type woh idea hai jiska naam pehle lena chahiye. Callback type batati hai handler ko kaun sa argument milega aur kya koi uske return ko use karega. Ola pay button number fare handler ko de sakta hai, aur button ko wapas value ki zaroorat nahi. Agar handler type void kahe, to jo line call ka result store kare woh us value ko use kar rahi hai jise type ne ignore karne ko kaha. void ka matlab yeh nahi ki function return kar hi na sake. Matlab yeh hai ki caller us return pe depend na kare. Bolte waqt argument ko ignored return se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Bolne ka tarika.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence function type cover karti hai. Doosri this cover karti hai, kyunki woh alag jagah fail hote hain. Aap keh sakte ho Ola fare number leta hai aur number deta hai, aur phir keh sakte ho meter method ko method call ya bind chahiye. Agar aapka jawab sirf types bole, to rukne se pehle call-style wali sentence jodo. Sample hi saboot hai: text kilometres pe rejected, bare method pe TypeError, aur bind ke baad number. Bolte waqt function type ko call style se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Function type kya likhti hai?

:::answer
**Jawab:** Function type parameters ka type aur return ka type likhti hai, taaki call galat value na bheje.

1. km number hona chahiye.
2. Return bhi number hona chahiye jab fare number ho.
3. Text km sample mein rejected hota hai.

**Edges:** Signature any ho to body careful ho aur caller unsafe rahe.
:::

2. Optional parameter ka matlab kya hai?

:::answer
**Jawab:** Optional parameter chhoot sakta hai, aur function ko us case ka ek clear default chahiye.

1. Tip na ho to extra zero hai.
2. Tip 5 ho to total 35 hota hai teen km pe.
3. Default aur galat type ek cheez nahi hain.

**Edges:** Text tip ko zero maan lena chhupa hua bug hai.
:::

3. this method call mein kya hota hai?

:::answer
**Jawab:** Method call this ko us object pe set karti hai, aur nangi call strict mode mein throw karti hai.

1. ride.add pehli call method:5 print karti hai.
2. Alag ki hui function TypeError deti hai.
3. bind usi object ko wapas pakda deta hai.

**Edges:** this compile-time annotation se apne aap set nahi hota.
:::

4. Arrow function this ko kahan se leti hai?

:::answer
**Jawab:** Arrow apna this nahi banati, woh bahar wale scope ka binding use karti hai.

1. Sample ki arrow ride.km padhti hai.
2. Use alag variable mein rakhne se target nahi badalta.
3. Method ko alag karne se target toot jaata hai.

**Edges:** Arrow ko baad mein bind karke naya this nahi milta.
:::

5. Callback type kya check karti hai?

:::answer
**Jawab:** Callback type batati hai argument kya hoga aur return use hoga ya nahi.

1. Click handler ko fare number mil sakta hai.
2. void ka matlab hai return ko ignore karo.
3. Return ko assign mat karo jab type void ho.

**Edges:** void function kabhi value return kar sakti hai, caller use na padhe.
:::

6. Compile time pe this ka kya hota hai?

:::answer
**Jawab:** this ki annotation checker ko batati hai, lekin asal this call ke style se runtime pe banta hai.

1. ride.add() method style hai.
2. fn() bare style hai aur strict mode mein throw karti hai.
3. Annotation erase ho jaati hai, call style rehta hai.

**Edges:** Sahi annotation galat call ko runtime pe nahi bachati.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek fare function likho jo tip na ho to 3 km ko 30 banaye aur tip 5 pe 35. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Ola ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Parameter aur return ko alag kyun rakhte hain?
---
Seedha jawab yeh hai. Function type parameters ka type aur return ka type likhti hai, taaki call galat value na bheje. km number hona chahiye. Ola jaisa chhota scene yeh point pakad leta hai. Return bhi number hona chahiye jab fare number ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Signature any ho to body careful ho aur caller unsafe rahe. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Text km sample mein rejected hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab fare likho, km ko number rakho aur text ko guard se pehle rok do.
:::

:::qa
Tip na bhejein to fare kya kare?
---
Seedha jawab yeh hai. Optional parameter chhoot sakta hai, aur function ko us case ka ek clear default chahiye. Tip na ho to extra zero hai. Ola jaisa chhota scene yeh point pakad leta hai. Tip 5 ho to total 35 hota hai teen km pe. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Text tip ko zero maan lena chhupa hua bug hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Default aur galat type ek cheez nahi hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab tip aaye, use number narrow karo, warna rejected do.
:::

:::qa
Function ko object se alag karne pe this kyun toot ta hai?
---
Seedha jawab yeh hai. Method call this ko us object pe set karti hai, aur nangi call strict mode mein throw karti hai. ride.add pehli call method:5 print karti hai. Ola jaisa chhota scene yeh point pakad leta hai. Alag ki hui function TypeError deti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. this compile-time annotation se apne aap set nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. bind usi object ko wapas pakda deta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab callback chahiye, bind karo ya arrow use karo jo bahar ka ride pakde.
:::

:::qa
Arrow aur method mein this ka farak kya hai?
---
Seedha jawab yeh hai. Arrow apna this nahi banati, woh bahar wale scope ka binding use karti hai. Sample ki arrow ride.km padhti hai. Ola jaisa chhota scene yeh point pakad leta hai. Use alag variable mein rakhne se target nahi badalta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Arrow ko baad mein bind karke naya this nahi milta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Method ko alag karne se target toot jaata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab object ka method likho, normal method rakho. Jab bahar ki value chahiye, arrow rakho.
:::

:::qa
void return wale callback se value kyun na len?
---
Seedha jawab yeh hai. Callback type batati hai argument kya hoga aur return use hoga ya nahi. Click handler ko fare number mil sakta hai. Ola jaisa chhota scene yeh point pakad leta hai. void ka matlab hai return ko ignore karo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. void function kabhi value return kar sakti hai, caller use na padhe. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Return ko assign mat karo jab type void ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button fare banaye, handler ko number do aur uske return ko mat pakdo.
:::

:::qa
this ki annotation aur runtime this alag kyun hain?
---
Seedha jawab yeh hai. this ki annotation checker ko batati hai, lekin asal this call ke style se runtime pe banta hai. ride.add() method style hai. Ola jaisa chhota scene yeh point pakad leta hai. fn() bare style hai aur strict mode mein throw karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sahi annotation galat call ko runtime pe nahi bachati. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Annotation erase ho jaati hai, call style rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab callback register karo, call style ko bind se method jaisa banao.
:::

