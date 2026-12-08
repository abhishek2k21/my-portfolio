---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "merge ek key pe 50 aur 50 jodta hai. putIfAbsent 100 rakhta hai aur null value reject karta hai."
tags: ["concurrent-hash-map","merge","put-if-absent"]
code: java
---

## Why it matters

HashMap galat shared fridge hai. Do threads jo ek saath put karein entries kho sakte hain, aur JDK saaf exception ka promise nahi karta. ConcurrentHashMap concurrent put, get, aur merge ke liye bana hai. Ek key ka merge atomic hai: do cooks jo dosa ke 50 plates jodte hain woh 100 pe khatam hote hain, phaati hui write pe nahi. Map do keys ki kahani ko atomic nahi banata, aur check-then-act ko safe nahi banata. if (!map.containsKey(k)) map.put(k, v) phir bhi beech mein kat sakta hai. putIfAbsent aur compute woh gap band karte hain. Map null keys aur null values bhi mana karta hai. Woh rejection NullPointerException hai, aur sample use null rejected print karta hai.

## Definition

ConcurrentHashMap concurrent readers aur writers allow karta hai. Retrievals ek key ka sabse recent completed update dikhate hain. merge(key, value, remapping) value tab insert karta hai jab key absent ho. Jab key present ho, woh purani value ko purani aur nayi value ke function se replace karta hai. Ek key ke liye woh combination atomic hai. MergePlates dosa pe 50 ka Integer.sum do baar merge karta hai aur 100 print karta hai. putIfAbsent value tab store karta hai jab key absent ho, aur previous value return karta hai, ya null jab pehle kuch nahi tha. PutIfAbsent pehli call pe null print karta hai, phir doosri call pe 100, kyunki 100 pehle se stored tha aur 50 ignore hota hai. map.put("idli", null) NullPointerException throw karta hai. catch null rejected print karta hai, aur dosa phir bhi 100 hai. Is map ka iterator weakly consistent hai. Woh ConcurrentModificationException nahi throw karta jaise HashMap ka iterator karta hai, aur iteration ke dauran hone wala update dikhe ya na dikhe. Use snapshot mat kaho.

main ko upar se padho. start runtime se naya thread schedule karwata hai. join tab tak wait karta hai jab tak woh thread khatam na ho, aur thread ke andar ki actions successful join ke baad wali line se pehle happen-before mein aati hain. In files ka counter plates hai. Woh 0 se shuru hota hai, jab tak file koi aur number na de. Aam kahani do baar 50 jodna hai. Build har file ko javac se release 21 ke liye compile karti hai aur ek baar chalati hai. Output fence wahi run hai. Jis program ka agla run alag line print kar sake, woh yahan nahi hai. Deadlock hamesha wait karta hai, isliye lesson use batata hai aur execute nahi karta. Atka hua process build ko fail kar deta hai.

## Example

Brute force yeh ummeed hai ki doosra run wahi line print kare. Better step interleaving ko kagaz pe likhta hai, us lost update ke saath jo 50 pe rukta hai. Optimal step woh program hai jo build chalati hai, join ya ek lock ke saath, taaki printed number woh ho jise aap dubara nikaal sako.

Do threads key dosa mein 50 merge karte hain. Map 100 print karta hai.

```java MergePlates.java run
// The build checks this run.
import java.util.concurrent.ConcurrentHashMap;
public class MergePlates {
    public static void main(String[] args) throws Exception {
        ConcurrentHashMap<String, Integer> menu = new ConcurrentHashMap<>();
        Thread a = new Thread(() -> menu.merge("dosa", 50, Integer::sum));
        Thread b = new Thread(() -> menu.merge("dosa", 50, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(menu.get("dosa"));
    }
}
```

**Expected output**

```output
100
```

Pehla putIfAbsent 100 store karta hai aur null return karta hai. Doosra 100 return karta hai. null value reject hoti hai.

```java PutIfAbsent.java run
// The build checks this run.
import java.util.concurrent.ConcurrentHashMap;
public class PutIfAbsent {
    public static void main(String[] args) {
        ConcurrentHashMap<String, Integer> menu = new ConcurrentHashMap<>();
        System.out.println(String.valueOf(menu.putIfAbsent("dosa", 100)));
        System.out.println(menu.putIfAbsent("dosa", 50));
        try {
            menu.put("idli", null);
            System.out.println("stored");
        } catch (NullPointerException ex) {
            System.out.println("null rejected");
        }
        System.out.println(menu.get("dosa"));
    }
}
```

**Expected output**

```output
null
100
null rejected
100
```

Merge is baat pe depend nahi karta ki kaun sa thread pehle jaye. Pehla merge dosa nahi dhoondhta aur 50 store karta hai. Doosra merge 50 dhoondhta hai aur 50 + 50 store karta hai. join print se pehle hota hai, isliye line 100 hai. PutIfAbsent ek thread hai isliye returns ordered hain. Pehle null return ka String.valueOf shabd null print karta hai. Doosri call stored 100 return karti hai, isliye agali line 100 hai. null put map ko nahi badalta. Aakhri line dosa padhti hai aur 100 print karti hai. containsKey ke baad put yeh promise nahi deta. Do threads dono key ko absent dekh sakte hain aur dono put kar sakte hain. putIfAbsent woh call hai jo ek winner rakhta hai.

Printed number pehle bolo, class ka naam baad mein. Woh number wahi hai jo build ne likha, aur pencil se wahan pahunchna chahiye. Pehle assignment se shuru karo aur value likh lo. start aur join ko baad samjho. Successful join ke baad wala code worker ke writes use kar sakta hai, aur woh write use nahi kar sakta jo abhi hua hi nahi. Lock ko darwaza samjho. Ek thread andar hai, doosra wait karta hai, aur darwaza ek object hai, variable ka type nahi. wait ko kursi samjho. Thread tabhi baithta hai jab flag false ho, aur jab woh uthta hai to flag ko phir dekhta hai. Atomic update ko ek step samjho jo ya to lagta hai ya nahi. false compare-and-set ek result hai. Woh crash nahi hai, aur usne naya number store nahi kiya. Pool ko aisa worker samjho jo tumhare haath mein nahi hai. shutdown us worker ko jaane deta hai. get caller ko value deta hai. Agar aap us line pe ungli na rakh sako jo output print karti hai, to chapter abhi adhoora hai. Trace ke baad class ka naam jodo. Bina trace ke label aise doosre run ko bulaata hai jo fence se nahi milega. Trace ek baar bolo, printed line pe khatam karo, aur tool us number se juda rehta hai jo tumne khud nikala.

## Dry run

merge: absent, 50 store karo, phir present, 100 store karo, 100 print karo. putIfAbsent: koi previous value nahi, null print karo, 100 store karo. Doosra putIfAbsent: previous value 100 hai, 100 print karo, 50 ko unused chhodo. Null put: throw, null rejected print karo. dosa padho: 100 print karo.

## Common mistakes

- HashMap ko un threads mein share karna jo put karte hain. Class concurrent update ka promise nahi karti.
- containsKey check karke phir put call karna. Woh pair ConcurrentHashMap pe bhi race hai.
- null value store karna. ConcurrentHashMap NullPointerException throw karta hai.
- Iterator ko snapshot maan lena. Woh weakly consistent hai aur concurrent update miss kar sakta hai.

## Summary

- ConcurrentHashMap concurrent put aur get allow karta hai. HashMap woh promise nahi karta.
- Ek key pe merge atomic hai. 50 ke do merge 100 print karte hain.
- putIfAbsent pehli baar null return karta hai aur doosri baar purani value.
- null value NullPointerException throw karti hai. Sample null rejected print karta hai.
- containsKey phir put phir bhi race hai. Iterator snapshot nahi hai.

## Practice

1. MergePlates kya print karta hai?

:::answer
100. Do atomic merge key dosa pe 50 aur 50 jodte hain, aur main dono joins ke baad print karta hai.
:::

2. PutIfAbsent ki chaar lines kya hain?

:::answer
null, 100, null rejected, aur 100. Pehle insert ki koi previous value nahi thi. Doosri call ne 100 rakha. null put ne throw kiya. dosa phir bhi 100 hai.
:::

3. containsKey ke baad put phir bhi unsafe kyun hai?

:::answer
Dono threads key ko missing dekh sakte hain, aur dono put kar sakte hain. putIfAbsent ya compute us key ka ek faisla rakhta hai.
:::

## Interview Q&A

:::qa
HashMap share kyun nahi karte?
---
HashMap pe concurrent put supported use nahi hai. Entries kho sakti hain. ConcurrentHashMap woh map hai jiska put, get, aur merge concurrent callers ke liye specified hai.
:::

:::qa
merge mein atomic kya hai?
---
Ek key ka read aur uski replacement ka write. dosa ke do merge us key ko phaad nahi sakte. dosa ka merge aur idli ka merge phir bhi do keys hain.
:::

:::qa
putIfAbsent kya return karta hai?
---
Previous value, ya null agar key absent thi. null return ka matlab hai is call ne value store ki. Non-null return ka matlab hai map ne purani value rakhi.
:::

:::qa
Kya null allowed hain?
---
Nahi. null key ya null value NullPointerException throw karti hai. Sample null value ko catch karta hai aur null rejected print karta hai.
:::

:::qa
Weakly consistent ka matlab kya hai?
---
Iterator waise fail nahi hota jaise HashMap ka iterator concurrent change pe fail hota hai, aur woh yeh promise nahi karta ki iteration ke dauran har update dikhega.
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
