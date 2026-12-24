---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields private rehte hain. Bahar unhe sirf un methods se badalta hai jo niyam rakhein.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

Agar kisi card ka balance `public` ho, toh koi bhi line seedhe `-10` likh kar wallet ko negative kar sakti hai aur kisi method ko ise rokne ka mauka hi nahi milega. Field ko `private` karne se seedha access band ho jata hai, aur `add` akela darwaza ban jata hai jo negative top-up ko ignore kar sakta hai. Interview mein sirf `private` keyword nahi, balki setter ke andar rakha gaya validation rule poochha jata hai. Asli job mein, exam marks hamesha 0 aur 100 ke beech rehne chahiye, chahe koi form `140` hi kyun na bhej de.

## Definition

Encapsulation ka matlab hai object ke data ko `private` fields ke andar chhupa kar rakhna aur bahar ke code ko sirf un methods ke zariye badlav karne dena jo likhne se pehle rules check karein. English mein ise encapsulation kehte hain.

Chhota sa example: agar wallet `100` se khulta hai aur aap `add(40)` ke baad `add(-10)` call karte ho, toh `-10` kuch nahi badalta aur `getBalance()` `140` return karta hai.

## How it works

### private taala hai, idea nahi

`private int balance` ko sirf `Wallet` class ke andar ka code hi padh aur likh sakta hai. Bhale hi `main` usi file mein ho, woh ek alag class hai, isliye `card.balance = -10` compile nahi hoga. Classes wale chapter mein humne fields khule chhode the taaki shuru mein objects ko samajhna aasan ho, aur ab hum woh darwaza band kar rahe hain.

Lekin field ko `private` karke aisa setter likhna jo har value bina soche assign kar de, sirf wahi purani galti karne ka lamba tarika hai. Asli encapsulation method ke andar ke rule mein hai: `add` turant return kar deta hai jab `rupees < 0` ho taaki balance na badle, aur constructor bhi negative opening balance ko `0` kar deta hai. `Subject` mein `setMarks` ek boolean (`false`) return karta hai aur purane marks ko wahi rehne deta hai jab number `0` se `100` ke bahar ho, taaki caller ko pata chale ki value reject hui hai. Jab caller ko flag ki zaroorat na ho toh `Wallet` ki tarah chup-chaap `return` kar dena bhi kaafi hai.

`getBalance()` `int` return karta hai, jismein caller ko number ki ek copy milti hai (Methods chapter wala pass-by-value rule), isliye call ke baad apna local `int` badalne se field par koi asar nahi padta. `int` aur `String` dono return karna safe hai kyunki `String` ke characters ko bhi caller edit nahi kar sakta; iske ulta, agar koi getter mutable builder object return kare, toh woh andar ka state bahar expose kar dega.

### Public kya rehta hai

Class khud, uska constructor (taaki `new Wallet(100)` chal sake), aur bahar use hone wale methods (`add`, `getBalance`, `setMarks`, `line`) bina `private` ke rehte hain. Aap chahein toh sirf class ke andar kaam aane wale helper methods ko `private` bana sakte hain, halanki is chapter mein uski zaroorat nahi hai.

Ek hi file ki doosri classes bhi bahar ki classes hi maani jati hain, isliye `MessAccount` seedhe `balance` nahi padh sakti aur use `getBalance()` call karna padta hai. Agle chapter (Inheritance) mein aap `extends` seekhoge, aur wahan bhi child class parent ka `private` field nahi dekh sakti—`protected` ke baare mein aap Packages aur Access chapter mein padhoge.

| | public field | private field aur method |
| --- | --- | --- |
| Kya hai | Koi bhi class slot likh sakti hai | Sirf class khud slot likhti hai, method ke zariye |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` false deta hai |
| Kab use karo | Lagbhag kabhi nahi, jab koi rule maujood ho | Balance, score, ya naam jise object ko bachana ho |
| Speed ya memory | Ek write | Ek call, aur check |
| Common pitfall | `140` store ho jata hai aur asli score jaisa dikhta hai | Aisa setter jo kuch bhi assign kar de, jisse private ka fayda khatam ho jaye |

Kaun sa chunna chahiye? Jab galat value ko andar aane se rokna ho, toh field ko `private` rakho aur method mein rule lagao. Field ko `private` karke setter mein bina check ke assign kar dena wahi purana chhed khula chhodna hai, bas zyada typing ke saath.

Static wale chapter ka counter class ka ek shared slot reh sakta hai, lekin kisi user ka balance nahi. Encapsulation `static` ki jagah nahi leta; woh bahar ke code ko ek object ke rules todne se rokta hai.

## Example

Sau, plus chaalees, aur ek negative jo nahi lagna chahiye. Balance guess karo.

```java MessAccount.java run
public class MessAccount {
    public static void main(String[] args) {
        // a negative add is ignored; the field is private
        Wallet card = new Wallet(100);
        card.add(40);
        card.add(-10);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
140
```

Constructor `100` rakhta hai. `add(40)` check paar karti hai. Field `140` ho jata hai. `add(-10)` likhai se pehle return karti hai. Field `140` rehta hai. `main` `balance` ka naam nahi leti. `card.balance = -10` compile nahi hota. Public field ka fix yeh method hai. Woh comment nahi jo kahe negative mat likhna.

Marks `0` aur `100` ke beech rehne chahiye. Boolean results aur line guess karo.

```java MarksCap.java run
public class MarksCap {
    public static void main(String[] args) {
        // 140 is rejected and the stored marks stay 86
        Subject paper = new Subject("Meera");
        System.out.println(paper.setMarks(86));
        System.out.println(paper.setMarks(140));
        System.out.println(paper.line());
    }
}

class Subject {
    private String name;
    private int marks;

    Subject(String name) {
        this.name = name;
    }

    boolean setMarks(int incoming) {
        if (incoming < 0 || incoming > 100) {
            return false;
        }
        marks = incoming;
        return true;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
true
false
Meera 86
```

`86` range ke andar hai. Method use store karti hai aur `true` return karti hai. `140` bahar hai. Method `false` return karti hai aur assign nahi karti. `line` ab bhi `86` dikhati hai. Parameter `incoming` hai taaki woh same naam ke field ko na chhupaye. Setter jo bina test `marks = incoming` kare, `140` store kar dega. `private` keyword aapko nahi bachayega.

Negative opening zero ban jati hai. Phir asli top-up chalta hai.

```java ClosedWallet.java run
public class ClosedWallet {
    public static void main(String[] args) {
        // a negative opening is stored as 0
        Wallet card = new Wallet(-50);
        System.out.println(card.getBalance());
        card.add(20);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
0
20
```

Constructor negative opening ko `0` kar deta hai field set hone se pehle. Object `-50` kabhi nahi rakhta. `add(20)` phir `20` store karti hai. Niyam un dono darwazon mein hai jo field likhte hain: constructor aur `add`. Teesra darwaza, public field, dono ko side se nikal jata. Teesra darwaza nahi hai.

Khud try karo. `setMarks(86)` pehle hi true de chuka hai. Aap `setMarks(-1)` call karte ho aur phir `line()`. `line` kya print karti hai? Call kya return karti hai?

:::answer
Call false return karti hai. line ab bhi Meera 86 print karti hai. Number 0 se neeche ya 100 se upar ho to method assignment se pehle return karti hai, isliye stored marks 86 rehte hain. private woh hai jo main ko field mein seedha -1 likhne se rokta hai. if woh hai jo method ko likhne se rokta hai.
:::

## Common mistakes

- Field public chhod kar callers se sambhalne ko kehna.
- Field `private` karke aisa setter likhna jo har value assign kare, `140` samet.
- Range check `main` mein rakhna aur class mein nahi, taaki agla caller check bhool jaaye.
- Getter se mutable object return karke use safe kehna. `int` ya `String` safe hai. Builder nahi.
- `main` se `card.balance` likhna aur hairan hona ki compile kyun nahi hota. Woh error taala kaam kar raha hai.
- Har student ke liye ek `static` balance. Ek object ki encapsulation poori class ka ek slot nahi hai.

## Summary

- **Field private hai.** Doosri classes, `main` samet, use padh ya likh nahi sakti.
- **Method darwaza hai.** `add` aur `setMarks` wahi jagah hain jahan likhai allowed hai.
- **Niyam.** Negative top-up chhoot jata hai. `0` se `100` ke bahar marks mana ho jate hain aur purani value rehti hai.
- **private kaafi nahi.** Setter jo kuch bhi assign kare, chhed khula rehta hai.
- **Return.** `getBalance` `int` ki copy deti hai. Caller us copy se field edit nahi kar sakta.

Agla chapter Inheritance hai. Child class parent ke methods `extends` se use karegi. `private` field us child ko bhi nahi dikhega.

## Practice

1. Wallet `100` se banta hai, phir `add(40)` aur `add(-10)`. `getBalance` kya print karta hai? Balance `130` kyun nahi?

:::answer
Yeh 140 print karta hai. 100 plus 40 140 hai, aur add(-10) likhai se pehle return karti hai, isliye negative lagta hi nahi. 130 hota 100 plus 40 minus 10, jo woh bug hai jo public field allow karta. Method fix hai. card.balance = -10 compile nahi hota.
:::

2. `setMarks(86)` ne true diya aur agla `setMarks(140)` hai. Uske baad `line()` kya print karti hai? Bina range test wala setter kya print karta?

:::answer
line Meera 86 print karti hai. 140 test fail karta hai, method false return karti hai, aur marks wahin rehte hain. Setter jo bina test incoming assign kare Meera 140 print karega. Field phir bhi private ho sakta tha. Jo if gayab tha, usi ne galat score andar aane diya.
:::

## Interview Q&A

:::qa
Kya private field hi poori encapsulation hai?
---
Nahi. private doosri classes ko field likhne se rokta hai, woh taala hai. Encapsulation woh niyam hai jisse un classes ko guzarna padta hai. Setter jo har int pe marks = incoming kare, 140 samet, taala rakhta hai aur niyam chhod deta hai. setMarks false return karti hai aur 86 chhod deti hai. Caller mana dekhta hai. Comment jo kahe 140 mat bhejna, niyam nahi hai.
:::

:::qa
add(-10) balance 140 pe kyun chhodti hai?
---
add turant return karti hai jab rupees negative ho, balance = balance + rupees se pehle. Pehle wala add(40) opening 100 pe 140 store kar chuka tha. Exception nahi aati. Constructor negative opening ke liye wahi idea use karta hai aur 0 store karta hai. Dono likhai us code se guzarti hain jo niyam jaanta hai. Public field main ko us code ko chhodne deta.
:::

:::qa
Kya main card.balance padh sakti hai agar Wallet usi file mein ho?
---
Nahi. private class hai, file nahi. MessAccount aur Wallet do classes hain, isliye MessAccount balance ka naam nahi le sakti. Woh getBalance call karti hai. Compile error hi keyword ka point hai. Same file ka matlab same class nahi. protected aur package access Packages aur access chapter ka topic hai. Is chapter ko sirf private chahiye.
:::

:::qa
getBalance se int return karna safe kyun hai?
---
Java int ki copy bhejti hai. Caller apna local badal sakta hai aur field jaisa tha waisa rehta hai. String doosri wajah se safe hai: caller uske characters edit nahi kar sakta. Getter jo StringBuilder de, mutable andar bahar de deta hai, aur append object badal dega. Yeh chapter int aur String return karta hai aur builder nahi deta.
:::

:::qa
Range check kahan rehna chahiye?
---
Us method mein jo field likhe, aur constructor mein agar constructor bhi likhe. Sirf main mein check ek caller ko bachata hai. setMarks ka agla caller 140 bhej sakta hai aur, bina if, object use store kar leta hai. MarksCap if ko Subject pe rakhta hai. ClosedWallet negative check ko Wallet pe rakhta hai. Object apne niyam ka zimmedar hai.
:::
