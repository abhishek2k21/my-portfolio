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

Socho ek `Desk` hai jo news updates drop karta hai. Agar aapne `drop()` ke andar seedha `mail()` aur `sms()` hardcode kar diya, to kal jab Slack alert, push notification, ya audit log aayega tab har baar aapko `Desk` khol kar `drop()` edit karna padega.

Ab soch ko ulta karo: `Desk` ko yeh jaanne ki zaroorat hi kyun hai ki *kaun-kaun* sun raha hai? `Desk` ko bas itna bolna hai, "Bhai, naya update aaya hai!" aur apni subscribers list ko notify kar dena hai. Koi bhi naya channel shared `Subscriber` interface ke zariye khud list mein jud jaata hai, aur `Desk` ko kabhi haath nahi lagana padta.

## Definition

**Observer** pattern ek event source (subject, yahan `Desk`) ko subscribers (`Subscriber`) ki list rakhne aur event hone par sabko notify karne deta hai.

Bahar ka wiring code (yahan `main`) `desk.join(subscriber)` call karke subscribers register karta hai—aur `desk.leave(subscriber)` se unsubscribe bhi kar sakta hai taaki purane listeners memory leak na karein. Jab `desk.drop()` chalta hai, to woh us list par loop chala kar har registered subscriber par `onDrop()` call karta hai. Kyunki `Desk` sirf `Subscriber` interface jaanta hai, use `MailBox` ya `SmsBox` jaisi concrete classes ka bilkul pata nahi hota.

## How it works

### Registration order aur loose coupling

Memory mein trace karo jab do subscribers `Desk` par join karte hain:

```java
Desk desk = new Desk();
desk.join(new MailBox()); // list mein 1st
desk.join(new SmsBox());  // list mein 2nd
desk.drop();              // pehle "mail" phir "sms" print karta hai
```

Kyunki `boxes` ek `ArrayList<Subscriber>` hai, `drop()` bilkul `join()` ke order mein notify karta hai—pehle `MailBox`, phir `SmsBox`. Agar aap dono `join()` lines ulta kar do, to `Desk` ki ek line badle bina output `sms` phir `mail` ho jaata hai.

Production ke liye ek zaroori baat dhyan rakho: plain `for` loop mein agar pehle subscriber ka `onDrop()` uncaught exception throw kar de, to loop wahin toot jaata hai aur baaki subscribers ko notification milta hi nahi. Real apps mein har `onDrop()` ko `try-catch` mein wrap karo taaki ek broken listener baakiyon ko na roke.

### Observer list vs direct calls

| | Observer (`List<Subscriber>`) | `drop()` mein direct calls |
| --- | --- | --- |
| Kya hai | Dynamically registered subscribers par loop | `drop()` mein `mail()` aur `sms()` hardcode |
| Naya channel jodna | Class banayein + `join()` call; `drop()` untouched | `drop()` khol kar edit karein |
| Empty behavior | Zero subscribers -> loop 0 baar chalta hai | Hamesha hardcoded methods call karta hai |
| Common pitfall | Uncaught exception se loop rukna | Har channel se tight coupling |

Jab listeners alag se add, remove, ya grow ho sakte hon—jaise domain events (`orderPlaced`, `paymentFailed`) par email, SMS, aur webhooks chalana—tab **Observer** lagao. Direct calls sirf tab rakho jab chhota, fixed flow ho jo kabhi nahi badlega.

## Example

Pehle `Desk` par `MailBox` aur phir `SmsBox` register karo aur `drop()` trigger karo.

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

    void leave(Subscriber box) {
        boxes.remove(box);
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

`Desk.drop()` `"mail"` ya `"sms"` ko jaane bina dono subscribers ko registration order mein notify karta hai.

Ab bilkul wahi `Desk` code rakhte hue `join()` order ulta karo (`SmsBox` pehle, `MailBox` baad mein).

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

    void leave(Subscriber box) {
        boxes.remove(box);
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

Notification order `join()` order (`sms` phir `mail`) ko mirror karta hai.

Aakhir mein, subscriber reference ko ek variable mein save karein taaki `desk.leave(sms)` `drop()` se pehle us exact listener ko detach kar sake.

```java LeaveDesk.java run
import java.util.ArrayList;
import java.util.List;

public class LeaveDesk {
    public static void main(String[] args) {
        // save the subscriber reference so leave() can detach that exact instance
        Desk desk = new Desk();
        Subscriber mail = new MailBox();
        Subscriber sms = new SmsBox();
        desk.join(mail);
        desk.join(sms);
        desk.leave(sms);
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

    void leave(Subscriber box) {
        boxes.remove(box);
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
```

Kyunki `sms` ko ek variable mein save karke `desk.leave(sms)` mein pass kiya gaya, `boxes.remove(sms)` use dhoondh kar hata deta hai aur sirf `mail` bachta hai.

### Khud try karo

Agar sirf `MailBox` `Desk` se join ho, to `drop()` kya print karega, aur agar koi subscriber registered na ho to kya hoga?

:::answer
Sirf `MailBox` join hone par `drop()` `mail` print karega. Agar list khaali ho, to loop zero baar chalta hai aur kuch print nahi hota.
:::

## Common mistakes

- `drop()` ke andar channels hardcode kar dena, jisse har naye channel par `Desk` edit karna padta hai.
- `Subscriber` class bana kar `desk.join(...)` call karna bhool jaana, jisse woh chupchap baithi rehti hai aur use kabhi `onDrop()` nahi milta.
- Ek subscriber ki uncaught exception ko loop se bahar nikalne dena—agar `MailBox` throw kare to `try-catch` ke bina `SmsBox` skip ho jaata hai.
- Observer ko direct calls se tez samajhna; list iterate karne mein thoda overhead lagta hai, jo hum loose coupling ke liye pay karte hain.

## Summary

- `Desk` `List<Subscriber>` maintain karta hai aur `drop()` ke dauran har registered subscriber par `onDrop()` call karta hai.
- Notification order `join()` registration order se match karta hai (`DropNews`: `mail`, `sms`; `SmsFirst`: `sms`, `mail`).
- `Desk` sirf `Subscriber` interface jaanta hai, isliye naye channels jodne par `drop()` kabhi modify nahi hota.
- Khaali subscriber list loop ko zero baar chalaati hai; ek `onDrop()` mein uncaught exception baad ke subscribers ko rok deti hai jab tak catch na ho.
- Observer event sources aur listeners ke beech loose coupling ke liye ek chhoti list trade karta hai.

## Practice

1. `DropNews` kya print karta hai, aur `drop()` mein `"mail"` ya `"sms"` ka zikr kyun nahi hai?

:::answer
`mail` phir `sms`. `drop()` sirf `boxes` ke har `Subscriber` par `onDrop()` call karta hai, jisse channel details `MailBox` aur `SmsBox` ke andar rehti hain.
:::

2. `SmsFirst` pehle `sms` kyun print karta hai, aur ek subscriber ki exception baakiyon par kya asar daal sakti hai?

:::answer
`SmsBox` pehle join hua, isliye `drop()` use pehle notify karta hai. Plain `for` loop mein pehle `onDrop()` ki uncaught exception loop se bahar nikal jaati hai aur baaki subscribers skip ho jaate hain.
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

### Interview me ye bolo:

- "Observer pattern mein publisher sirf listener interface ko call karta hai, jisse bina publisher badle naye subscribers jud sakte hain."
- "Subscribe ke saath `unsubscribe` dena zaroori hai, warna long-lived publisher purane listeners ko memory mein rok kar leak kar deta hai."
- "Constructor ke andar half-built `this` leak karne ke bajay bahar ke wiring code (`main` ya DI) se listener register karna safe hota hai."
