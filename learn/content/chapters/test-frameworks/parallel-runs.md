---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "Parallel checks ek shared counter nahi badalte. Har result alag store hota hai. Join ke baad print a phir b hota hai."
tags: ["parallel", "thread", "junit"]
code: java
template: concept
---

## Why it matters

Badi suite dheemi ho jati hai jab har test pichhle ka intezar kare. Do independent checks ek saath chal sakte hain. Shared counter ka result timing pe tik jata hai, kabhi 1, kabhi 2. Interviewer poochta hai ki parallel test ek counter share kyun nahi karta, aur print thread ke andar kyun nahi hota. Asli job mein do checks apna letter alag slot mein rakhte hain, join karte hain, aur `main` `a` phir `b` print karta hai.

## Definition

Parallel run do checks ko ek saath shuru karta hai. Har check apna result khud rakhta hai. English mein ise parallel test execution kehte hain. Shared mutable counter woh value hai jise dono threads badalte hain. JUnit 5 tests ko parallel chala sakta hai. Is page pe do threads letter store karti hain, `join` ka intezar karti hain, aur `main` fixed order mein print karta hai.

Chhota example: pehli thread slot 0 mein `a` likhti hai. Doosri slot 1 mein `b` likhti hai. Dono ke baad print `a` phir `b` hai. Counter share nahi hota.

## How it works

### Parallel isliye hai kyunki wait mehnga hai

Agar har test agle ka intezar kare, sau chhote checks ka waqt jud kar lamba ho jata hai. Jo tests ek doosre ka data nahi padhte, woh ek saath chal sakte hain. JUnit 5 yeh `@Execution(ExecutionMode.CONCURRENT)` se kehta hai. Woh annotation text fence mein hai, Java import mein nahi, kyunki jar nahi hai. Parallel tab hi theek hai jab har test akele pass ho. Order pe tika hua test parallel mein aur jaldi toota hai. Pichhle chapter ki rows ek saath chal sakti hain, kyunki har row apna input rakhti hai. Yahan do letters hain, `a` aur `b`, aur dono ka apna slot hai.

### Shared counter timing pe tikta hai

Dono threads `counter = counter + 1` karein to dono purana 0 padh sakti hain aur dono 1 likh sakti hain. Aap 2 chahte the. Kabhi 2 aata hai, kabhi 1. Same code, alag result. Ise flaky kehte hain: kabhi pass, kabhi fail. Is page pe woh program nahi chalta, kyunki output har run tikka nahi rehta. Wajah samajhna kaafi hai. `join` is race ko nahi mitaata. `join` sirf itna kehta hai ki dono khatam ho chuke. Woh yeh nahi kehta ki beech ka plus safe tha. Do reads ek hi purane number ki ho sakti hain, `join` se pehle. Isliye counter share karna band karo. Slot alag rakho.

### Store karo, join karo, phir print

Har thread sirf apna slot likhti hai. Pehli `box[0] = "a"`. Doosri `box[1] = "b"`. Koi doosre ka index nahi chhuati. `join` `main` ko rokta hai jab tak likhai khatam na ho. Uske baad `main` pehle slot 0 print karta hai, phir slot 1. Order `a` phir `b` isliye fixed hai kyunki print thread ke andar nahi hai. Thread ke andar `println` `b` ko pehle nikaal sakta hai. Course ka rule yeh hai: thread se print mat karo. Store karo, join karo, phir `main` se print karo. Doosra program fields use karta hai, `first` aur `second`, wahi niyam. Index ho ya field, likhai alag jagah hai.

### Join ke baad padhna safe hai

`join` ke baad `main` woh letter dekhta hai jo thread ne likha. Usse pehle padhoge to slot abhi `null` ho sakta hai, kyunki thread ne abhi likha nahi. Isliye print `join` ke baad hai. Do threads ek list mein `add` karein to woh bhi share hai, jab tak list do likhaiyon ke liye bani na ho. Yeh page shared list use nahi karti. Do slots kaafi hain. Result store karna return jaisa hai: kaam khatam, value ek jagah, padhne wala baad mein aata hai. Future ka detail baad ka chapter hai. Yahan array hi stored result hai. Fixed print `a` phir `b` yahi saboot hai ki order `main` ka hai, timing ka nahi.

| | Shared counter | Store, phir join |
| --- | --- | --- |
| Kya hai | Dono threads ek number badalte hain | Har thread apna slot likhti hai |
| Syntax | `counter = counter + 1` | `box[0] = "a"`, phir `join`, phir print |
| Kab use karo | Kabhi nahi, jab result tikka chahiye | Jab do checks ek saath chalen |
| Speed ya memory | Kabhi 1, kabhi 2, same code | Do slots, print hamesha `a` phir `b` |
| Common pitfall | `join` ko plus ki safety maan lena | Thread ke andar `println` kar dena |

Store karke join chuno, kyunki letter apne slot mein rehta hai aur print `a` phir `b` rehta hai. Shared counter isliye chhod do kyunki `join` beech ke plus ko safe nahi banata.

## Example

Pehla program do slots mein letters rakhta hai. Output se pehle guess karo: pehli line aur doosri line.

```java StoredLetters.java run
public class StoredLetters {
    public static void main(String[] args) throws Exception {
        // each thread stores one letter; join, then print a then b
        String[] box = new String[2];
        Thread first = new Thread(() -> box[0] = "a");
        Thread second = new Thread(() -> box[1] = "b");
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(box[0]);
        System.out.println(box[1]);
    }
}
```

**Expected output**

```output
a
b
```

Pehli thread sirf index 0 likhti hai. Doosri sirf index 1. Dono `join` ke baad `main` pehle `a` print karta hai, phir `b`. Thread ne khud print nahi kiya. Asli mark text mein yeh hai.

```text
@Execution(ExecutionMode.CONCURRENT)
```

Doosra program fields mein letters rakhta hai. Output se pehle guess karo: kya order phir bhi `a` phir `b` hai.

```java JoinedLetters.java run
public class JoinedLetters {
    static class Slots {
        String first;
        String second;
    }

    public static void main(String[] args) throws Exception {
        // each thread writes one field; join, then print a then b
        Slots slots = new Slots();
        Thread first = new Thread(() -> slots.first = "a");
        Thread second = new Thread(() -> slots.second = "b");
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(slots.first);
        System.out.println(slots.second);
    }
}
```

**Expected output**

```output
a
b
```

`first` aur `second` alag fields hain. Koi shared counter nahi. `join` likhai ka intezar karta hai. Print `main` mein hai, isliye `b` pehle nahi aata. Index ho ya field, niyam wahi hai.

Khud try karo. Dono threads `counter = counter + 1` karein aur `join` ke baad counter print ho. Kya number hamesha 2 hai?

:::answer
Nahi. Dono purana 0 padh sakti hain aur dono 1 likh sakti hain. `join` sirf khatam hone ka intezar hai, plus ki safety nahi. Isliye yeh page counter print nahi karta. Slot mein `a` aur `b` alag likhe jaate hain, aur print hamesha wahi order hai.
:::

## Common mistakes

- Do tests ko ek `counter = counter + 1` dena aur result ko fixed maan lena.
- `join` ko yeh samajhna ki beech ka plus safe ho gaya.
- Thread ke andar `println` karna, taaki `b` kabhi pehle aa jaye.
- `join` se pehle slot padhna, jab letter abhi `null` ho.
- Do threads ko ek shared list mein `add` karana aur use alag slot maan lena.

## Summary

- **Alag result.** Har thread apna slot likhti hai. Shared counter nahi.
- **Join.** `main` tab padhta hai jab dono likhai khatam ho chuki hon.
- **Print.** `a` phir `b` `main` se aata hai. Thread khud print nahi karti.
- **Race.** Do plus ek purana number padh sakte hain. Output kabhi 1, kabhi 2.
- **`@Execution`.** JUnit 5 parallel ka mark yahi hai. Yahan do threads woh model hain.

Agla chapter TestNG hai. Wahan priority ek order number hai, group ek naam hai, aur print `smoke` phir `slow` hai.

## Practice

1. `box[0]` aur `box[1]` alag threads likhti hain. Print `join` se pehle ho. Kya toot sakta hai?

:::answer
Slot abhi `null` ho sakta hai, kyunki thread ne likha nahi. `join` likhai ka intezar karta hai. Uske baad hi `main` `a` phir `b` print kare. Thread ke andar print mat karo, warna order `b` phir `a` ho sakta hai.
:::

2. Dono checks ek counter badhate hain aur aap 2 expect karte ho. Parallel mein yeh theek kyun nahi?

:::answer
Dono threads purana number padh sakti hain aur wahi naya number likh sakti hain. Kabhi 2 aata hai, kabhi 1. Same code, alag result. `join` is plus ko safe nahi banata. Har check apna result alag store kare.
:::

## Interview Q&A

:::qa
Parallel tests shared counter kyun nahi rakhte?
---
Dono threads `counter = counter + 1` pe purana 0 padh sakti hain aur dono 1 likh sakti hain. Aap 2 chahte the. Kabhi 1 aata hai, kabhi 2, same code pe. Ise flaky kehte hain. `join` sirf dono ke khatam hone ka intezar hai. Woh plus ko safe nahi banata. Isliye har test apna slot likhta hai.
:::

:::qa
Print `a` phir `b` fixed kaise rehta hai?
---
Har thread alag slot likhti hai aur khud print nahi karti. `join` ke baad `main` pehle slot 0, phir slot 1 print karta hai. Thread ke andar `println` `b` ko pehle nikaal sakta hai. Store, join, phir print. Fields hon ya array index, likhai alag jagah rehti hai.
:::

:::qa
`join` race ko kyun nahi mitaata?
---
`join` yeh kehta hai ki thread ka kaam khatam ho chuka hai. Woh yeh nahi kehta ki beech mein do plus ek hi purana number na padhen. Woh padhai `join` se pehle ho chuki hoti hai. Isliye shared counter ka program yahan chalta hi nahi. Output tikka nahi rehta. Alag slot ka output `a` phir `b` rehta hai.
:::

:::qa
JUnit 5 parallel ko kaise naam deta hai?
---
`@Execution(ExecutionMode.CONCURRENT)` method ya class pe lagta hai. Yeh text fence mein hai, kyunki jar is classpath pe nahi hai. Parallel tab theek hai jab har test akele pass ho. Order pe tika test aur jaldi fail hota hai. Is page ke do threads wahi idea dikhate hain: alag result, phir fixed print.
:::
