---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction caller ko action dikhata hai aur tareeka chhupata hai. Encapsulation data chhupata hai. Dono ek sawal nahi hain.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

ATM pe aap Withdraw dabate ho. Aap sau ke note nahi ginte, aur yeh bhi nahi dekhte ki woh kis tray se aaye. Agar screen yeh kaam aapse karwaye, har bank ke alag button honge aur tray badalne pe har caller tutega. Mess counter jo sirf `withdraw(200)` de, baad mein note ka size badal sakta hai. Student ka code rehta hai. Interviewer yeh encapsulation ke saath poochta hai, aur farak chahta hai, ek shabd dono ke liye nahi. Asli job mein payment call kehti hai "itna charge karo" aur UPI ke steps aur card ke steps ek hi method mein nahi hote.

## Definition

Abstraction ka matlab caller ko dikhe kya karna hai, aur tareeka type ke andar rahe. Caller action ka naam leta hai. Type steps faisla karti hai.

Car socho. Aap wheel ghumate ho aur brake dabate ho. Aap left wheel tak cable nahi kheenchte, aur caliper nahi kholte. Wheel aur pedal actions hain. Cables how hain.

Chhota example: `atm.withdraw(200)` `cash 200` return karta hai. Caller kabhi nahi padhta ki kitne note lage.

## How it works

### Action aur steps

Achhi type actions ka chhota set hai. `withdraw`, `press`, `turn`. Har action ka naam, parameters, aur result hota hai. Body notes gin sakti hai, tray chun sakti hai, ya wheels ghumaa sakti hai. Woh body badal sakti hai. Call nahi badalti. Agar `withdraw` caller ko note count dene lage, har screen us detail pe tik jaayegi jo user ka sawal nahi. User ka sawal yeh hai ki cash nikla ya nahi.

Isliye lamba `main` jo fields mein haath daale, bhangur hota hai. Pichhle chapters ne `main` ko object ki methods call karna diya. Abstraction woh rule hai ki woh methods kaun si hon: jo action ka naam lein, jo step bahar na dikhayein. `subtractNotes` ek step hai. `withdraw` ek action hai. Boundary pe action rakho. Step ko private rakho, ya aisi method rakho jiski bahar ko zaroorat na ho.

Program phir bhi seedha ho sakta hai. How chhupane ke liye naya keyword nahi chahiye. Ordinary class, private field, ek public action: yeh pehle se abstraction hai. Neeche wale ATM ke paas `notes` aur `withdraw` hain. Caller ke paas sirf doosra naam hai.

### Encapsulation nahi

Encapsulation aur abstraction ek hi interview sawal mein aate hain kyunki dono "chhupana" kehte hain. Woh alag cheezein chhupate hain.

Encapsulation data chhupata hai aur niyam rakhta hai. Mess wallet ka balance private hai taaki `main` `-10` na rakh sake. Method `add` negative top-up mana karti hai. Sawal yeh hai "yeh field kaun likh sakta hai, aur kaun si values legal hain?"

Abstraction tareeka chhupata hai. Sawal yeh hai "caller ko kaun si action chahiye, aur kaun se steps use kabhi nahi dikhne chahiye?" ATM encapsulation mein strong ho sakta hai aur abstraction mein kamzor, agar methods sirf `getNotes` aur `setNotes` hon. Data band hai, aur caller phir bhi cashier ka kaam kar raha hai. ATM `withdraw` ka naam de sakta hai aur `notes` public chhod sakta hai. Action sahi dikhti hai, aur koi bhi line count bigaad sakti hai. Aapko dono chahiye. Encapsulation field ka taala hai. Abstraction bahar ki action ka chunav hai.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| Kya hai | Data chhupao aur uska niyam rakho | Steps chhupao aur action dikhao |
| Syntax | `private` field, method jo check kare | Method jise caller steps ke bina use kare, aksar general type pe |
| Kab use karo | Balance, marks, id | Withdraw, charge, turn, slip print |
| Speed ya memory | Ek field jo bahar se nahi likhi ja sakti | Caller extra detail pe depend nahi karta |
| Common pitfall | Setter jo har value le le | `getNotes` aur `setNotes` hi poora ATM |

Kaun sa chunoon? Dono, alag chhed ke liye. Agar galat value chipakni nahi chahiye, woh encapsulation hai, aur woh chapter ho chuka. Agar caller woh steps kar raha hai jo type ke andar hone chahiye, woh abstraction hai, aur yeh chapter wahi marammat hai.

### General type

Caller ko aur kam detail milta hai jab parameter parent type ho. `use(Machine machine)` `machine.press()` call karti hai. Woh `Atm` ya `Counter` ka naam nahi leti. Polymorphism, pichhla chapter, child ki `press` chalaata hai. Abstraction yeh hai ki method `Machine` leti hai, `Atm` nahi: desk action pe depend kare, is baat pe nahi ki kaun sa box khada hai. Baad mein nayi machine aaye aur `use` rahe. Class ke naam pe `if` nahi rahega.

Is shape ke do Java tools hain, aur agle chapters wahi tools hain. Abstract class woh parent hai jise aap construct nahi karte, aur jisme ek method hai jo child ko likhni padti hai. Interface method naam ki list hai jise class likhne ka vaada karti hai. Yeh chapter dono keywords use nahi karta. Programs ordinary parent class use karte hain, jo aap likhna jaante ho. Preview sirf tool ka naam hai. Syntax intezaar karega.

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

`withdraw(200)` ko 2 note chahiye. Paanch hain, isliye do hatt jaate hain aur result `cash 200` hai. `withdraw(900)` ko 9 note chahiye. Teen bache hain, isliye method `no` return karti hai aur count aage nahi badalti. 100 se divide karna how hai. Woh `withdraw` ke andar hai. Caller jo khud `notes = notes - 2` kare, us din tutega jab ATM pachaas mein dene lage. Fix yeh method hai. `notes` private hai, jo encapsulation aap pehle se jaante ho, yahan isliye taaki action hi akela darwaza ho.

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

`use` `Atm` ya `Counter` ka naam nahi leti. Woh `press` pe depend karti hai. Pehla object ATM hai, isliye child ki method `cash` return karti hai. Doosra counter hai, isliye `receipt`. Woh split polymorphism hai. Parameter ko `Machine` type karna abstraction hai: desk ka kaam "press" hai, "kaun sa box" nahi. Nayi machine baad mein pass ho sakti hai bina `use` ko badle.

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

Result action ka naam hai. Yeh nahi kehta kaun sa wheel hila ya rack kitna sarka. Agar method `pullLeftCable` hoti, caller mechanic ka kaam karta. `turn` pedal aur wheel hai. Body baad mein badh sakti hai. Call rehti hai.

Khud try karo. ATM mein 5 note hain aur aap sirf ek baar `withdraw(100)` call karte ho. Kya print hota hai, aur kya caller jaanta hai kitne note bache?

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

Aage ek chhota library card hai jo inhi chapters ko ek saath use karta hai, slip samet jise caller khud line jodke na banaye. Abstract classes us project ke baad aati hain.

## Practice

1. ATM mein 100 ke 5 note hain. Caller `withdraw(200)` aur phir `withdraw(900)` chalata hai. Dono lines kya hain, aur doosri `cash 900` kyun nahi?

:::answer
Lines cash 200 aur no hain. 200 ko 2 note chahiye aur 5 maujood hain, isliye cash nikalta hai. 900 ko 9 note chahiye aur 3 bache hain, isliye withdraw no return karti hai aur payment ka natak nahi karti. Caller ne notes nahi ghataye. Method ne ghataye, yahi tareeka type ke andar rehna hai.
:::

2. `use` `Machine` leti hai aur `press()` print karti hai. Aap pehle `Atm` dete ho, phir `Counter`. Kya print hota hai, aur class ka naam check karna `use` ke andar kyun kharab hai?

:::answer
Lines cash aur receipt hain. use Atm ya Counter ka naam nahi leti. Object body faisla karta hai, woh polymorphism hai, aur parameter ka type general action hai, woh abstraction hai. use ke andar class ke naam pe if har nayi machine pe badlega. Apni press wali nayi class pass ho sakti hai aur use rehti hai.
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
Desk ka kaam press karna hai, yeh jaanna nahi ki kaun sa box laga hai. Machine woh general type hai jiske paas press hai. Atm aur Counter tareeke hain. Polymorphism child ki press chalata hai. Abstraction woh faisla hai ki general type pe depend karo taaki nayi machine use ko na badle. Class ke naam pe if ki chain us faisle ka ulta hai.
:::

:::qa
Abstraction ke do Java tools kya hain, aur is chapter ke code mein kyun nahi?
---
Abstract class woh parent hai jise aap construct nahi karte, aur jisme ek method child ko likhni padti hai. Interface method naam ka set hai jiska class vaada karti hai. Dono caller ko general type pakadne dete hain. Yeh chapter ordinary parent class use karta hai, jo idea dikhane ke liye kaafi hai, bina un keywords ke. Library card ke baad wale chapters syntax bharte hain. Yahan preview naam hai, un chapters ki doosri copy nahi.
:::

:::qa
Kya class encapsulated ho kar bhi kamzor abstraction ho sakti hai?
---
Haan. private notes aur getNotes, setNotes field ko band karte hain aur caller ko notes ghatane pe chhod dete hain. Field ka niyam sahi ho sakta hai, aur boundary phir bhi galat ho. Marammat us method se hoti hai jiska naam user ki action ho, aur hisaab andar ho. CashOut wahi karta hai. Encapsulation rehti hai, kyunki notes private hai. Abstraction withdraw wala darwaza hai.
:::
