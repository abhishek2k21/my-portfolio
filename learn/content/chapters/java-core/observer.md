---
title: "Observer"
slug: observer
section: java-core
description: "Observer pattern event source ko concrete channels se couple kiye bina ek shared interface ke zariye subscribers ki dynamic list notify karne deta hai."
tags: ["observer", "subscriber", "notify"]
code: java
template: concept
---

## Why it matters

`drop()` ke andar `mail()` aur `sms()` hardcode karne se har naya notification channel jodne par aapko event source edit karna padta hai. Observer shared interface ke peeche subscribers ki list rakhta hai taaki naye channels `drop()` ko chhede bina khud register ho sakein.

Asli job mein yeh yahan dikhega: Spring ke `ApplicationEventPublisher` ya message listeners ke zariye email, SMS, webhook, ya audit listeners ko domain events (order placed, payment failed) publish karna.

## Definition

**Observer** pattern ek subject (`Desk`) ko subscribers (`Subscriber`) ki list maintain karne aur event hone par unhe notify karne deta hai.
- Subscribers `desk.join(subscriber)` se register hote hain.
- Jab `desk.drop()` chalta hai, woh registered subscribers par loop chala kar har ek par `onDrop()` call karta hai.
- `Desk` sirf `Subscriber` interface jaanta hai—`MailBox` ya `SmsBox` ko kabhi nahi.

## How it works

### 1. Registration Order aur Decoupling

```text
Desk desk = new Desk();
desk.join(new MailBox()); // list mein 1st
desk.join(new SmsBox());  // list mein 2nd
desk.drop();              // pehle "mail" phir "sms" print karta hai
```

- **Order `join()` ko follow karta hai:** `drop()` `boxes` ko registration order mein iterate karta hai (`MailBox` phir `SmsBox` se `mail` phir `sms` print hota hai; `join()` ulta karne par `sms` phir `mail`).
- **Exception risk:** Plain `for` loop mein pehle `onDrop()` ki uncaught exception loop ko rok deti hai aur baad ke subscribers skip ho jaate hain—production mein har call ko `try-catch` mein wrap karein.

### 2. Observer List vs Direct Calls

| | Observer (`List<Subscriber>`) | `drop()` mein direct calls |
| --- | --- | --- |
| Kya hai | Dynamically registered subscribers par loop | `drop()` mein `mail()` aur `sms()` hardcode |
| Naya channel jodna | Class banayein + `join()` call; `drop()` untouched | `drop()` khol kar edit karein |
| Empty behavior | Zero subscribers -> loop 0 baar chalta hai | Hamesha hardcoded methods call karta hai |
| Common pitfall | Uncaught exception se loop rukna | Har channel se tight coupling |

Kaun sa chunein? Jab subscribers alag se badlein ya badhein tab **Observer** use karein; direct calls sirf chhote, fixed workflow ke liye rakhein jo kabhi na badle.

## Example

Pehle `Desk` par `MailBox` aur phir `SmsBox` register karein aur `drop()` trigger karein.

```java DropNews.java run
import java.util.ArrayList;
import java.util.List;

public class DropNews {
    public static void main(String[] args) {
        // one drop tells both subscribers, in the order they joined
        Desk desk = new Desk();
        desk.join(new MailBox());
        desk.join(new SmsBox());
        desk.drop();
    }
}

interface Subscriber {
    void onDrop();
}

class MailBox implements Subscriber {
    public void onDrop() {
        System.out.println("mail");
    }
}

class SmsBox implements Subscriber {
    public void onDrop() {
        System.out.println("sms");
    }
}

class Desk {
    private final List<Subscriber> boxes = new ArrayList<>();

    void join(Subscriber box) {
        boxes.add(box);
    }

    void drop() {
        for (Subscriber box : boxes) {
            box.onDrop();
        }
    }
}
```

**Expected output**

```output
mail
sms
```

- `Desk.drop()` `"mail"` ya `"sms"` ko jaane bina dono subscribers ko registration order mein notify karta hai.

Ab bilkul wahi `Desk` code rakhte hue `join()` order ulta karein (`SmsBox` pehle, `MailBox` baad mein).

```java SmsFirst.java run
import java.util.ArrayList;
import java.util.List;

public class SmsFirst {
    public static void main(String[] args) {
        // join order is the print order; drop does not name the words
        Desk desk = new Desk();
        desk.join(new SmsBox());
        desk.join(new MailBox());
        desk.drop();
    }
}

interface Subscriber {
    void onDrop();
}

class MailBox implements Subscriber {
    public void onDrop() {
        System.out.println("mail");
    }
}

class SmsBox implements Subscriber {
    public void onDrop() {
        System.out.println("sms");
    }
}

class Desk {
    private final List<Subscriber> boxes = new ArrayList<>();

    void join(Subscriber box) {
        boxes.add(box);
    }

    void drop() {
        for (Subscriber box : boxes) {
            box.onDrop();
        }
    }
}
```

**Expected output**

```output
sms
mail
```

- Notification order `join()` order (`sms` phir `mail`) ko mirror karta hai.

### Khud try karo

Agar sirf `MailBox` `join()` call kare, to `drop()` kya print karega, aur agar koi subscriber join na kare to kya hoga?

:::answer
Sirf `MailBox` join hone par `drop()` `mail` print karega. Agar list khaali ho, to loop zero baar chalta hai aur kuch print nahi hota.
:::

## Common mistakes

- **`drop()` ke andar channels hardcode karna:** Har naye channel ke liye `Desk` edit karna padta hai.
- **`join()` bhoolna:** Unregistered subscribers ko kabhi `onDrop()` nahi milta.
- **Ek subscriber ki exception se loop rukne dena:** Production mein har `onDrop()` ko `try-catch` mein wrap karein taaki ek failure baaki subscribers ko na roke.
- **Observer ko zyada tez batana:** List iterate karne mein thoda overhead hota hai; fayda decoupling ka hai, speed ka nahi.

## Summary

- `Desk` `List<Subscriber>` maintain karta hai aur `drop()` ke dauran har registered subscriber par `onDrop()` call karta hai.
- Notification order `join()` registration order se match karta hai (`DropNews`: `mail`, `sms`; `SmsFirst`: `sms`, `mail`).
- `Desk` sirf `Subscriber` interface jaanta hai, isliye naye channels jodne par `drop()` kabhi modify nahi hota.
- Khaali subscriber list loop ko zero baar chalaati hai; ek `onDrop()` mein uncaught exception baad ke subscribers ko rok deti hai jab tak catch na ho.
- Observer event sources aur listeners ke beech loose coupling ke liye ek chhoti list trade karta hai.

Aage `Java 11` `isBlank()` vs `isEmpty()` aur `Files.readString()` jaise string helpers cover karta hai.

## Practice

1. `DropNews` kya print karta hai, aur `drop()` mein `"mail"` ya `"sms"` ka zikr kyun nahi hai?

:::answer
`mail` phir `sms`. `drop()` sirf `boxes` ke har `Subscriber` par `onDrop()` call karta hai, jisse channel details `MailBox` aur `SmsBox` ke andar rehti hain.
:::

2. `SmsFirst` pehle `sms` kyun print karta hai, aur ek subscriber ki exception baakiyon par kya asar daal sakti hai?

:::answer
`SmsBox` ne pehle `join()` call kiya, isliye `drop()` use pehle notify karta hai. Plain `for` loop mein pehle `onDrop()` ki uncaught exception loop se bahar nikal jaati hai aur baaki subscribers skip ho jaate hain.
:::

## Interview Q&A

:::qa
Observer mein Desk ko concrete subscriber behavior kyun nahi pata hota?
---
`Desk` sirf `Subscriber` interface (`onDrop()`) par depend karta hai. Channel implementations (`MailBox`, `SmsBox`) `join()` se register hoti hain, jisse naye channels jodne par `Desk` edit-free rehta hai.
:::

:::qa
Is Observer implementation mein notification order kaun tay karta hai?
---
`join()` ka registration order (`ArrayList` insertion order). Agar koi subscriber join na kare, to `drop()` zero baar chalta hai.
:::

:::qa
Kya Observer direct method calls se tez hai?
---
Nahi—`List<Subscriber>` iterate karne mein direct calls ke muqable thoda list/loop overhead lagta hai. Observer decoupling aur extensibility ke liye chuna jaata hai, speed ke liye nahi.
:::

:::qa
Agar ek subscriber onDrop() mein exception throw kare to kya hota hai?
---
Uncaught exception `for` loop ko rok deti hai aur aage ke subscribers notify nahi hote. Production mein loop ke andar har subscriber ke liye exceptions catch aur log karein.
:::
