---
title: OOP Classes & Objects
slug: oop-classes-objects
section: java-core
description: Class as blueprint, objects, constructors, aur this.
tags: [class, object, constructor]
---

## Introduction

Ab tak `static` methods ne kaam kiya, aur data `main` ke variables mein pada raha. Bank account aisa data nahi hai. Uske paas naam hai, balance hai, aur deposit jaisa kaam hai. Yeh teeno ek saath rehte hain. Class unka blueprint hai. Object us blueprint se bana hua ek asli account hai.

Is chapter mein teen sawal hain. Class aur object alag kyun hain, aur do `new` do alag balance kyun banate hain? Field state kyun hai aur method behaviour kyun hai? Constructor object ko shuru kaise karta hai, aur `this` current object ko kaise pakadta hai?

Do programs hain. `BankAccount` do logon ka paisa alag rakhta hai. `Book` title aur pages se ek label banata hai. Dono mein constructor hai aur `this` hai. Pehle blueprint samajh lo, phir code chalao. Output mein Riya ka balance Abhishek ke deposit se nahi badalna chahiye. Woh is chapter ka sabse zaroori check hai.

Backend mein har request kisi na kisi object pe aati hai. User, order, payment. Agar do objects galti se ek hi balance share kar lein, to ek customer ka paisa doosre ke account mein dikhega. Yeh bug `static` se bhi aata hai aur reference copy se bhi. Dono ko is chapter mein alag karke dekhenge.

## 1. Class and object

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: wallet class ek blueprint ho hai, aur har user ka new alag wallet object.
en: Swiggy treats a wallet class as a blueprint and build a separate wallet object for each user. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Blueprint aur do wallets
subtitle: Jaise Swiggy har user ka naya wallet banaye
nodes: Wallet class | First new | Second new
captions: blueprint | balance 100 | balance 50
pill: ok | balances apart
step: 1. Pehla new | Abhishek ka wallet 100 se shuru hota hai | focus: 0
step: 2. Doosra new | Riya ka wallet 50 pe alag rehta hai | focus: 1
step: 3. Second new | "Blueprint aur do wallets" mein Second new aakhri stop hai, First new ke baad. Neeche likha "balance 50" batata hai ki is stop pe kya dekhna hai: Second new ka matlab yahan balance 50 hai. | focus: 2
:::

Class ek form ka design hai. Usme likha hai kaun se fields honge aur kaun se methods honge. Object ek bhara hua form hai. Design ek baar likhte ho. Form jitne log hon utne banate ho.

### 1.1 Blueprint

:::steps
title: Blueprint
subtitle: Jaise Blueprint ko chhote example se trace karo
nodes: BankAccount | String owner | int balance | deposit
captions: shuru | check | result | edge
pill: ok | trace
step: 1. BankAccount | class batati hai ki har account ke paas hoga aur hoga. | focus: 0
step: 2. String owner | Woh yeh bhi batati hai ki balance mein amount jod dega. | focus: 1
step: 3. int balance | Class khud kisi ek insaan ka paisa nahi hai. | focus: 2
step: 4. deposit | Jab tak nahi hota, koi owner aur koi balance exist nahi karta. | focus: 3
:::

`BankAccount` class batati hai ki har account ke paas `String owner` hoga aur `int balance` hoga. Woh yeh bhi batati hai ki `deposit` balance mein amount jod dega. Class khud kisi ek insaan ka paisa nahi hai. Jab tak `new` nahi hota, koi owner aur koi balance exist nahi karta. `main` ke paas design hai, account nahi.

`new BankAccount("Abhishek", 100)` teen kaam karta hai. Heap pe naya object banta hai. Constructor us object ki fields set karta hai. Expression us object ka reference return karta hai. `first` woh reference pakad ke rakhta hai. `first` object nahi hai. `first` object tak pahunchne ka naam hai. Pichhle chapter wala reference yahi hai, ab apni class ke saath.

Ek class ki method body ek hi hoti hai. Har object ke liye `deposit` ka code copy nahi hota. Jo copy hota hai woh data hai: owner aur balance. `first.deposit(40)` chalta hai to wahi shared body chalti hai, lekin `balance` us object ka hota hai jiske upar call hui. Data alag hai. Instructions shared hain. Yahi OOP ki kamai hai. Hazaar accounts ke liye hazaar baar method mat likho.

### 1.2 Many objects

`second = new BankAccount("Riya", 50)` doosra object banata hai. Ab do references hain aur do objects hain. `first.deposit(40)` sirf pehle object ka balance `100` se `140` karta hai. `second.balance` `50` rehta hai. Output yahi sabit karta hai. Do logon ka paisa do objects mein hai.

Share tab ho jaata hai jab aap doosra `new` bhool jaate ho. `BankAccount second = first;` constructor nahi chalaata. Yeh `first` wale reference ki copy hai. Dono naam ek hi object ko point karte hain. Phir `first.deposit(40)` usi ek balance ko `140` karega, aur `second.balance` bhi `140` dikhega. Riya ka alag account bana hi nahi. Yeh accident reference copy se aata hai. Pass by value wala rule yahin dikhta hai: copy address ki hai, object ki nahi.

```text
BankAccount second = first;
```

Doosra accident `static` field hai. `static int balance` class pe ek hi box hota hai, har object pe nahi. Phir `first.deposit` us shared box ko badlega aur `second` wahi box padhega. Bank ke liye yeh galat hai. Is program mein `balance` ke aage `static` nahi hai, isliye yeh instance field hai. Har `new` ko apna balance milta hai. `owner` bhi instance field hai. Abhishek aur Riya alag `String` references rakhte hain.

> Yaad rakho: do accounts chahiye to do baar `new` karo. `second = first` ek hi object ko do naam de deta hai, aur balance share ho jaata hai.

`main` `static` hai, isliye uske paas apna `this` account nahi hai. Woh accounts banati hai aur unke upar methods call karti hai. `first.deposit(40)` padho: object `first`, method `deposit`, argument `40`. Dot batati hai kis object pe kaam hai.

## 2. Fields and methods

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: wallet owner aur balance state rakhe, aur deposit usi object ka balance badle.
en: Netflix keeps owner and balance as state, and let deposit change only that wallet. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: State aur behaviour
subtitle: Jaise Netflix wallet ki state aur deposit alag rakhe
nodes: Fields | deposit | Updated balance
captions: owner, balance | behaviour | one wallet
pill: ok | state changed
step: 1. State | Naam aur balance usi wallet ke andar rehte hain | focus: 0
step: 2. Behaviour | deposit usi wallet ka balance badalta hai | focus: 1
step: 3. Updated balance | "State aur behaviour" mein Updated balance aakhri stop hai, deposit ke baad. Neeche likha "one wallet" batata hai ki is stop pe kya dekhna hai: Updated balance ka matlab yahan one wallet hai. | focus: 2
:::

Object do cheezein lekar chalta hai. Jo woh yaad rakhta hai, woh state hai. Jo woh kar sakta hai, woh behaviour hai. Dono class mein likhe hote hain. Values object mein hoti hain.

### 2.1 State

:::steps
title: State
subtitle: Jaise State ko chhote example se trace karo
nodes: owner | balance | "Abhishek" | 100
captions: shuru | check | result | edge
pill: ok | trace
step: 1. owner | Abhishek ke object mein owner "Abhishek" hai aur balance pehle 100, deposit ke baad 140. | focus: 0
step: 2. balance | Riya ke object mein owner "Riya" hai aur balance 50. | focus: 1
step: 3. "Abhishek" | Same field names, alag values. | focus: 2
step: 4. 100 | Value object se aati hai. | focus: 3
:::

`owner` aur `balance` fields hain. Yeh object ki state hai. Abhishek ke object mein owner `"Abhishek"` hai aur balance pehle `100`, deposit ke baad `140`. Riya ke object mein owner `"Riya"` hai aur balance `50`. Same field names, alag values. Naam class se aata hai. Value object se aati hai.

Field ka default tab dikhta hai jab constructor use set na kare. `String` field `null` hoti hai. `int` field `0` hota hai. `null` owner pe `length()` crash karega. Isliye constructor mein dono fields ko argument se bharna better hai. Khali `new` pe bharosa mat karo jab aapne khud koi value di hi nahi.

Is chapter ki fields package-visible hain. Unke aage `private` nahi likha. Isliye `main` seedha `first.owner` aur `first.balance` padh sakti hai. Baad ke chapter mein fields ko `private` karke methods ke peeche chhupayenge, taaki koi bhi balance ko seedha minus na kar de. Abhi seedha padhna seekh rahe ho. Chhupana uske baad aayega. Rule phir bhi yaad rakho: state field mein hai, random local variable mein nahi, agar woh state object ke saath jeeni hai.

Do objects ki state tab mix hoti hai jab field `static` ho, ya jab dono variables ek hi reference hon. Dono cases upar aa chuke hain. State ko per object rakhna is program ka maksad hai.

### 2.2 Behaviour

`deposit` behaviour hai. Woh state badalta hai. `balance = balance + amount` us object ka balance badalta hai jiske upar method call hui. `first.deposit(40)` mein woh object `first` wala hai. Method `void` hai. Woh naya balance return nahi karta. Caller baad mein field padh leta hai. Yeh ek style hai. Doosra style yeh hota ki method naya balance return kare. Dono theek hain jab aap consistent raho. Yeh file field update karti hai aur `main` print karti hai.

`Book` ka `label` doosri tarah ka behaviour hai. Woh state nahi badalta. Woh title aur pages se naya `String` banata hai aur return karta hai. `"Clean Code"` plus `" ("` plus `400` plus `")"` milkar `"Clean Code (400)"` banta hai. `+` yahan `String` jodta hai, kyunki kam se kam ek taraf `String` hai. `pages` number se text ban jaata hai. Method print nahi karta. `main` return value print karti hai. Hisaab aur output alag rehte hain, jaise pichhle chapter mein the.

Behaviour ke andar field ka naam seedha likh sakte ho. `balance = balance + amount` ka `balance` current object ka field hai. Compiler use `this.balance` ki tarah padhta hai jab koi parameter us naam ko chhupa na raha ho. `deposit` ka parameter `amount` hai, `balance` nahi, isliye yahan `this` likhna zaroori nahi. Constructor mein zaroori hai, kyunki wahan naam takraate hain. Agle section mein wahi takraar hai.

## 3. Constructors and this

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: constructor naya wallet owner aur opening balance se bhare, this se field pakad kar.
en: IRCTC fills a new wallet from an owner and an opening balance, using this to mean the wallet being built. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Naya wallet bharo
subtitle: Jaise IRCTC this se wallet ki field bhare
nodes: new wallet | this.owner | this.balance
captions: constructor | field | field
pill: ok | wallet ready
step: 2. this.owner | Field parameter se alag hai, owner set hota hai | focus: 1
step: 2. Deposit pe this | Jo wallet dot ke left mein hai, wahi this hai | focus: 1
step: 1. new wallet | "Naya wallet bharo" mein new wallet pehla stop hai, this.owner se pehle. Neeche likha "constructor" batata hai ki is stop pe kya dekhna hai: new wallet ka matlab yahan constructor hai. | focus: 0
step: 3. this.balance | "Naya wallet bharo" mein this.balance aakhri stop hai, this.owner ke baad. Neeche likha "field" batata hai ki is stop pe kya dekhna hai: this.balance ka matlab yahan field hai. | focus: 2
:::

Object ko adhoora nahi chhodna. Constructor woh method jaisa block hai jo `new` ke waqt chalta hai aur fields ko shuru ki value deta hai. `this` us object ko kehta hai jo abhi ban raha hai, ya jispe method chal rahi hai.

### 3.1 Constructor

:::steps
title: Constructor
subtitle: Jaise Constructor ko chhote example se trace karo
nodes: BankAccount(String owner, in | void BankAccount(...) | void | new
captions: shuru | check | result | edge
pill: ok | trace
step: 1. BankAccount(String owner, in | Constructor ka naam class ke naam jaisa hota hai. | focus: 0
step: 2. void BankAccount(...) | Uske aage return type nahi hota. | focus: 1
step: 3. void | lagte hi woh ordinary method ban jaata hai. | focus: 2
step: 4. new | Fields default pe reh jayengi: owner null, balance 0. | focus: 3
:::

Constructor ka naam class ke naam jaisa hota hai. Uske aage return type nahi hota. `BankAccount(String owner, int balance)` constructor hai. `void BankAccount(...)` constructor nahi hai. `void` lagte hi woh ordinary method ban jaata hai. `new` use nahi bulayega. Fields default pe reh jayengi: owner `null`, balance `0`. Program chal bhi sakta hai, aur pehli line `null` print karega. Yeh shant bug hai. Return type ki jagah khali chhodna yaad rakho.

Constructor tab chalta hai jab `new` hota hai, usse pehle nahi. Arguments wahi hain jo `new` ke parentheses mein hain. `"Abhishek"` aur `100` pehle object ko milte hain. `"Riya"` aur `50` doosre ko. Ek constructor, do calls, do alag shuruaat. Overload yahan bhi ho sakta hai: ek constructor sirf owner le, doosra owner aur balance le. Is file mein ek hi constructor hai, taaki `this` saaf dikhe.

Agar aap koi constructor nahi likhte, to Java ek khali constructor de deti hai jiske koi parameter nahi. Jaise hi aap ek constructor likh dete ho, woh khali wala nahi milta. `new BankAccount()` tab compile nahi hoga jab aapka constructor do arguments maangta hai. Yeh acchi rok hai. Account bina owner ke nahi banega.

### 3.2 this means the current object

:::steps
title: this means the current object
subtitle: Jaise this means the current object ko chhote example se trace karo
nodes: owner | owner = owner | null | this.owner
captions: shuru | check | result | edge
pill: ok | trace
step: 1. owner | Constructor ke andar do cheezein ho sakta tha. | focus: 0
step: 2. owner = owner | Parameter jeet jaata hai. | focus: 1
step: 3. null | Sirf likhoge to parameter milega, field nahi. | focus: 2
step: 4. this.owner | parameter ko usi ki value de deta hai. | focus: 3
:::

Constructor ke andar `owner` do cheezein ho sakta tha. Parameter bhi `owner` hai. Field bhi `owner` hai. Parameter jeet jaata hai. Sirf `owner` likhoge to parameter milega, field nahi. `owner = owner` parameter ko usi ki value de deta hai. Field `null` reh jaati hai. `this.owner` clearly field hai, kyunki `this` current object hai. Right side ka `owner` parameter hai. `this.owner = owner` field mein argument rakhta hai. Yahi line is constructor ka sabak hai.

`this.balance = balance` wahi kaam doosri field pe karta hai. Naam same rakhne ki yeh keemat hai. Naam same rakhte hain kyunki `owner` hi sahi word hai, parameter ke liye bhi aur field ke liye bhi. `this` unhe alag karta hai. Parameter ka naam `ownerName` rakhoge to `this` ke bina bhi chal jayega. `this.owner = ownerName` phir bhi padhne mein saaf hai. Dono style theek hain. Program wala style same naam aur `this` dikhata hai, kyunki yahi woh jagah hai jahan log `this` bhoolte hain.

Method call pe `this` woh object hai jo dot ke left mein hai. `first.deposit(40)` ke dauran `this` aur `first` ek hi object hain. `second.deposit(10)` hota to `this` Riya ka object hota, aur sirf uska balance badalta. Body ek hai. `this` har call pe badalta hai. Isliye shared method alag-alag state ko chhoo sakti hai, bina mix kiye.

`Book` mein bhi `this.title` aur `this.pages` hain. `label` ke andar `title` seedha chal jaata hai, kyunki wahan us naam ka parameter nahi hai. `this.title` likho to bhi wahi field hai. Dono programs neeche hain. Pehle account, kyunki do objects ka balance iska main test hai. Phir book, kyunki return karta hua method state ko chhede bina kaam karta hai.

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

## Summary

- **1. Class and object.** Usme likha hai kaun se fields honge aur kaun se methods honge.
- **2. Fields and methods.**
- **3. Constructors and this.** Constructor woh method jaisa block hai jo `new` ke waqt chalta hai aur fields ko shuru ki value deta hai.
- do accounts chahiye to do baar `new` karo. `second = first` ek hi object ko do naam de deta hai, aur balance share ho jaata hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Class object kyun nahi hai? `BankAccount` likhne ke baad account kab banta hai?

:::answer
**Jawab:** Class object nahi hai. `BankAccount` sirf plan hai ki owner aur balance honge. Account tab banta hai jab `new BankAccount("Abhishek", 100)` chalta hai.

1. Class blueprint hai. Blueprint ka matlab hai drawing: fields kaun se hain aur methods kya karenge. Drawing ke paas paisa nahi hota.
2. `new` teen kaam karta hai. Heap pe object banta hai. Constructor fields set karta hai. Expression us object ka reference return karta hai.
3. Is call pe owner `"Abhishek"` aur balance `100` set hote hain. Usse pehle koi Abhishek account exist nahi karta.
4. `first` woh reference pakadta hai. Class file disk pe pehle se thi. Object run time pe bana.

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

**Edges:** `new` zero baar ho to koi account nahi, sirf class ka code. Ek hi `new` ek account banata hai. Do `new` do accounts banate hain, chahe owner ka naam same ho. Constructor arguments missing hon, jaise `new BankAccount()`, to yeh do-argument wala constructor compile pe rok deta hai. `null` owner pass kar sakte ho, tab object banta hai par naam missing rehta hai.
:::

2. `first` variable object khud hai ya reference? `new` kya return karta hai?

:::answer
**Jawab:** `first` object khud nahi hai. Woh reference hai, yaani object tak pahunchne wala pata. `new` wahi pata return karta hai.

1. `new BankAccount("Abhishek", 100)` object ko heap pe rakhta hai. Heap ka matlab hai woh memory jahan objects rehte hain.
2. Expression ka result object ke bytes nahi hain. Result ek reference hai. `first` us reference ko apne box mein rakhta hai.
3. `first.owner` us pata se object tak jaata hai aur `"Abhishek"` padhta hai. `first.balance` `100` padhta hai.
4. Box chhota hai. Object alag jagah pada hai. Dono ko ek mat samajhna.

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

**Edges:** `first` ko `null` kar doge to variable zinda rehta hai aur object tak rasta tut jaata hai. `first.owner` tab crash karega. Ek object, ek reference, yahi normal case hai. Do variables same reference pakad sakte hain, object phir bhi ek rehta hai. Owner `""` ho to object hai, khali naam ke saath, `null` reference nahi.
:::

3. `BankAccount second = first` ke baad deposit dono naam pe kyun dikhta hai?

:::answer
**Jawab:** `BankAccount second = first` ke baad deposit dono naam pe dikhta hai kyunki doosra `new` hua hi nahi. Dono variables ek hi object ka reference rakhte hain.

1. `first` balance `100` wala object banata hai. `second = first` constructor nahi chalata. Yeh sirf pata copy karta hai.
2. `first.deposit(40)` usi ek object pe `100 + 40` karta hai. Balance `140` ho jaata hai.
3. `second.balance` alag box nahi padhta. Woh wahi object padhta hai, isliye `140` hi aata hai.
4. Riya ka alag account tab banta jab doosra `new` ho. Yahan nahi hua.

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

**Edges:** Deposit `0` ho to dono naam `100` dikhate hain, object phir bhi ek. Ek hi variable ho aur `second` na ho to deposit sirf usi ek naam pe dikhta hai. Do alag `new` hon to ek ka `40` doosre balance ko nahi chhuta. `first` `null` ho to `second = first` bhi null hai, aur `deposit` crash karta hai.
:::

4. `static int balance` do accounts ka paisa mix kyun kar deta hai?

:::answer
**Jawab:** `static int balance` do accounts ka paisa mix kar deta hai kyunki static field class pe ek hi box hota hai. Har object ki alag copy nahi banti.

1. Static ka matlab hai yeh value class ki hai, kisi ek object ki nahi.
2. Pehla `new BankAccount(100)` us shared box mein `100` likhta hai.
3. Doosra `new BankAccount(50)` naya box nahi kholta. Wohi box `50` se overwrite ho jaata hai. Abhishek ka `100` gayab.
4. `first.deposit(40)` usi box ko `50 + 40 = 90` kar deta hai. `first.balance` aur `second.balance` dono `90` padhte hain.

```java ClsStaticAnswer.java run
public class ClsStaticAnswer {
    static class BankAccount {
        static int balance;

        BankAccount(int opening) {
            balance = opening;
        }

        void deposit(int amount) {
            balance = balance + amount;
        }
    }

    public static void main(String[] args) {
        // one static box is shared, so Riya's 50 replaces Abhishek's 100
        BankAccount first = new BankAccount(100);
        BankAccount second = new BankAccount(50);
        first.deposit(40);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
90
90
```

**Edges:** Sirf ek `new BankAccount(100)` ho to deposit `40` ke baad balance `140` hai, mix karne ko doosra account hai hi nahi. Doosra `new` bina deposit ke bhi pehla opening balance mita deta hai. `balance` `0` se shuru ho aur dono deposit `100` aur `50` karein to dono naam `150` dikhate hain. `null` reference is static box ko nahi mitaata. Box class pe rehta hai.
:::

5. Constructor ke aage `void` lag jaaye to `new` use kyun nahi bulata?

:::answer
**Jawab:** Constructor ke aage `void` lagte hi woh ordinary method ban jaata hai. `new` use nahi bulata, isliye fields default pe reh jaati hain: owner `null`, balance `0`.

1. Asli constructor ka naam class jaisa hota hai aur uske aage koi return type nahi hota.
2. `void BankAccount(String owner, int balance)` return type `void` ki wajah se method hai. `new` methods ko constructor ki tarah nahi dhoondhta.
3. Class mein koi asli constructor nahi hai, to Java khali constructor de deti hai. `new BankAccount()` wahi chalata hai aur fields set nahi karta.
4. `String` field ka default `null` hai. `int` field ka default `0` hai. Print `null` aur `0` hai. Account bana, par jo arguments soche the woh lage hi nahi.

```java ClsCtorAnswer.java run
public class ClsCtorAnswer {
    static class BankAccount {
        String owner;
        int balance;

        void BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }
    }

    public static void main(String[] args) {
        // the void line is an ordinary method, so new skips it
        BankAccount first = new BankAccount();
        System.out.println(first.owner);
        System.out.println(first.balance);
    }
}
```

**Expected output**

```output
null
0
```

**Edges:** `void` method ko khud call karoge, `first.BankAccount("Abhishek", 100)`, tab fields set ho sakti hain. `new` yeh call khud nahi karta. Ek asli constructor aur ek `void` method same naam ke saath file mein ho sakte hain. `new` asli wale ko bulayega. Zero-argument `new` tab compile nahi hoga jab aapne parameter wala asli constructor likh diya ho aur khali wala na ho.
:::

6. `this.owner = owner` mein left side aur right side alag kyun hain?

:::answer
**Jawab:** `this.owner = owner` mein left side object ki field hai aur right side constructor ka parameter. Naam same hai, cheez alag hai.

1. Parameter `owner` woh String hai jo call ne bheji, yahan `"Abhishek"`.
2. Field `owner` object ke andar wala box hai. Bina `this` ke sirf `owner` likhoge to parameter jeet jaata hai, field nahi.
3. `this` current object hai. `this.owner` clearly field hai. Assignment field mein parameter ki value rakhti hai.
4. `owner = owner` likhoge to parameter ko usi ki value milti hai aur field `null` reh jaati hai. `this` wahi bhool rokta hai.

```java ClsThisAnswer.java run
public class ClsThisAnswer {
    static class BankAccount {
        String owner;

        BankAccount(String owner) {
            // left side is the field on this object; right side is the parameter
            this.owner = owner;
        }
    }

    public static void main(String[] args) {
        BankAccount first = new BankAccount("Abhishek");
        System.out.println(first.owner);
    }
}
```

**Expected output**

```output
Abhishek
```

**Edges:** Argument `null` ho to field bhi `null` ho jaati hai, assignment phir bhi field pe hoti hai. Argument `""` ho to field khali string pakadti hai, `null` nahi. Do objects banoge to har constructor call ka `this` alag object hai. Parameter ka naam `ownerName` rakhoge to `this` ke bina bhi field set ho sakti hai, kyunki naam takraate nahi.
:::

7. `first.deposit(40)` ke dauran `this` kaun sa object hai?

:::answer
**Jawab:** `first.deposit(40)` ke dauran `this` wahi object hai jise `first` point karta hai. Abhishek ka balance `100 + 40 = 140` hota hai. Riya ka `50` nahi badalta.

1. Dot ke left mein `first` hai. Method call pe `this` usi object ko kehta hai.
2. Body `this.balance = this.balance + amount` chalti hai. `amount` `40` hai. `100 + 40` se `140`.
3. `second` doosra object hai, opening `50`. Is call ka `this` usse point nahi karta, isliye `50` rehta hai.
4. Body ek hai, objects do hain. `this` har call pe badalta hai. `second.deposit(10)` hota to `this` Riya ka object hota.

```java ClsDepAnswer.java run
public class ClsDepAnswer {
    static class BankAccount {
        String owner;
        int balance;

        BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }

        void deposit(int amount) {
            // this is the object before the dot, so only that balance changes
            this.balance = this.balance + amount;
        }
    }

    public static void main(String[] args) {
        BankAccount first = new BankAccount("Abhishek", 100);
        BankAccount second = new BankAccount("Riya", 50);
        first.deposit(40);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
140
50
```

**Edges:** `deposit(0)` pe `this` phir bhi `first` wala object hai, balance `100` rehta hai. Sirf ek account ho to `this` wahi akela object hai. `first` `null` ho to dot tak pahunchte hi crash, `this` banta hi nahi. Do baar `first.deposit(40)` usi object ko `180` kar dega. Doosra object tab bhi `50` rahega.
:::

## Assignment

`Meter.java` likho. Class ka naam `Meter` rakho. Do fields rakho: `String owner` aur `int units`. Dono instance fields hon. `static` mat lagana.

Constructor owner aur units le. Andar `this.owner` aur `this.units` set karo, kyunki parameter ke naam fields jaisi rakho. Ek method `topUp` likho jo `int amount` le aur `units` mein jod de. Ek method `label` likho jo `owner + ": " + units` return kare. `label` units ko badle nahi.

`main` mein do objects banao. Pehla owner `Ankit`, units `10`. Doosra owner `Neha`, units `4`. Sirf pehle pe `topUp(3)` call karo. Pehle ka `label` print karo. Phir doosre ke `units` print karo. Doosra number `4` hi rehna chahiye.

Output is shape ka hona chahiye:

```text
Ankit: 13
4
```

Rules:

- Do baar `new` karo. Doosra meter `first = second` jaisi assignment se mat banana.
- `units` ko `static` mat banana. Woh accident is assignment ka fail test hai.
- Constructor pe return type mat likhna.
- `label` print na kare. `main` print kare.

Bonus: teesra variable `Meter alias = first` banao aur alias ka `label` print karo. Woh Ankit hi dikhega. Phir notebook mein likho ki alias naya meter kyun nahi hai.

## Q&A

:::qa
Class aur object mein farak kya hai?
---
Class blueprint hai. Woh fields aur methods ka design likhti hai. `BankAccount` batati hai ki owner hoga, balance hoga, aur deposit hoga. Class khud kisi ek insaan ka paisa nahi hai. Object `new` se banta hai. Uske paas apni values hoti hain.

`first` us object ka reference hai. Reference variable mein rehta hai. Object heap pe rehta hai. Ek class se jitne chahe objects bana sakte ho. Method ki body share hoti hai. Data har object ka apna hota hai, jab tak aap use `static` na bana do.
:::

:::qa
Do objects ka balance alag kaise rehta hai?
---
Har `new` naya object banata hai, apne fields ke saath. `first` Abhishek ka account hai, shuru ka balance `100`. `second` Riya ka account hai, balance `50`. `first.deposit(40)` us object pe chalti hai jo `first` point karta hai. Riya ka field us call mein aata hi nahi. Output `140` aur `50` yahi dikhata hai.

Share tab hota hai jab doosra `new` na ho. `second = first` doosra naam hai, doosra object nahi. Tab deposit ek hi balance ko badalta hai aur dono naam wahi number dikhate hain. Alag paisa chahiye to alag `new` chahiye.
:::

:::qa
static field balance ko share kyun kar deta hai?
---
`static` field class ka hota hai, object ka nahi. Ek box hota hai, chahe aap sau baar `new` karo. `first.deposit` us box ko badlega. `second.balance` wahi box padhega. Dono customers ka paisa ek number ban jayega. Bank account ke liye yeh bug hai.

Instance field har object ke andar alag box hai. Is program mein `owner` aur `balance` instance hain, kyunki unke aage `static` nahi hai. Shared chahiye tab `static` sochna, jaise koi counter jo saare accounts gine. Paisa `static` mein mat rakhna.
:::

:::qa
Constructor ordinary method se kaise alag hai?
---
Constructor ka naam class jaisa hota hai aur return type nahi hota. `new` usi ko bulata hai. Woh naya object return nahi karta. `new` expression reference deta hai, constructor fields set karta hai. `void` laga doge to woh ordinary method ban jayega aur `new` use nahi bulayega. Fields `null` aur `0` reh sakte hain.

Jaise hi aap ek constructor likhte ho, Java ka khali wala constructor hatt jaata hai. `new BankAccount()` tab compile nahi hoga jab aap do arguments maangte ho. Account bina shuru ki value ke nahi banna chahiye. Constructor wahi rok hai.
:::

:::qa
this.owner = owner kyun likhna padta hai?
---
Parameter aur field ka naam same hai to parameter jeet jaata hai. Andar `owner` likhoge to argument milega, field nahi. `owner = owner` parameter ko usi ki value de deta hai. Field `null` reh jaati hai. `this.owner` current object ka field hai. Right side ka `owner` parameter hai. Assignment un dono ke beech hai.

`this` har call pe woh object hai jispe method chal rahi hai. `first.deposit(40)` mein `this` Abhishek ka account hai. `second` pe call hoti to `this` Riya ka account hota. Body ek hai. Current object badalta hai. Isi se shared behaviour alag state ko chhoo leti hai.
:::

:::qa
label() state kyun nahi badalta?
---
`label` fields ko padhta hai aur naya `String` return karta hai. `title + " (" + pages + ")"` ek naya text hai. `title` aur `pages` usi object mein waisi hi rehte hain. Yeh behaviour sawal ka jawab hai, state ka badlav nahi. Print `main` karti hai, method nahi.

`deposit` ulta hai. Woh `void` hai aur `balance` ko badalta hai. Dono methods theek hain. Unka irada alag hai. Jab method ka naam `label` ho to usse field mat badalwao. Jab naam `deposit` ho to badlav expected hai. Naam aur kaam ek dusre se match karne chahiye.
:::
