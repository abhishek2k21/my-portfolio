---
title: OOP Classes & Objects
slug: oop-classes-objects
section: java-core
description: Class as blueprint, objects, constructors, aur this.
tags: [class, object, constructor]
---

## Why it matters

Ab tak `static` methods ne kaam kiya, aur data `main` ke variables mein pada raha. Bank account aisa data nahi hai. Uske paas naam hai, balance hai, aur deposit jaisa kaam hai. Yeh teeno ek saath rehte hain. Class unka blueprint hai. Object us blueprint se bana hua ek asli account hai.

Is chapter mein teen sawal hain. Class aur object alag kyun hain, aur do `new` do alag balance kyun banate hain? Field state kyun hai aur method behaviour kyun hai? Constructor object ko shuru kaise karta hai, aur `this` current object ko kaise pakadta hai?

Do programs hain. `BankAccount` do logon ka paisa alag rakhta hai. `Book` title aur pages se ek label banata hai. Dono mein constructor hai aur `this` hai. Pehle blueprint samajh lo, phir code chalao. Output mein Riya ka balance Abhishek ke deposit se nahi badalna chahiye. Woh is chapter ka sabse zaroori check hai.

Backend mein har request kisi na kisi object pe aati hai. User, order, payment. Agar do objects galti se ek hi balance share kar lein, to ek customer ka paisa doosre ke account mein dikhega. Yeh bug `static` se bhi aata hai aur reference copy se bhi. Dono ko is chapter mein alag karke dekhenge.

## Definition

Class blueprint hai. Object ek bani hui instance hai. Fields object ka data rakhti hain. Methods object ka behaviour hain. Constructor tab chalta hai jab new object banata hai. this current object hai. Static nested class ko outer object nahi chahiye. Inner class ko chahiye, aur woh outer object ke fields padh sakti hai.

## Example

Brute force naam aur balance ko alag variables mein rakhta hai aur ummeed karta hai ki agla method sahi wale le. Better aur optimal shape object hai: data aur methods saath chalte hain. new plus constructor ek object banane ka optimal tarika hai. Static nested class optimal hai jab helper ko outer fields nahi chahiye. Inner class optimal hai jab use unhe padhna hai.

### 1. Class and object

Class ek form ka design hai. Usme likha hai kaun se fields honge aur kaun se methods honge. Object ek bhara hua form hai. Design ek baar likhte ho. Form jitne log hon utne banate ho.

#### 1.2 Many objects

`second = new BankAccount("Riya", 50)` doosra object banata hai. Ab do references hain aur do objects hain. `first.deposit(40)` sirf pehle object ka balance `100` se `140` karta hai. `second.balance` `50` rehta hai. Output yahi sabit karta hai. Do logon ka paisa do objects mein hai.

```text
BankAccount second = first;
```

> Yaad rakho: do accounts chahiye to do baar `new` karo. `second = first` ek hi object ko do naam de deta hai, aur balance share ho jaata hai.

`main` `static` hai, isliye uske paas apna `this` account nahi hai. Woh accounts banati hai aur unke upar methods call karti hai. `first.deposit(40)` padho: object `first`, method `deposit`, argument `40`. Dot batati hai kis object pe kaam hai.

### 2. Fields and methods

Object do cheezein lekar chalta hai. Jo woh yaad rakhta hai, woh state hai. Jo woh kar sakta hai, woh behaviour hai. Dono class mein likhe hote hain. Values object mein hoti hain.

#### 2.1 State

`owner` aur `balance` fields hain. Yeh object ki state hai. Abhishek ke object mein owner `"Abhishek"` hai aur balance pehle `100`, deposit ke baad `140`. Riya ke object mein owner `"Riya"` hai aur balance `50`. Same field names, alag values. Naam class se aata hai. Value object se aati hai.

Do objects ki state tab mix hoti hai jab field `static` ho, ya jab dono variables ek hi reference hon. Dono cases upar aa chuke hain. State ko per object rakhna is program ka maksad hai.

### 3. Constructors and this

Object ko adhoora nahi chhodna. Constructor woh method jaisa block hai jo `new` ke waqt chalta hai aur fields ko shuru ki value deta hai. `this` us object ko kehta hai jo abhi ban raha hai, ya jispe method chal rahi hai.

#### 3.2 this means the current object

```java BankAccount.java run
public class BankAccount {
    String owner;
    int balance;

    BankAccount(String owner, int balance) {
        // this.owner is the field, owner is the parameter
        this.owner = owner;
        this.balance = balance;
    }

    void deposit(int amount) {
        balance = balance + amount;
    }

    public static void main(String[] args) {
        BankAccount first = new BankAccount("Abhishek", 100);
        BankAccount second = new BankAccount("Riya", 50);
        first.deposit(40);
        System.out.println(first.owner);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
Abhishek
140
50
```

`Abhishek` pehle object ka owner hai. `140` usi ka balance hai, `100 + 40`. `50` doosre object ka balance hai. Deposit ne use nahi chhua. Agar teesri line `140` aaye, to dono variables ek hi object dekh rahe hain, ya balance `static` hai. Is file mein dono mein se kuch nahi hai.

```java Book.java run
public class Book {
    String title;
    int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    String label() {
        return title + " (" + pages + ")";
    }

    public static void main(String[] args) {
        // label joins the title and the page count
        Book book = new Book("Clean Code", 400);
        System.out.println(book.label());
    }
}
```

**Expected output**

```output
Clean Code (400)
```

`label` ne title ya pages nahi badle. Usne ek naya `String` diya. Print usi string ka hai. Parentheses output mein hain kyunki woh return value ka hissa hain, method call ke parentheses nahi.

### Nested classes

A static nested class does not need an outer object. An inner class does, and it can read the outer fields.

```java NestedDemo.java run
public class NestedDemo {
    int value = 7;

    static class Box {
        int size = 3;
    }

    class Handle {
        int read() {
            return value;
        }
    }

    public static void main(String[] args) {
        // static nested needs no outer instance; the inner class does
        Box box = new Box();
        NestedDemo outer = new NestedDemo();
        Handle handle = outer.new Handle();
        System.out.println(box.size);
        System.out.println(handle.read());
    }
}
```

**Expected output**

```output
3
7
```


## Dry run

BankAccount Abhishek print karta hai, woh naam jo constructor ne object pe rakha. Book Clean Code (400) print karta hai: title aur page count jo constructor ne rakhe. NestedDemo 3 print karta hai, static nested Box ka size jise outer object nahi chahiye tha, phir 7, outer value jo inner Handle ne padhi. Handle isliye maujood hai kyunki main ne pehle ek outer NestedDemo banaya.

## Common mistakes

- Field ko constructor ke set karne se pehle use karna, aur default 0 ya null ko asli data samajhna.
- Bina outer instance ke NestedDemo.new Handle() likhna. Inner class ko outer object chahiye.
- Static main se non-static method bina object ke call karna.
- Yeh sochna ki new class ko copy karta hai. new blueprint se ek object banata hai.

## Summary

- **1. Class and object.** Usme likha hai kaun se fields honge aur kaun se methods honge.
- **3. Constructors and this.** Constructor woh method jaisa block hai jo `new` ke waqt chalta hai aur fields ko shuru ki value deta hai.
- do accounts chahiye to do baar `new` karo. `second = first` ek hi object ko do naam de deta hai, aur balance share ho jaata hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
- **5. Edge.** `new` zero baar ho to koi account nahi, sirf class ka code. Ek hi `new` ek account banata hai. Do `new` do accounts banate hain, chahe owner ka naam same ho. Constructor arguments missing hon, jaise `new BankAccount()`, to yeh do-argument wala constructor compile pe rok deta hai. `null` owner pass kar sakte ho, tab object banta hai par naam missing rehta hai.

## Practice

1. Class object kyun nahi hai? `BankAccount` likhne ke baad account kab banta hai?

:::answer
**Jawab:** Class object nahi hai. `BankAccount` sirf plan hai ki owner aur balance honge. Account tab banta hai jab `new BankAccount("Abhishek", 100)` chalta hai. 1. Class blueprint hai. Blueprint ka matlab hai drawing: fields kaun se hain aur methods kya karenge. Drawing ke paas paisa nahi hota.

```java ClsNewAnswer.java run
public class ClsNewAnswer {
    static class BankAccount {
        String owner;
        int balance;

        BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }
    }

    public static void main(String[] args) {
        // the class is only the plan; new is what builds the account
        BankAccount first = new BankAccount("Abhishek", 100);
        System.out.println(first.owner);
        System.out.println(first.balance);
    }
}
```

**Expected output**

```output
Abhishek
100
```
:::

2. `first` variable object khud hai ya reference? `new` kya return karta hai?

:::answer
**Jawab:** `first` object khud nahi hai. Woh reference hai, yaani object tak pahunchne wala pata. `new` wahi pata return karta hai. 1. `new BankAccount("Abhishek", 100)` object ko heap pe rakhta hai. Heap ka matlab hai woh memory jahan objects rehte hain. 2.

```java ClsRefAnswer.java run
public class ClsRefAnswer {
    static class BankAccount {
        String owner;
        int balance;

        BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }
    }

    public static void main(String[] args) {
        // first stores the reference that new returns, not the object bytes themselves
        BankAccount first = new BankAccount("Abhishek", 100);
        System.out.println(first.owner);
        System.out.println(first.balance);
    }
}
```

**Expected output**

```output
Abhishek
100
```
:::

3. `BankAccount second = first` ke baad deposit dono naam pe kyun dikhta hai?

:::answer
**Jawab:** `BankAccount second = first` ke baad deposit dono naam pe dikhta hai kyunki doosra `new` hua hi nahi. Dono variables ek hi object ka reference rakhte hain. 1. `first` balance `100` wala object banata hai. `second = first` constructor nahi chalata.

```java ClsAliasAnswer.java run
public class ClsAliasAnswer {
    static class BankAccount {
        int balance;

        BankAccount(int balance) {
            this.balance = balance;
        }

        void deposit(int amount) {
            balance = balance + amount;
        }
    }

    public static void main(String[] args) {
        // second copies the reference, so both names reach one balance
        BankAccount first = new BankAccount(100);
        BankAccount second = first;
        first.deposit(40);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
140
140
```
:::

## Interview Q&A

:::qa
Class aur object mein farak kya hai?
---
Class blueprint hai. Woh fields aur methods ka design likhti hai. `BankAccount` batati hai ki owner hoga, balance hoga, aur deposit hoga. Class khud kisi ek insaan ka paisa nahi hai. Object `new` se banta hai. Uske paas apni values hoti hain. `first` us object ka reference hai. Reference variable mein rehta hai.
:::

:::qa
Do objects ka balance alag kaise rehta hai?
---
Har `new` naya object banata hai, apne fields ke saath. `first` Abhishek ka account hai, shuru ka balance `100`. `second` Riya ka account hai, balance `50`. `first.deposit(40)` us object pe chalti hai jo `first` point karta hai. Riya ka field us call mein aata hi nahi. Output `140` aur `50` yahi dikhata hai.
:::

:::qa
static field balance ko share kyun kar deta hai?
---
`static` field class ka hota hai, object ka nahi. Ek box hota hai, chahe aap sau baar `new` karo. `first.deposit` us box ko badlega. `second.balance` wahi box padhega. Dono customers ka paisa ek number ban jayega. Bank account ke liye yeh bug hai. Instance field har object ke andar alag box hai.
:::

:::qa
Constructor ordinary method se kaise alag hai?
---
Constructor ka naam class jaisa hota hai aur return type nahi hota. `new` usi ko bulata hai. Woh naya object return nahi karta. `new` expression reference deta hai, constructor fields set karta hai. `void` laga doge to woh ordinary method ban jayega aur `new` use nahi bulayega. Fields `null` aur `0` reh sakte hain.
:::

:::qa
this.owner = owner kyun likhna padta hai?
---
Parameter aur field ka naam same hai to parameter jeet jaata hai. Andar `owner` likhoge to argument milega, field nahi. `owner = owner` parameter ko usi ki value de deta hai. Field `null` reh jaati hai. `this.owner` current object ka field hai. Right side ka `owner` parameter hai. Assignment un dono ke beech hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
2. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
3. [Constructors](https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html)
4. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html)
5. [Using this](https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html)
6. [Object-oriented programming](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
