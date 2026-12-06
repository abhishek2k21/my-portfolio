---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "Do results store hote hain aur fixed order mein print hote hain. Koi thread nahi, koi race nahi."
tags: [parallel, order, junit]
---

## Introduction

Parallel ka matlab kai tests ek saath chalna, taaki suite tez ho. Race ka matlab do threads ek cheez ek saath likhen aur order har run pe badle. Is page pe race nahi hai. ParallelJoin do strings store karta hai, checkout passed aur search passed, phir unhe 1 aur 2 ke fixed order mein print karta hai, aur aakhir mein joined checkout passed then search passed. ParallelFixed array mein search phir checkout print karta hai aur order fixed. Dono concept-model hain. Koi Thread.start nahi. Uber ki live ride nahi. Classroom results hain.

Fresher parallel lagate hi suite ko tez samajhta hai aur flaky ko nahi dekhta. Shared cart, shared coupon, static field, yeh sab parallel mein tut te hain. Uber jaisi app mein do rides ek driver object share na karen. Aap pehle independent tests banao, phir parallel. Yahan aap parallel ka result dikhate ho bina race ke, taaki output match kare. Asli threads is course mein mana hain kyunki stdout ka order guarantee nahi hota. Store, phir print. Yahi join hai.

## 1. Store phir print

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Store phir print
subtitle: Jaise Uber do results dikhaye
nodes: First | Second | Line | Same
captions: checkout | search | joined | always
pill: ok | focus
step: 1. First | 1 checkout passed. | focus: 0
step: 2. Second | 2 search passed. | focus: 1
step: 3. Line | joined, then, ek line hai. | focus: 2
step: 4. Same | Har run yahi order. | focus: 3
:::

### 1.1 Join

:::steps
title: Join
subtitle: Jaise Uber aur Join
nodes: First | Second | Line | Same
captions: checkout | search | joined | always
pill: ok | focus
step: 1. First | 1 checkout passed. | focus: 0
step: 2. Second | 2 search passed. | focus: 1
step: 3. Line | joined, then, ek line hai. | focus: 2
step: 4. Same | Har run yahi order. | focus: 3
:::

ParallelJoin pehle dono strings banata hai, phir print. Print ke dauran koi doosra thread nahi likhta. Isliye 1 hamesha checkout hai aur 2 hamesha search. Joined line unhe then se jodti hai, pipe se nahi, taaki padhna seedha ho. Uber ki do checks, checkout aur search, classroom hain. Aap unhe ek saath soch sakte ho. Print ek saath nahi hota. Store ek saath jaisa hai, phir ek thread print karta hai. Yahi model hai. Asli parallel mein print mix ho sakta hai. Aap use yahan nahi karte.

Agar aap System.out ko do threads se likho to kabhi search pehle aayega kabhi checkout. Expected file match nahi karegi. Course exact output maangta hai. Isliye race mana hai. Uber ka log bhi mixed lines se mushkil hota hai. Aap classroom mein fixed order seekhte ho. Comment concept-model hai. Thread import nahi hai. Aap code padh kar dekh sakte ho. Koi start nahi. Koi sleep nahi. Do assignments, teen printlns.

Do results pehle store hote hain, phir fixed order mein print. Koi thread nahi, koi race nahi.

```java ParallelJoin.java run
public class ParallelJoin {
    public static void main(String[] args) {
        // concept-model
        String first = "checkout passed";
        String second = "search passed";
        System.out.println("1 " + first);
        System.out.println("2 " + second);
        System.out.println("joined checkout passed then search passed");
    }
}
```

**Expected output**

```output
1 checkout passed
2 search passed
joined checkout passed then search passed
```

### 1.2 Array

:::steps
title: Array
subtitle: Jaise Uber aur Array
nodes: Zero | One | Word | Lock
captions: search | checkout | fixed | index
pill: ok | focus
step: 1. Zero | Index 0 search passed hai. | focus: 0
step: 2. One | Index 1 checkout passed hai. | focus: 1
step: 3. Word | order fixed aakhri line hai. | focus: 2
step: 4. Lock | Index mat badlo. | focus: 3
:::

ParallelFixed array ko 0 phir 1 print karta hai. search hamesha pehle, checkout baad. order fixed batata hai ki yeh race nahi tha. Uber ki do services ka result aap array mein rakh sakte ho, phir ek jagah se padh sakte ho. Concurrent write nahi. Sirf read. Yahi safe pattern ka chhota roop hai. Asli code mein concurrent list chahiye jab sachchi threads hon. Yahan threads nahi hain, isliye normal array kaafi hai. Jhooth mein concurrent class mat likho. Simple sach hai.

Index swap karoge to output badlega. Sample locked hai. Nayi class mein alag order, naya expected. Uber ka real timing nahi hai. Aap 0 aur 1 jaante ho. Parallel ka fayda speed hai. Yahan speed nahi maap rahe. Aap order maap rahe ho. Speed tab jab aap project mein threads chalao aur flaky na ho. Pehle independent. Phir parallel. Phir speed. Ulta flaky hai.

Array mein do results hain. Print hamesha search phir checkout. Race nahi hai.

```java ParallelFixed.java run
public class ParallelFixed {
    public static void main(String[] args) {
        // concept-model
        String[] results = {"search passed", "checkout passed"};
        System.out.println(results[0]);
        System.out.println(results[1]);
        System.out.println("order fixed");
    }
}
```

**Expected output**

```output
search passed
checkout passed
order fixed
```

## 2. Kya share nahi

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kya share nahi
subtitle: Jaise Uber cart coupon field dikhaye
nodes: Cart | Static | Coupon | Own
captions: no | no | no | yes
pill: ok | focus
step: 1. Cart | Do tests ek cart nahi. | focus: 0
step: 2. Static | Static counter khatra hai. | focus: 1
step: 3. Coupon | Ek coupon do tests nahi. | focus: 2
step: 4. Own | Har test apna data. | focus: 3
:::

### 2.1 Teen cheezein

:::steps
title: Teen cheezein
subtitle: Jaise Uber aur Teen cheezein
nodes: Cart | Static | Coupon | Own
captions: no | no | no | yes
pill: ok | focus
step: 1. Cart | Do tests ek cart nahi. | focus: 0
step: 2. Static | Static counter khatra hai. | focus: 1
step: 3. Coupon | Ek coupon do tests nahi. | focus: 2
step: 4. Own | Har test apna data. | focus: 3
:::

Parallel mein shared cart yeh karega ki kabhi checkout pehle item hataye kabhi search. Result badlega. Uber ride ka driver object share mat karo. Har test apna ride id laye. Static int sends Mockito chapter mein hai, aur woh bhi ek test ke andar hai, do tests ke beech nahi. Agar do tests ek static badlen to parallel flaky hai. Coupon SAVE10 pehle chapter ka hai. Parallel mein woh aur tez fail hoga. Fresh code har test. Yahi teen rules hain.

Data-driven rows bhi share nahi karti. Har row apna expected. Parallel un rows ko alag threads pe chala sakta hai jab woh share na karen. Zomato loop aur Uber join ek hi niyam hai. Aap pehle rows independent banao, phir unhe parallel socho. Yahan hum unhe parallel chalaate nahi. Hum result ko fixed order mein jodte hain. Soch alag hai, run alag hai. Dono sach hain. Run race nahi karta. Soch batati hai ki real run mein share mat karna.

### 2.2 Runner setting

:::steps
title: Runner setting
subtitle: Jaise Uber aur Runner setting
nodes: Off | On | Class | Method
captions: safe | later | maybe | care
pill: ok | focus
step: 1. Off | Pehle parallel off. | focus: 0
step: 2. On | Jab tests independent hon tab on. | focus: 1
step: 3. Class | Class level alag object de sakta hai. | focus: 2
step: 4. Method | Method level aur tez hai aur zyada share todta hai. | focus: 3
:::

JUnit parallel mode class ya method level pe hota hai. Method level har test method ko alag thread de sakta hai. Zyada tez, zyada khatra. Class level ek class ek thread. Uber jaisi suite pehle class level try karti hogi. Aap unka config claim nahi karte. Aap jaante ho ki static field method level pe tutega. Is page pe mode print nahi hota. Aap notebook mein likho: parallel off until independent. Phir on. Config file baad mein. Abhi rule.

TestNG mein bhi parallel attribute hota hai. Agle chapter mein groups hain, threads nahi. Uber checkout ko smoke group mein rakh sakte ho. Parallel aur group alag hain. Group kaun se tests. Parallel kitne threads. Dono ek saath on karna tab jab share na ho. Aap pehle group samjho, phir threads. Is page pe threads zero hain. Group baad mein. Order fixed hai. Yahi abhi ka sample hai.

## 3. Report order

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Report order
subtitle: Jaise Uber hamesha same dikhaye
nodes: Ci | Diff | Read | Trust
captions: same | noise | easy | model
pill: ok | focus
step: 1. Ci | CI same lines maangta hai. | focus: 0
step: 2. Diff | Hilta order diff ko shor banata hai. | focus: 1
step: 3. Read | Padhna seedha rehta hai. | focus: 2
step: 4. Trust | Model race nahi karta. | focus: 3
:::

### 3.1 Kyun fixed

:::steps
title: Kyun fixed
subtitle: Jaise Uber aur Kyun fixed
nodes: Ci | Diff | Read | Trust
captions: same | noise | easy | model
pill: ok | focus
step: 1. Ci | CI same lines maangta hai. | focus: 0
step: 2. Diff | Hilta order diff ko shor banata hai. | focus: 1
step: 3. Read | Padhna seedha rehta hai. | focus: 2
step: 4. Trust | Model race nahi karta. | focus: 3
:::

Agar har run ka order badle to aap sochoge test flaky hai jabki sirf print mila. Uber ke logs mein yeh hota hai. Aap classroom mein use nahi karte. Fixed order se diff sirf sachche fail pe laal hota hai. ParallelJoin ki joined line bhi fixed hai. then ka order checkout phir search hai, array wale se alag. Dono programs alag order dikhate hain taaki aap samjho order aap choose karte ho, race nahi. Choose karke lock karo. Expected likho.

Sort karke print karna bhi fixed hai. Naam se sort: checkout phir search, alphabet. Sample join alphabet nahi hai, assignment order hai. ParallelFixed search pehle hai kyunki array aisa hai. Aap reason likho. Uber ko pata hona chahiye report kyun is order mein hai. Bina reason ke koi sort laga dega aur expected tootega. Comment mein likho why this order. Model mein comment concept-model hai. Aap notebook mein why likho.

### 3.2 Kya nahi karte

:::steps
title: Kya nahi karte
subtitle: Jaise Uber aur Kya nahi karte
nodes: Sleep | Thread | Random | Time
captions: no | no | no | no
pill: ok | focus
step: 1. Sleep | Sleep order nahi banata. | focus: 0
step: 2. Thread | Thread start nahi. | focus: 1
step: 3. Random | Random order nahi. | focus: 2
step: 4. Time | Time print nahi. | focus: 3
:::

Sleep se order banana bhi race hai, dheeli race. Kabhi kaam karega kabhi nahi. Uber ke tests mein sleep parallel ka fix nahi hai. Fresh data fix hai. Aap sleep mat lagana. Random.nextInt order ko har run badlega. Mana hai. Current time print karoge to output match nahi karega. Mana hai. Sirf strings. Sirf fixed index. Yahi allowed hai. Assignment mein bhi yahi.

Agar aap sach mein do threads dikhana chahein to is course ke bahar karo aur output ko sort karke assert karo, raw stdout se nahi. Yahan hum raw stdout match karte hain. Isliye threads nahi. Uber ka interview yeh sun sakta hai. Aap bolo: I can explain parallel, and this sample joins in a fixed order so the lesson output stays stable. Sach aur sample dono hain.

## 4. Bolna

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Bolna
subtitle: Jaise Uber fixed join dikhaye
nodes: Idea | Risk | Sample | No
captions: fast | share | order | thread
pill: ok | focus
step: 1. Idea | Parallel suite tez karta hai. | focus: 0
step: 2. Risk | Share flaky banata hai. | focus: 1
step: 3. Sample | Sample fixed order join hai. | focus: 2
step: 4. No | Thread start nahi hua. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Uber aur Minute
nodes: Idea | Risk | Sample | No
captions: fast | share | order | thread
pill: ok | focus
step: 1. Idea | Parallel suite tez karta hai. | focus: 0
step: 2. Risk | Share flaky banata hai. | focus: 1
step: 3. Sample | Sample fixed order join hai. | focus: 2
step: 4. No | Thread start nahi hua. | focus: 3
:::

Ek minute: parallel runs tests together for speed. Shared cart, static fields, and one coupon make it flaky. This lesson stores two results and prints them in a fixed order. checkout then search on one sample, search then checkout on the other. I did not start a thread. Uber is the story. Phir ParallelJoin ki joined line dikhao. Itna kaafi hai. Thread.sleep se order mat sikhao.

Assignment: nayi class jo teen results ko array mein rakhe aur hamesha login, search, checkout print kare, phir joined login then search then checkout. concept-model. Koi thread nahi, koi sleep nahi, koi random nahi. ParallelJoin.java mat badalna. Uber ride id mat likhna. Char lines. Order comment mein why likho taaki koi sort chupke na laga de.

### 4.2 Aage groups

:::steps
title: Aage groups
subtitle: Jaise Uber aur Aage groups
nodes: Smoke | Night | Order | Still
captions: login | search | priority | no thread
pill: ok | focus
step: 1. Smoke | smoke login chalayega. | focus: 0
step: 2. Night | nightly search chalayega. | focus: 1
step: 3. Order | priority 0 1 2 dikhega. | focus: 2
step: 4. Still | Threads phir bhi nahi. | focus: 3
:::

TestNG chapter groups aur priority dikhayega. smoke login pass. nightly search pass. priority 0 login, 1 search, 2 logout. Woh bhi concept-model hai. Parallel se alag. Uber checkout smoke mein ho sakta hai. Aap group choose karte ho speed se pehle. Group kaun. Parallel kitne. Is page ne kitne ko zero rakha aur order dikhaya. Agle page kaun dikhayega. Dono padhoge to config samajh aayegi.

Yaad: store then print. No thread. No shared cart. Fixed order with a reason. Uber story hai, live ride nahi. Do programs hain, do orders hain, dono stable hain. Aap race ko explain kar sakte ho bina race chalaye. Yahi is chapter ka maksad hai. Output har run match kare. Samajh bhi aaye ki speed tab hai jab share na ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I store the two results, then I print them in a fixed order. | Do results store karta hoon, phir fixed order mein print.
line: There is no thread and no race in this sample. | Is sample mein thread nahi aur race nahi.
line: A shared cart makes parallel flaky. | Shared cart parallel ko flaky banata hai.
line: I do not use sleep to force an order. | Order ke liye sleep nahi lagata.
line: Checkout then search is one locked order. | Checkout then search ek locked order hai.
line: I can explain a race without running one. | Main race ko bina chalaye explain kar sakta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Store phir print.** ParallelJoin pehle dono strings banata hai, phir print. Print ke dauran koi doosra thread nahi likhta. Isliye 1 hamesha checkout hai aur 2 hamesha search. Joined line unhe then se jodti hai, pipe se nahi, taaki padhna seedha ho. Uber ki do checks, checkout aur search, classroom hain. Aap unhe ek saath soch sakte ho. Print ek saath nahi hota. Store ek saath jaisa hai, phir ek thread print karta hai. Yahi model hai. Asli parallel mein print mix ho sakta hai. Aap use yahan nahi karte.
- **2. Kya share nahi.** Parallel mein shared cart yeh karega ki kabhi checkout pehle item hataye kabhi search. Result badlega. Uber ride ka driver object share mat karo. Har test apna ride id laye. Static int sends Mockito chapter mein hai, aur woh bhi ek test ke andar hai, do tests ke beech nahi. Agar do tests ek static badlen to parallel flaky hai. Coupon SAVE10 pehle chapter ka hai. Parallel mein woh aur tez fail hoga. Fresh code har test. Yahi teen rules hain.
- **3. Report order.** Agar har run ka order badle to aap sochoge test flaky hai jabki sirf print mila. Uber ke logs mein yeh hota hai. Aap classroom mein use nahi karte. Fixed order se diff sirf sachche fail pe laal hota hai. ParallelJoin ki joined line bhi fixed hai. then ka order checkout phir search hai, array wale se alag. Dono programs alag order dikhate hain taaki aap samjho order aap choose karte ho, race nahi. Choose karke lock karo. Expected likho.
- **4. Bolna.** Ek minute: parallel runs tests together for speed. Shared cart, static fields, and one coupon make it flaky. This lesson stores two results and prints them in a fixed order. checkout then search on one sample, search then checkout on the other. I did not start a thread. Uber is the story. Phir ParallelJoin ki joined line dikhao. Itna kaafi hai. Thread.sleep se order mat sikhao.

## Practice Questions

1. ParallelJoin kya print karta hai?

:::answer
**Jawab:** 1 checkout passed, 2 search passed, joined checkout passed then search passed.

1. Pehle store, phir print.
2. Thread start nahi hota.
3. Har run yahi order.
4. Uber ride live nahi hai.

**Edges:** Pipe ki jagah then hai.
:::

2. Race yahan kyun nahi hai?

:::answer
**Jawab:** Do threads stdout ka order har run badal dete. Course exact output maangta hai.

1. Sleep bhi race hai.
2. Random mana hai.
3. Time print mana hai.
4. Fixed index allowed hai.

**Edges:** Asli threads course ke bahar, sort ke saath.
:::

3. Parallel flaky kab banता hai?

:::answer
**Jawab:** Shared cart, static field, ya ek coupon. Fresh data fix hai.

1. Har test apna ride id.
2. Pehle independent, phir parallel.
3. Speed aakhri hai.
4. Static sends do tests ke beech nahi.

**Edges:** Method level zyada khatra hai.
:::

4. Do programs ka order alag kyun hai?

:::answer
**Jawab:** Taaki dikhe order aap choose karte ho. Join checkout phir search. Array search phir checkout.

1. Reason likho.
2. Bina reason ke sort expected tod dega.
3. Dono stable hain.
4. Index mat badlo sample mein.

**Edges:** Choose karke lock karo.
:::

5. Class level aur method level mein farq?

:::answer
**Jawab:** Class ek thread per class. Method ek thread per test. Method tez hai aur share zyada todta hai.

1. Config claim nahi hai.
2. Notebook: off until independent.
3. Group alag sawal hai.
4. Is page pe threads zero hain.

**Edges:** Static field method level pe tutega.
:::

6. Joined line ka order kya hai?

:::answer
**Jawab:** checkout passed then search passed.

1. Array ka order search phir checkout hai.
2. Dono fixed hain.
3. then padhna aasan hai.
4. Race mix karega.

**Edges:** Expected file isi order pe hai.
:::

## Assignment

Nayi class: teen results login, search, checkout hamesha isi order mein, phir joined login then search then checkout. concept-model. Koi thread, sleep, ya random nahi. ParallelJoin.java mat badalna. Uber ride id nahi. Comment mein why this order. Char lines.

## Q&A

:::qa
Parallel aur race mein farq kya hai?
---
Parallel kai tests ek saath, speed ke liye. Race do writers ka order har run badalna. Is page pe race nahi hai.

Store phir print. Thread.start nahi. Uber story hai. Output fixed hai.
:::

:::qa
Stdout ko do threads se kyun nahi likhte?
---
Order match nahi karega. Course exact lines maangta hai. Sleep se order banana bhi race hai.

Asli demo course ke bahar ho, sort ke baad assert. Yahan raw stdout hai.
:::

:::qa
Parallel flaky kaise hota hai?
---
Shared cart, static field, ek coupon. Fresh ride id aur fresh code fix hain.

Pehle independent banao, phir parallel, phir speed. Ulta flaky hai.
:::

:::qa
Do samples ka order alag kyun hai?
---
Order aap choose karte ho, race nahi. Join checkout then search. Array search then checkout. Dono locked hain.

Reason likho. Bina reason ke koi sort laga dega.
:::

:::qa
Method level parallel kyun zyada khatarnak hai?
---
Har method alag thread. Static field turant tutega. Class level ek class ek thread, thoda kam khatra.

Config claim nahi. Rule: off until independent.
:::

:::qa
Group aur parallel alag kyun hain?
---
Group kaun se tests. Parallel kitne threads. Dono ek saath tab jab share na ho.

Is page pe threads zero hain. Agle chapter mein groups hain, threads nahi.
:::

