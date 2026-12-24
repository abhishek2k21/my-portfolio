---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction caller ko action dikhata hai aur tareeka chhupata hai. Encapsulation data chhupata hai. Dono alag sawal hain.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

Jab aap ATM par Withdraw dabate ho, toh aap sau ke note nahi ginte aur na hi yeh dekhte ho ki note kis tray se aaye. Agar screen yeh kaam aapse karwane lage, toh har bank ke alag buttons honge aur tray badalte hi saara caller code toot jayega. `withdraw(200)` call rakhne se ATM baad mein note ka size bhi badal sakta hai, aur bahar ka code bilkul nahi tutega. Interview mein aksar abstraction aur encapsulation ko saath poochha jata hai taaki aap dono ka saaf farak bata sakein. Asli job mein, payment call sirf "itna charge karo" kehti hai—UPI aur card ke andaruni steps caller ke method mein nahi rakhe jate.

## Definition

Abstraction ka matlab hai caller ko sirf yeh dikhana ki *kya* karna hai (action), aur us kaam ko karne ka andaruni *tareeka* (steps) type ke andar chhupa kar rakhna. Caller action ka naam leta hai, aur type apne steps khud sambhalti hai. English mein ise abstraction kehte hain.

Chhota sa example: `atm.withdraw(200)` `"cash 200"` return karta hai, aur caller ko kabhi yeh jaanne ki zaroorat nahi padti ki kitne note lage.

## How it works

### Action aur steps

Ek achhi class bahar sirf kuch saaf actions dikhati hai—jaise `withdraw`, `press`, ya `turn`—jahan har action ka ek naam, parameters, aur result hota hai. Method ki body ke andar woh notes gin sakti hai, tray chun sakti hai, ya wheels ghuma sakti hai, aur yeh body baad mein badal bhi sakti hai bina call ko tode. Agar `withdraw` caller ko note ki ginti return karne lage, toh har screen us detail par depend ho jayegi jiski user ko zaroorat hi nahi thi.

Isliye lamba `main` method jo seedhe fields mein haath daale, bahut jaldi toot jata hai. Abstraction yeh batata hai ki class ko kaun se methods bahar dikhane chahiye: woh jo action ka naam batayein (jaise `withdraw`), na ki andaruni steps (jaise `subtractNotes`). Action ko boundary par rakho aur andaruni steps ko private ya hidden rakho.

Abstraction ke liye kisi naye keyword ki zaroorat nahi hoti—ek aam class, ek `private` field, aur ek public action method pehle se hi abstraction hai. Neeche wale ATM mein `notes` chhupa hua hai aur caller ke paas sirf `withdraw` ka rasta hai.

### Encapsulation nahi

Interview mein encapsulation aur abstraction aksar ek hi sawal mein poochhe jate hain kyunki dono "chhupane" ki baat karte hain, lekin dono bilkul alag cheezein chhupate hain.

Encapsulation data chhupata hai aur us par niyam lagata hai: Encapsulation chapter ka wallet `balance` ko `private` rakhta hai taaki `main` `-10` na likh sake, aur `add` negative top-up ko mana kar deta hai. Iska sawal hai: *yeh field kaun likh sakta hai, aur kaun si values valid hain?*

Abstraction kaam karne ka tareeka chhupata hai. Iska sawal hai: *caller ko kaun sa action chahiye, aur kaun se steps use kabhi nahi dikhne chahiye?* Agar kisi ATM mein sirf `getNotes()` aur `setNotes()` hon, toh wahan encapsulation toh strong hai (field locked hai), lekin abstraction kamzor hai kyunki caller ko ab bhi cashier ka kaam karna pad raha hai. Wahin agar ATM mein `withdraw()` ho lekin `notes` public ho, toh action sahi hai par koi bhi line count ko bigaad sakti hai. Isliye dono zaroori hain: encapsulation field par taala hai, aur abstraction bahar dikhne wale action ka chunav hai.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| Kya hai | Data chhupao aur uska niyam bachao | Steps chhupao aur sirf action dikhao |
| Syntax | `private` field, aur check karne wala method | Aisa method jise caller bina steps jaane use kare, aksar general type par |
| Kab use karo | Balance, marks, ya id | Withdraw, charge, turn, slip print |
| Speed ya memory | Ek field jise bahar se nahi likha ja sakta | Caller extra detail par depend nahi karta |
| Common pitfall | Aisa setter jo har value maan le | `getNotes` aur `setNotes` ko hi poora ATM bana dena |

Kaun sa chunna chahiye? Dono alag-alag samasyaon ke liye hain: galat value ko andar aane se rokne ke liye encapsulation use karo, aur caller ko andaruni steps karne se rokne ke liye abstraction use karo.

### General type

Jab method ka parameter ek parent type hota hai, toh caller ko aur bhi kam detail jaanni padti hai. `use(Machine machine)` sirf `machine.press()` call karta hai aur `Atm` ya `Counter` ka naam bhi nahi leta. Pichhle chapter ka polymorphism child ki `press()` chalata hai, jabki `Atm` ki jagah `Machine` lene ka faisla abstraction hai. Isse baad mein koi nayi machine aane par bhi `use` ko badalna nahi padta, jabki class ke naam par `if` lagane se code toot jata.

Java mein iske liye do khaas tools bhi hain—`abstract` class (ek aisa parent jise aap seedhe construct nahi karte aur jiske kuch methods child ko likhne padte hain) aur `interface` (method ke naamon ka ek contract jise class poora karne ka vaada karti hai). In keywords ke baare mein aap aage ke chapters mein padhoge; yahan ek aam parent class is idea ko samajhne ke liye kaafi hai.

## Example

ATM mein 100 rupaye ke 5 note hain, aur caller `notes` ko seedhe kabhi nahi dekhta. Dono output lines guess karo.

```java CashOut.java run
public class CashOut {
    public static void main(String[] args) {
        // the caller asks for cash; it never counts notes
        Atm atm = new Atm(5);
        System.out.println(atm.withdraw(200));
        System.out.println(atm.withdraw(900));
    }
}

class Atm {
    private int notes;

    Atm(int notes) {
        this.notes = notes;
    }

    String withdraw(int rupees) {
        int needed = rupees / 100;
        if (needed > notes) {
            return "no";
        }
        notes = notes - needed;
        return "cash " + rupees;
    }
}
```

**Expected output**

```output
cash 200
no
```

`withdraw(200)` ko 2 note chahiye; kyunki 5 note maujood hain, yeh 2 note ghata kar `"cash 200"` return karta hai. Agle call `withdraw(900)` ko 9 note chahiye jo bache hue 3 notes se zyada hain, isliye yeh `notes` ko badle bina `"no"` return karta hai. 100 se divide karne ka hisaab `withdraw` ke andar chhupa hai—agar caller khud notes ghatata, toh baad mein 50 ke note shuru hone par caller toot jata. `notes` ko `private` rakhna (encapsulation) ensure karta hai ki `withdraw` hi akela rasta ho.

Agle example mein `use` ek general `Machine` leta hai aur sirf `press()` call karta hai. Print hone wale dono shabd guess karo.

```java PressButton.java run
public class PressButton {
    public static void main(String[] args) {
        // use knows only Machine
        use(new Atm());
        use(new Counter());
    }

    static void use(Machine machine) {
        System.out.println(machine.press());
    }
}

class Machine {
    String press() {
        return "button";
    }
}

class Atm extends Machine {
    String press() {
        return "cash";
    }
}

class Counter extends Machine {
    String press() {
        return "receipt";
    }
}
```

**Expected output**

```output
cash
receipt
```

`use` kabhi `Atm` ya `Counter` ka naam nahi leta—woh sirf `Machine` aur `press()` par depend karta hai. Polymorphism pehli call par `Atm.press()` (`"cash"`) aur doosri par `Counter.press()` (`"receipt"`) chalata hai. Parameter ko `Machine` type dena abstraction hai: `use` ko sirf press karne se matlab hai, na ki kaun sa box laga hai, isliye nayi machines bina `use` ko badle jud sakti hain.

Teesre example mein `Car` sirf ek high-level `turn()` action deta hai. Dono lines guess karo.

```java SteerOnly.java run
public class SteerOnly {
    public static void main(String[] args) {
        // turn hides the wheels
        Car car = new Car();
        System.out.println(car.turn("left"));
        System.out.println(car.turn("right"));
    }
}

class Car {
    String turn(String side) {
        return "turned " + side;
    }
}
```

**Expected output**

```output
turned left
turned right
```

`turn` sirf woh action batata hai jo driver chahta hai, bina yeh dikhaye ki wheels ya steering rack kaise ghoome. Agar class `pullLeftCable()` jaisa method deti, toh caller andaruni mechanical details par depend ho jata; `turn()` ko public rakhne se andar ka implementation bina caller ko tode badal sakta hai.

Khud try karo. ATM mein 5 note hain aur aap sirf ek baar `withdraw(100)` call karte ho. Kya print hoga, aur kya caller ko pata chalega ki kitne note bache hain?

:::answer
`cash 100` print hoga kyunki 5 mein se 1 note maujood hai. Caller ko bache hue notes ki ginti nahi pata chalti, kyunki `notes` `private` hai aur `withdraw` sirf action ka nateeja batata hai, andar ka stock count nahi.
:::

## Common mistakes

- Encapsulation aur abstraction ko ek hi cheez samajh lena; encapsulation data aur rules ko bachata hai, jabki abstraction andaruni steps ko ek saaf action ke peeche chhupata hai.
- ATM ke naam par caller ko sirf `getNotes()` aur `setNotes()` de dena—`private` field hone ke baad bhi caller ko hi cashier ke steps karne padte hain.
- `use(Machine)` ke andar concrete class ke naam par `if` checks likhna, jisse har nayi machine par `use` ko edit karna pade.
- Note ki keemat jaisi andaruni details ko caller ke code mein rakhna, jabki woh `withdraw()` ke andar honi chahiye.
- Yeh sochna ki abstraction ke liye `abstract` class ya `interface` zaroori hai; ek aam class ya parent type bhi yahi core principle dikhata hai.
- Itna zyada chhupa dena ki caller kaam hi na kar sake—abstraction andaruni steps hatata hai, public action ko nahi.

## Summary

- **Steps ke bajay action:** Caller ko *kya* karna hai (`withdraw`, `turn`, `press`) dikhao aur *kaise* hota hai woh class ke andar chhupao.
- **Details andar rakho:** `withdraw()` note ginne ka kaam khud karta hai taaki caller note ke size par depend na ho.
- **Encapsulation se alag:** Encapsulation data ko lock karta hai (`private` fields + validation), jabki abstraction sahi public actions chunta hai aur steps chhupata hai.
- **General types par depend karo:** `use(Machine)` sirf `press()` par depend karta hai, isliye naye machine subtypes bina `use` ko badle kaam karte hain.
- **Aage ke Java tools:** `abstract` classes aur `interface`s aane wale chapters mein isi idea ko aur aage badhate hain.

Aage aap in OOP concepts ko ek saath ek chhote project mein use karoge, aur phir `abstract` classes aur `interface`s seekhoge.

## Practice

1. Ek `Atm` mein 100 rupaye ke 5 note hain. Caller `withdraw(200)` aur phir `withdraw(900)` chalata hai. Dono output lines kya hongi, aur doosri line `cash 900` kyun nahi print karti?

:::answer
Output `cash 200` aur phir `no` hoga. `withdraw(200)` 5 mein se 2 note nikal kar 3 bacha deta hai. `withdraw(900)` ko 9 note chahiye jo bache hue 3 se zyada hain, isliye `withdraw` mana karke `no` return karta hai aur ginne ka saara logic `Atm` ke andar hi rakhta hai.
:::

2. `use(Machine machine)` `machine.press()` print karta hai. Agar aap pehle `Atm` aur phir `Counter` pass karo, toh kya print hoga, aur `use` ke andar class ka naam check karna kyun kharab hai?

:::answer
Yeh `cash` aur `receipt` print karega. Kyunki `use` sirf `Machine` par depend karta hai (abstraction) aur `press()` har object ke hisaab se chalta hai (polymorphism), `use` ko `Atm` ya `Counter` ke baare mein jaanne ki zaroorat nahi padti. `use` ke andar `if` se class ka naam check karne par har naye `Machine` subtype ke liye `use` ko badalna padega.
:::

## Interview Q&A

:::qa
Abstraction kya hota hai?
---
Abstraction ka matlab hai caller ko ek saaf action dikhana (*kya* karna hai) aur uske andaruni tareeke (*kaise* karna hai) ko chhupana. Jaise `atm.withdraw(200)` note ginne ya tray chunne ki detail chhupa kar cash deta hai, aur `car.turn("left")` cables ya wheels dikhaye bina gaadi ghumata hai. Isse andar ka tareeka badalne par bhi caller code nahi tutta.
:::

:::qa
Abstraction encapsulation se kaise alag hai?
---
Encapsulation data ko chhupata hai aur us par niyam lagata hai (jaise `balance` ko `private` rakhna aur negative top-up rokna)—yeh batata hai *state ko kaun badal sakta hai aur kaun si values sahi hain*. Abstraction implementation steps chhupata hai—yeh batata hai *caller ko kaun sa high-level action dikhna chahiye*. Dono zaroori hain: encapsulation data ko lock karta hai, aur abstraction steps ko caller se door rakhta hai.
:::

:::qa
`use` `Atm` ke bajay `Machine` kyun leta hai?
---
`use` ka kaam sirf machine ko press karna hai, yeh jaanna nahi ki kaun sa box laga hai. General `Machine` type par depend karne (abstraction) aur polymorphism se `press()` chalane ki wajah se `Atm`, `Counter`, aur koi bhi nayi `Machine` subclass bina `use` ko badle chal jati hai.
:::

:::qa
Java mein abstraction ke liye kaun se khaas tools hain?
---
Java mein `abstract` classes (aise parents jinhe aap seedhe instantiate nahi kar sakte aur jo subclasses se kuch methods likhne ko keh sakte hain) aur `interface`s (method signatures ke contracts jinhe classes poora karti hain) milte hain. Dono caller ko general type par kaam karne dete hain, jabki ek aam parent class bhi isi core principle ko dikhati hai.
:::

:::qa
Kya ek class strong encapsulation ke saath bhi kamzor abstraction ho sakti hai?
---
Haan. Agar `Atm` mein `private` `notes` field ke saath `getNotes()` aur `setNotes()` hon, toh field locked hai (encapsulation), lekin caller ko phir bhi khud notes ginne aur ghatane pad rahe hain (kamzor abstraction). Un low-level methods ki jagah `withdraw(int rupees)` dene se encapsulation bhi rehta hai aur achha abstraction bhi milta hai.
:::
