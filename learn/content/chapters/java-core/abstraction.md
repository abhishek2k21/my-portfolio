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

ATM mein paanch note hain. Dono lines guess karo. Caller `notes` kabhi print nahi karta.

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

`withdraw(200)` ko 2 note chahiye. Paanch hain, isliye do hatt jaate hain. Result `cash 200` hai. `withdraw(900)` ko 9 note chahiye. Teen bache hain, isliye method `no` return karti hai. Count aage nahi badalti. 100 se divide karna how hai. Woh `withdraw` ke andar hai. Caller jo khud `notes = notes - 2` kare, us din tutega jab ATM pachaas mein dene lage. Fix yeh method hai. `notes` private hai. Yeh encapsulation aap pehle se jaante ho. Yahan isliye hai taaki action hi akela rasta ho.

Desk ek machine pakadti hai aur sirf press karti hai. Do shabd guess karo.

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

`use` `Atm` ya `Counter` ka naam nahi leti. Woh `press` pe depend karti hai. Pehla object ATM hai, isliye child ki method `cash` return karti hai. Doosra counter hai, isliye `receipt`. Woh split polymorphism hai. Parameter ko `Machine` type karna abstraction hai. Desk ka kaam "press" hai, "kaun sa box" nahi. Nayi machine baad mein pass ho sakti hai bina `use` ko badle.

Car sirf turn deti hai. Dono lines guess karo.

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

Result action ka naam hai. Yeh nahi kehta kaun sa wheel hila. Yeh nahi kehta rack kitna sarka. Agar method `pullLeftCable` hoti, caller mechanic ka kaam karta. `turn` caller ki action hai. Body baad mein badh sakti hai. Call rehti hai.

Khud try karo. ATM mein 5 note hain. Aap sirf ek baar `withdraw(100)` call karte ho. Kya print hota hai? Kya caller jaanta hai kitne note bache?

:::answer
Print cash 100 hai. Ek note kaafi hai, isliye method no nahi deti. Caller bachi hui ginti nahi jaanta, kyunki notes private hai aur withdraw use return nahi karti. Yahi point hai. Screen ne cash manga, stock nahi.
:::

## Common mistakes

- Encapsulation aur abstraction ko ek hi idea ke do shabd maan lena. Data aur tareeka alag chhupao hain.
- Caller ko `getNotes` aur `setNotes` dekar use ATM kehna. Data band ho ya na ho, caller phir bhi steps kar raha hai.
- `use` ke andar class ke naam pe `if`, taaki har nayi machine desk ko badle.
- Note ka size caller ke code mein rakhna. `withdraw` divide ka malik hai.
- Is chapter mein abstract class ya interface pakadna. Jo parent aap jaante ho, idea ke liye kaafi hai. Keywords agle hain.
- Itna chhupana ki caller kaam hi na kar sake. `press` aur `withdraw` rehne chahiye. Abstraction steps hatati hai, action nahi.

## Summary

- **Action.** Caller batata hai kya karna hai. Type steps rakhti hai.
- **ATM.** `withdraw` notes ginti hai. Screen nahi ginti.
- **Encapsulation nahi.** Encapsulation data ki hifazat karta hai. Abstraction woh action chunti hai jo bahar dikhe.
- **General type.** `use(Machine)` `press` pe depend karti hai, `Atm` ya `Counter` pe nahi.
- **Do baad ke tools.** Abstract class aur interface is idea ki Java shakl hain. Yeh chapter unhe nahi likhta.

Aage ek chhota library card hai. Woh inhi chapters ko ek saath use karta hai. Slip aisi hoti hai jise caller khud line jodke na banaye. Abstract classes us project ke baad aati hain.

## Practice

1. ATM mein 100 ke 5 note hain. Caller `withdraw(200)` aur phir `withdraw(900)` chalata hai. Dono lines kya hain? Doosri `cash 900` kyun nahi?

:::answer
Lines cash 200 aur no hain. 200 ko 2 note chahiye aur 5 maujood hain, isliye cash nikalta hai. 900 ko 9 note chahiye aur 3 bache hain, isliye withdraw no return karti hai aur payment ka natak nahi karti. Caller ne notes nahi ghataye. Method ne ghataye. Yahi tareeka type ke andar rehna hai.
:::

2. `use` `Machine` leti hai aur `press()` print karti hai. Aap pehle `Atm` dete ho, phir `Counter`. Kya print hota hai? Class ka naam check karna `use` ke andar kyun kharab hai?

:::answer
Lines cash aur receipt hain. use Atm ya Counter ka naam nahi leti. Object body faisla karta hai, woh polymorphism hai. Parameter ka type general action hai, woh abstraction hai. use ke andar class ke naam pe if har nayi machine pe badlega. Apni press wali nayi class pass ho sakti hai aur use rehti hai.
:::

## Interview Q&A

:::qa
Abstraction kya hai?
---
Abstraction caller ko action dikhata hai aur tareeka chhupata hai. withdraw cash deta hai. Caller notes nahi ginta aur tray nahi chunta. turn car ghumata hai. Caller cable nahi kheenchta. Method ka naam what hai. Body how hai. Agar how caller mein leak ho, tray ya cable ka har badlav caller ko tod deta hai.
:::

:::qa
Abstraction encapsulation se alag kaise hai?
---
Encapsulation data chhupata hai aur niyam bachata hai. Private balance main se negative nahi ho sakta, kyunki setter mana karti hai. Abstraction steps chhupata hai. ATM jiske paas getNotes aur setNotes hon, field band ho aur caller phir bhi cashier ka kaam kare. ATM jiske paas withdraw ho aur notes public ho, action ka naam sahi hai aur koi bhi count bigaad sakta hai. Taala aur action dono chahiye. Woh alag sawal hain.
:::

:::qa
use Atm ki jagah Machine kyun leti hai?
---
Desk ka kaam press karna hai, yeh jaanna nahi ki kaun sa box laga hai. Machine woh general type hai jiske paas press hai. Atm aur Counter tareeke hain. Polymorphism child ki press chalata hai. Abstraction woh faisla hai ki general type pe depend karo, taaki nayi machine use ko na badle. Class ke naam pe if ki chain us faisle ka ulta hai.
:::

:::qa
Abstraction ke do Java tools kya hain, aur is chapter ke code mein kyun nahi?
---
Abstract class woh parent hai jise aap construct nahi karte, aur jisme ek method child ko likhni padti hai. Interface method naam ka set hai jiska class vaada karti hai. Dono caller ko general type pakadne dete hain. Yeh chapter ordinary parent class use karta hai. Idea dikhane ke liye yeh kaafi hai, bina un keywords ke. Library card ke baad wale chapters syntax bharte hain. Yahan preview naam hai, un chapters ki doosri copy nahi.
:::

:::qa
Kya class encapsulated ho kar bhi kamzor abstraction ho sakti hai?
---
Haan. private notes aur getNotes, setNotes field ko band karte hain aur caller ko notes ghatane pe chhod dete hain. Field ka niyam sahi ho sakta hai, aur boundary phir bhi galat ho. Marammat us method se hoti hai jiska naam user ki action ho, aur hisaab andar ho. CashOut wahi karta hai. Encapsulation rehti hai, kyunki notes private hai. Abstraction withdraw wala rasta hai.
:::
