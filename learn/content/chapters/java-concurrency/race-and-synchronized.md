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

Java Core mein `synchronized` ne do entries ko takraane se rok kar `2` banaya tha. Yahan aap dekhenge ki aisa kyun hota hai: `+=` asal mein teen alag steps hain, aur doosri thread beech mein aa sakti hai. Program koi exception nahi deta, aur ek lucky run `100` bhi print kar sakta hai jabki race bug abhi bhi code mein zinda rehta hai. Interviewer lost update aur monitor kis object par hota hai, yeh poochta hai. Asli job mein do requests ek hi account balance padhti hain aur dono usi purane balance par naya balance likh deti hain, jisse ek payment gayab ho jaati hai.

## Definition

**Race condition** ka matlab hai do threads ek shared variable par aisa kaam karti hain jiske beech koi happens-before ordering nahi hai. Iska sabse aam roop **lost update** hai, jahan dono threads purani value padhti hain, usi se nayi value banati hain, aur ek likhai doosri ko mita deti hai. English mein is compound action ko **read-modify-write** kehte hain (`score += 50` pehle padhta hai, `50` jodta hai, aur phir wapas likhta hai). `synchronized` ek object ka monitor lock karta hai taaki ek waqt par sirf ek thread yeh teeno steps poore kar sake. Chhota trace: agar dono reads ko `0` mile, to aakhri value `100` ke bajaye `50` reh jaati hai.

## How it works

### Teen steps, ek slot

`+=` ek single machine instruction nahi hai; compiler use load, add, aur store mein todta hai. Ek thread `0` load kar sakti hai, doosri bhi `0` load kar sakti hai, aur phir dono `50` store kar deti hain—jisse slot mein `50` bachta hai aur doosra `50` gayab ho jaata hai. `LostUpdateSim` is interleaving ko jaan-boojh kar ek thread par likhta hai taaki output har run par `50` aaye. Do asli threads kabhi-kabhi `100` bhi de sakti hain agar pehli store doosri load se pehle ho jaye, lekin woh lucky `100` sahi code ka saboot nahi hai. Saboot woh program hai jisme doosri thread pehle thread ki store se pehle load kar hi na sake.

Ek `int` ki single store kabhi aadhi nahi hoti—aapko aadha-adhoora number nahi dikhega kyunki Java ek akeli `int` write ko atomic rakhti hai. Jo atomic nahi hai, woh hai value padhna aur phir us padhi hui value ke base par likhna. Do alag fields ki writes bhi ek saath atomic nahi hotin; aisa ho sakta hai ki pehli field nayi dikhe aur doosri abhi purani hi ho.

### Monitor ek object hai

`synchronized (lock)` mein jaane par chal rahi thread `lock` ka monitor acquire karti hai, aur koi doosri thread jo usi object par `synchronized` kare woh wait karti hai. Block khatam hote hi—chahe normal return ho ya exception—monitor release ho jaata hai. Har unlock usi monitor ke agle lock se pehle happen-before hota hai, isliye pehli thread ne block ke andar jo likha hai, doosri thread block ke andar aate hi use padh sakti hai. `LockedAdds` dono adds ko ek hi `lock` par rakhta hai: jo bhi pehle aaye woh `50` likhta hai aur doosra `50` padh kar `100` likhta hai, aur dono `join()` print se pehle poore hote hain.

Lock variable ke type par nahi, balki object ki identity par hota hai. Do baar `new Object()` likhne se do alag monitors bante hain, isliye agar dono threads alag objects par synchronize karein to dono ek saath andar aa kar `0` padh sakti hain—yahi wajah hai ki sample ek hi `static final` object rakhta hai. Instance `synchronized` method ka lock `this` hota hai, jabki `static synchronized` method ka lock class object hota hai; kyunki yeh dono alag objects hain, instance method aur static method mein chal rahi threads ek doosre ka wait nahi kartin.

Ek hi thread apne paas pehle se maujood monitor ko dubara bhi le sakti hai—ise **reentrancy** kehte hain. Agar ek thread kisi object ke bahar wale `synchronized` block ke andar hai, to woh usi object ke andar wale `synchronized` block mein dubara bina ruke ja sakti hai, aur doosri thread tab tak bahar rehti hai jab tak bahar wala block khatam na ho. Yeh count `ReentrantLock` wale chapter mein ek number ke roop mein dikhega; yahan zaroori baat yeh hai ki ek hi thread apne khud ke lock par nahi rukti.

### Sirf likhai lock karna kaafi nahi

Agar read lock ke bahar ho aur sirf store andar ho, to dono threads pehle hi `0` padh chuki ho sakti hain. Lock stores ko line mein zaroor laga dega, lekin dono stores phir bhi `50` hi likhengi. Poora read-modify-write ek hi `synchronized` block mein hona chahiye; ek hi lock par do alag blocks bana kar pehle mein read aur doosre mein write karne par bhi beech mein doosri thread aa sakti hai.

`LockedAdds` mein print lock ke bahar hai, phir bhi safe hai kyunki dono `join()` calls print se pehle poore hote hain. `join()` worker ke unlock se `main` tak happens-before order banata hai. Bina `join()` ke, bahar wala print abhi bhi purana `0` dekh sakta hai chahe threads ke andar locking sahi ho—kyunki jo shared read na lock ke andar ho aur na `join()` ke baad, wahan ab bhi race ho sakti hai.

Dhyan rakho ki `synchronized` aur `join()` alag kaam karte hain: `synchronized` mutual exclusion deta hai (ek waqt par ek thread andar), jabki `join()` thread ke khatam hone ka wait karta hai. Is program mein dono alag kaam ke liye hain: lock adds ko overlap hone se rokta hai, aur `join()` print ko dono adds ke baad chalata hai.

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
