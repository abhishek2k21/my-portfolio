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

100 se shuru karo, 40 jodo, aur ek negative amount add karne ki koshish karo jo ignore hona chahiye. Final balance guess karo.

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

Constructor `100` store karta hai, `add(40)` check pass karke balance `140` kar deta hai, aur `add(-10)` field badalne se pehle hi return ho jata hai, jisse `balance` `140` hi rehta hai. Kyunki `balance` `private` hai, `main` use seedhe access nahi kar sakta—`card.balance = -10` likhne par code compile hi nahi hoga. Asli suraksha comment likhne se nahi, balki method ke andar rule lagane se aati hai.

Agle example mein marks `0` aur `100` ke beech rehne chahiye. Boolean results aur final line guess karo.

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

`86` valid range ke andar hai, isliye `setMarks(86)` use store karke `true` return karta hai, jabki `140` range se bahar hone par `false` return hota hai aur `marks` `86` hi rehte hain. Parameter ka naam `incoming` rakha gaya hai taaki woh `marks` field ko shadow na kare. Agar yeh `if` check na hota, toh `marks = incoming` wala setter `private` field hone ke baad bhi `140` store kar deta.

Teesre example mein ek negative opening balance ko `0` par set kiya jata hai, aur phir ek valid top-up chalta hai.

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

Constructor `-50` ko `balance` mein rakhne se pehle hi `0` kar deta hai, isliye wallet mein kabhi negative amount nahi aata, aur phir `add(20)` use `20` bana deta hai. `balance` likhne wale dono darwaze—constructor aur `add`—ek hi rule check karte hain, aur `private` ensure karta hai ki bahar se koi seedha rasta na ho.

Khud try karo. `setMarks(86)` pehle hi `true` return kar chuka hai. Ab aap `setMarks(-1)` call karte ho aur phir `line()`. `setMarks(-1)` kya return karega, aur `line()` kya print karega?

:::answer
`setMarks(-1)` `false` return karega aur `line()` ab bhi `Meera 86` print karega. Kyunki `-1` `0` se kam hai, method assignment se pehle hi return ho jata hai aur `marks` `86` hi rehte hain—`private` `main` ko seedha `-1` likhne se rokta hai, aur `if` setter ke zariye galat value aane se rokta hai.
:::

## Common mistakes

- Fields ko `public` chhod kar callers se ummeed rakhna ki woh dhyan rakhenge.
- Field ko `private` karke aisa setter likhna jo bina kisi check ke har value (jaise `140`) assign kar de.
- Validation sirf `main` mein rakhna aur class ke andar nahi, taaki agla caller check skip kar sake.
- Getter se mutable object (jaise `StringBuilder`) return karna, jisse bahar ka code andar ki state badal sake; `int` aur `String` safe hote hain.
- `main` se seedhe `card.balance` likhna aur compile error dekh kar hairan hona—woh error `private` ka apna kaam karne ka saboot hai.
- Har student ke balance ke liye `static` field use karna; encapsulation har object ki apni state ko bachata hai, poore class ke ek slot ko nahi.

## Summary

- **Fields ko `private` rakho:** Doosri classes, `main` samet, unhe seedhe padh ya badal nahi saktin.
- **Methods ko darwaza banao:** `add` aur `setMarks` jaise methods hi state badalne ka ekmatra rasta hone chahiye.
- **Har write par rule lagao:** Negative top-up ignore karo aur `0`–`100` ke bahar ke marks reject karo taaki purani sahi value bani rahe.
- **Sirf `private` kaafi nahi:** Bina validation wala setter wahi purana bug khula chhod deta hai.
- **Safe getters:** `int` return karne par value ki copy milti hai, aur `String` immutable hone ki wajah se safe rehta hai.

Agla chapter Inheritance par hai, jahan child class `extends` ke zariye parent ke methods use karegi—aur wahan bhi child class parent ke `private` fields ko nahi dekh payegi.

## Practice

1. Ek `Wallet` `100` se shuru hota hai, phir `add(40)` aur `add(-10)` call hota hai. `getBalance()` kya print karega, aur balance `130` kyun nahi hota?

:::answer
Yeh `140` print karega. `add(40)` balance ko `100` se `140` kar deta hai, aur `add(-10)` kuch bhi jodne se pehle hi return ho jata hai. `130` tab hota jab koi `public` field ya bina check wala method `-10` ko seedhe apply hone deta.
:::

2. `setMarks(86)` ke `true` return karne ke baad aap `setMarks(140)` call karte ho. Uske baad `line()` kya print karega, aur agar setter mein koi range check na hota toh kya hota?

:::answer
`line()` `Meera 86` print karega kyunki `140` range check fail karta hai, `setMarks(140)` `false` return karta hai, aur `marks` `86` hi rehte hain. Agar `if` check na hota, toh setter `140` assign kar deta aur `marks` `private` hone ke baad bhi `line()` `Meera 140` print karta.
:::

## Interview Q&A

:::qa
Kya field ko `private` karna hi poori encapsulation hai?
---
Nahi. `private` sirf ek taala hai jo doosri classes ko seedha access karne se rokta hai; asli encapsulation us data ko padhne ya badalne wale methods ke andar validation rules lagane mein hai. Agar setter bina check ke `marks = incoming` kar de toh `140` bhi save ho jayega, jabki `setMarks` `0`–`100` ki range check karta hai aur galat input par `false` return karta hai.
:::

:::qa
`add(-10)` ke baad bhi balance `140` kyun rehta hai?
---
`add` mein `if (rupees < 0)` check `balance = balance + rupees;` se pehle hi return kar deta hai. Kyunki `add(40)` pehle hi `100` ko `140` bana chuka tha, balance bina kisi exception ke `140` rehta hai. Constructor bhi negative opening balance ko `0` par set karke yahi rule follow karta hai.
:::

:::qa
Agar `Wallet` usi `.java` file mein ho, toh kya `main` `card.balance` padh sakta hai?
---
Nahi. `private` ka matlab file nahi, balki declaring class hota hai. Kyunki `MessAccount` aur `Wallet` do alag classes hain, `MessAccount` seedhe `balance` ko access nahi kar sakta aur use `getBalance()` call karna padta hai.
:::

:::qa
`getBalance()` se `int` return karna safe kyun hai?
---
Java primitive values ko pass-by-value bhejta hai, isliye `getBalance()` `int` ki ek copy return karta hai. Caller us copy ko badal de toh bhi object ke `balance` field par koi asar nahi padta. `String` return karna bhi safe hai kyunki `String` immutable hota hai, jabki `StringBuilder` jaisa mutable object return karne se bahar ka code andar ki state badal sakta hai.
:::

:::qa
Range check kahan likhna chahiye?
---
Class ke andar—har us constructor aur setter/mutator method mein jo field ko update karta hai. Check sirf `main` mein rakhne se ek caller bachta hai, lekin `Subject` aur `Wallet` ke andar rakhne se har caller object ke rules follow karne ke liye majboor hota hai.
:::
