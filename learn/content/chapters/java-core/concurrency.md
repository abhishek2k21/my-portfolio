---
title: Concurrency
slug: concurrency
section: java-core
description: ExecutorService, AtomicInteger, and how lock order avoids deadlock.
tags: [executor, atomic, deadlock]
---

## Introduction

Multithreading wale chapter mein aapne ek `Thread` banayi aur `join` se uska wait kiya. Concurrency usi idea ko roz ke backend kaam ke shape mein laati hai. Har chhoti request pe naya thread banana mehnga padta hai. Ek shared counter ko do log ek saath badhaenge to ek count gayab ho sakta hai. Do locks ulta order mein loge to program hamesha ke liye ruk sakta hai.

Is chapter mein teen sawal hain. `ExecutorService` ek pool ko kaise chalata hai, aur `Future` result ko kaise pakadta hai? `AtomicInteger` increment ko ek safe step kaise banata hai? Do locks ka order deadlock ko kaise banata hai, aur ek shared order use kaise todta hai?

Programs chhote hain, aur dono khatam hote hain. Output neeche likha hai. Deadlock ko main ek kahani se samjhaunga: do dost, do pen. Woh scene yahan program bankar nahi chalega, kyunki woh scene kabhi return nahi karta. Is page ka code print karke band hota hai. Pehle khud socho, phir output se match karo.

Backend job mein yahi teen cheezein baar baar aati hain. Web server ek pool rakhta hai. Order count ek shared number hota hai. Database ki do rows pe lock lene ka order galat hua to request atak jaati hai aur health check bhi late ho jaata hai. Isliye yeh chapter sirf definition ki list nahi hai. Yahan ki galti production mein chup chap hang ban jaati hai.

## 1. A pool of threads

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: packers ka pool rakhe, har order pe naya insaan hire kiye bina.
en: Google Maps keeps a pool of packers and reuse them instead of hiring a new one for every order. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Packer pool
subtitle: Jaise Google Maps packers ki ek line rakhe
nodes: Order | Pool | Packer
captions: task | queue | reused worker
pill: ok | reused
step: 1. Order aata hai | Task pool ko submit hoti hai | focus: 0
step: 3. Packer karta hai | Worker khatam karke line pe laut aata hai | focus: 2
step: 2. Pool | "Packer pool" mein Pool Order aur Packer ke beech hai. Neeche likha "queue" batata hai ki is stop pe kya dekhna hai: Pool ka matlab yahan queue hai. | focus: 1
:::

### 1.1 ExecutorService

:::steps
title: ExecutorService
subtitle: Jaise ExecutorService ko chhote example se trace karo
nodes: ExecutorService | new Thread | Executors.newSingleThreadExe | newFixedThreadPool
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ExecutorService | Har customer ke liye naya cook hire karna mehnga hai, aur hire karte waqt customer wait karta hai. | focus: 0
step: 2. new Thread | Behtar yeh hai ki do cook pehle se khade hon, aur orders ki ek line ho. | focus: 1
step: 3. Executors.newSingleThreadExe | Aap task submit karte ho. | focus: 2
step: 4. newFixedThreadPool | Pool ke andar thread pehle se zinda hai. | focus: 3
:::

Socho chai ki dukaan. Har customer ke liye naya cook hire karna mehnga hai, aur hire karte waqt customer wait karta hai. Behtar yeh hai ki do cook pehle se khade hon, aur orders ki ek line ho. `ExecutorService` woh line hai. Aap task submit karte ho. Pool ke andar thread pehle se zinda hai. Woh task uthata hai, karta hai, aur agli task ka wait karta hai.

`new Thread` har baar operating system se naya thread maangta hai. Chhote kaam ke liye yeh bhaari padta hai. Thread banane mein memory lagti hai, aur bahut saare threads machine ko slow kar dete hain. Pool thread ko reuse karta hai. Kaam khatam hua, thread mar nahi jaata. Woh wapas line pe chala jaata hai. Yahi reuse concurrency ka pehla practical tool hai.

`Executors.newSingleThreadExecutor()` ek hi worker rakhta hai. Tasks ek queue mein lagti hain. Jo task pehle submit hui, woh pehle chalegi, kyunki worker ek hai. Baad mein `newFixedThreadPool` same idea hai, bas worker zyada hote hain. Is chapter mein ek worker kaafi hai. Output guess karna aasaan rehta hai, aur aap pool ka contract dekh paate ho bina race ke.

`ExecutorService` ek interface hai. `Executors` ek helper class hai jo aam pools banati hai. Aap apna code interface pe likhte ho. Kal ko pool ka size badlega, to `submit` wali line same reh sakti hai. Yeh chhoti aadat badi service mein kaam aati hai, kyunki thread policy ek jagah rehti hai aur business code doosri jagah.

Neeche wali task ek lambda hai jo `21` return karti hai. Lambda pehle ke chapter ka topic hai. Yahan sirf itna dekhna hai: woh chhota function aapke `main` thread pe nahi chalta. Woh pool ke worker pe chalta hai. `main` sirf task deta hai aur result maangta hai.

### 1.2 Future and shutdown

`submit` turant ek `Future` deta hai. `Future` ek receipt hai. Kaam abhi chalu ho ya queue mein pada ho, receipt aapke haath mein aa chuki hoti hai. `get` us receipt pe wait karta hai aur result laata hai. Is program mein result `21` hai. `get` tab tak agali line pe nahi jaata jab tak task return na kar de.

Agar task ke andar exception aaye, to `get` use `ExecutionException` mein lapet kar phenkta hai. Is file mein lambda sirf ek number return karti hai, isliye woh wrapping yahan nahi dikhti. `main` ke signature pe `throws Exception` isliye hai kyunki `get` ek checked exception phenk sakta hai. Aap use pakadte ho, ya method ke upar declare karte ho. Yahan declare karna kaafi hai.

`shutdown` pool se kehta hai: nayi task mat lena. Jo kaam andar hai, use khatam hone do. Iske baad JVM ruk sakti hai. Pool ka worker ek normal user thread hota hai. Agar aap `shutdown` bhool jao, to print aa chuka hota hai aur phir bhi terminal wapas nahi aata, kyunki worker aur tasks ka wait karta rehta hai. Yeh bahut common beginner bug hai. Output sahi, program zinda.

Order yaad rakho: pehle `submit`, phir `get`, phir `shutdown`. Result le lo, uske baad pool ko band karo. `shutdownNow` alag hai. Woh chalu kaam ko interrupt karne ki koshish karta hai. Is file mein soft `shutdown` hai, taaki task apna `21` de sake aur program khatam ho.

```java PoolDemo.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class PoolDemo {
    public static void main(String[] args) throws Exception {
        // One worker runs the task. get waits, then the pool can stop.
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        System.out.println(later.get());
        pool.shutdown();
    }
}
```

**Expected output**

```output
21
```

`21` lambda ki return value hai. `println` us number ko ek line pe likhta hai. Koi extra log nahi aata. Pool band ho chuka hai, isliye command khatam hoti hai. Agar aap `21` ko `22` karoge to output `22` hoga. `Future` ka type `Integer` hai, kyunki lambda ek integer return karti hai. Wrapper chapter mein boxing ki baat hai. Yahan result wahi number hai jo aapne return kiya.

Ek baat aur. `get` block karta hai. Agar task kabhi return na kare, to `main` bhi usi line pe pada rahega. Is file mein task turant return karti hai, isliye wait chhota hai. Real server mein aap har `get` ko soch kar lagate ho, kyunki ek atki hui task poori request ko rok sakti hai. Abhi itna kaafi hai: receipt tab tak result nahi deti jab tak kaam khatam na ho.

## 2. Atomics

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: packed orders ka shared counter AtomicInteger se badhaye.
en: Zomato raises a shared packed-order counter with AtomicInteger so two packers do not lose an update. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Atomic counter
subtitle: Jaise Zomato ek packed count safe badhaye
nodes: Packer | Atomic | Total
captions: two workers | increment | exact sum
pill: ok | no lost add
step: 1. Dono badhate hain | incrementAndGet ek step mein likhta hai | focus: 0
step: 2. Join ke baad | Print tab hota hai jab dono loops khatam hon | focus: 1
step: 3. Total | "Atomic counter" mein Total aakhri stop hai, Atomic ke baad. Neeche likha "exact sum" batata hai ki is stop pe kya dekhna hai: Total ka matlab yahan exact sum hai. | focus: 2
:::

### 2.1 incrementAndGet

:::steps
title: incrementAndGet
subtitle: Jaise incrementAndGet ko chhote example se trace karo
nodes: count++ | 10 | 11 | AtomicInteger
captions: shuru | check | result | edge
pill: ok | trace
step: 1. count++ | Machine pe yeh teen step hain: purana number padho, usme ek jodo, naya number wapas likho. | focus: 0
step: 2. 10 | Do threads ek saath padh sakte hain. | focus: 1
step: 3. 11 | Ek increment gayab ho jaata hai. | focus: 2
step: 4. AtomicInteger | Is lost update ko race kehte hain. | focus: 3
:::

`count++` dekhne mein ek step hai. Machine pe yeh teen step hain: purana number padho, usme ek jodo, naya number wapas likho. Do threads ek saath padh sakte hain. Dono ko `10` dikhta hai. Dono `11` likhte hain. Ek increment gayab ho jaata hai. Is lost update ko race kehte hain. Program crash nahi karta. Woh chup chap galat total de deta hai, jo aur bura hai.

`AtomicInteger` un teen steps ko ek atomic step bana deta hai. Beech mein doosra thread aadha update nahi dekh pata. `incrementAndGet` padhta hai, jodta hai, likhta hai, aur naya number return karta hai. Hum return value yahan use nahi karte. Hum sirf counter badhate hain. Class `java.util.concurrent.atomic` package mein hai. Naam mein atomic ka matlab hai: yeh step beech mein kat ke nahi dikhega.

Do threads hain. Har ek loop `500` baar `incrementAndGet` karta hai. `500 + 500` milkar `1000` hai. `join` dono threads pe hai, isliye `println` tab chalta hai jab dono loops khatam ho chuke hain. Bina `join` ke aap beech ka number dekh sakte ho, kyunki `main` jaldi print kar dega. Wait ke bina measurement jhoot bolti hai.

Yahan `ExecutorService` nahi hai. Hum seedha `Thread` banate hain, kyunki sawal pool ka nahi hai. Sawal shared counter ka hai. Pool kaam baantta hai. Atomic number baanta hua kaam ek jagah safe rakhta hai. Dono tools ek saath real server mein milte hain, lekin seekhte waqt unhe alag dekhna saaf rehta hai.

```java AtomicDemo.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicDemo {
    public static void main(String[] args) throws Exception {
        // Two threads each add 500. The total must stay 1000.
        AtomicInteger count = new AtomicInteger();
        Thread first = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

**Expected output**

```output
1000
```

Har run pe `1000` aana chahiye. `incrementAndGet` race ko rokta hai, aur `join` print ko end tak rokta hai. Agar aap atomic ki jagah ordinary `int` aur `count++` likho, to kabhi `1000` se kam aa sakta hai, kyunki woh output har baar same nahi hota. Is site ka running example exact hona chahiye. Idea yaad rakho: shared counter ho to atomic update chahiye, aur print se pehle dono workers ka `join` chahiye.

`new AtomicInteger()` shuru mein zero hota hai. `get` current value padhta hai. `500` ka loop chhota hai, isliye program jaldi khatam hota hai. Interview mein agar koi pooche ki atomic slow hai kya, to seedha jawab yeh hai: ek counter ke liye yeh theek tool hai. Poori list ya poora map atomic integer se safe nahi ho jaata. Wahan alag structures aate hain. Abhi ek number kaafi hai.

### 2.2 volatile

`volatile` ek field ka wada hai: ek thread jo value likhega, doosra thread woh latest value padhega, purani cached copy nahi. Yeh visibility ka tool hai. Yeh `count++` ko atomic nahi banata, kyunki padho, jodo, aur likho phir bhi teen alag steps rehte hain, aur do threads beech mein ek increment kho sakte hain. `volatile` ek flag pe theek baithta hai, jaise `running` ko `false` karna, jahan ek thread likhta hai aur baaki sirf padhte hain. Shared counter ke liye `AtomicInteger` sahi choice hai, isi wajah se upar wala program `volatile int` use nahi karta.

## 3. Locks and deadlock

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: do locks ko ek hi order mein le, taaki packers ek doosre ka wait na karte rahein.
en: Swiggy takes two locks in one shared order so packers do not wait on each other forever. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One lock order
subtitle: Jaise Swiggy blue phir red ek hi order rakhe
nodes: Blue | Red | Done
captions: first lock | second lock | no circle
pill: warn | opposite order waits
step: 1. Order likho | Dono pehle blue lock maangen | focus: 0
step: 2. Phir red | Doosra lock tab lo jab pehla mil jaaye | focus: 1
step: 3. Done | "One lock order" mein Done aakhri stop hai, Red ke baad. Neeche likha "no circle" batata hai ki is stop pe kya dekhna hai: Done ka matlab yahan no circle hai. | focus: 2
:::

### 3.1 Two locks in opposite order

:::steps
title: Two locks in opposite order
subtitle: Jaise Two locks in opposite order ko chhote example se trace karo
nodes: synchronized | Two | locks | opposite
captions: shuru | check | result | edge
pill: ok | trace
step: 1. synchronized | Lock ka matlab hai: ek waqt pe ek hi thread us hisse ke andar hai. | focus: 0
step: 2. Two | ek object ko lock karta hai. | focus: 1
step: 3. locks | Doosra thread usi object pe aata hai to wait karta hai, jab tak pehla thread lock chhod na de. | focus: 2
step: 4. opposite | Ek lock aksar kaafi hota hai. | focus: 3
:::

Lock ka matlab hai: ek waqt pe ek hi thread us hisse ke andar hai. `synchronized` ek object ko lock karta hai. Doosra thread usi object pe aata hai to wait karta hai, jab tak pehla thread lock chhod na de. Ek lock aksar kaafi hota hai. Problem tab shuru hoti hai jab ek thread ko do locks chahiye, aur doosre thread ko wahi do locks ulta order mein chahiye.

Deadlock tab hota hai jab wait ka circle ban jaaye. Kahani ghar ke table ki hai. Do dost baithe hain. Table pe do pen hain, blue aur red. Dono ko signature ke liye dono pen chahiye. Pehla dost blue pen utha leta hai aur red pen ka wait karta hai. Doosra dost red pen utha leta hai aur blue pen ka wait karta hai. Blue pehle dost ke haath mein hai. Red doosre ke haath mein hai. Dono wait karte hain. Koi pen wapas table pe nahi rakhta. Shaam ho jaati hai, signature nahi hota.

Yahi circle threads mein deadlock hai. Thread A blue lock pakad ke red lock maangta hai. Thread B red lock pakad ke blue lock maangta hai. Dono `synchronized` ke andar atke rehte hain. CPU tez nahi chalta. Logs ruk jaate hain. Request timeout hoti hai. Bahar se lagta hai server so gaya. Andar dono threads ek doosre ka wait kar rahe hain.

Is page pe main woh program nahi likh raha. Woh program finish nahi karta, aur yahan har running file ka output fixed hai aur program band hota hai. Aap circle kahani se dekho. Neeche ka sketch sirf padhne ke liye hai. Use copy karke chalana nahi hai, kyunki opposite order wahi phansa hua scene hai.

```text
pehla dost:  lock(blue) phir lock(red)
doosra dost: lock(red)  phir lock(blue)
```

Dono lines akeli dekho to sahi lagti hain. Har dost sochta hai: pehle jo pen paas hai, use utha lo. Saath mein yeh do lines ek circle hain. Blue wala red ka wait kare, red wala blue ka wait kare. Koi aage nahi badhta. Deadlock ka dar asal mein order ka dar hai, pen ka nahi.

### 3.2 One shared order

:::steps
title: One shared order
subtitle: Jaise One shared order ko chhote example se trace karo
nodes: ExecutorService | Thread | Future.get | shutdown
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ExecutorService | Ek shared order likh do, aur dono dost usi order ko maanein. | focus: 0
step: 2. Thread | Rule yeh hai: pehle blue pen, phir red pen. | focus: 1
step: 3. Future.get | Pehla dost blue utha kar red utha leta hai, signature karta hai, aur dono pen wapas rakh deta hai. | focus: 2
step: 4. shutdown | Doosra dost blue pe wait karta hai. | focus: 3
:::

Ilaaj circle todna hai. Ek shared order likh do, aur dono dost usi order ko maanein. Rule yeh hai: pehle blue pen, phir red pen. Pehla dost blue utha kar red utha leta hai, signature karta hai, aur dono pen wapas rakh deta hai. Doosra dost blue pe wait karta hai. Woh red pe tab tak haath nahi dalta jab tak blue uske paas na aa jaaye. Jab pehla dost dono pen chhod deta hai, doosra blue leta hai, phir red. Wait ek line ban jaati hai. Circle nahi banta.

```text
dono dost: lock(blue) phir lock(red)
```

Account transfer mein yahi rule kaam aata hai. Hamesha chhote id wale account ko pehle lock karo, bade id ko baad mein. Dono threads same order maante hain. Opposite order wala circle banta hi nahi. Team mein yeh rule likha hona chahiye, varna har developer apna "pehla jo mile" order laga dega aur kabhi kabhi server atak jayega.

Lock ko kam der pakdo. Pen utha ke chai peene mat chale jao. Kaam khatam, lock chhodo, taaki doosra dost wait mein na sade. Lambi lock deadlock nahi hai, lekin woh line ko slow kar deti hai. Jo code lock ke andar hai, usme network call aur lambi calculation mat rakhna. Pen sirf signature ke waqt haath mein ho.

> Yaad rakho: deadlock wait ka circle hai. Circle tab banta hai jab do threads do locks ko ulta order mein maangte hain. Ek likha hua order, dono threads pe, circle tod deta hai. Jo program is page pe chalta hai, woh print karke khatam hota hai.

## Summary

- **1. A pool of threads.** Har customer ke liye naya cook hire karna mehnga hai, aur hire karte waqt customer wait karta hai.
- **2. Atomics.** Machine pe yeh teen step hain: purana number padho, usme ek jodo, naya number wapas likho.
- **3. Locks and deadlock.** Lock ka matlab hai: ek waqt pe ek hi thread us hisse ke andar hai.
- deadlock wait ka circle hai. Circle tab banta hai jab do threads do locks ko ulta order mein maangte hain. Ek likha hua order, dono threads pe, circle tod deta hai. Jo program is page pe chalta hai, woh print karke khatam hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `ExecutorService` ek naya `Thread` har task pe banane se kaise alag hai?

:::answer
**Jawab:** `ExecutorService` workers ka set hai aur tasks ki queue. Har task pe naya `Thread` operating-system thread banata hai, ek kaam karta hai, aur us thread ko chhod deta hai. Pool worker ko rakhta hai aur agla task use de deta hai.

`submit` task queue pe rakhta hai aur `Future` deta hai, jispe wait kar sakte ho. Is run ka pool ek worker hai, isliye dono tasks usi worker ka naam likhte hain.

`newFixedThreadPool(1)` ek worker banata hai. Har task `Thread.currentThread().getName()` store karta hai, `get` us task ka wait karta hai. Naam barabar hain, pehli line `true`. Doosri line `tasks:2`. `shutdown` worker ko nikalne deta hai, process khatam ho sake.

```java PoolVsThreadAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PoolVsThreadAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(1);
        String[] names = new String[2];
        pool.submit(() -> names[0] = Thread.currentThread().getName()).get();
        pool.submit(() -> names[1] = Thread.currentThread().getName()).get();
        // One pooled worker runs both tasks, so the thread name matches
        System.out.println(names[0].equals(names[1]));
        System.out.println("tasks:2");
        pool.shutdown();
    }
}
```

```output
true
tasks:2
```

**Edges:** Ek task ke baad bhi `shutdown` chahiye. Khaali batch kuch submit nahi karti, aur pool thread process ko `shutdown` tak zinda rakh sakta hai. `null` task reject hoti hai. Har task pe naya `Thread` ki had yeh hai ki har baar thread banana aur hatana padta hai. Milte naam us kharche se bachate hain.
:::

2. `Future.get` kya wait karta hai, aur `shutdown` bhoolne pe process kyun zinda reh sakta hai?

:::answer
**Jawab:** `Future.get` tab tak wait karta hai jab tak task khatam na ho, phir value deta hai. Task fail ho to throw karta hai. `shutdown` bhoolne pe process zinda reh sakta hai, kyunki pool ka worker non-daemon user thread hota hai. JVM tab tak nahi rukta jab tak user thread chal raha ho.

Daemon thread process ko nahi rokta. Pool threads daemon nahi hain. `shutdown` nayi task lene se mana karta hai aur purana kaam khatam hone pe workers ko nikalne deta hai.

`newSingleThreadExecutor` pool banata hai. `submit(() -> 21)` woh task queue karta hai jo 21 deti hai. `get` us return tak rukta hai, pehli line `21`. `shutdown` chalta hai. `isShutdown()` `true` likhta hai. Worker ruk sakta hai, isliye process khatam ho sakta hai.

```java FutureShutdownAnswer.java run
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class FutureShutdownAnswer {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> later = pool.submit(() -> 21);
        // get blocks until the task returns. shutdown lets the pool threads exit.
        System.out.println(later.get());
        pool.shutdown();
        System.out.println(pool.isShutdown());
    }
}
```

```output
21
true
```

**Edges:** Ek khatam hui task `get` se dubara padho to phir 21. Khaali pool bina `shutdown` ke `main` ke baad bhi zinda thread hai. Jo task throw kare, uspe `get` `ExecutionException` deta hai. Had woh task hai jo kabhi return na kare: `get` usi line pe pada rehta hai, aur `shutdown` use tab tak interrupt nahi karta jab tak `shutdownNow` na bulao.
:::

3. `count++` machine pe teen step kaise ban jaata hai?

:::answer
**Jawab:** `count++` machine pe teen step hai: purana number padho, ek jodo, result wapas likho. Source mein ek step dikhta hai. Do threads dono read khatam kar sakte hain usse pehle ki koi write khatam kare, aur dono wahi agla number likh denge.

Atomic update un teen steps ko doosre threads ke liye ek step jaisa banata hai. Sadha `int` increment aisa nahi karta.

`count` 10 hai. `read` 10 copy karta hai, `sum` 11 hai, `count` 11 store hota hai. Lines `10`, `11`, `11`. Phir `shared` 10 hai, `aRead` aur `bRead` dono 10 copy karte hain kisi store se pehle. Store `bRead + 1` use karti hai, `shared` 11 ho jaata hai. Chauthi line `11`. Do increment, ek bachi hui write.

```java ThreeStepIncAnswer.java run
public class ThreeStepIncAnswer {
    public static void main(String[] args) {
        int count = 10;
        int read = count;
        int sum = read + 1;
        count = sum;
        System.out.println(read);
        System.out.println(sum);
        System.out.println(count);
        int shared = 10;
        int aRead = shared;
        int bRead = shared;
        shared = bRead + 1;
        // Two threads that both read 10 both write 11
        System.out.println(shared);
    }
}
```

```output
10
11
11
11
```

**Edges:** Ek increment 0 se 1 pe pahunchta hai. Zero increment purana number chhod deta hai. `int` `null` nahi hota. Had read aur write ke beech ka gap hai: doosra thread wahin ghus jaata hai. Gap atomic increment ya lock se band hota hai. Comment ki `++` ek step hai, gap nahi band karta.
:::

4. `AtomicDemo` mein `join` hataoge to `1000` ki guarantee kyun hatt jaati hai?

:::answer
**Jawab:** `AtomicDemo` se `join` hataoge to `1000` ki guarantee hatt jaati hai, kyunki `main` counter ko tab print kar sakta hai jab dono loops abhi bache hon. `incrementAndGet` har add ko poora rakhta hai. Loops ka wait woh nahi karta. Wait `join` karta hai.

`AtomicInteger` woh int hai jise doosre threads ek step mein update karte hain. `incrementAndGet` ek jodta hai aur naya value deta hai. `new AtomicInteger()` zero se shuru hota hai.

Do threads mein se har ek `incrementAndGet` 500 baar bulata hai. `start` unhe schedule karta hai. Dono `join` tab return karte hain jab loops return ho chuke. `get` phir `1000` likhta hai.

```java AtomicJoinAnswer.java run
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicJoinAnswer {
    public static void main(String[] args) throws Exception {
        AtomicInteger count = new AtomicInteger();
        Thread first = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 500; i++) {
                count.incrementAndGet();
            }
        });
        first.start();
        second.start();
        // join waits until both loops have stored their adds
        first.join();
        second.join();
        System.out.println(count.get());
    }
}
```

```output
1000
```

**Edges:** Ek thread, 500 increment, `join` ke saath, `500` likhega. Zero increment, `join` ke saath, `0`. Koi ek `join` hatao to print 0 se 1000 tak kuch bhi ho sakta hai, lucky `1000` bhi wada nahi. Had yeh hai ki `start` return hote hi `main` print kar de.
:::

5. `volatile` latest value dikha deta hai. Shared counter ke liye woh kaafi kyun nahi?

:::answer
**Jawab:** `volatile` reader ko latest write dikhata hai, purani cached copy nahi. Shared counter ke liye yeh kaafi nahi. `count++` phir bhi read, add, aur write hai. Dono threads latest value padh sakte hain, aur woh latest value dono ke liye wahi number ho sakta hai, usse pehle ki koi write baith jaaye.

Visibility ka matlab reader purani published value pakde nahi rahega. Atomicity ka matlab poora update ek step hai. `volatile` sirf pehli baat hai.

`visible` 10 hai, us field ki jagah jise dono threads abhi padh chuke. `readA` aur `readB` dono 10 hain, dono latest value dekh rahe hain. Har ek 1 jodta hai. Lines `10`, `11`, `11`. `volatile` add ko write se nahi jodta, isliye dono store karein to ek 11 doosre ke upar chadh jaayega.

```java VolatileGapAnswer.java run
public class VolatileGapAnswer {
    public static void main(String[] args) {
        int visible = 10;
        int readA = visible;
        int readB = visible;
        // A fresh read still does not glue read, add, and write into one step
        System.out.println(readA);
        System.out.println(readA + 1);
        System.out.println(readB + 1);
    }
}
```

```output
10
11
11
```

**Edges:** Ek thread boolean flag likhe aur baaki sirf padhein, wahan `volatile` baithta hai. Ek thread ka ek increment bina uske bhi safe hai. Do increment had hain. Yeh counter primitive hai, `null` reference alag kahani hai.
:::

6. Do pen wali kahani mein circle kahan banta hai, aur blue-then-red rule use kaise todta hai?

:::answer
**Jawab:** Do pen wali kahani mein circle tab banta hai jab ek thread blue pakad kar red ka wait kare, aur doosra red pakad kar blue ka wait kare. Koi aage nahi badhta. Blue-then-red rule circle todta hai: dono pehle blue lete hain, uske baad red. Doosra thread line mein wait karta hai, woh lock nahi pakadta jo pehle thread ko abhi chahiye.

Deadlock wait ka chakkar hai. Lock ka matlab ek waqt pe ek thread block ke andar. Ulta order chakkar band karta hai. Ek shared order use kholta hai.

`blue` aur `red` do lock objects hain. Yeh thread `synchronized (blue)` mein jaata hai, phir `synchronized (red)`, `blue-then-red` likhta hai, dono chhodta hai. Agli line `done`. Doosra thread wahi order use kare to blue pe wait karta hai, red jaldi nahi uthata. Ulta order yahan chalaaya nahi, kyunki woh program hamesha baitha rehta aur print tak pahunchta nahi.

```java LockOrderAnswer.java run
public class LockOrderAnswer {
    public static void main(String[] args) {
        Object blue = new Object();
        Object red = new Object();
        // Both workers take blue first, then red, so the waits form a line
        synchronized (blue) {
            synchronized (red) {
                System.out.println("blue-then-red");
            }
        }
        System.out.println("done");
    }
}
```

```output
blue-then-red
done
```

**Edges:** Ek lock se do lock ka circle nahi banta. Khaali critical section pe bhi baad mein doosra lock aaye to ek order chahiye. `null` reference pe `synchronized` throw karta hai. Had ulta order hai: ek thread blue-phir-red, doosra red-phir-blue. Wahi order wait ko line bana deta hai.
:::

## Assignment

`CounterNote.java` likho. Ek hi thread rakho, woh `main` hi hai. `AtomicInteger` banao, uspe teen baar `incrementAndGet` karo, phir `get` ko print karo. Program khud khatam hona chahiye.

Example shape:

```text
3
```

Rules:

- Doosri `Thread` mat banana. Is assignment mein race dikhani nahi hai.
- Do locks wala deadlock scene mat likhna. Woh program return nahi karta.
- Pool tab use karna jab aap `shutdown` bhi likho. Is assignment mein pool zaroori nahi.
- File ka naam aur public class ka naam same rakho.
- Output ek line mein `3` ho.

Bonus: file ke upar ek comment mein lock order likh do, blue phir red. Comment chalta nahi, isliye koi wait nahi hogi. Aap sirf rule ko apni aankhon ke saamne rakh rahe ho.

## Q&A

:::qa
ExecutorService aur manually new Thread mein farak kya hai?
---
`new Thread` har task ke liye naya thread maangta hai. Banate waqt cost lagti hai, aur bahut threads machine ko thaka dete hain. `ExecutorService` pehle se kuch workers rakhta hai aur tasks ki queue rakhta hai. Worker task khatam karke wapas line pe aa jaata hai.

Is chapter ka pool ek worker ka hai, taaki order simple rahe. Asli server mein worker zyada hote hain, lekin aapka code phir bhi `submit` hi karta hai. Thread policy ek jagah rehti hai. Har method ke andar `new Thread` chhupa hua nahi hota.
:::

:::qa
Future.get aur shutdown ka sahi order kya hai?
---
`submit` receipt deta hai. `get` us receipt pe tab tak rukta hai jab tak task result na de de. Result haath mein aa jaaye, uske baad `shutdown` pool ko nayi task lene se mana karta hai aur andar ke kaam ko khatam hone deta hai. Is order se program result print karta hai aur process band hota hai.

`shutdown` bhool jaoge to worker user thread zinda reh sakta hai. Terminal pe number aa chuka hota hai, phir bhi command wapas nahi aati. `shutdownNow` alag hai, woh chalu kaam ko kaatne ki koshish karta hai. Is page ka demo soft `shutdown` use karta hai, result ke baad.
:::

:::qa
AtomicInteger ordinary int se safe kaise hai?
---
Ordinary `count++` padho, jodo, likho. Do threads ek hi purana number padh sakte hain aur dono ek hi naya number likh sakte hain. Ek increment gayab ho jaata hai. Program crash nahi karta, total chhota reh jaata hai.

`incrementAndGet` un teen steps ko ek atomic step bana deta hai. Doosra thread beech ka adhoora update nahi dekhta. `AtomicDemo` mein do threads `500-500` badhate hain aur `join` ke baad `1000` print hota hai. Yahi wada hai: shared counter ho to atomic update use karo, aur print se pehle wait karo.
:::

:::qa
volatile aur atomic mein kaam ka farak kya hai?
---
`volatile` visibility deta hai. Ek thread jo likhe, doosra thread latest value padhe, purani cache nahi. Yeh ek flag ke liye kaafi hota hai, jahan ek writer hai aur baaki readers hain.

`volatile` increment ko atomic nahi banata. Padho aur likho ke beech doosra thread ghus sakta hai. Counter ke liye `AtomicInteger` chahiye. Dono words interview mein paas paas aate hain. Unhe ek mat bata dena. Ek latest value dikhata hai. Doosra update ko ek step mein karta hai.
:::

:::qa
Deadlock hota kya hai, do pen wali kahani se?
---
Do dost hain aur do pen, blue aur red. Dono ko dono pen chahiye. Pehla blue utha ke red ka wait karta hai. Doosra red utha ke blue ka wait karta hai. Dono ke haath ruk jaate hain. Koi pen wapas nahi rakhta. Yahi wait ka circle deadlock hai.

Threads mein blue aur red do locks hain. Opposite order circle banata hai. Is page pe woh program nahi chalta, kyunki woh khatam nahi hota. Aap kahani yaad rakho, aur yaad rakho ki running files yahan print karke band hoti hain.
:::

:::qa
Lock order deadlock ko kaise rokta hai?
---
Ek shared rule likh do: pehle blue, phir red. Dono threads isi order mein locks maangte hain. Doosra thread blue pe wait karta hai. Woh red tab tak nahi leta jab tak blue na mil jaaye. Pehla thread kaam karke dono locks chhod deta hai. Uske baad doosra aage badhta hai. Wait ek line hai, circle nahi.

Bank transfer mein yahi idea account id pe lagta hai. Chhota id pehle, bada id baad mein. Rule team ki notebook mein hona chahiye. Bina rule ke har developer apna order chun leta hai, aur kabhi kabhi circle ban jaata hai. Lock ko kam der pakdo, taaki line chhoti rahe.
:::
