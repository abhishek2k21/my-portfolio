---
title: "Virtual threads"
slug: virtual-threads
section: java-core
description: "Virtual thread start hota hai, join uska khatam hona rokta hai, aur main uske baad done print karta hai."
tags: ["virtual-thread", "join", "atomic"]
code: java
template: concept
---

## Why it matters

Ek platform thread ek OS thread ke upar chalta hai aur har OS thread apne saath ek badi stack lekar aata hai, isliye hazaaron waiting tasks ke liye hazaaron OS threads chalana bahut mehnga padta hai. Virtual thread JVM ka ek lightweight thread hai jo kisi carrier platform thread par chalta hai, aur wait karte waqt us carrier ko chhod sakta hai. Asli job mein: bahut saare waiting calls virtual threads par chalaye jaate hain, aur print `main` mein `join()` ke baad rakha jata hai taaki output ka order race na kare.

## Definition

Virtual thread ek lightweight `Thread` hai (jo Java 21 mein final hua) jise `Thread.startVirtualThread` shuru karta hai aur JVM ek carrier thread par chalata hai. Platform thread poori tarah ek OS thread ko pakde rakhta hai, jabki virtual thread wait ke dauran us carrier ko chhod deta hai. `join()` `main` ko tab tak rokta hai jab tak woh thread khatam na ho jaaye.

Chhota example: worker start hota hai, `join()` uska intezaar karta hai, aur `main` `done` print karta hai—worker khud kuch print nahi karta.

## How it works

### start shuru karta hai, join order pakka karta hai

`Thread.startVirtualThread` ek virtual thread banata hai aur turant start kar deta hai, aur wahi `Thread` return karta hai. Pehle program mein lambda sirf `int step = 1 + 1` karta hai aur kuch print nahi karta. `worker.join()` tab return hota hai jab worker apna kaam khatam kar chuka ho, aur uske baad `main` `done` print karta hai. Agar worker bhi print karta, to scheduler kabhi worker ka print pehle chala sakta tha aur kabhi `main` ka—`join()` is race ko khatam karta hai kyunki `done` tabhi chalta hai jab worker poora ho chuka ho.

Agar do workers `join()` se pehle print karein, to unki lines aapas mein ulajh sakti hain. Isliye is page par koi bhi virtual thread khud print nahi karta; sirf `main` dono `join()` ke baad print karta hai. Hum thread id bhi print nahi karte kyunki woh har run mein badalti hai. `main` par `throws InterruptedException` isliye likha hai kyunki `join()` woh exception throw kar sakta hai, bhale hi yahan koi interrupt na ho.

### AtomicInteger do adds ko ek count mein rakhta hai

Doosre program mein `AtomicInteger` `0` se shuru hota hai aur do virtual threads `addAndGet(1)` call karte hain. Dono `join()` khatam hone ke baad `main` `count.get()` print karta hai, jo pakka `2` aata hai. `addAndGet(1)` read aur add ko ek hi atomic step mein karta hai, jabki saada `int` field par dono threads `0` padh kar `1` likh sakte the aur ek add kho sakta tha.

Dhyaan rahe ki yeh program speed nahi napta, balki start, `join()`, aur safe update dikhata hai. Virtual thread kisi tight CPU loop ko tez nahi karta, kyunki CPU ka kaam poore time carrier ko pakde rakhta hai. Asli fayda tab milta hai jab task `Thread.sleep` ya socket read jaisi JDK blocking call par ruke—tab ruka hua virtual thread carrier ko chhod deta hai taaki koi doosra virtual thread chal sake.

### Platform thread ki keemat alag hoti hai

`new Thread(...)` ek platform thread banata hai jo OS thread ka wrapper hota hai aur badi stack (aksar lagbhag 1 MB) leta hai, isliye hazaaron platform threads bahut zyada memory maangte hain. Virtual thread itni badi OS stack reserve nahi karta, isliye bahut saare waiting tasks thodi si carrier threads par aaraam se chal sakte hain. Yeh memory aur scalability ka farak hai—ek chhoti CPU calculation platform thread par bhi utni hi der legi, virtual thread use tez nahi kar deta.

| | Virtual thread | Platform thread |
| --- | --- | --- |
| Kya hai | JVM ka thread, carrier pe chalta hai | OS thread ka wrapper |
| Syntax | `Thread.startVirtualThread`, phir `join` | `new Thread`, phir `start` |
| Kab use karo | Bahut saare tasks wait karein | Kam threads hon jo CPU pe tik ke chalen |
| Speed ya memory | Waiting tasks carriers share karte hain. CPU loop tez nahi hota. Chhoti stack | Ek OS thread aur badi stack. CPU loop yahan bhi tez nahi ho jaata |
| Common pitfall | Worker se print karna, order race kare | Hazaaron OS threads waiting ke liye shuru karna |

Kaun sa chunoon? Bahut saare waiting tasks hon to virtual thread chuno, kyunki ruka hua thread carrier chhod sakta hai. CPU pe tikka hua chhota hisaab ho to platform thread kaafi hai, kyunki virtual thread us hisaab ko tez nahi karta.

## Example

Pehle hum ek virtual thread start karte hain aur `join()` se uske khatam hone ka intezaar karte hain. Output dekhne se pehle guess karein ki `done` `join()` se pehle print hoga ya baad mein, aur kya worker kuch print karega.

```java VirtualDone.java run
public class VirtualDone {
    public static void main(String[] args) throws InterruptedException {
        // start a virtual thread, wait until it finishes, then print done
        Thread worker = Thread.startVirtualThread(() -> {
            int step = 1 + 1;
        });
        worker.join();
        System.out.println("done");
    }
}
```

**Expected output**

```output
done
```

`Thread.startVirtualThread` worker ko banakar turant start karta hai, jo bina kuch print kiye `1 + 1` karta hai. `worker.join()` `main` ko worker khatam hone tak rokta hai aur uske baad hi `main` `done` print karta hai, isliye output ka order kabhi race nahi karta.

Doosra program do concurrent additions karta hai. Guess karein ki `main` `1` print karega ya `2`.

```java TwoAdds.java run
import java.util.concurrent.atomic.AtomicInteger;

public class TwoAdds {
    public static void main(String[] args) throws InterruptedException {
        // two virtual threads each add one; main prints after both joins
        AtomicInteger count = new AtomicInteger(0);
        Thread first = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        Thread second = Thread.startVirtualThread(() -> {
            count.addAndGet(1);
        });
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
2
```

Dono virtual threads `addAndGet(1)` call karte hain, jo read aur add ko ek hi atomic step mein karta hai taaki ek update doosre ko overwrite na kare. Dono `join()` calls poori hone ke baad `count.get()` karne se `main` pakka `2` print karta hai.

Khud try karo: agar worker aur `main` dono bina `join()` ke print karein, to output ka order fixed kyun nahi rehta?

:::answer
Bina `join()` ke `main` worker ke khatam hone ka intezaar nahi karta, isliye scheduler kabhi worker ka print pehle chala sakta hai aur kabhi `main` ka. `VirtualDone` aur `TwoAdds` mein `join()` ke baad `main` se print karane par output hamesha ek jaisa rehta hai.
:::

## Common mistakes

- Virtual threads ke andar se print karna aur har run mein ek hi line order ki ummeed rakhna.
- `join()` lagana bhoolna, jisse `main` worker ke khatam hone se pehle hi print ya exit kar jaaye.
- Yeh maan lena ki tight CPU-bound loop virtual thread par platform thread se zyada tez chalega.
- `AtomicInteger.addAndGet(1)` ya synchronization ke bajay do virtual threads se saada `int` badhana, jisse ek update kho sakti hai.
- Virtual thread ki ID print karna, jo har run mein badal jaati hai.

## Summary

- **Start aur join.** `Thread.startVirtualThread` worker start karta hai, `join()` uska intezaar karta hai, aur `main` `done` print karta hai.
- **Deterministic output.** Print ko `join()` ke baad `main` mein rakhne se worker aur `main` ke beech race nahi hoti.
- **Atomic updates.** Do virtual threads `AtomicInteger` par `addAndGet(1)` se safely `1` jodte hain, aur dono `join()` ke baad `main` `2` print karta hai.
- **Blocking banaam CPU.** Ruka hua virtual thread apna carrier doosre tasks ke liye chhod deta hai, jabki CPU-bound loop carrier ko pakde rakhta hai aur tez nahi hota.
- **Kam memory kharch.** Badi OS stack wale platform threads ke muqable virtual threads badi OS stack reserve nahi karte, isliye hazaaron waiting tasks chalana aasaan hota hai.

Agla chapter Sequenced collections hai, jahan list Meera phir Asha pe `getFirst`, `getLast`, aur `reversed` chalte hain.

## Practice

1. `VirtualDone` kya print karta hai, aur `done` worker ke andar print kyun nahi kiya gaya?

:::answer
Yeh `done` print karta hai. `join()` worker ke khatam hone ka intezaar karta hai aur phir `main` print karta hai. Agar worker ke andar print hota, to scheduler us line ko `main` ki baaki lines se pehle ya baad mein chala sakta tha; yahan worker sirf `1 + 1` karta hai aur kuch print nahi karta.
:::

2. `TwoAdds` `2` kyun print karta hai, aur saada `int` par yahi guarantee kyun nahi milti?

:::answer
Dono virtual threads `addAndGet(1)` call karte hain aur dono `join()` `count.get()` se pehle poore hote hain, isliye output `2` aata hai. `addAndGet(1)` read aur add ko ek hi atomic step mein karta hai. Saada `int` par dono threads ek saath `0` padh kar ek doosre ka update overwrite kar sakte hain, jisse `2` ke bajay `1` bach sakta hai.
:::

## Interview Q&A

:::qa
startVirtualThread aur join milkar kya karte hain?
---
`Thread.startVirtualThread` ek virtual thread banakar turant start karta hai, jabki `join()` `main` ko tab tak rokta hai jab tak woh virtual thread khatam na ho jaaye. `VirtualDone` mein worker bina kuch print kiye apna kaam karta hai aur `main` `join()` ke baad `done` print karta hai, jisse output race ya badalti thread IDs se bacha ja sake.
:::

:::qa
Do virtual threads AtomicInteger par pakka 2 kaise banate hain?
---
Har virtual thread `addAndGet(1)` call karta hai, jo read aur increment ko ek hi atomic step mein karta hai taaki koi update na khoye. `count.get()` se pehle dono threads par `join()` call karne se dono updates poore aur visible ho jaate hain, aur `main` `2` print karta hai. Saada `int` par dono threads ek saath `0` padh kar ek update kho sakte the.
:::

:::qa
Virtual thread CPU-bound loop ko tez kyun nahi karta?
---
CPU-bound calculation poore time carrier thread ko busy rakhti hai aur virtual thread par chalne se chhoti nahi ho jaati. Virtual threads ka fayda tab milta hai jab tasks `Thread.sleep` ya socket I/O jaise JDK operations par block hon—tab wait karta virtual thread carrier chhod deta hai taaki doosre virtual threads chal sakein.
:::

:::qa
Platform thread aur virtual thread mein memory ka kya farak hai?
---
Platform thread ek OS thread ka wrapper hota hai aur badi native stack reserve karta hai, jo hazaaron waiting tasks ke liye bahut mehnga padta hai. Virtual thread itni badi fixed OS stack reserve nahi karta aur bahut saare waiting tasks ko thode se carrier threads share karne deta hai—halanki ek single CPU-bound calculation ke liye dono ek jaisa behave karte hain.
:::
