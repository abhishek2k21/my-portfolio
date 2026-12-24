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

Worker start hota hai. Output se pehle guess karo: `done` `join` se pehle aayega ya baad mein, aur worker kuch print karega?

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

`startVirtualThread` worker start kar deta hai. Lambda print nahi karti. `join` tab tak rukta hai jab tak worker khatam na ho. Uske baad `main` `done` print karta hai. Worker ki taraf se koi line nahi hai, isliye order race nahi karta.

Doosra program do adds karta hai. Output se pehle guess karo: `main` `1` print karega ya `2`?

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

Har thread `1` jodta hai. `addAndGet` woh add ek step mein karta hai, isliye ek update doosre ko nahi mitata. Dono `join` `get` se pehle khatam hote hain. Print `2` hai. Dono threads khud kuch print nahi karte.

Khud try karo. Agar `done` worker ke andar print ho aur `main` bhi print kare, `join` ke bina, to order kyun fixed nahi rehta?

:::answer
Scheduler worker ka print pehle chala sakta hai ya `main` ka print pehle. Bina `join` ke `main` worker ka khatam hona nahi dekhta. Isliye is page pe worker print nahi karta. `VirtualDone` mein `join` pehle hai aur `done` uske baad hai. `TwoAdds` mein bhi print dono joins ke baad hai.
:::

## Common mistakes

- Virtual thread ke andar print karna. Do lines ka order race kar sakta hai.
- `join` bhoolna aur `main` ko pehle print karne dena.
- Tight CPU loop ko virtual thread se tez maan lena. Woh loop tez nahi hota.
- Do threads ko saada `int` par `+ 1` karwana. Ek add kho sakta hai. `addAndGet` use rokta hai.
- Thread id print karna. Id har run badalti hai.

## Summary

- **Start aur join.** `startVirtualThread` worker shuru karta hai, `join` uska intezaar karta hai, aur `main` `done` print karta hai.
- **Koi worker print nahi.** Worker line nahi likhta, isliye `done` ka order race nahi karta.
- **Do adds.** Do virtual threads `AtomicInteger` mein `1` jodte hain, dono `join` hote hain, aur `main` `2` print karta hai.
- **Wait.** Ruka hua virtual thread carrier chhod sakta hai. CPU loop tez nahi hota.
- **Platform.** Platform thread OS thread hai aur badi stack leta hai. Hazaaron waiting tasks ke liye woh mehnga hai.

Agla chapter Sequenced collections hai, jahan list Meera phir Asha pe `getFirst`, `getLast`, aur `reversed` chalte hain.

## Practice

1. `VirtualDone` kya print karta hai, aur `done` worker ke andar kyun nahi hai?

:::answer
Print `done` hai. `join` worker ke khatam hone ka intezaar karta hai, phir `main` print karta hai. Worker ke andar print hota to scheduler us line ko `main` se pehle ya baad mein chala sakta tha. Is page pe worker sirf `1 + 1` karta hai aur kuch likhta nahi.
:::

2. `TwoAdds` `2` kyun print karta hai, aur saada `int` pe wahi wada kyun nahi hai?

:::answer
Do threads `addAndGet(1)` karte hain aur dono `join` `get` se pehle khatam hote hain, isliye print `2` hai. `addAndGet` add ko ek step mein karta hai. Saada `int` pe do threads ek hi `0` padh sakte hain aur ek write doosre ko mita sakta hai. Tab `1` bach sakta hai. Yeh program speed nahi napta.
:::

## Interview Q&A

:::qa
startVirtualThread aur join milkar kya karte hain?
---
startVirtualThread virtual thread banata hai aur use start kar deta hai. join main ko tab tak rokta hai jab tak woh thread khatam na ho. VirtualDone mein worker print nahi karta. main join ke baad done print karta hai. Worker ke andar print order ko race kar sakta hai, isliye woh line yahan nahi hai. Thread id bhi print nahi hoti, kyunki woh har run badalti hai.
:::

:::qa
Do virtual threads AtomicInteger pe 2 kaise banate hain?
---
Har thread addAndGet(1) karta hai. Woh call read aur add ko ek step mein karti hai, isliye ek update doosre ko nahi mitata. Dono join get se pehle return karte hain, isliye dono adds dikhte hain aur print 2 hai. Saada int field pe dono threads 0 padh sakte hain aur ek add kho sakta hai. Threads khud print nahi karte.
:::

:::qa
Virtual thread CPU loop ko tez kyun nahi karta?
---
CPU ka hisaab carrier thread ko us dauran pakde rehta hai. Virtual thread us hisaab ko chhota nahi karta. Fayda tab hai jab task JDK ki blocking call pe ruke, jaise sleep ya socket read. Ruka hua virtual thread carrier chhod sakta hai. Is page ke tasks block nahi karte. Woh start, join, aur safe add dikhate hain.
:::

:::qa
Platform thread se memory ka farak kya hai?
---
Platform thread OS thread ka wrapper hai aur badi OS stack leta hai. Hazaaron waiting tasks hazaaron stacks maangte hain. Virtual thread utni OS stack reserve nahi karta, aur waiting kaam thodi si carrier threads pe chal sakta hai. Yeh CPU loop ki tez raftar nahi hai. Ek chhota hisaab dono pe wahi hisaab rehta hai.
:::
