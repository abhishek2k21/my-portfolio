---
title: "Race aur synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "0 ke do reads dono 50 likh sakte hain. Wahi lock do adds ko 100 print karwata hai."
tags: ["race","synchronized","happens-before"]
code: java
---

## Why it matters

Do cooks ek slip padhte hain jisme 0 likha hai. Har ek apne dimagh mein 50 jodta hai aur 50 likhta hai. Slip 50 pe khatam hoti hai, aur ek cook ka kaam gayab ho jata hai. Yahi lost update hai. Program exception nahi deta. Green test use chhupa sakta hai, kyunki lucky schedule phir bhi 100 print kar sakta hai. synchronized us slip ka darwaza hai. Ek thread lock pakadta hai, read aur write karta hai, aur lock chhodta hai. Doosra thread wait karta hai. Counter 0 se 50, phir 100 pe jata hai. Yeh chapter lost update ko fixed trace ki tarah dikhata hai, phir locked adds jo 100 print karte hain.

## Definition

plates += 50 teen steps hain: int padho, 50 jodo, int wapas likho. Agar do threads yeh steps same field pe karein aur unke beech happens-before na ho, to dono 0 padh sakte hain aur dono 50 likh sakte hain. LostUpdateSim woh interleaving jaan kar ek thread pe karta hai, isliye output har baar 50 hai. Asli race wahi steps do threads pe hai, aur ek run phir bhi 100 print kar sakta hai. Ek lucky 100 proof nahi hai. synchronized (lock) ka matlab hai chal raha thread us object ka monitor acquire karta hai. Doosra thread jo same object pe synchronize kare woh wait karta hai. Ek monitor ka unlock usi monitor ke har baad ke lock se pehle happen-before hota hai. Lock object ki identity hai. Alag object alag lock hai, aur do alag locks ek doosre ko nahi rokte. Wahi thread us monitor mein phir se ja sakta hai jo woh pehle se hold karta hai. Yahi reentrancy hai. LockedAdds dono adds ke liye ek lock use karta hai, phir join karta hai, aur 100 print karta hai.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Dono reads 0 pakadte hain. Doosra write 50 rakhta hai. 50 ka pehla write gayab hai. Yeh file interleaving ek thread pe karti hai taaki lost update stable rahe.

```java LostUpdateSim.java run
// The build checks this run.
public class LostUpdateSim {
    public static void main(String[] args) {
        int plates = 0;
        int readA = plates;
        int readB = plates;
        plates = readA + 50;
        plates = readB + 50;
        System.out.println(plates);
    }
}
```

**Expected output**

```output
50
```

Dono threads ek lock pe synchronized ke andar 50 jodte hain, phir main unhe join karta hai.

```java LockedAdds.java run
// The build checks this run.
public class LockedAdds {
    static int plates = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> { synchronized (lock) { plates += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { plates += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(plates);
    }
}
```

**Expected output**

```output
100
```

Lost update ko numbers ke saath chalo. plates 0 hai. readA 0 rakhta hai. readB 0 rakhta hai. Pehla assignment 0 + 50 likhta hai. Doosra assignment phir 0 + 50 likhta hai. Printed value 50 hai, aur expected 100 is trace mein kabhi bana hi nahi. Ab lock chalo. Thread A ya thread B pehle lock acquire karta hai. Woh 50 jodta hai. Woh lock chhodta hai. Doosra thread wahi lock acquire karta hai aur 50 jodta hai. main dono ko join karta hai, isliye print 100 dekhta hai. Print lock ke bahar hai aur yahan phir bhi safe hai kyunki woh dono joins ke baad hai. Jo read lock share na kare aur join na kare, woh phir bhi race ho sakti hai.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

Lost update: 0 se shuru, dono readers 0 rakhte hain, dono writers 50 store karte hain, print 50. Locked adds: 0 se shuru, jo thread pehle monitor mein jata hai woh 50 likhta hai, doosra 100 likhta hai, dono join return hote hain, print 100. Doosri file ka monitor wohi ek object hai jiska naam lock hai. Doosra object doosra darwaza hota, aur lost update wapas aa sakta tha.

## Common mistakes

- Ek run jo 100 print kare use proof maan lena ki race khatam ho gayi.
- Do alag objects pe synchronize karke ek darwaza expect karna.
- Read ko block ke bahar chhodna aur sirf write lock karna.
- synchronized ko join kehna. Lock exclude karta hai. join termination ka wait karta hai.

## Summary

- plates += 50 read, add, aur write hai. Do threads dono 0 padh sakte hain.
- Fixed trace 50 print karti hai. Lucky asli race phir bhi 100 print kar sakti hai.
- synchronized ek object ka monitor acquire karta hai. Alag object alag lock hai.
- Unlock usi monitor ke baad ke lock se pehle happen-before hota hai.
- LockedAdds 100 print karta hai kyunki dono adds ek lock use karte hain aur main dono threads ko join karta hai.

## Practice

1. LostUpdateSim kya print karta hai, aur kaun sa write bacha rehta hai?

:::answer
Woh 50 print karta hai. Dono reads ne 0 dekha, isliye doosra write 50 store karta hai aur 50 ka pehla write replace ho jata hai.
:::

2. LockedAdds kya print karta hai?

:::answer
Woh 100 print karta hai. Har thread same lock pakad kar 50 jodta hai, aur main dono joins ke baad print karta hai.
:::

3. Alag lock object kaafi kyun nahi hai?

:::answer
Exclusion har object ka hai. Do threads jo do objects pe synchronize karein, woh phir bhi dono 0 padh sakte hain aur dono 50 likh sakte hain.
:::

## Interview Q&A

:::qa
Lost update kya hai?
---
Dono threads purani value padhte hain aur dono usi purani value se nayi value likhte hain. Ek write doosre ko replace kar deta hai. Counter 50 pe ruk sakta hai jab kahani 100 expect karti thi.
:::

:::qa
Lost-update file ek thread kyun use karti hai?
---
Taaki interleaving lesson ho, schedule na ho. Output har run pe 50 hai. Asli race kabhi 100 print karti, aur build ek fence check nahi kar pati.
:::

:::qa
synchronized asal mein kya lock karta hai?
---
Woh ek object ka monitor lock karta hai. Variable ka type lock nahi hai. Do instances ka matlab do monitors hai.
:::

:::qa
Monitor ka happens-before kya hai?
---
Unlock usi monitor ke har baad ke lock se pehle happen-before hota hai. Pehle block ke andar ki actions us thread ko dikhti hain jo baad mein usi block mein jata hai.
:::

:::qa
Kya synchronized reentrant hai?
---
Haan. Jo thread monitor hold karta hai woh phir se andar ja sakta hai. Doosra thread tab tak nahi ja sakta jab tak hold count zero na ho.
:::

## Problems

Ab yeh padho. Yeh Java 21 ke pages hain: Thread, wait, happens-before, locks, atomics, pools, concurrent maps, aur virtual threads.

1. [Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
2. [Object.wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
3. [Happens-before](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html)
4. [ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
5. [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
6. [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
7. [ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html)
8. [Virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
