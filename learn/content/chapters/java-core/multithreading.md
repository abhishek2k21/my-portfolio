---
title: Multithreading
slug: multithreading
section: java-core
description: Thread, start versus run, join, and synchronized so a count stays exact.
tags: [thread, synchronized, join]
---

## Introduction

Abhishek, ek kitchen mein do log ek hi bartan se kaam kar sakte hain. Do alag restaurant nahi hain. Process alag program hai, apni memory ke saath. Thread usi program ke andar ek aur kaam ki dhara hai. Dono threads heap share karte hain. Isliye dono ek hi `count` dekh sakte hain. Yahi sharing tez bhi hai aur galti ka source bhi.

Is chapter mein teen sawal hain. `start` naya thread kyun banata hai aur `run` seedha call kyun nahi? `join` main ko worker ke khatam hone tak kyun rokta hai? Do threads ek hi `count = count + 1` pe update kyun kho sakte hain, aur `synchronized` use 2000 pe kyun le aata hai?

Do program hain. Pehla worker se `worker` chhapwata hai, `join` karta hai, phir `main` chhapta hai. Order yahi rehta hai. Doosra do threads se 1000-1000 jodta hai aur `2000` print karta hai. `sleep` is sample mein nahi hai. `Thread.stop` kabhi call mat karna.

Backend mein do requests ek saath counter badal sakti hain. Agle chapter mein pool aur lock ka bada roop hai. Yahan pehle yeh dekho ki naya thread kaise shuru hota hai, main uska intezaar kaise karta hai, aur shared number kaise exact rehta hai.

## 1. Thread and Runnable

:::company
name: Google Maps
hi: Big Billion Days Google Maps ka public sale naam hai. Thread wali tasveer sirf analogy hai. Google Maps kai workers se kaam baant hai. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Big Billion Days is a public sale name. The threading picture is an analogy. Google Maps gives work to many workers during that sale. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Many workers
subtitle: Jaise Google Maps Big Billion Days pe kai workers chalaye
nodes: Sale | Worker | Task
captions: public name | thread | Runnable
pill: ok | analogy
step: 1. Sale ka naam | Big Billion Days public naam hai | focus: 0
step: 2. Worker alag | start naya thread maangta hai, run nahi | focus: 1
step: 3. Task | "Many workers" mein Task aakhri stop hai, Worker ke baad. Neeche likha "Runnable" batata hai ki is stop pe kya dekhna hai: Task ka matlab yahan Runnable hai. | focus: 2
:::

### 1.1 A thread is not a process

:::steps
title: A thread is not a process
subtitle: Jaise A thread is not a process ko chhote example se trace karo
nodes: JoinDemo | main | new Thread(...) | System.out
captions: shuru | check | result | edge
pill: ok | trace
step: 1. JoinDemo | Process ka matlab poora program hai. | focus: 0
step: 2. main | Uska apna address space hota hai. | focus: 1
step: 3. new Thread(...) | Doosra process uski memory seedha nahi likhta. | focus: 2
step: 4. System.out | Thread us process ke andar hota hai. | focus: 3
:::

Process ka matlab poora program hai. Uska apna address space hota hai. Doosra process uski memory seedha nahi likhta. Thread us process ke andar hota hai. `JoinDemo` ek process hai. Uske andar `main` thread pehle se hai, kyunki `main` method ek thread pe chalta hai. `new Thread(...)` doosra thread banane ki taiyari hai. Dono ek hi `System.out` dekh sakte hain. Dono ek hi static `count` dekh sakte hain, jab woh variable ho.

Har thread ka apna stack hota hai. Method calls usi stack pe jaati hain. Heap share hota hai. Objects aur static fields heap pe hain. Isliye `SafeCount.count` dono threads ke liye ek variable hai, do copies nahi. Yahi wajah hai ki bina niyam ke dono us number ko bigaad sakte hain. Alag process hota to yeh `count` share hota hi nahi. Alag process ka kharcha bhi zyada hota hai. Thread halka hai kyunki memory nayi poori duniya nahi hai. Halka hone ka matlab be-niyam nahi hai.

Java thread ki haalat ke naam yaad rakho. `new`: object ban gaya, `start` abhi nahi hua. `runnable`: `start` ho chuka, thread chal raha hai ya chal sakta hai. Java "abhi CPU pe hai" ko alag naam nahi dikhata. Woh bhi runnable hi kehlata hai. `blocked`: thread ek `synchronized` ka lock maang raha hai aur koi aur use pakde hue hai. `waiting`: thread bina time limit ke ruka hai. `join` bina timeout ke isi haalat mein le jaata hai. `terminated`: `run` khatam ho gaya. Dobara `start` usi object pe nahi hota.

| Haalat | Kab |
| --- | --- |
| new | `new Thread` ke baad, `start` se pehle |
| runnable | `start` ke baad, jab tak kaam chal raha hai ya chal sakta hai |
| blocked | `synchronized` ka lock milne ka intezaar |
| waiting | `join` jaisa intezaar, bina time ke |
| terminated | kaam khatam |

`sleep` timed waiting mein jaata hai. Woh chhathi haalat hai, time ke saath wali waiting. Is chapter ka sample `sleep` use nahi karta. Naam isliye hai taaki baad mein stack trace mein `TIMED_WAITING` dikhe to aap use `sleep` ya time wali `join` se pehchaan sako. Paanch naam upar wale table ke hain. Timed waiting unka time wala rishtedaar hai.

`Runnable` ek interface hai, ek method `run`. Lambda `() -> System.out.println("worker")` usi method ka body hai, kyunki aap lambdas padh chuke ho. `Thread` constructor yeh `Runnable` leta hai. Thread khud schedule hota hai. `Runnable` sirf kaam batata hai. Dono ko ek mat kaho. Kaam `Runnable` hai. Chalaane wala haath `Thread` hai.

### 1.2 start not run

`worker.start()` JVM se naya thread maangta hai. Woh thread `run` ko call karega, jo aapke lambda tak pahunchega. `start` ke baad `main` agle line pe ja sakta hai jab worker abhi chal raha ho. Dono ek saath ho sakte hain. Is program mein agla line `join` hai, isliye `main` aage print nahi karta jab tak worker khatam na ho. `start` khud print nahi karta. Print lambda karta hai, naye thread pe.

`worker.run()` seedha call hai. Naya thread nahi banta. `run` usi thread pe chalta hai jisne call kiya, yahan `main` pe. Screen pe phir bhi pehle `worker` phir `main` dikh sakta hai, kyunki call order wahi hai. Output dekh kar aap yeh nahi keh sakte ki doosra thread bana. Yeh woh jagah hai jahan galat call sahi output de deti hai aur aap galat seekh jaate ho. Naya thread chahiye to `start`. `run` tab jab aap jaan ke isi thread pe kaam karna chahte ho. Sample `start` hi karta hai.

Ek `Thread` object pe `start` ek baar hota hai. Doosri baar `IllegalThreadStateException` aata hai. Naya kaam ho to naya `Thread` banao. Terminated thread phir se start nahi hota.

`Thread.stop` mat call karna. Yeh purana method hai, deprecated hai, unsafe hai. Woh thread ko beech ke line pe tod sakta hai. `count` aadha update reh sakta hai. Lock chhoot sakta hai jab data abhi adhoora ho. Doosra thread woh adhoora number sach maan lega. Band karna ho to kaam ko return karne do. Loop khatam ho. Sample mein loop fixed 1000 hai, woh khud rukta hai. Bahar se `stop` nahi.

## 2. join

:::company
name: Zomato
hi: Big Billion Days Zomato ka public sale naam hai. Join wali tasveer analogy hai. Zomato main ko tab tak rok sake jab tak worker khatam na ho. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Big Billion Days is a public sale name. The join picture is an analogy. Zomato waits until a worker finishes before the main flow continues. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Wait for the worker
subtitle: Jaise Zomato worker ke baad hi aage badhe
nodes: Start | Join | Main
captions: worker | wait | then print
pill: ok | order held
step: 1. Worker chalu | start ke baad worker apna word likhta hai | focus: 0
step: 2. Join rukta hai | main tab print hota hai jab worker khatam ho | focus: 1
step: 3. Main | "Wait for the worker" mein Main aakhri stop hai, Join ke baad. Neeche likha "then print" batata hai ki is stop pe kya dekhna hai: Main ka matlab yahan then print hai. | focus: 2
:::

### 2.1 Wait until work finishes

:::steps
title: Wait until work finishes
subtitle: Jaise Wait until work finishes ko chhote example se trace karo
nodes: worker.join() | worker | join | main
captions: shuru | check | result | edge
pill: ok | trace
step: 1. worker.join() | bolta hai: is line pe tiko jab tak worker terminated na ho. | focus: 0
step: 2. worker | Worker ka lambda print karta hai, phir method khatam, phir thread terminated. | focus: 1
step: 3. join | Uske baad print karta hai. | focus: 2
step: 4. main | Isliye output ki pehli line worker hai aur doosri main. | focus: 3
:::

`worker.join()` bolta hai: is line pe tiko jab tak worker terminated na ho. Worker ka lambda `worker` print karta hai, phir method khatam, phir thread terminated. Tab `join` return hota hai. Uske baad `main` `main` print karta hai. Isliye output ki pehli line `worker` hai aur doosri `main`. Yeh order `join` ka wada hai, luck nahi.

`join` ke bina `main` print worker se pehle ho sakta hai, baad mein ho sakta hai, ya beech mein. Chhoti print pe aap kai baar "sahi" order dekh kar sochoge sab theek hai. Ek slow machine pe order badal jaayega. Lesson ka expected output tab jhoot ho jaata. Isliye sample `join` rakhta hai. Hum bina `join` wala print run program nahi banate, kyunki uski lines pakki nahi hain.

`join` checked `InterruptedException` de sakta hai. Koi thread ko interrupt kare to intezaar toot sakta hai. Sample ki `main` `throws Exception` rakhti hai, isliye us exception ko declare kar diya gaya hai. Lesson ke liye yeh kaafi hai. `SafeCount` bhi `throws Exception` rakhta hai kyunki wahan do `join` hain.

`main` khud ek thread hai. `println` us line pe hota hai jahan aap use likhte ho. Method ke return tak pahunchna print ke order ka wada nahi hai, kyunki worker usse pehle ya baad mein print kar sakta hai. Order chahiye to `join` likho.

```java JoinDemo.java run
public class JoinDemo {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("worker"));
        worker.start();
        // main waits here until worker has printed
        worker.join();
        System.out.println("main");
    }
}
```

**Expected output**

```output
worker
main
```

`new Thread` tak haalat new hai. `start` ke baad worker runnable hota hai. `join` ke dauran main waiting hota hai. Worker print karke terminated hota hai. Phir main agle line pe `main` likhta hai. Do lines isi order mein hain kyunki doosri line `join` ke baad hai.

```bash
javac JoinDemo.java
java JoinDemo
```

Lambda ka `println` ek hi baar hai. Doosra thread doosri baar `worker` nahi likhta. Agar output mein `main` pehle dikhe, to `join` hatt chuka hai ya `start` ki jagah kuch aur ho gaya. Sample mein `start` phir `join` phir print hai.

### 2.2 sleep only mentioned

`Thread.sleep` current thread ko kuch milliseconds ke liye rokta hai. Yeh timed waiting hai. Yeh doosre thread ka kaam khatam nahi karta. Log isse "doosra thread ab tak print kar chuka hoga" ki ummeed mein use karte hain. Tez machine pe ummeed sach nikalti hai. Slow machine pe `main` so kar uthta hai aur worker abhi baaki hota hai. Order phir bhi tuta hua hai. Isliye sleep ko join ka bura bharosa mat banao.

Is chapter ke sample mein `sleep` hai hi nahi. Na `JoinDemo` mein, na `SafeCount` mein. Intezaar ka sahi method `join` hai jab aap kisi thread ke khatam hone ka intezaar kar rahe ho. Sleep tab ek alag maqsad hai jab aap jaan ke thodi der rukna chahte ho, jaise retry se pehle. Woh maqsad yahan nahi hai. Output ko sleep se "theek" karna lesson ko kamzor banata hai, kyunki expected lines time pe depend karne lagti hain.

`sleep` bhi `InterruptedException` de sakta hai. Sample use karta nahi, isliye us exception ka alag catch nahi hai. `join` wali exception `throws Exception` se cover hai. Yahan itna kaafi hai: sleep ek pause hai, finish ka wada nahi. Sample mein pause hai hi nahi.

> Yaad rakho: naya thread start se banta hai, run se nahi. Khatam hone ka intezaar join se karo. Thread.stop kabhi mat call karna.

## 3. Shared data

:::company
name: Swiggy
hi: Big Billion Days Swiggy ka public sale naam hai. Shared count ki tasveer analogy hai. Swiggy ek counter ko synchronized se exact rakhe. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Big Billion Days is a public sale name. The shared-count picture is an analogy. Swiggy keeps one counter exact with synchronized. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One exact count
subtitle: Jaise Swiggy kai workers se ek count exact rakhe
nodes: Workers | Lock | Count
captions: two threads | synchronized | exact total
pill: ok | no lost update
step: 1. Dono jodte hain | Har add ek lock ke andar chalti hai | focus: 0
step: 2. Join ke baad | Print tab hota hai jab dono loops khatam hon | focus: 1
step: 3. Count | "One exact count" mein Count aakhri stop hai, Lock ke baad. Neeche likha "exact total" batata hai ki is stop pe kya dekhna hai: Count ka matlab yahan exact total hai. | focus: 2
:::

### 3.1 A race in words

:::steps
title: A race in words
subtitle: Jaise A race in words ko chhote example se trace karo
nodes: count = count + 1 | SafeCount | synchronized | JoinDemo
captions: shuru | check | result | edge
pill: ok | trace
step: 1. count = count + 1 | CPU ke liye yeh teen kadam hain. | focus: 0
step: 2. SafeCount | Do threads yeh teen kadam ek saath kar sakte hain. | focus: 1
step: 3. synchronized | Do jod hone chahiye the, number ek hi baar badha. | focus: 2
step: 4. JoinDemo | Result is baar pe depend karta hai ki kadam kaise ghuse. | focus: 3
:::

`count = count + 1` ek line dikhti hai. CPU ke liye yeh teen kadam hain. Number padho. Usme ek jodo. Wapas likho. Do threads yeh teen kadam ek saath kar sakte hain. Dono ne 10 padh liya. Dono ne 11 likh diya. Do jod hone chahiye the, number ek hi baar badha. Ek update kho gaya. Ise race kehte hain. Result is baar pe depend karta hai ki kadam kaise ghuse.

`SafeCount` mein har thread 1000 baar jodta hai. Kul 2000 hona chahiye. Bina lock ke kai jod kho sakte hain. Print 2000 bhi ho sakta hai, 1864 bhi, aur agle run pe kuch aur. Number pakka nahi, isliye hum bina `synchronized` wala program run sample nahi rakhte. Expected output ek hi baar likhna hai. Race use har run pe nahi degi.

Race tabhi hai jab dono threads ek hi variable likhte hain. Sirf padhna, alag variables mein, race nahi. `JoinDemo` mein shared number hai hi nahi. Dono sirf print karte hain, aur `println` apni line ko poora likhta hai. Wahan problem order ki thi, `join` se hali. Yahan problem kho gaye update ki hai. Dono problems ek saath `SafeCount` mein hain, isliye usme lock bhi hai aur `join` bhi.

`volatile` is kho gaye update ko nahi bachata. Woh latest value ko threads tak dikhane mein madad karta hai. Padhna, jodna, likhna phir bhi teen kadam rehte hain. Do threads phir bhi ek hi 10 padh sakte hain. Is program ka ilaaj `volatile` nahi hai. Ilaaj yeh hai ki ek waqt pe ek thread hi `add` kare.

### 3.2 synchronized

:::steps
title: synchronized
subtitle: Jaise synchronized ko chhote example se trace karo
nodes: static synchronized void add | SafeCount | this | add
captions: shuru | check | result | edge
pill: ok | trace
step: 1. static synchronized void add | ka matlab hai: is method ka body ek lock ke andar hai, aur lock class ka object hai. | focus: 0
step: 2. SafeCount | Static method pe lock nahi hota, kyunki koi instance nahi hai. | focus: 1
step: 3. this | Jo thread mein hai, doosra ke darwaze pe rukta hai. | focus: 2
step: 4. add | Uski haalat blocked ho sakti hai jab tak pehla method se bahar na nikle. | focus: 3
:::

`static synchronized void add` ka matlab hai: is method ka body ek lock ke andar hai, aur lock `SafeCount` class ka object hai. Static method pe lock `this` nahi hota, kyunki `this` koi instance nahi hai. Lock class object hai. Jo thread `add` mein hai, doosra `add` ke darwaze pe rukta hai. Uski haalat blocked ho sakti hai jab tak pehla method se bahar na nikle. Phir doosra andar aata hai. Padhna aur likhna beech mein doosre thread se nahi tukde hota. Har `+ 1` bachta hai.

Do threads 1000-1000 baar `add` call karte hain. Kul 2000 calls, ek ke baad ek lock ke andar. Phir `main` dono ka `join` karta hai. `join` isliye zaroori hai kyunki lock akela print ko nahi rokta. Bina `join` ke `println(count)` tab chal sakta hai jab threads abhi 400 pe hon. Lock un 400 ko sahi rakhega, lekin kul abhi 2000 hua hi nahi. `synchronized` updates ko poora rakhta hai. `join` tab tak print rokta hai jab tak dono loops khatam na hon. Dono mil kar `2000` dete hain.

```java SafeCount.java run
public class SafeCount {
    static int count = 0;

    static synchronized void add() {
        // Only one thread runs this body at a time
        count = count + 1;
    }

    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(count);
    }
}
```

**Expected output**

```output
2000
```

`first.start()` aur `second.start()` dono naye threads hain. `run()` seedha nahi bulaya gaya. Dono loops `add` se guzarte hain. Dono `join` ke baad hi `count` print hota hai. 1000 aur 1000 mil kar 2000 hain. Yeh number is program ka wada hai, ek lucky run nahi.

Instance wala `synchronized` method alag lock leta hai, us object ka `this`. Static method ka lock class hai. Dono locks alag hain. Aap ek instance method ko synchronize karo aur static `add` ko alag, to woh ek doosre ko nahi rokte. Is file mein sirf ek static method lock karta hai, isliye dono threads usi ek lock pe milte hain. Galat object pe lock lagana, jaise har call pe naya `Object`, kuch nahi rokta. Har thread apna naya lock pakad lega. Sample class object pe lock karta hai, jo dono ke liye ek hai.

`Thread.stop` yahan bhi mana hai. Beech mein thread tod doge to `count` ek aisi haalat mein reh sakta hai jise doosra thread padh le. Loop ko 1000 tak khud jaane do. `join` us khatam hone ka intezaar kare. Agle chapter mein pool hai, atomic numbers hain, aur deadlock jab do locks ulta order mein pakdi jayein. Aaj ek lock aur ek `join` kaafi hain.

## Summary

- **1. Thread and Runnable.** Doosra process uski memory seedha nahi likhta.
- **2. join.** `worker.join()` bolta hai: is line pe tiko jab tak worker terminated na ho.
- **3. Shared data.** Do threads yeh teen kadam ek saath kar sakte hain.
- naya thread start se banta hai, run se nahi. Khatam hone ka intezaar join se karo. Thread.stop kabhi mat call karna.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Thread process se alag kaise hai? `count` do threads ko ek hi variable kyun dikhta hai?

:::answer
**Jawab:** Thread process se alag hai. Process chalta hua program hai, uska apna heap hai. Thread us process ke andar ek raasta hai. Do threads ek hi heap baantte hain, isliye static `count` ek variable hai, har thread ki private copy nahi.

Static field class ke saath shared heap pe rehta hai. Har thread ki stack locals ke liye alag hai. `count` local nahi, dono threads wahi cell padhte hain.

Worker se pehle `count` 7 hai. Worker us static ko padh kar `7` likhta hai. `join` tab tak rukta hai jab tak print ho. `main` phir wahi static padhta hai aur dubara `7` likhta hai. Field worker mein copy nahi hui.

```java ThreadShareAnswer.java run
public class ThreadShareAnswer {
    static int count = 7;

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println(count));
        worker.start();
        // Same process, so the static count is one variable for both threads
        worker.join();
        System.out.println(count);
    }
}
```

```output
7
7
```

**Edges:** Ek extra thread bhi wahi ek static dekhta hai. Zero extra threads pe sirf `main` padhta hai, value phir bhi 7. `int` cell `null` nahi hota. Had yeh hai: do threads usi cell ko bina lock ke likhein, dono update ek doosre pe chad sakte hain.
:::

2. `new`, `runnable`, `blocked`, `waiting`, aur `terminated` is program mein kab lagte hain?

:::answer
**Jawab:** `new` woh `Thread` object hai jispe `start` abhi nahi hua. `runnable` ka matlab thread chal raha hai ya chal sakta hai. `blocked` ka matlab woh lock pe khada hai jo doosra thread abhi pakde hai. `waiting` ka matlab bina timeout ke park hai, jaise `Object.wait` aur `join`. `terminated` ka matlab body return ho chuki.

Yeh `Thread.State` ke naam hain. Program har naam ko ek pal ke liye banata hai aur print karta hai. `join` wale demo mein worker `start` se pehle `new` hai, phir runnable, `join` ke andar `main` waiting hai, aur print ke baad worker terminated.

Jo thread bana aur start nahi hua, woh `NEW` likhta hai. `main` isi method mein hai, isliye uski state `RUNNABLE`. `main` `gate` pakde hai aur doosra thread `synchronized (gate)` mein ghusna chahta hai. Nahi ghusta, teesri line `BLOCKED`. Lock chhootne ke baad doosra worker notify karta hai aur `lock.wait()` bina timeout ke bulata hai. Loop tab tak ghumta hai jab tak state `WAITING` na ho, chauthi line wahi hai. `notifyAll` aur `join` use khatam karte hain. `fresh` start hota hai, join hota hai, aakhri line `TERMINATED`.

```java ThreadStateAnswer.java run
public class ThreadStateAnswer {
    public static void main(String[] args) throws Exception {
        Thread fresh = new Thread(() -> { });
        // Sample each state name without leaving a thread parked
        System.out.println(fresh.getState());
        System.out.println(Thread.currentThread().getState());
        Object gate = new Object();
        Thread blocked = new Thread(() -> {
            synchronized (gate) {
                gate.notifyAll();
            }
        });
        synchronized (gate) {
            blocked.start();
            while (blocked.getState() != Thread.State.BLOCKED) {
                Thread.onSpinWait();
            }
            System.out.println(blocked.getState());
        }
        blocked.join();
        Object lock = new Object();
        Thread parked = new Thread(() -> {
            synchronized (lock) {
                lock.notifyAll();
                try {
                    lock.wait();
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        synchronized (lock) {
            parked.start();
            lock.wait();
        }
        while (parked.getState() != Thread.State.WAITING) {
            Thread.onSpinWait();
        }
        System.out.println(parked.getState());
        synchronized (lock) {
            lock.notifyAll();
        }
        parked.join();
        fresh.start();
        fresh.join();
        System.out.println(fresh.getState());
    }
}
```

```output
NEW
RUNNABLE
BLOCKED
WAITING
TERMINATED
```

**Edges:** Ek thread jispe start kabhi nahi hua, `NEW` rehta hai. Pehle se terminated thread pe `join` turant return karta hai. Is run mein `null` thread nahi. `sleep` ki had alag state hai, `TIMED_WAITING`: current thread ka pause, doosre thread ke khatam hone ka intezaar nahi.
:::

3. `start` aur `run` mein farak kya hai? `run` seedha call karne pe output `worker` phir `main` dikhe to bhi galti kyun ho sakti hai?

:::answer
**Jawab:** `start` JVM se kehta hai body naye thread pe chalao. `run` current thread pe ordinary call hai. Output mein pehle worker line aur phir `main` dikhe, phir bhi galti ho sakti hai agar `run` seedha call hua, kyunki woh order ek hi thread ki do statements ka order hai.

`start` doosra raasta schedule karta hai. `run` nahi. Saaf order yeh saboot nahi ki doosra thread tha.

`direct` pehle banta hai, object ka naam `Thread-0` hota, lekin `direct.run()` lambda ko `main` pe chalata hai. Pehli line `direct:main`. `started` doosra `Thread` object hai, naam `Thread-1`. `start` aur `join` lambda wahan chalate hain, doosri line `started:Thread-1`. Aakhri line `main:main`. Lines seedhi hain, aur naam batate hain pehli body `main` se nikli hi nahi.

```java StartVsRunAnswer.java run
public class StartVsRunAnswer {
    public static void main(String[] args) throws Exception {
        Thread direct = new Thread(() -> System.out.println("direct:" + Thread.currentThread().getName()));
        // run stays on the caller. start schedules the body on a new thread.
        direct.run();
        Thread started = new Thread(() -> System.out.println("started:" + Thread.currentThread().getName()));
        started.start();
        started.join();
        System.out.println("main:" + Thread.currentThread().getName());
    }
}
```

```output
direct:main
started:Thread-1
main:main
```

**Edges:** Ek `start` ek extra thread banata hai. Zero `start` pe lambda `main` pe hi chalta hai, chahe `Thread` object maujood ho. `null` task start nahi hoti. Had sirf line order pe bharosa karna hai: seedha `run()` se worker-phir-main galti hai, `start` ka saboot nahi.
:::

4. `join` ke bina `JoinDemo` ki lines pakki kyun nahi? `sleep` us intezaar ki jagah kyun nahi hai?

:::answer
**Jawab:** `join` ke bina `JoinDemo` ki lines pakki nahi, kyunki `start` tab return karta hai jab worker schedule ho gaya, print ke baad nahi. `main` pehle likh sakta hai. `sleep` us intezaar ki jagah nahi: woh current thread ko kuch der ke liye rokta hai, doosre thread ke terminate hone ka wait nahi karta.

`join` caller ko tab tak rokta hai jab tak target thread terminated na ho.

Worker start hota hai, phir `join` `main` ko us line pe rokta hai. Worker `worker` likhta hai aur return karta hai. `join` return karta hai. `main` `main` likhta hai. Aakhri line `TERMINATED` hai, body khatam hone ke baad worker se padhi gayi. Order `join` se aaya, pause se nahi, luck se nahi.

```java JoinWaitAnswer.java run
public class JoinWaitAnswer {
    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> System.out.println("worker"));
        worker.start();
        // join returns only after the worker has terminated
        worker.join();
        System.out.println("main");
        System.out.println(worker.getState());
    }
}
```

```output
worker
main
TERMINATED
```

**Edges:** Ek worker aur `join` yeh order pakka karte hain. Jo thread pehle se terminated hai, uspe `join` turant laut aata hai. Is run mein `null` worker nahi. `sleep` ki had yeh hai: chhota sleep tez machine pe sahi lage aur dheemi machine pe `main` pehle jeet jaaye. Worker kabhi return na kare to `join` bina timeout ke wait karta rehta hai.
:::

5. `count = count + 1` pe update kaise kho jaata hai? `volatile` use kyun nahi bachata?

:::answer
**Jawab:** `count = count + 1` pe update tab kho jaata hai jab do threads purana number padh lein, usse pehle ki koi likhe. Dono agla number same nikalte hain, doosri write wahi rakh deti hai, ek add gayab. `volatile` use nahi bachata, kyunki woh sirf itna karta hai ki read latest stored value dekhe. Padhna, jodna, aur likhna teen alag step rehte hain.

`volatile` field ki visibility ka wada hai. Lock nahi, atomic add nahi.

`shared` 10 se shuru. Do reads locals mein hain, dono 10. Har ek 1 jod kar 11 banata hai. Pehli store `shared` ko 11 karti hai. Doosri store phir 11 karti hai. Lines `10`, `11`, `11`. Do add, ek bacha hua badlaav. `volatile int` pe bhi dono reads 10 dekh sakte hain agar dono reads kisi write se pehle hon.

```java LostUpdateAnswer.java run
public class LostUpdateAnswer {
    public static void main(String[] args) {
        int shared = 10;
        int readA = shared;
        int readB = shared;
        int writeA = readA + 1;
        int writeB = readB + 1;
        shared = writeA;
        shared = writeB;
        // Both reads saw 10, so the second write keeps 11 and one add is gone
        System.out.println(readA);
        System.out.println(writeA);
        System.out.println(shared);
    }
}
```

```output
10
11
11
```

**Edges:** Ek thread ek add kare to 10 se 11. Zero add pe 10 rehta hai. `int` `null` nahi hota. Had do read-add-write ka overlap hai. Ek thread flag likhe aur baaki sirf padhein, wahan `volatile` baithta hai. Shared counter woh case nahi.
:::

6. `SafeCount` 2000 tab kyun deta hai jab `synchronized` aur dono `join` saath hon? `Thread.stop` kyun mana hai?

:::answer
**Jawab:** `SafeCount` 2000 tab deta hai jab `add` `synchronized` ho aur dono `join` return ho chuke hon. Lock har `count = count + 1` ko khatam karta hai, usse pehle doosra thread agla add shuru kare, isliye 2000 mein se koi add purani read ke upar nahi likhta. `join` print ko dono loops ke baad rakhta hai. `Thread.stop` mana hai, kyunki woh thread ko beech ke bytecode pe maar deta hai. `count` aadha update reh sakta hai, lock pakda reh sakta hai.

Static method pe `synchronized` class object ko lock karta hai. Dono threads wahi ek lock baantte hain.

`count` 0 se shuru. Do threads mein se har ek `add` ko 1000 baar bulata hai. Class lock ek waqt pe ek `add` body ko andar laata hai. `first.join()` aur `second.join()` dono return karte hain. Sirf ek line hai, `2000`.

```java SafeTwoKAnswer.java run
public class SafeTwoKAnswer {
    static int count = 0;

    static synchronized void add() {
        count = count + 1;
    }

    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        Thread second = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                add();
            }
        });
        first.start();
        second.start();
        // Both joins, plus one shared lock, make 2000 a promise
        first.join();
        second.join();
        System.out.println(count);
    }
}
```

```output
2000
```

**Edges:** Ek thread aur 1000 calls `1000` likhenge. Zero calls `0` likhenge. Har call pe naya lock object kuch nahi rokta, kyunki har thread alag object lock karega. Had `synchronized` hata dena ya ek `join` hata dena hai: number wada nahi rehta. `Thread.stop` is program mein jaan kar nahi hai.
:::

## Assignment

Ek thread banao jo ek word print kare, jaise `worker` ya `done`. `start` karo, phir `join`, phir `main` se doosra word print karo. `run` seedha mat call karna. `sleep` mat lagana. `Thread.stop` mat likhna. Output ki pehli line worker wala word ho, doosri main wala. `main` pe `throws Exception` rakh sakte ho kyunki `join` interrupt de sakta hai.

Doosri file mein ek static `count` aur ek `static synchronized` method rakho jo use ek se badhaye. Do threads banao, har ek loop mein 1000 baar woh method bulaye. Dono `start`, dono `join`, phir `count` print karo. Number 2000 hona chahiye. Lock ko har call pe naye object pe mat lagana. Method wala `synchronized` kaafi hai.

Bonus: comment mein paanch haalat ke naam likho aur ek line mein likho ki `join` ke waqt main kis haalat mein hai. Bina lock wala version chala kar number dekhna ho to use final file mat banana, kyunki woh number expected nahi banega. Final dono files har run pe wahi lines den.

## Q&A

:::qa
Thread aur process mein farak kya hai?
---
Process poora program hai, apni memory ke saath. Doosra process uska `count` seedha nahi dekhta. Thread usi process ke andar doosri dhara hai. Heap share hota hai, stack alag hota hai. Isliye do threads ek static `count` ko dekhte hain aur use bigaad bhi sakte hain.

`main` bhi ek thread pe chalta hai. `new Thread` doosra banane ki taiyari hai. `Runnable` kaam batata hai, `Thread` use chalaata hai. Halka hone ka matlab yeh nahi ki shared likhai bina lock ke safe hai. Alag process se sharing sasti padti hai, niyam ke saath.
:::

:::qa
start aur run mein farak kya hai?
---
`start` naya thread maangta hai aur uspe `run` chalta hai. `main` agle line pe tab bhi ja sakta hai jab worker abhi kaam kar raha ho. `run` seedha call usi thread pe kaam karta hai jisne call kiya. Naya thread nahi banta. Screen pe order wahi dikh sakta hai, isliye output akela saboot nahi hai.

Ek thread object pe `start` ek baar hai. Doosri baar exception aati hai. Naya kaam naya `Thread` maangta hai. `Thread.stop` mat use karna. Woh kaam beech mein todta hai aur shared data adhoora chhod sakta hai. Kaam ko return karne do.
:::

:::qa
join output ko worker phir main kyun banata hai?
---
`join` tab tak return nahi hota jab tak worker terminated na ho. Worker pehle print karta hai, phir khatam hota hai. Uske baad hi `main` apna `println` chalaata hai. Order wada hai. `join` ke dauran main waiting hai. Worker runnable se terminated tak jaata hai.

Bina `join` ke `main` pehle print ho sakta hai. Chhoti race kai baar chhup jaati hai aur ek baar dikhti hai. `sleep` yeh wada nahi karta. Woh sirf current thread ko rokta hai. Sample mein sleep hai hi nahi. `join` interrupt pe exception de sakta hai, isliye `main` throws rakhti hai.
:::

:::qa
sleep is chapter ke sample mein kyun nahi hai?
---
`sleep` current thread ko time ke liye rokta hai. Yeh timed waiting hai. Yeh doosre thread ke khatam hone ka proof nahi hai. Log sleep se ummeed karte hain ki worker print kar chuka hoga. Slow run pe woh ummeed toot jaati hai. Expected output time pe depend karne lagta hai.

Intezaar `join` se hota hai. Sleep ka alag maqsad ho sakta hai, jaise thodi der baad retry. Woh is lesson ka maqsad nahi. Dono run programs mein `sleep` nahi hai. `Thread.stop` bhi nahi hai. Pause aur todna dono is sample se bahar hain.
:::

:::qa
Race condition count pe kaise hoti hai?
---
`count = count + 1` padho, jodo, likho. Do threads ek hi number padh sakte hain aur dono wahi agla number likh sakte hain. Do jod mein se ek kho jaata hai. 2000 ki jagah koi chhota number aa sakta hai, aur agle run pe doosra. Isliye bina lock ka program yahan run sample nahi hai.

`volatile` latest value dikhata hai, teen kadam ko ek nahi banata. Sirf padhne wale threads yeh race nahi banate. Likhne wale banate hain jab woh ek hi variable likhein. `JoinDemo` mein yeh number hai hi nahi. Wahan sirf print ka order tha.
:::

:::qa
synchronized aur join mil kar 2000 kyun dete hain?
---
`static synchronized` method ka lock class object hai. Ek waqt pe ek thread `add` ke andar hai. Doosra blocked ho sakta hai. Har increment poora hota hai. 1000 aur 1000 mil kar 2000 calls hain, koi call doosri ke beech nahi likhti.

`join` print ko tab tak rokta hai jab tak dono loops khatam na hon. Sirf lock ho aur `join` na ho, to print beech ka number dikha sakta hai, woh number sahi ho sakta hai us pal ka, lekin 2000 nahi. Dono chahiye. Galat lock, jaise har baar naya object, kuch nahi rokta. `Thread.stop` beech mein tod de to yeh wada toot jaata hai. Use call mat karna.
:::
