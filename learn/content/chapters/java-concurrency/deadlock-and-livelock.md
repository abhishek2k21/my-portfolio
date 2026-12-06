---
title: "Deadlock aur livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "Deadlock aur livelock ko order 12 aur amount 100 se samjho, kyunki ulta lock order circle banata hai aur polite loop progress rokta hai."
tags: [deadlock, livelock, lock-order]
---

## Introduction

Deadlock aur livelock woh rule hai jo backend interview mein zor se bolna chahiye. Deadlock ka matlab hai do threads ek doosre ka lock pakad kar wait karen aur koi aage na badhe. Livelock ka matlab hai dono side hatate rahen aur kaam phir bhi na ho. Ek tasveer jo madad karti hai: do log ek hi darwaze mein se nikalna chahein, dono ek dusre ko pehle jane dein, aur dono bahar hi khade rahen. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Deadlock circle, Lock order, Livelock, Bow rokna. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: asli deadlock wala program return nahi karta. Is page ka code order check karke ruk jata hai, circle chalata nahi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Deadlock circle

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Deadlock circle
subtitle: Jaise Swiggy order 12 do locks ka circle dikhaye
nodes: Hold | Want | Wait
captions: A | B | forever
pill: ok | focus
step: 1. Hold | Order 12 aur amount 100 is node Hold pe rakho. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. | focus: 0
step: 2. Want | Ab Want pe jao aur sample chalao. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. | focus: 1
step: 3. Wait | Akhiri node Wait pe boundary check karo. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Circle tab banta hai jab thread ek lock pakad kar doosra maange aur doosra thread ulta kare. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 ka kaam tab atak jayega jab ek taraf A phir B ho aur doosri taraf B phir A. Uske baad Deadlock circle woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Circle mein CPU busy nahi hota. Threads soye rehte hain. Isliye load average chhota aur request phir bhi latak sakti hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Deadlock circle kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Do locks ulta

:::steps
title: Do locks ulta
subtitle: Jaise Swiggy aur Do locks ulta
nodes: Hold | Want | Wait
captions: A | B | forever
pill: ok | focus
step: 1. Hold | Order 12 aur amount 100 is node Hold pe rakho. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. | focus: 0
step: 2. Want | Ab Want pe jao aur sample chalao. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. | focus: 1
step: 3. Wait | Akhiri node Wait pe boundary check karo. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. | focus: 2
:::

Do locks ulta ka matlab yeh hai. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Do locks ulta poora nahi hota.

### 1.2 Koi aage nahi

:::steps
title: Koi aage nahi
subtitle: Jaise Swiggy aur Koi aage nahi
nodes: A waits | B waits | Stuck
captions: for B | for A | no print
pill: ok | focus
step: 1. A waits | Order 12 aur amount 100 is node A waits pe rakho. Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. | focus: 0
step: 2. B waits | Ab B waits pe jao aur sample chalao. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta. | focus: 1
step: 3. Stuck | Akhiri node Stuck pe boundary check karo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta. Is walk ka naam Koi aage nahi hai. Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Koi aage nahi ko edge ke bina chhodna nahi chahiye.

## 2. Lock order

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Lock order
subtitle: Jaise Swiggy order 12 dono taraf A phir B dikhaye
nodes: A | B | Same
captions: first | second | both sides
pill: ok | focus
step: 1. A | Order 12 aur amount 100 is node A pe rakho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. | focus: 0
step: 2. B | Ab B pe jao aur sample chalao. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. | focus: 2
:::

Ek hi order ki kahani rakho. Ek shared order ka matlab hai har thread pehle chhota lock le, phir bada. Ulta koi nahi leta. Hisaab ya status check zor se bolo. Dono taraf A phir B ho to order 12 amount 100 safe kehlata hai. Amount 100 wala yeh concrete line hi Lock order padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Order ko comment mein likhna kaafi nahi. Review mein har naya lock usi order se milao. Phir success sample dobara bolo: order 12, amount 100, naam Lock order. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Pehle A phir B

:::steps
title: Pehle A phir B
subtitle: Jaise Swiggy aur Pehle A phir B
nodes: A | B | Same
captions: first | second | both sides
pill: ok | focus
step: 1. A | Order 12 aur amount 100 is node A pe rakho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. | focus: 0
step: 2. B | Ab B pe jao aur sample chalao. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. | focus: 1
step: 3. Same | Akhiri node Same pe boundary check karo. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. Yahi Pehle A phir B hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Amount 100 ko Pehle A phir B ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Pehle A phir B ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Check safe

:::steps
title: Check safe
subtitle: Jaise Swiggy aur Check safe
nodes: Left | Right | Safe
captions: A then B | A then B | yes
pill: ok | focus
step: 1. Left | Order 12 aur amount 100 is node Left pe rakho. Check dono sequences compare karta hai. Barabar hon to safe. | focus: 0
step: 2. Right | Ab Right pe jao aur sample chalao. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon. | focus: 1
step: 3. Safe | Akhiri node Safe pe boundary check karo. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon. Right side pe naam Check safe likho. Check dono sequences compare karta hai. Barabar hon to safe. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Check safe samjha rahe ho.

Yeh program Check safe ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java SameLockOrder.java run
public class SameLockOrder {
    public static void main(String[] args) {
        // Both sides take A then B, so this check calls the order safe.
        String first = "A";
        String second = "B";
        String otherFirst = "A";
        String otherSecond = "B";
        boolean safe = first.equals(otherFirst) && second.equals(otherSecond);
        System.out.println(safe ? "safe order 12 amount 100" : "deadlock risk");
    }
}
```

**Expected output**

```output
safe order 12 amount 100
```

## 3. Livelock

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Livelock
subtitle: Jaise Swiggy order 12 polite loop mein atke dikhaye
nodes: Want | Yield | Again
captions: both | step back | still want
pill: ok | focus
step: 1. Want | Order 12 aur amount 100 is node Want pe rakho. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. | focus: 0
step: 2. Yield | Ab Yield pe jao aur sample chalao. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Do polite passes ke baad order 12 amount 100 wala simulation ruk jata hai. Is walk ka naam Livelock hai. Livelock mein threads rukte nahi. Woh baar baar ek doosre ko raasta dekar progress nahi karte. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Asli livelock rukta nahi. Yahan limit isliye hai taaki program return kare. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Livelock ko edge ke bina chhodna nahi chahiye.

### 3.1 Dono side hatate hain

:::steps
title: Dono side hatate hain
subtitle: Jaise Swiggy aur Dono side hatate hain
nodes: Want | Yield | Again
captions: both | step back | still want
pill: ok | focus
step: 1. Want | Order 12 aur amount 100 is node Want pe rakho. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. | focus: 0
step: 2. Yield | Ab Yield pe jao aur sample chalao. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. | focus: 1
step: 3. Again | Akhiri node Again pe boundary check karo. CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. | focus: 2
:::

Reviewer poochta hai ki Dono side hatate hain ek request pe kya badalta hai. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Dono side hatate hain ka happy path hai. Phir yeh break lagao: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Dono check boli hui answer mein hone chahiye.

### 3.2 Progress nahi

:::steps
title: Progress nahi
subtitle: Jaise Swiggy aur Progress nahi
nodes: Try | Back | Zero
captions: enter | leave | no write
pill: ok | focus
step: 1. Try | Order 12 aur amount 100 is node Try pe rakho. Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. | focus: 0
step: 2. Back | Ab Back pe jao aur sample chalao. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe. | focus: 1
step: 3. Zero | Akhiri node Zero pe boundary check karo. Retry bina limit ke livelock ko lambi race bana deta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Execution chhoti hai: order 12, amount 100. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe. Uske baad Progress nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Retry bina limit ke livelock ko lambi race bana deta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Progress nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Progress nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

## 4. Bow rokna

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Bow rokna
subtitle: Jaise Swiggy order 12 do bows ke baad ruke dikhaye
nodes: Bow | Bow | Stop
captions: 1 | 2 | done
pill: ok | focus
step: 1. Bow | Order 12 aur amount 100 is node Bow pe rakho. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye. | focus: 0
step: 2. Bow | Ab Bow pe jao aur sample chalao. Order 12 amount 100 wala print bows 2 stopped kehta hai. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Limit 0 kar doge to loop ek baar bhi nahi chalega aur aap livelock dekho ge hi nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Do bows ke baad loop band hota hai aur order 12 amount 100 ke saath stopped print hota hai. Right side pe naam Bow rokna likho. Rokne ka tarika hai ek limit, ya ek side ko pehle janeka hak dena, polite loop ko todna. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Random backoff kabhi madad karta hai lekin guarantee nahi. Lock order guarantee ke kareeb hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Bow rokna samjha rahe ho.

### 4.1 Do baar phir stop

:::steps
title: Do baar phir stop
subtitle: Jaise Swiggy aur Do baar phir stop
nodes: Bow | Bow | Stop
captions: 1 | 2 | done
pill: ok | focus
step: 1. Bow | Order 12 aur amount 100 is node Bow pe rakho. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye. | focus: 0
step: 2. Bow | Ab Bow pe jao aur sample chalao. Order 12 amount 100 wala print bows 2 stopped kehta hai. | focus: 1
step: 3. Stop | Akhiri node Stop pe boundary check karo. Limit 0 kar doge to loop ek baar bhi nahi chalega aur aap livelock dekho ge hi nahi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Do baar phir stop hai. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye. Order 12 amount 100 wala print bows 2 stopped kehta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Limit 0 kar doge to loop ek baar bhi nahi chalega aur aap livelock dekho ge hi nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Do baar phir stop ko handle karna hai.

Yeh program Do baar phir stop ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java PoliteStop.java run
public class PoliteStop {
    public static void main(String[] args) {
        // Two polite passes are enough in this model. The loop then stops.
        int bows = 0;
        boolean bothWant = true;
        while (bothWant && bows < 2) {
            bows += 1;
            if (bows == 2) bothWant = false;
        }
        System.out.println("bows " + bows + " stopped order 12 amount 100");
    }
}
```

**Expected output**

```output
bows 2 stopped order 12 amount 100
```

### 4.2 Ek side ko pehla hak

:::steps
title: Ek side ko pehla hak
subtitle: Jaise Swiggy aur Ek side ko pehla hak
nodes: Rule | One | Other
captions: order | keeps lock | waits
pill: ok | focus
step: 1. Rule | Order 12 aur amount 100 is node Rule pe rakho. Ek side ko pehla hak dena lock order jaisa hai. Doosra wait karta hai, dono hatate nahi. | focus: 0
step: 2. One | Ab One pe jao aur sample chalao. Order 12 amount 100 tab likha jata hai jab ek thread lock rakhe aur doosra line mein ho. | focus: 1
step: 3. Other | Akhiri node Other pe boundary check karo. Dono ko barabar polite banana achha lagta hai aur progress kha jata hai. | focus: 2
:::

Ek hi order ki kahani rakho. Ek side ko pehla hak dena lock order jaisa hai. Doosra wait karta hai, dono hatate nahi. Hisaab ya status check zor se bolo. Order 12 amount 100 tab likha jata hai jab ek thread lock rakhe aur doosra line mein ho. Amount 100 wala yeh concrete line hi Ek side ko pehla hak padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Dono ko barabar polite banana achha lagta hai aur progress kha jata hai. Phir success sample dobara bolo: order 12, amount 100, naam Ek side ko pehla hak. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Each thread holds one lock and wants the other Both are in. | Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain.
line: Until someone releases a lock, the print is never reached. | Jab tak koi lock na chhode, print tak pahunch hi nahi hoti.
line: The same order makes a line, not a circle The second thread. | Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata.
line: The check compares both sequences If they are equal, it says safe. | Check dono sequences compare karta hai. Barabar hon to safe.
line: Yield means I dropped the lock so you can take it, and. | Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya.
line: Progress means the amount was written Trying is not progress. | Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Deadlock circle.** Do locks ulta ka matlab yeh hai. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Lock order.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. Yahi Pehle A phir B hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Livelock.** Reviewer poochta hai ki Dono side hatate hain ek request pe kya badalta hai. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Bow rokna.** Shabd aur asar alag karo. Shabd Do baar phir stop hai. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye. Order 12 amount 100 wala print bows 2 stopped kehta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Do locks ulta ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Sample: Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Hold yahi sample hai.
2. Rule lagao: Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain.
3. Sample ka result nikaalo: Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai.
4. Uske baad boundary likho: Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai.

**Edges:** Boundary: Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Koi aage nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Sample: Order 12 amount 100 wala println circle ke andar kabhi nahi chalta.

1. Inputs likho: order id 12 aur amount 100. Node A waits yahi sample hai.
2. Rule lagao: Jab tak koi lock na chhode, print tak pahunch hi nahi hoti.
3. Sample ka result nikaalo: Order 12 amount 100 wala println circle ke andar kabhi nahi chalta.
4. Uske baad boundary likho: Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta.

**Edges:** Boundary: Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Pehle A phir B amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Sample: Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein.

1. Inputs likho: order id 12 aur amount 100. Node A yahi sample hai.
2. Rule lagao: Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata.
3. Sample ka result nikaalo: Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein.
4. Uske baad boundary likho: Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega.

**Edges:** Boundary: Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Check safe ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Check dono sequences compare karta hai. Barabar hon to safe. Sample: Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon.

1. Inputs likho: order id 12 aur amount 100. Node Left yahi sample hai.
2. Rule lagao: Check dono sequences compare karta hai. Barabar hon to safe.
3. Sample ka result nikaalo: Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon.
4. Uske baad boundary likho: Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai.

**Edges:** Boundary: Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Dono side hatate hain ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Sample: Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain.

1. Inputs likho: order id 12 aur amount 100. Node Want yahi sample hai.
2. Rule lagao: Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya.
3. Sample ka result nikaalo: Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain.
4. Uske baad boundary likho: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai.

**Edges:** Boundary: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Progress nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Sample: Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe.

1. Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.
2. Rule lagao: Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai.
3. Sample ka result nikaalo: Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe.
4. Uske baad boundary likho: Retry bina limit ke livelock ko lambi race bana deta hai.

**Edges:** Boundary: Retry bina limit ke livelock ko lambi race bana deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Deadlock aur livelock pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Swiggy ka koi private number mat likhna.

## Q&A

:::qa
Pehle A phir B kya hai, ek aisi definition mein jo fresher dohra sake?
---
Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Check safe ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Check dono sequences compare karta hai. Barabar hon to safe. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Dono side hatate hain ki boundary ignore kare to kaun sa bug ship hota hai?
---
Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Progress nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Retry bina limit ke livelock ko lambi race bana deta hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Do locks ulta samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Koi aage nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

