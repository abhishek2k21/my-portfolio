---
title: "Observer"
slug: observer
section: java-core
description: "Observer ek drop pe un boxes ko batata hai jo pehle se jude hain. Do boxes mail aur sms print karte hain."
tags: ["observer", "subscriber", "notify"]
code: java
template: concept
---

## Why it matters

Agar `drop()` `mail()` aur `sms()` ko seedha naam se call kare, to teesra channel aane par aapko har baar `drop()` method khol kar edit karna padega. Source ko pehle se har subscriber ka naam jaanna padega. Observer subscribers ki ek list rakhta hai aur event aane par un sab ko notify karta hai jo `join` ho chuke hain. Interview mein list aur direct calls ka farak poochha jaata hai. Asli job mein ek event kai channels ko jaata hai, aur naya channel jodne ke liye event source ko edit nahi karna padta.

## Definition

Observer ek aisa design pattern hai jisme ek source subscribers ki list rakhta hai aur event hone par ek shared interface ke zariye sab ko call karta hai. English mein ise Observer kehte hain, aur yeh koi library nahi hai. Source sirf `Subscriber` interface aur uske `onDrop()` method ko jaanta hai, jabki har subscriber apna kaam khud karta hai. Chhota example: ek `drop()` pehle `mail` aur phir `sms` print karta hai kyunki dono isi order mein join hue the.

## How it works

### drop list par chalta hai

`Desk` ek `List<Subscriber>` rakhta hai, `join(Subscriber box)` us list mein subscriber add karta hai, aur `drop()` list par loop chala kar har subscriber par `onDrop()` call karta hai. `MailBox` `"mail"` print karta hai aur `SmsBox` `"sms"` print karta hai—`drop()` ke andar yeh words likhe hi nahi hain, kyunki use sirf itna pata hai ki har subscriber `onDrop()` implement karta hai. Naya channel jodne ke liye bas ek nayi class aur ek `join()` call chahiye, `drop()` bilkul nahi badalta.

Agar `drop()` seedha `mail()` aur `sms()` call karta, to har naye subscriber ke liye `drop()` mein nayi line likhni padti. List hone se sirf wahi subscribers event paate hain jinhone `join()` call kiya hai.

### Order join ka order hai

Pehle program mein `MailBox` pehle join hota hai aur `SmsBox` baad mein, isliye output `mail` aur phir `sms` aata hai. Doosre program mein `SmsBox` pehle join hota hai aur `MailBox` baad mein, isliye output `sms` aur phir `mail` aata hai. `drop()` order decide nahi karta—loop bas list ko usi order mein chalata hai jis order mein `join()` call hua tha.

`onDrop()` ek normal method call hai, yeh `if` chain ya direct calls se tez ya sasta nahi hota. Chhoti list aur subscriber objects rakhna extensibility ki cost hai, taaki naya subscriber aane par `drop()` ko edit na karna pade.

### Exception baad ke boxes ko rok sakti hai

Kyunki loop normal Java hai, agar pehla subscriber `onDrop()` mein exception throw kar de, to loop wahin ruk jayega aur baad ke subscribers ko notification nahi milegi jab tak aap `try-catch` na lagayein. Is page ke subscribers exception throw nahi karte, isliye dono lines print hoti hain. Agar koi bhi `join()` na kare to list khaali rehti hai aur `drop()` zero baar chal kar kuch print nahi karta.

| | Subscriber list | `drop` ke andar seedhi calls |
| --- | --- | --- |
| Kya hai | Source un boxes ko call karta hai jo join kar chuke | `drop` `mail` aur `sms` ko naam se call karta hai |
| Syntax | `join`, phir `drop`, phir `onDrop` | `drop` ke andar do method calls |
| Kab use karo | Naya box aaye aur `drop` na khule | Boxes do hon aur kabhi na badlen |
| Speed ya memory | Do ordinary calls aur ek chhoti list. Chain se tez ya sasta nahi | Koi list nahi. Naya box method kholta hai |
| Common pitfall | `join` bhoolna, ya ek exception baad ke boxes ko rok de | Teesra box aate hi `drop` kholna |

Kaun sa use karein? Jab subscribers badalte rehte hon to list wala Observer chuno, kyunki `drop()` unhe naam se nahi jaanta. Jab sirf do fixed channels hon jo kabhi na badlein, tab seedhi calls kaafi hoti hain.

## Example

Do subscribers `Desk` se judte hain. Output dekhne se pehle guess karein ki pehli line `mail` print hogi ya `sms`.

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

Kyunki `MailBox` pehle aur `SmsBox` baad mein join hua, `drop()` usi order mein `onDrop()` call karta hai—jisse `mail` aur phir `sms` print hota hai, aur `Desk` ko in words ki jaankari bhi nahi hoti.

Doosra program registration ka order ulta kar deta hai. Guess karein ki ab pehle kya print hoga.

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

`boxes` list mein `SmsBox` pehle aur `MailBox` doosre number par hone se wahi `Desk` implementation `sms` aur phir `mail` print karti hai—output ka order registration order par depend karta hai.

Khud try karo: agar sirf `MailBox` join kare to `drop()` kya print karega, aur agar list khaali ho to kya hoga?

:::answer
Sirf `MailBox` join hone par `drop()` `mail` print karega aur `sms` nahi dikhega kyunki `SmsBox` list mein nahi hai. Agar koi bhi subscriber join na kare, to loop zero baar chalta hai aur kuch print nahi hota—sirf `join()` hi subscriber ko `drop()` se jodta hai.
:::

## Common mistakes

- `drop()` ke andar `mail()` aur `sms()` ko seedha naam se call karna, jisse teesra channel jodne par `drop()` ko edit karna pade.
- `join()` call karna bhoolna aur ummeed karna ki source apne aap subscriber ko notify kar dega.
- Observer ko `if` chain se zyada tez ya sasta batana; yeh speed ke liye nahi, decoupling ke liye ek chhoti list rakhta hai.
- Pehle subscriber ke `onDrop()` se exception ko loop se bahar jaane dena, jisse baad ke subscribers ko notification hi na mile.
- Output ka order `Desk.drop()` ke andar dhoondhna, jabki order `join()` calls se tay hota hai.

## Summary

- **Subscriber list.** `Desk` ek `List<Subscriber>` rakhta hai aur `drop()` chalne par har registered subscriber par `onDrop()` call karta hai.
- **Registration order.** `DropNews` `mail` phir `sms` print karta hai kyunki `MailBox` pehle join hua, jabki `SmsFirst` bina `Desk` badle `sms` phir `mail` print karta hai.
- **Decoupled source.** `drop()` mein kahin `"mail"` ya `"sms"` nahi likha hota; har subscriber apna message khud print karta hai.
- **Speed ke bajay extensibility.** Normal method calls aur chhoti list thoda overhead leti hain, par isse `drop()` naye channels ke liye edit-free rehta hai.
- **Exception isolation.** Ek subscriber mein uncaught exception aane par loop ruk jaata hai, jab tak har `onDrop()` call ko `try-catch` mein na rakha jaaye.

Agla chapter Java 11 hai, jahan blank string aur empty string ek sawal nahi hain.

## Practice

1. `DropNews` ki do printed lines kya hain, aur `drop()` mein `"mail"` ya `"sms"` kyun nahi likha hai?

:::answer
Yeh `mail` aur phir `sms` print karta hai, bilkul usi order mein jis mein `MailBox` aur `SmsBox` ne `join()` call kiya tha. `drop()` list ke har `Subscriber` par sirf `onDrop()` call karta hai, jisse channel-specific messages apni-apni subscriber class mein rehte hain aur naya channel jodne ke liye sirf nayi class aur `join()` ki zaroorat padti hai.
:::

2. `SmsFirst` pehle `sms` kyun print karta hai, aur ek subscriber ki exception baad ke subscribers ko kaise rok sakti hai?

:::answer
`SmsBox` pehle `join()` call karta hai, isliye `drop()` `MailBox` se pehle us par iterate karke `sms` print karta hai. Agar pehle subscriber ka `onDrop()` uncaught exception throw kare, to `for` loop turant ruk jaata hai aur doosre subscriber ko notification nahi milti; yahan ke subscribers exception throw nahi karte, isliye dono lines hamesha print hoti hain.
:::

## Interview Q&A

:::qa
Observer mein event source ko concrete subscriber ka behaviour kyun nahi pata hota?
---
Event source (`Desk`) sirf `Subscriber` interface aur uske `onDrop()` method par depend karta hai. `MailBox` `"mail"` print karta hai aur `SmsBox` `"sms"` print karta hai, isliye `drop()` kabhi in channels ka naam nahi leta. Naya subscriber jodne ke liye bas ek nayi `Subscriber` class banakar `join()` call karna hota hai, bina `drop()` ko chhede.
:::

:::qa
Is Observer implementation mein notification ka order kaun decide karta hai?
---
`join()` ka registration order notification ka order decide karta hai. `DropNews` `MailBox` ko pehle join karta hai isliye `mail` phir `sms` print hota hai, jabki `SmsFirst` `SmsBox` ko pehle join karta hai isliye bilkul wahi `drop()` loop `sms` phir `mail` print karta hai. Khaali list par loop zero baar chalta hai aur kuch print nahi hota.
:::

:::qa
Observer direct method calls se zyada tez ya sasta kyun nahi hai?
---
Har `onDrop()` call normal method dispatch hai, aur `List<Subscriber>` rakhne se `drop()` ke andar do seedhi calls ke muqable thodi memory aur loop overhead lagta hai. Observer ko performance ke liye nahi, balki isliye chunte hain taaki naye subscribers jodne par `drop()` ko edit na karna pade.
:::

:::qa
Agar ek subscriber onDrop() mein exception throw kare to kya hota hai?
---
Kyunki `drop()` ek normal `for` loop chalata hai, pehle `onDrop()` mein aayi uncaught exception loop ko wahin rok deti hai aur baad ke subscribers ko notification nahi milti. Production code mein har `onDrop()` call ko `try-catch` mein wrap karein (ya failures ko isolate karein) taaki ek kharab subscriber baaki sab ko na roke.
:::
