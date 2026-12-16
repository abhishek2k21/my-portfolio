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

Pichhle chapter ka `synchronized` doosri thread ko bahar rakhta hai jab tak pehli update khatam na ho. Kabhi thread ko kaam khatam hone tak rukna hota hai, lock pakde bina. Bina `wait` ke woh flag ko ghum-ghum kar padhti rehti hai aur core khali nahi hota. Interviewer `while`, missed signal, aur spurious wakeup poochta hai. Asli job mein ek worker tab aage badhta hai jab doosra worker result ready kare, aur beech mein lock doosre ke liye chhoota hai.

## Definition

`wait` us object ka monitor chhod kar caller ko park karta hai. `notify` ya `notifyAll` parked threads ko jagata hai. English mein is jagah ko condition wait kehte hain. Teeno calls usi thread se honi chahiye jo us object ka monitor hold karti ho. Warna `IllegalMonitorStateException` aati hai. Condition ek flag hai, aur check `while` mein hai. Chhota example: `ready` pehle se `true` ho to `wait` call hota hi nahi, aur score `100` pehle se maujood hai.

## How it works

### wait lock chhodta hai, notify lock nahi deta

`box.wait()` tabhi legal hai jab caller `synchronized (box)` ke andar ho. `wait` monitor release karta hai aur thread ko park karta hai. Writer ab `box` le sakta hai, `score = 100` likh sakta hai, `ready = true` kar sakta hai, aur `notifyAll` call kar sakta hai. `notifyAll` waiter ko monitor thama nahi deta. Writer pehle block chhodta hai. Phir waiter monitor dubara acquire karta hai aur `wait` se return hota hai. Is order ka reason yeh hai ki waiter ko flag usi lock ke neeche padhna hai jispe writer ne flag likha. Bina us order ke padhai purana `false` dekh sakti hai.

`notify` ek waiter uthata hai. `notifyAll` us object pe saare waiters uthata hai. Ek hi condition aur ek hi waiter ho to `notify` kaafi hai. Do conditions ek hi object pe hon to `notify` galat waiter utha sakta hai, aur woh `while` mein phir so jata hai. Sample `notifyAll` isliye rakhta hai. Jagana result nahi hai. Jag ke flag phir se padho.

`wait` ke time thread interrupt ho to `InterruptedException` aati hai aur interrupt status clear ho jata hai. Sample status wapas set karta hai aur loop chhod deta hai. Is program mein koi interrupt karta nahi, isliye waiter tabhi bahar aata hai jab `ready` true ho. `join` uske baad print karta hai.

### while, flag, aur missed signal

Java `wait` ko bina `notify` ke bhi uthne deta hai. Ise spurious wakeup kehte hain. `if (!ready) wait()` us uthan ko sach maan leta hai aur aage badh jata hai, chahe writer ne abhi likha na ho. `while (!ready)` dubara check karta hai. Flag ab bhi false ho to phir `wait`. Yeh loop condition ke liye hai, sirf wakeup ke liye nahi.

Missed signal doosri jagah phat-ta hai. Writer `ready` set kare aur `notifyAll` kare, usse pehle ke waiter `wait` pe pahunche. Signal kisi ko nahi milta. Bina flag ke waiter baad mein `wait` kare to hamesha ke liye so sakta hai. Flag pehle se true ho to `while` body chalti hi nahi. `FlagBeforeWait` yahi case hai, ek thread pe, taaki program atke nahi. `WaitForScore` wahi flag do threads ke beech rakhta hai. Writer pehle khatam ho ya waiter pehle `wait` kare, dono schedules `100` pe rukte hain. Bina flag wala hang yeh chapter chalaata nahi. Atka hua `join` build ko rok deta hai.

Flag bhi usi monitor ke neeche likho aur padho. `ready` ko lock ke bahar padhna khud ek race hai. Writer ki likhai aur `notifyAll` ek hi block mein hain, `score = 100` ke baad. Waiter `ready` dekh kar hi block chhodta hai. `main` dono `join` ke baad `score` padhta hai. Print worker ke andar nahi hai.

### Spin se farak

Flag ko khali `while (!ready) { }` se padhte rehna spin hai. Condition sach hote hi loop khatam hota hai, lekin tab tak core us thread pe rehti hai. `wait` thread ko park karta hai aur monitor chhodta hai, isliye writer andar aa sake. Spin lock bhi nahi chhodti agar aap use `synchronized` ke andar likho. Andar ki khali loop doosri thread ko block mein aane hi nahi deti, aur `ready` kabhi true nahi hota. Yahi self-deadlock hai. `wait` isliye lock chhodta hai. Doosra roop, `sleep`, bhi time pe tikta hai. Yeh chapter `sleep` nahi chalata, kyunki line clock pe depend nahi karni chahiye.

`Lock` wala `Condition` isi wait ka doosra roop hai. Agla chapter lock khud sikhata hai. Yahan calls `Object` pe hain: `wait`, `notify`, `notifyAll`.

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
