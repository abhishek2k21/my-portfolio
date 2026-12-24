---
title: "wait aur notify"
slug: wait-notify
section: java-concurrency
description: "wait lock chhod kar sota hai. notifyAll jagata hai. Condition while aur flag ke saath check hoti hai."
tags: ["wait", "notify", "monitor"]
code: java
template: concept
---

## Why it matters

Pichhle chapter ka `synchronized` doosri thread ko tab tak bahar rakhta hai jab tak pehli update khatam na ho. Kabhi-kabhi ek thread ko doosri thread ka kaam poora hone tak rukna hota hai, bina poora time lock pakde rakhe; agar `wait()` na ho, to woh baar-baar flag padhti rehti hai aur CPU core bekaar mein busy rehta hai. Interviewer aksar `while` loop, missed signal, aur spurious wakeup ke baare mein poochta hai. Asli job mein ek worker tab aage badhta hai jab doosra worker result ready mark kare, aur beech ke waqt mein lock doosre worker ke liye khali rehta hai.

## Definition

`wait()` kisi object ka monitor chhod kar caller thread ko park kar deta hai, jabki `notify()` ya `notifyAll()` us object par parked threads ko jagata hai. English mein ise **condition wait** kehte hain. Yeh teeno calls usi thread se honi chahiye jo us object ka monitor hold karti ho, warna Java `IllegalMonitorStateException` throw karta hai. Condition ek flag ke roop mein hoti hai jise `while` loop mein check kiya jaata hai taaki thread jagne ke baad flag ko dubara padh sake. Chhota example: agar `ready` pehle se `true` ho, to `wait()` call hi nahi hota aur score `100` turant mil jaata hai.

## How it works

### wait lock chhodta hai, notify lock nahi deta

`box.wait()` call karna tabhi legal hai jab caller `synchronized (box)` ke andar ho. `wait()` monitor ko release karta hai aur thread ko park kar deta hai, jisse writer `box` ka lock le kar `score = 100` likh sake, `ready = true` set kare, aur `notifyAll()` call kare. `notifyAll()` waiter ko seedha monitor thama nahi deta; pehle writer apna `synchronized` block chhodta hai, aur uske baad waiter monitor dubara acquire karke `wait()` se return hota hai. Is order ki wajah yeh hai ki waiter ko flag usi lock ke andar padhna chahiye jis lock ke andar writer ne use update kiya hai, warna purana `false` dikh sakta hai.

`notify()` ek waiter ko jagata hai, jabki `notifyAll()` us object par wait kar rahe saare waiters ko jagata hai. Agar ek hi condition aur ek hi waiter ho to `notify()` kaafi hai, lekin ek hi object par do conditions hon to `notify()` galat waiter ko jaga sakta hai—jo phir apne `while` loop mein wapas so jaata hai. Sample isi liye `notifyAll()` use karta hai, aur sabse zaroori baat yeh hai ki sirf jagna kaafi nahi; jagne ke baad flag dubara check karna zaroori hai.

Agar `wait()` ke dauran thread interrupt ho jaye to `InterruptedException` aata hai aur interrupt status clear ho jaata hai. Sample us status ko dubara set karke loop chhod deta hai; kyunki is program mein koi interrupt nahi karta, waiter tabhi bahar aata hai jab `ready` `true` ho, aur `main` dono `join()` ke baad print karta hai.

### while, flag, aur missed signal

Java `wait()` ko bina `notify()` ke bhi return hone deta hai—ise **spurious wakeup** kehte hain. Agar aap `if (!ready) box.wait()` likho, to woh aise wakeup ko sach maan kar aage badh jaayega chahe writer ne abhi kuch likha hi na ho. Iske bajaye `while (!ready)` har wakeup par condition dubara check karta hai, aur agar flag ab bhi `false` ho to dubara `wait()` call karta hai.

**Missed signal** ek alag samasya hai: writer `ready = true` set karke `notifyAll()` tab call kar deta hai jab waiter abhi `wait()` tak pahuncha hi nahi hai. Woh signal kisi ko nahi milta, isliye agar flag na ho to baad mein `wait()` hamesha ke liye so sakta hai. Jab flag pehle se `true` ho to `while` loop chalta hi nahi—`FlagBeforeWait` yahi case ek thread par dikhata hai, aur `WaitForScore` yahi bharosa do threads ke beech deta hai chahe koi bhi pehle chale.

Flag ko likhna aur padhna dono ek hi monitor ke andar hone chahiye; `ready` ko lock ke bahar padhna khud ek race hai. Writer ek hi block mein `score = 100` ke baad `ready = true` aur `notifyAll()` karta hai, waiter `ready` dekhne ke baad hi block chhodta hai, aur `main` dono `join()` ke baad `score` padhta hai.

### Spin se farak

Khali `while (!ready) { }` loop mein flag ko lagataar padhte rehna **spin** kehlata hai. Condition sach hote hi loop khatam ho jaata hai, lekin tab tak CPU core usi thread mein busy rehta hai. Isse bhi badi baat, agar aap spin loop ko `synchronized` ke andar likh do, to thread lock kabhi nahi chhodta aur writer `ready = true` karne ke liye andar aa hi nahi paata—yahi self-deadlock hai. `wait()` thread ko park karke aur monitor chhod kar dono samasyaon se bachata hai. Isi tarah `Thread.sleep()` bhi clock time par depend karta hai, isliye yeh chapter use nahi karta.

`Lock` ka `Condition` isi wait ka explicit-lock roop hai, jise aap agle chapter mein `ReentrantLock` ke saath dekhenge. Yahan coordination ke methods seedhe `Object` par hain: `wait()`, `notify()`, aur `notifyAll()`.

| | Spin on the flag | wait and notifyAll |
| --- | --- | --- |
| Kya hai | `ready` ko baar-baar padhna | Lock chhod kar sona, signal pe uthna |
| Syntax | `while (!ready) { }` | `while (!ready) box.wait()` aur `box.notifyAll()` |
| Kab use karo | Wait itna chhota ho ki park bhaari pade | Doosra thread result likhe tab aage badhna ho |
| Speed ya memory | Core vyast rehti hai | Thread park hota hai, monitor chhoot-ta hai |
| Common pitfall | Lock ke andar spin, writer andar hi na aaye | Flag ke bina jaldi `notifyAll`, phir hamesha ka `wait` |

Kaun sa chunoon? Doosre thread ka result chahiye aur core free rakhni hai to `while`, flag, aur `wait`. Spin tab chhodo jab wait sach mein chhota ho aur lock us loop ke bahar ho.

## Example

Waiter tab tak `wait` karta hai jab tak `ready` false ho. Writer `100` likhta hai, flag true karta hai, aur `notifyAll` karta hai. `join` ke baad wali line guess karo.

```java WaitForScore.java run
public class WaitForScore {
    static final Object box = new Object();
    static int score = 0;
    static boolean ready = false;
    public static void main(String[] args) throws Exception {
        // the waiter leaves only after ready is true, and main prints after both joins
        Thread waiter = new Thread(() -> {
            synchronized (box) {
                try {
                    while (!ready) {
                        box.wait();
                    }
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            }
        });
        Thread writer = new Thread(() -> {
            synchronized (box) {
                score = 100;
                ready = true;
                box.notifyAll();
            }
        });
        waiter.start();
        writer.start();
        waiter.join();
        writer.join();
        System.out.println(score);
    }
}
```

**Expected output**

```output
100
```

Writer pehle chale to flag true ho chuka hota hai. Waiter `while` mein ghus-ta hi nahi. Waiter pehle `wait` kare to writer notify karta hai, waiter uth kar flag true dekhta hai, aur block chhodta hai. Dono raaston mein `score` `100` hai `ready` se pehle. Dono `join` print se pehle hain.

`ready` shuru se true hai. Loop `wait` call karta hai ya nahi, yeh guess karo.

```java FlagBeforeWait.java run
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        // a true flag skips wait, so an early signal is not required
        final Object box = new Object();
        boolean ready = true;
        int score = 100;
        synchronized (box) {
            while (!ready) {
                box.wait();
            }
            System.out.println("already " + score);
        }
    }
}
```

**Expected output**

```output
already 100
```

Condition pehli check pe sach hai. Body chalti hi nahi. Isliye jaldi wala signal yahan chahiye hi nahi. Agar `ready` false hota aur koi `notifyAll` pehle ho chuka hota, to `wait` kisi signal ke bina so jata. Woh hang is file mein nahi hai.

Khud try karo. `WaitForScore` ka `while` hata kar `if (!ready) box.wait()` likh do, aur ek spurious wakeup aa jaye jab `ready` ab bhi false ho. Waiter kya maan baithta hai?

:::answer
`if` ek baar check karta hai. Spurious wakeup ke baad woh `wait` se bahar aa kar aage badh jata hai, chahe writer ne `ready` abhi true na kiya ho. `while` dubara check karta hai aur false pe phir sota hai. Sample `while` isliye rakhta hai.
:::

## Common mistakes

- `wait` ya `notifyAll` ko lock ke bahar call karna. Result `IllegalMonitorStateException` hai.
- Condition ko `if` se check karna. Spurious wakeup program ko aage badha deti hai.
- Flag ke bina `notifyAll` ko `wait` se pehle chhod dena. Signal miss ho to waiter atak sakta hai.
- `notifyAll` ko yeh samajhna ki waiter turant monitor le lega. Writer pehle block chhodta hai.
- `synchronized` ke andar khali spin likhna. Writer us object pe andar aa hi nahi sakta.

## Summary

- **Park.** `wait` monitor chhodta hai aur caller ko sula deta hai. `notifyAll` us object ke waiters ko jagata hai.
- **Wahi object.** `wait` aur `notifyAll` usi monitor pe chalte hain, warna `IllegalMonitorStateException` aati hai.
- **while.** Loop flag dubara padhta hai, kyunki wakeup bina signal ke bhi aa sakti hai.
- **Flag.** Pehle se true flag `wait` ko skip karata hai, isliye jaldi wala signal miss nahi hota.
- **Print.** `main` dono `join` ke baad `100` print karta hai. Hang wala program yahan chalta nahi.

Agla chapter Locks hai. Wahan `unlock` aap khud likhte ho, aur same thread do baar lock kar sakti hai.

## Practice

1. `WaitForScore` `100` kyun print karta hai, chahe writer pehle chale ya waiter pehle `wait` kare?

:::answer
Writer `score = 100` ke baad hi `ready` true karta hai, ek hi monitor ke andar. Waiter `while` se tab bahar aata hai jab `ready` true ho. Pehle writer ho to waiter sota hi nahi. Pehle waiter ho to `notifyAll` use jagata hai. Dono `join` print se pehle hain.
:::

2. `FlagBeforeWait` `wait` call kyun nahi karta?

:::answer
`ready` shuru se `true` hai. `while (!ready)` ki condition false hai, isliye body skip hoti hai. Line `already 100` hai. Yahi check missed signal ko rokta hai. Bina flag ke pehle ho chuka `notifyAll` baad wale `wait` ko nahi milta.
:::

## Interview Q&A

:::qa
wait aur notifyAll ko lock kyun chahiye?
---
Dono us object ke monitor pe chalte hain jise caller hold karta ho. Bina lock ke call `IllegalMonitorStateException` deti hai. `wait` monitor chhodta hai taaki writer andar aa sake. `notifyAll` monitor waiter ko nahi de deta. Writer block chhodta hai, phir waiter lock le kar `wait` se bahar aata hai.
:::

:::qa
Condition while mein kyun hai, if mein kyun nahi?
---
`wait` bina notify ke bhi return ho sakta hai. Ise spurious wakeup kehte hain. `if` us uthan ke baad aage badh jata hai. `while` flag dubara padhta hai aur false ho to phir wait karta hai. Flag bhi usi lock ke neeche hona chahiye.
:::

:::qa
Missed signal kya hai, aur flag use kaise rokta hai?
---
Agar `notifyAll` us waqt ho jab koi `wait` pe na ho, to signal gayab hai. Baad wala `wait` bina flag ke hamesha so sakta hai. Flag pehle se true ho to `while` body chalti hi nahi. `FlagBeforeWait` yahi skip dikhata hai. Hang wala program yahan run nahi hota.
:::

:::qa
notify aur notifyAll mein farak kya hai?
---
`notify` ek waiter uthata hai. `notifyAll` us object ke saare waiters uthata hai. Ek hi condition pe `notify` kaafi ho sakta hai. Do conditions ek object pe hon to galat waiter uth sakta hai, aur `while` use phir sula deta hai. Sample `notifyAll` rakhta hai, phir flag check karta hai.
:::
