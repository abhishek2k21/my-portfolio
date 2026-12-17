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

Platform thread ek OS thread hai, aur har OS thread badi stack lekar aata hai. Hazaaron waiting tasks ke liye hazaaron OS threads shuru karna mehnga padta hai. Virtual thread JVM ka thread hai jo carrier platform thread pe chalta hai. Wait ke dauran woh carrier chhod sakta hai. Asli job mein bahut saare waiting calls virtual threads pe jaate hain, aur print `main` mein `join` ke baad hota hai taaki order race na kare.

## Definition

Virtual thread woh `Thread` hai jise `Thread.startVirtualThread` shuru karta hai aur JVM ek carrier pe chalata hai. English mein ise virtual thread kehte hain. Yeh Java 21 ka final tool hai. `join` tab tak `main` ko rokta hai jab tak woh thread khatam na ho. Platform thread OS thread ka wrapper hai, aur virtual thread us OS thread ko poori tarah hamesha nahi pakadta. Chhota example: worker start hota hai, `join` uska intezaar karta hai, aur `main` `done` print karta hai. Worker khud print nahi karta.

## How it works

### start shuru karta hai, join order pakadta hai

`Thread.startVirtualThread` ek virtual thread banata hai aur use start kar deta hai. Return wahi `Thread` hai. Task ek lambda hai. Pehle program mein lambda sirf `int step = 1 + 1` karta hai aur print nahi karta. `worker.join()` tab return karta hai jab worker khatam ho chuka ho. Uske baad `main` `done` print karta hai. Print worker ke andar hota to `main` ki line se race ho sakti thi. Scheduler pehle worker ka print chala sakta hai ya pehle `main` ka. `join` woh race hata deta hai, kyunki `done` tabhi chalta hai jab worker khatam hai.

Do workers dono print karein to unke lines aapas mein bhi ulajh sakte hain, `join` ke baad bhi nahi, balki `join` se pehle. Isliye is page ka koi virtual thread print nahi karta. `main` hi print karta hai, dono `join` ke baad. Thread id bhi print nahi hoti. Id har run badalti hai aur output fence toot jaata hai.

`main` `InterruptedException` declare karta hai, kyunki `join` woh exception phenk sakta hai. Is page pe koi interrupt nahi hai. Declaration isliye hai taaki program compile ho.

### AtomicInteger do adds ko ek count mein rakhta hai

Doosra program `AtomicInteger` zero se shuru karta hai. Do virtual threads har ek `addAndGet(1)` karte hain. Dono `join` ke baad `main` `get` print karta hai, aur line `2` hai. `addAndGet` read aur add ko ek step mein karta hai. Saada `int` field pe do threads alag read aur alag write kar sakte hain, aur ek add kho sakta hai. Tab print `1` ho sakta hai jab dono ne `0` padh liya ho. `AtomicInteger` woh khona rokta hai. `join` yeh promise karta hai ki dono adds `get` se pehle khatam ho chuke hain.

Yeh program speed nahi napta. Yeh start, join, aur ek safe add dikhata hai. Virtual thread tight CPU loop ko tez nahi karta. CPU ka kaam carrier ko us hisaab ke dauran pakde rehta hai. Fayda tab hai jab task JDK ki blocking call pe ruke, jaise sleep ya socket read. Ruka hua virtual thread carrier chhod sakta hai, aur carrier doosra virtual thread chala sakta hai. Is page ke tasks block nahi karte. Woh sirf yeh dikhate hain ki print `join` ke baad fixed hai.

### Platform thread alag keemat hai

`new Thread` platform thread banata hai. Woh OS thread ka wrapper hai. OS stack badi hoti hai, aksar ek megabyte ke aas paas. Hazaaron platform threads hazaaron stacks maangte hain. Virtual thread utni OS stack reserve nahi karta. Waiting kaam kai virtual threads ko thodi si carrier threads pe rakh sakta hai. Yeh memory ka farak hai, CPU loop ki tez raftar nahi. Ek hi chhota hisaab platform thread pe bhi wahi hisaab hai. Virtual thread use chhota nahi kar deta.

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
