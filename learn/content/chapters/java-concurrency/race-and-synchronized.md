---
title: "Race aur synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "Do reads ek hi purana number rakh sakte hain. Ek hi monitor dono updates ko 100 tak le jata hai."
tags: ["race", "synchronized", "happens-before"]
code: java
template: concept
---

## Why it matters

Java Core mein `synchronized` ne do entries ko `2` banaya tha. Yahan wahi rule khul ke dikhta hai: `+=` teen steps hain, aur beech ka step doosri thread chura sakti hai. Program exception nahi deta. Ek lucky run `100` print kar sakta hai aur phir bhi race zinda rehti hai. Interviewer lost update aur monitor ka object poochta hai. Asli job mein do requests ek balance padhti hain aur dono wahi naya balance likh deti hain, to ek payment gayab ho jati hai.

## Definition

Race ka matlab hai do threads ek shared variable pe aisa kaam karte hain jiske beech happens-before nahi hai. Lost update uska aam roop hai. Dono purani value padhte hain. Dono usi purani value se nayi value likhte hain. Ek likhai doosri ko mita deti hai. English mein is compound action ko read-modify-write kehte hain. `score += 50` padhta hai, `50` jodta hai, aur wapas likhta hai. `synchronized` us object ka monitor hai jispe ek waqt pe ek thread yeh teen steps poore karta hai. Chhota trace: dono reads `0` rakhen to aakhri value `50` reh jati hai.

## How it works

### Teen steps, ek slot

`+=` ek machine instruction nahi hai. Compiler use load, add, aur store mein todta hai. Ek thread `0` load kare, doosri bhi `0` load kare, phir dono `50` store karen. Slot mein `50` bachta hai. Dusri `50` kabhi add hui hi nahi. `LostUpdateSim` yeh interleaving jaan kar ek thread pe likhta hai. Isliye output har run `50` hai. Asli do threads kabhi `100` bhi chhod sakti hain, jab pehli store doosri load se pehle ho. Woh lucky `100` proof nahi hai. Proof woh program hai jisme doosri thread pehle thread ki store se pehle load kar hi na sake.

`int` ki ek store phat-ti nahi. Aapko aadha number nahi dikhega. Java ek `int` write ko atomic rakhti hai. Jo atomic nahi hai, woh padhna aur phir us padhi hui value se likhna hai. Do alag fields ki do stores bhi ek kahani nahi banatin. Pehli field nayi ho aur doosri purani, yeh beech ka state ho sakta hai. Is chapter ka counter ek field hai.

### Monitor ek object hai

`synchronized (lock)` chal raha thread `lock` ka monitor acquire karta hai. Doosra thread jo usi object pe `synchronized` kare, woh wait karta hai. Block khatam hote hi monitor chhoot-ta hai, chahe block return kare ya exception throw kare. Unlock usi monitor ke baad wale lock se pehle happen-before hota hai. Jo pehle thread ne block ke andar likha, doosri thread block ke andar padh sakti hai. `LockedAdds` dono adds ko ek `lock` deta hai. Order kuch bhi ho, pehla add `50` likhta hai aur doosra `100`. Dono `join` print se pehle hain.

Lock variable ka type nahi hai. Lock object ki identity hai. `new Object()` do baar do monitors hain. Dono threads alag objects pe synchronize karen to dono andar aa sakte hain aur dono `0` padh sakte hain. Sample ek hi `static final` object rakhta hai taaki identity badle nahi. `synchronized` method ka lock `this` hota hai. Static `synchronized` method ka lock class object hota hai. Instance method aur class lock alag hain. Do threads, ek instance method pe aur ek static method pe, ek doosre ka intezaar nahi karte.

Wahi thread monitor dubara le sakta hai. Ise reentrancy kehte hain. Bahar wala `synchronized` aur andar wala `synchronized`, same object pe, same thread pe, doosri baar wait nahi karte. Hold tab tak rehta hai jab tak bahar wala block khatam na ho. Doosri thread tab tak bahar hai. Yeh count `ReentrantLock` wale chapter mein number ki tarah dikhega. Yahan itna hai ki same thread apne aap ko lock se nahi atkati.

### Sirf likhai lock karna kaafi nahi

Agar read lock ke bahar ho aur sirf store andar, to dono threads pehle hi `0` padh chuki hoti hain. Lock store ko order kar dega, phir bhi dono stores `50` likhengi. Poora read-modify-write ek hi block mein hona chahiye. Do blocks, dono same lock pe, phir bhi beech mein doosra thread aa sakta hai agar aap read pehle block mein karo aur write doosre mein. Ek block mein teen steps rakho.

Print lock ke bahar hai. Woh phir bhi safe hai, kyunki dono `join` print se pehle hain. `join` worker ki unlock tak ka order `main` ko deta hai. Bina `join` ke print purana `0` dekh sakti hai, chahe lock andar sahi ho. Shared read jo na lock pe ho aur na `join` ke baad, woh ab bhi race ho sakti hai.

`synchronized` `join` nahi hai. Lock exclude karta hai: ek thread andar, doosri bahar. `join` termination ka wait hai. Dono tools is program mein hain, alag kaam ke liye. Lock adds ko overlap nahi karne deta. `join` print ko dono adds ke baad rakhta hai.

| | Lost update | synchronized block |
| --- | --- | --- |
| Kya hai | Do reads, ek purani value, ek likhai mit jati hai | Ek object pe ek thread, poora read-modify-write |
| Syntax | `score += 50` do threads pe | `synchronized (lock) { score += 50; }` |
| Kab use karo | Yeh dikhane ko ki compound step phat sakta hai | Shared counter jo har add rakhna chahta hai |
| Speed ya memory | Koi extra object nahi, result galat ho sakta hai | Monitor us object pe hai |
| Common pitfall | Ek lucky `100` ko proof maan lena | Do alag objects pe synchronize karna |

Kaun sa chunoon? Shared `+=` ke liye ek hi object ka `synchronized`. Alag object tab lo jab woh doosra counter ho, yeh wala nahi.

## Example

Dono reads `0` pakadte hain. Doosri store usi `0` se `50` likhti hai. Aakhri line guess karo. Yeh trace ek thread pe hai, taaki number har run pe wahi rahe.

```java LostUpdateSim.java run
public class LostUpdateSim {
    public static void main(String[] args) {
        // both reads keep 0, so the second write leaves 50
        int score = 0;
        int readA = score;
        int readB = score;
        score = readA + 50;
        score = readB + 50;
        System.out.println(score);
    }
}
```

**Expected output**

```output
50
```

`readA` aur `readB` dono `0` hain. Pehli store `50` likhti hai. Doosri store phir `0 + 50` likhti hai. Pehli `50` mit jati hai. Expected `100` is trace mein banta hi nahi. Asli race yahi steps do threads pe karti hai, aur kabhi luck se `100` chhod deti hai. Is file ka `50` us luck ko hata kar dikhata hai.

Dono threads ek monitor ke andar `50` jodte hain. `main` dono ko `join` karke print karta hai. Line guess karo.

```java LockedAdds.java run
public class LockedAdds {
    static int score = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        // both adds take the same monitor, then both joins happen before the print
        Thread a = new Thread(() -> { synchronized (lock) { score += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { score += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

Jo thread pehle monitor leti hai woh `0` padh kar `50` likhti hai aur lock chhodti hai. Doosri wahi lock leti hai, `50` padhti hai, aur `100` likhti hai. Unlock se agla lock tak happens-before hai. Print dono `join` ke baad hai, isliye `100` dikhta hai. Kaun pehle andar aaya, isse total nahi badalta.

Khud try karo. `LockedAdds` mein thread `b` ke liye `lock` ki jagah `new Object()` likh do. Kya `100` har run pe pakka reh jata hai?

:::answer
Pakka nahi. Do objects do monitors hain. Dono threads ek saath `0` padh sakti hain aur dono `50` likh sakti hain. Exclusion usi object pe hai jispe dono `synchronized` karen. Sample ek `static final` object isliye rakhta hai.
:::

## Common mistakes

- Ek run jo `100` print kare use yeh maan lena ki race khatam ho gayi.
- Do alag objects pe `synchronized` likh kar ek hi darwaza expect karna.
- Read ko block se bahar chhodna aur sirf store ko lock karna.
- `synchronized` ko `join` samajhna. Lock exclude karta hai. `join` khatam hone ka wait karta hai.
- Instance lock aur class lock ko ek samajhna. Static method alag object lock karti hai.

## Summary

- **Teen steps.** `score += 50` load, add, aur store hai. Do threads dono purana number padh sakti hain.
- **Fixed trace.** Dono reads `0` rakhen to print `50` hai. Lucky race kabhi `100` chhod deti hai.
- **Ek monitor.** `synchronized` ek object lock karta hai. Doosra object doosra lock hai.
- **Happens-before.** Unlock usi monitor ke baad wale lock se pehle hota hai.
- **Join ke baad print.** `LockedAdds` `100` tab print karta hai jab dono adds ek lock pe hon aur dono `join` ho chuke hon.

Agla chapter wait aur notify hai. Wahan thread lock chhod kar soti hai, jab tak condition sach na ho.

## Practice

1. `LostUpdateSim` kya print karta hai, aur kaun si likhai bachi rehti hai?

:::answer
Woh `50` print karta hai. Dono reads ne `0` dekha. Doosri store `50` likhti hai aur pehli `50` ko replace kar deti hai. Doosra `50` add hua hi nahi. Yeh trace ek thread pe isliye hai taaki har run yahi line de.
:::

2. `LockedAdds` `100` kyun print karta hai, chahe threads kisi bhi order mein chalun?

:::answer
Dono `+=` ek hi `lock` ke andar hain. Pehli thread `50` likh kar monitor chhodti hai. Doosri uske baad `50` padh kar `100` likhti hai. Dono `join` print se pehle hain. Kaun pehle monitor leti hai, total `100` hi rehta hai.
:::

## Interview Q&A

:::qa
Lost update kya hai?
---
Dono threads purani value padhti hain aur dono usi purani value se nayi value likhti hain. Ek store doosri store ko replace kar deti hai. Counter `50` pe ruk sakta hai jab dono adds `100` chahte the. Ek `int` store phat-ti nahi. Jo phat-ta hai woh padh kar likhne wala compound step hai.
:::

:::qa
Lost-update file ek thread kyun use karti hai?
---
Taaki interleaving lesson ho, schedule na ho. Output har run `50` hai. Asli do threads kabhi `100` print kar deti hain. Build ek lucky line ko sahi jawab nahi maan sakti. Fixed trace wahi steps dikhati hai jo race chhupa leti hai.
:::

:::qa
synchronized asal mein kis cheez ko lock karta hai?
---
Woh ek object ka monitor lock karta hai. Variable ka type lock nahi hai. Do `new Object()` ka matlab do monitors hai. Instance method `this` lock karti hai. Static method class object lock karti hai. Dono alag hain.
:::

:::qa
Monitor ka happens-before kya hai, aur kya woh reentrant hai?
---
Unlock usi monitor ke har baad ke lock se pehle happen-before hota hai. Pehle block ki likhai agle block ko dikhti hai. Jo thread monitor hold karti hai woh same object pe dubara andar aa sakti hai. Doosri thread tab tak bahar rehti hai jab tak bahar wala block khatam na ho.
:::
