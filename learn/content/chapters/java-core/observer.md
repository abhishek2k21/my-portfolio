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

`drop` agar `mail` aur `sms` ko naam se call kare, to teesra box aate hi wahi method khulna padta hai. Source ko har box ka naam pehle se pata hona chahiye. Observer boxes ki list rakhta hai aur drop unhe batata hai jo join kar chuke hain. Interview mein list aur seedhi calls ka farak poochte hain. Asli job mein ek event do channels ko jaata hai, aur naya channel source ki body nahi kholta.

## Definition

Observer woh shape hai jisme source subscribers ki list rakhta hai aur value badalne pe unhe call karta hai. English mein is shape ko Observer kehte hain. Yeh library nahi hai. Source box ka word nahi jaanta. Interface `onDrop` kehta hai, aur source uske alawa kuch nahi maangta. Box khud apna word print karta hai. Chhota example: ek drop pehle `mail` print karta hai aur phir `sms`, kyunki dono boxes usi order mein join hue.

## How it works

### drop list pe chalta hai

`Desk` ek list rakhta hai. `join` us list mein box add karta hai. `drop` list pe loop chalata hai aur har box pe `onDrop` call karta hai. `MailBox` `mail` print karta hai. `SmsBox` `sms` print karta hai. Woh do words `drop` ke andar likhe hi nahi hain. Source sirf itna jaanta hai ki subscriber `onDrop` deta hai. Naya box nayi class hai aur ek `join` hai. `drop` ki body nahi badalti.

Agar `drop` seedha `mail()` aur `sms()` call kare, to teesra box us method mein teesri line maangta hai. Bhooli hui line ka matlab hai woh box kabhi sunta hi nahi. List woh line hatati hai. Jo box join nahi karta, use drop nahi milta. Source andaza nahi lagata. List hi batati hai kaun sa box juda hai. Aap `join` likho, tabhi naam list mein aata hai.

### Order join ka order hai

Pehla program pehle mail box jodta hai aur phir sms box. Print `mail` hai, phir `sms`. Doosra program ulta jodta hai. Print `sms` hai, phir `mail`. `drop` order nahi chunta. Loop list ke order mein chalta hai, aur list us order mein bharti hai jisme `join` hua. Yahi wajah hai doosre program ki. Agar source words ko andar se fixed kare, to join ka order print nahi badal sakta.

Call ordinary method call hai. `if` ki chain `drop` ke andar bhi likhi ja sakti hai. Is call ko us chain se tez mat kaho. Sasta bhi mat kaho. Wajah yeh hai ki naya box `drop` ko nahi kholta. Do chhote objects aur ek chhoti list swap ki tarah ek keemat hai. Keemat inaam nahi hai.

### Exception baad ke boxes ko rok sakti hai

Loop ordinary Java hai. Agar pehla box `onDrop` mein exception phenke, to loop wahin se bahar aa jaata hai aur baad ka box us drop ko sunta nahi. Source apne aap agla box nahi pakadta, jab tak aap catch na likho. Is page ke boxes exception nahi phenkte, isliye dono lines aati hain. Yeh pitfall tab dikhta hai jab ek box ka kaam doosre ka khabar rok de.

Khali list pe `drop` kuch print nahi karta. Koi box join nahi hua, isliye loop zero baar chalta hai. Yeh bug tab hai jab aap `join` bhool jao aur phir maan lo ki source ko pata hona chahiye tha. Source ko pata nahi hota. List hi pata hai.

| | Subscriber list | `drop` ke andar seedhi calls |
| --- | --- | --- |
| Kya hai | Source un boxes ko call karta hai jo join kar chuke | `drop` `mail` aur `sms` ko naam se call karta hai |
| Syntax | `join`, phir `drop`, phir `onDrop` | `drop` ke andar do method calls |
| Kab use karo | Naya box aaye aur `drop` na khule | Boxes do hon aur kabhi na badlen |
| Speed ya memory | Do ordinary calls aur ek chhoti list. Chain se tez ya sasta nahi | Koi list nahi. Naya box method kholta hai |
| Common pitfall | `join` bhoolna, ya ek exception baad ke boxes ko rok de | Teesra box aate hi `drop` kholna |

Kaun sa chunoon? Boxes badalte hon to list chuno, kyunki `drop` unhe naam se nahi jaanta. Boxes do fixed hon to seedhi calls chuno, kyunki khali list ka koi kaam nahi.

## Example

Do boxes join karte hain. Output se pehle guess karo: pehli line `mail` hogi ya `sms`?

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

`MailBox` pehle join hota hai, isliye pehli line `mail` hai. `SmsBox` baad mein join hota hai, isliye doosri line `sms` hai. `drop` un words ko nahi jaanta. Har box `onDrop` mein apna word print karta hai. Loop list ke order mein chalta hai.

Doosra program sms pehle jodta hai. Output se pehle guess karo: pehli line ab kya hogi?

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

`SmsBox` pehle list mein hai, isliye pehli line `sms` hai. `MailBox` doosra hai, isliye doosri line `mail` hai. `drop` ki body pehle program jaisi hai. Order `join` ne badla. Source ne words andar se fix nahi kiye.

Khud try karo. Sirf `MailBox` join ho to `drop` kya print karta hai, aur khali list pe kya hota hai?

:::answer
Sirf `MailBox` ho to print `mail` hai. `SmsBox` list mein nahi hai, isliye `sms` nahi aata. Khali list pe loop zero baar chalta hai aur kuch print nahi hota. Source andaza nahi lagata. `join` hi box ko drop tak pahunchata hai.
:::

## Common mistakes

- `drop` ke andar `mail` aur `sms` ko naam se call karna, phir teesra box usi method ko kholta hai.
- `join` bhoolna aur sochna ki source ko box ka naam pehle se pata hai.
- Is call ko `if` chain se tez ya sasta kehna. Wajah naya box hai, speed nahi.
- Ek box ki exception ko chhod dena, taaki baad ka box us drop ko sun hi na paye.
- Print ka order source ke andar dhoondhna. Order `join` ka hai.

## Summary

- **List.** Source subscribers ki list rakhta hai, aur `drop` un pe `onDrop` call karta hai.
- **Do words.** Pehla program `mail` phir `sms` print karta hai, kyunki mail box pehle join hua.
- **Order.** Doosra program `sms` phir `mail` print karta hai, aur `drop` ki body nahi badli.
- **Naam nahi.** `mail` aur `sms` `drop` ke andar likhe nahi hain. Box apna word print karta hai.
- **Speed nahi.** Do ordinary calls aur ek chhoti list hain. Wajah yeh hai ki naya box `drop` nahi kholta.

Agla chapter Java 11 hai, jahan blank string aur empty string ek sawal nahi hain.

## Practice

1. `DropNews` ki do lines kya hain, aur `drop` un words ko kahan se nahi jaanta?

:::answer
Lines `mail` aur `sms` hain. `MailBox` pehle join hota hai aur `SmsBox` baad mein. `drop` sirf list pe `onDrop` call karta hai. Words boxes ke andar hain. Naya box nayi class aur ek `join` maangta hai, `drop` ki nayi line nahi.
:::

2. `SmsFirst` pehli line `sms` kyun hai, aur ek exception baad ke box ko kaise rok sakti hai?

:::answer
`SmsBox` pehle `join` hota hai, isliye loop pehle uska `onDrop` chalata hai. `drop` order khud nahi likhta. Agar pehla box exception phenke, to ordinary loop wahin ruk jaata hai aur doosra box us drop ko nahi sunta. Is page ke boxes exception nahi phenkte, isliye dono lines aati hain.
:::

## Interview Q&A

:::qa
Observer mein source box ka word kyun nahi jaanta?
---
Source ke paas Subscriber hai, aur Subscriber onDrop deta hai. MailBox mail print karta hai aur SmsBox sms print karta hai. Woh words drop ke andar nahi hain. Naya box nayi class hai aur ek join hai. drop ki body nahi badalti. Agar drop naam se call kare, to har naya box us method ko kholta hai.
:::

:::qa
Print ka order kaun chunta hai?
---
join ka order print ka order hai. DropNews pehle mail box jodta hai, isliye pehli line mail hai aur doosri sms. SmsFirst ulta jodta hai, isliye pehli line sms hai. drop list pe loop chalata hai. Woh words ko andar se fix nahi karta. Khali list pe loop zero baar chalta hai aur kuch print nahi hota.
:::

:::qa
Yeh call if chain se tez ya sasti kyun nahi hai?
---
onDrop ordinary method call hai. Do boxes ka matlab do calls aur ek chhoti list hai. drop ke andar seedhi calls bhi chhoti ho sakti hain. Aap list isliye rakhte ho kyunki naya box drop ko nahi kholta. Speed is faisle ki wajah nahi hai. Extra list keemat hai, inaam nahi.
:::

:::qa
Ek box ki exception baaki boxes ko kya karti hai?
---
Loop ordinary Java hai. Pehla onDrop exception phenke to loop usi jagah se bahar aa jaata hai, jab tak aap catch na likho. Baad ka box us drop ko nahi sunta. Is page ke MailBox aur SmsBox exception nahi phenkte, isliye dono lines print hoti hain. Production mein ek box ke fail ko agle box se alag rakhna padta hai.
:::
