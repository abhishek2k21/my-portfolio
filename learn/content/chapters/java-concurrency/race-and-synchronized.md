---
title: "Race aur synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "Race aur synchronized ko order 12 aur amount 100 se samjho, kyunki do adds bina lock ke 50 reh sakte hain aur lock ke saath 100."
tags: [race, synchronized, lock]
---

## Introduction

Race aur synchronized woh rule hai jo backend interview mein zor se bolna chahiye. Race ka matlab hai do threads ek shared variable ko beech mein padh aur likh kar ek update kho dete hain. synchronized us block ko ek waqt pe ek thread deta hai. Ek tasveer jo madad karti hai: ek hi slip pe do log 50 likhte hain, dono ne 0 dekha tha, aakhir mein 100 ki jagah 50 reh jata hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Race, synchronized, Do alag locks, synchronized join nahi hai. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: alag objects pe synchronized karoge to koi lock share nahi hota aur race waise ki waisi rehti hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Race

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Race
subtitle: Jaise PhonePe order 12 ka count 50 reh jaye dikhaye
nodes: Read | Read | Old
captions: thread A | thread B | both saw 0
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. | focus: 0
step: 2. Read | Ab Read pe jao aur sample chalao. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. | focus: 1
step: 3. Old | Akhiri node Old pe boundary check karo. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. | focus: 2
:::

Rule ko ek baar chala kar seekho. Lost update tab hota hai jab dono threads purana value padh len aur dono usi hisaab se likh den. Execution chhoti hai: order 12, amount 100. Dono ne 0 padha, pehla 50 likha, doosra bhi 50 likha, expected 100 ki jagah lost 50, order 12. Uske baad Race woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Program crash nahi karta. Galat total hi bug hai, isliye log mein dikhta nahi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Race kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Dono ne 0 padha

:::steps
title: Dono ne 0 padha
subtitle: Jaise PhonePe aur Dono ne 0 padha
nodes: Read | Read | Old
captions: thread A | thread B | both saw 0
pill: ok | focus
step: 1. Read | Order 12 aur amount 100 is node Read pe rakho. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. | focus: 0
step: 2. Read | Ab Read pe jao aur sample chalao. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. | focus: 1
step: 3. Old | Akhiri node Old pe boundary check karo. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. | focus: 2
:::

Dono ne 0 padha ka matlab yeh hai. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Dono ne 0 padha poora nahi hota.

### 1.2 Doosri likhai pehli ko mita deti hai

:::steps
title: Doosri likhai pehli ko mita deti hai
subtitle: Jaise PhonePe aur Doosri likhai pehli ko mita deti hai
nodes: Write | Write | Lost
captions: 50 | 50 again | one add gone
pill: ok | focus
step: 1. Write | Order 12 aur amount 100 is node Write pe rakho. Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. | focus: 0
step: 2. Write | Ab Write pe jao aur sample chalao. Order 12 pe lost 50 print hota hai jab expected 100 tha. | focus: 1
step: 3. Lost | Akhiri node Lost pe boundary check karo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 pe lost 50 print hota hai jab expected 100 tha. Is walk ka naam Doosri likhai pehli ko mita deti hai hai. Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Doosri likhai pehli ko mita deti hai ko edge ke bina chhodna nahi chahiye.

Yeh program Doosri likhai pehli ko mita deti hai ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java LostUpdateSim.java run
public class LostUpdateSim {
    public static void main(String[] args) {
        // One thread walks the lost update: both reads see 0, so the second write keeps 50.
        int count = 0;
        int readA = count;
        int readB = count;
        count = readA + 50;
        count = readB + 50;
        System.out.println("lost " + count + " expected 100 order 12");
    }
}
```

**Expected output**

```output
lost 50 expected 100 order 12
```

## 2. synchronized

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: synchronized
subtitle: Jaise PhonePe order 12 ka count 100 lock ke saath dikhaye
nodes: Lock | Inside | Next
captions: held | one writer | then the other
pill: ok | focus
step: 1. Lock | Order 12 aur amount 100 is node Lock pe rakho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. | focus: 0
step: 2. Inside | Ab Inside pe jao aur sample chalao. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. | focus: 1
step: 3. Next | Akhiri node Next pe boundary check karo. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. | focus: 2
:::

Ek hi order ki kahani rakho. synchronized block ek lock object pakadta hai. Jab tak woh thread andar hai, doosra usi lock pe wait karta hai. Hisaab ya status check zor se bolo. Do threads 50 aur 50 jodte hain, lock ke saath count 100 hota hai, order 12. Amount 100 wala yeh concrete line hi synchronized padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Lock ke bahar ki lines safe nahi ho jati. Sirf block ke andar ka code ek thread dekhta hai. Phir success sample dobara bolo: order 12, amount 100, naam synchronized. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Ek thread block mein

:::steps
title: Ek thread block mein
subtitle: Jaise PhonePe aur Ek thread block mein
nodes: Lock | Inside | Next
captions: held | one writer | then the other
pill: ok | focus
step: 1. Lock | Order 12 aur amount 100 is node Lock pe rakho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. | focus: 0
step: 2. Inside | Ab Inside pe jao aur sample chalao. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. | focus: 1
step: 3. Next | Akhiri node Next pe boundary check karo. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. Yahi Ek thread block mein hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. Amount 100 ko Ek thread block mein ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Ek thread block mein ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java LockedAdds.java run
public class LockedAdds {
    static int count = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        // synchronized keeps 50 plus 50 from losing an update.
        Thread a = new Thread(() -> { synchronized (lock) { count += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { count += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("count " + count + " order 12");
    }
}
```

**Expected output**

```output
count 100 order 12
```

### 2.2 Same lock

:::steps
title: Same lock
subtitle: Jaise PhonePe aur Same lock
nodes: Object | Both | Safe
captions: one lock | use it | adds kept
pill: ok | focus
step: 1. Object | Order 12 aur amount 100 is node Object pe rakho. Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. | focus: 0
step: 2. Both | Ab Both pe jao aur sample chalao. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho. | focus: 1
step: 3. Safe | Akhiri node Safe pe boundary check karo. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho. Right side pe naam Same lock likho. Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Same lock samjha rahe ho.

## 3. Do alag locks

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Do alag locks
subtitle: Jaise PhonePe order 12 pe galat lock race chhode dikhaye
nodes: Lock A | Lock B | Race
captions: thread one | thread two | both inside
pill: ok | focus
step: 1. Lock A | Order 12 aur amount 100 is node Lock A pe rakho. Lock identity object ki hai, class ki nahi. Do instances do locks hain. | focus: 0
step: 2. Lock B | Ab Lock B pe jao aur sample chalao. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. | focus: 1
step: 3. Race | Akhiri node Race pe boundary check karo. Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka counter tab bhi 50 reh sakta hai jab har thread apne alag lock pe synchronized ho aur amount style add 50 ho. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Do alag locks hai. Do alag lock objects ek doosre ko nahi dekhte. Dono threads ek saath andar aa sakte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. this aur koi doosra object mix karoge to kabhi protect hoga kabhi nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Do alag locks ko edge ke bina chhodna nahi chahiye.

### 3.1 Alag object

:::steps
title: Alag object
subtitle: Jaise PhonePe aur Alag object
nodes: Lock A | Lock B | Race
captions: thread one | thread two | both inside
pill: ok | focus
step: 1. Lock A | Order 12 aur amount 100 is node Lock A pe rakho. Lock identity object ki hai, class ki nahi. Do instances do locks hain. | focus: 0
step: 2. Lock B | Ab Lock B pe jao aur sample chalao. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. | focus: 1
step: 3. Race | Akhiri node Race pe boundary check karo. Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. | focus: 2
:::

Reviewer poochta hai ki Alag object ek request pe kya badalta hai. Lock identity object ki hai, class ki nahi. Do instances do locks hain. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Alag object ka happy path hai. Phir yeh break lagao: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. Dono check boli hui answer mein hone chahiye. Naam Alag object ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Field ka ek lock

:::steps
title: Field ka ek lock
subtitle: Jaise PhonePe aur Field ka ek lock
nodes: Field | Lock | Rule
captions: count | same object | every write
pill: ok | focus
step: 1. Field | Order 12 aur amount 100 is node Field pe rakho. Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. | focus: 0
step: 2. Lock | Ab Lock pe jao aur sample chalao. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon. | focus: 1
step: 3. Rule | Akhiri node Rule pe boundary check karo. Lock ke bahar read karke print karna purana value dikha sakta hai. | focus: 2
:::

Rule ko ek baar chala kar seekho. Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Execution chhoti hai: order 12, amount 100. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon. Uske baad Field ka ek lock woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Lock ke bahar read karke print karna purana value dikha sakta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Field ka ek lock kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. synchronized join nahi hai

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: synchronized join nahi hai
subtitle: Jaise PhonePe order 12 lock ke baad bhi join chahiye dikhaye
nodes: Unlock | Thread | Still
captions: released | running | maybe
pill: ok | focus
step: 1. Unlock | Order 12 aur amount 100 is node Unlock pe rakho. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi. | focus: 0
step: 2. Thread | Ab Thread pe jao aur sample chalao. Order 12 amount 100 ka final print join ke baad likho. | focus: 1
step: 3. Still | Akhiri node Still pe boundary check karo. synchronized method se thread band nahi hota. start kiya hai to join ya pool shutdown chahiye. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka total 100 tab print karo jab dono joins ho chuke hon, sirf lock laga dena kaafi nahi. Right side pe naam synchronized join nahi hai likho. synchronized ek section ko mutually exclusive banata hai. Woh thread ke khatam hone ka wait nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Lock chhodte hi doosra thread andar aa sakta hai. Aapka main tab bhi pehle print kar sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap synchronized join nahi hai samjha rahe ho.

### 4.1 Lock wait nahi thread end

:::steps
title: Lock wait nahi thread end
subtitle: Jaise PhonePe aur Lock wait nahi thread end
nodes: Unlock | Thread | Still
captions: released | running | maybe
pill: ok | focus
step: 1. Unlock | Order 12 aur amount 100 is node Unlock pe rakho. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi. | focus: 0
step: 2. Thread | Ab Thread pe jao aur sample chalao. Order 12 amount 100 ka final print join ke baad likho. | focus: 1
step: 3. Still | Akhiri node Still pe boundary check karo. synchronized method se thread band nahi hota. start kiya hai to join ya pool shutdown chahiye. | focus: 2
:::

Shabd aur asar alag karo. Shabd Lock wait nahi thread end hai. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi. Order 12 amount 100 ka final print join ke baad likho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. synchronized method se thread band nahi hota. start kiya hai to join ya pool shutdown chahiye. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Lock wait nahi thread end ko handle karna hai.

### 4.2 Business steps bahar

:::steps
title: Business steps bahar
subtitle: Jaise PhonePe aur Business steps bahar
nodes: Inside | Outside | Gap
captions: add safe | email | race again
pill: ok | focus
step: 1. Inside | Order 12 aur amount 100 is node Inside pe rakho. Block ke bahar ki line doosre thread ke saath overlap kar sakti hai. | focus: 0
step: 2. Outside | Ab Outside pe jao aur sample chalao. Order 12 ka add lock mein 100 tak pahunchta hai, lekin lock ke bahar wali list pe race reh sakti hai. | focus: 1
step: 3. Gap | Akhiri node Gap pe boundary check karo. Poora method lock kar dena safe dikhta hai aur slow hota hai. Sirf shared write ko andar rakho. | focus: 2
:::

Ek hi order ki kahani rakho. Block ke bahar ki line doosre thread ke saath overlap kar sakti hai. Hisaab ya status check zor se bolo. Order 12 ka add lock mein 100 tak pahunchta hai, lekin lock ke bahar wali list pe race reh sakti hai. Amount 100 wala yeh concrete line hi Business steps bahar padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Poora method lock kar dena safe dikhta hai aur slow hota hai. Sirf shared write ko andar rakho. Phir success sample dobara bolo: order 12, amount 100, naam Business steps bahar. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: count++ is three steps: read, add, write Another thread can enter in. | count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai.
line: The second write replaces the whole variable It does not add onto. | Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi.
line: Only one thread owns that lock at a time The other waits. | Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai.
line: Both threads need the same lock object A new object every time. | Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai.
line: Lock identity belongs to the object, not to the class Two instances. | Lock identity object ki hai, class ki nahi. Do instances do locks hain.
line: Every read and write of a shared field should sit inside the. | Jo field share hai, uske har read aur write usi lock ke andar hone chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Race.** Dono ne 0 padha ka matlab yeh hai. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. synchronized.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. Yahi Ek thread block mein hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Do alag locks.** Reviewer poochta hai ki Alag object ek request pe kya badalta hai. Lock identity object ki hai, class ki nahi. Do instances do locks hain. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. synchronized join nahi hai.** Shabd aur asar alag karo. Shabd Lock wait nahi thread end hai. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi. Order 12 amount 100 ka final print join ke baad likho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Dono ne 0 padha ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Sample: Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha.

1. Inputs likho: order id 12 aur amount 100. Node Read yahi sample hai.
2. Rule lagao: count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai.
3. Sample ka result nikaalo: Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha.
4. Uske baad boundary likho: Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye.

**Edges:** Boundary: Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Doosri likhai pehli ko mita deti hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Sample: Order 12 pe lost 50 print hota hai jab expected 100 tha.

1. Inputs likho: order id 12 aur amount 100. Node Write yahi sample hai.
2. Rule lagao: Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi.
3. Sample ka result nikaalo: Order 12 pe lost 50 print hota hai jab expected 100 tha.
4. Uske baad boundary likho: Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti.

**Edges:** Boundary: Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Ek thread block mein amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Sample: Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100.

1. Inputs likho: order id 12 aur amount 100. Node Lock yahi sample hai.
2. Rule lagao: Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai.
3. Sample ka result nikaalo: Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100.
4. Uske baad boundary likho: Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho.

**Edges:** Boundary: Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Same lock ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Sample: Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho.

1. Inputs likho: order id 12 aur amount 100. Node Object yahi sample hai.
2. Rule lagao: Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai.
3. Sample ka result nikaalo: Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho.
4. Uske baad boundary likho: String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho.

**Edges:** Boundary: String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Alag object ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Lock identity object ki hai, class ki nahi. Do instances do locks hain. Sample: Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Lock A yahi sample hai.
2. Rule lagao: Lock identity object ki hai, class ki nahi. Do instances do locks hain.
3. Sample ka result nikaalo: Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai.
4. Uske baad boundary likho: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai.

**Edges:** Boundary: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Field ka ek lock sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Sample: Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon.

1. Inputs likho: order id 12 aur amount 100. Node Field yahi sample hai.
2. Rule lagao: Jo field share hai, uske har read aur write usi lock ke andar hone chahiye.
3. Sample ka result nikaalo: Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon.
4. Uske baad boundary likho: Lock ke bahar read karke print karna purana value dikha sakta hai.

**Edges:** Boundary: Lock ke bahar read karke print karna purana value dikha sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Race aur synchronized pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur PhonePe ka koi private number mat likhna.

## Q&A

:::qa
Ek thread block mein kya hai, ek aisi definition mein jo fresher dohra sake?
---
Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Same lock ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Alag object ki boundary ignore kare to kaun sa bug ship hota hai?
---
Lock identity object ki hai, class ki nahi. Do instances do locks hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Field ka ek lock ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Lock ke bahar read karke print karna purana value dikha sakta hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Dono ne 0 padha samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Doosri likhai pehli ko mita deti hai ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe lost 50 print hota hai jab expected 100 tha. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

