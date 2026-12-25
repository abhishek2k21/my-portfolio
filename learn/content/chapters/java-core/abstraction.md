---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction caller ko action dikhata hai aur andar ka tareeka chhupata hai. Encapsulation data bachata hai; abstraction implementation steps chhupata hai.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

ATM par "Withdraw" dabate waqt aap 100 ke note nahi ginte aur na hi cash tray chunte ho. Agar caller ko yeh internal steps karne padein, to note ka size ya hardware badalte hi poora caller code toot jayega.

Asli job mein yeh yahan dikhega: `PaymentGateway.charge(amount)` API jo UPI, card tokenization, aur retry logic ko ek saaf method ke peeche chhupa deti hai.

## Definition

**Abstraction** caller ko *kya* action karna hai dikhata hai, aur *kaise* hota hai woh class ke andar chhupa kar rakhta hai.
- **Boundary par action:** Callers high-level methods (`withdraw(200)`, `press()`, `turn("left")`) call karte hain.
- **Hidden mechanism:** Andaruni steps (notes ginna, tray chunna, routing) class ke andar rehte hain taaki bina caller tode badal sakein.
- **General types:** Parent type (`Machine`) accept karne se callers concrete class ke bajay capability par depend karte hain.

## How it works

### 1. Internal Steps Ke Bajay Actions

Ek achhi class domain actions (`withdraw`) expose karti hai, raw mechanics (`subtractNotes` ya `setNotes`) nahi. `notes` ko `private` rakhne aur `withdraw` ko public entry point banane se aap baad mein 100 ke bajay 50 ke note bhi use kar sakte ho bina kisi caller ko tode.

### 2. Abstraction vs Encapsulation

| | Encapsulation | Abstraction |
| --- | --- | --- |
| Kya chhupata hai | **Data** aur state invariants | **Implementation steps** aur complexity |
| Main sawal | Yeh field kaun likh sakta hai, aur valid values kya hain? | Caller ko kaun sa high-level action dikhna chahiye? |
| Typical tools | `private` fields + validation methods | Clean public actions, parent types, `abstract` / `interface` |
| Common pitfall | Blind setters (`setMarks(140)`) | `withdraw()` ke bajay `getNotes()`/`setNotes()` dena |

Kaun sa chahiye? Dono alag problems solve karte hain: **encapsulation** data lock karta hai (`private notes`), jabki **abstraction** workflow ko `withdraw(200)` ke peeche chhupata hai.

### 3. General Types Par Depend Karna

Jab `use(Machine machine)` `machine.press()` call karta hai, to woh `Atm` ya `Counter` ka naam bhi nahi leta. Polymorphism runtime par sahi subclass chalata hai, jabki sirf `Machine` par depend karna **abstraction** hai. Java ise `abstract` classes aur `interface`s se aur formal banata hai.

## Example

Pehle, `Atm` note-counting math ko `withdraw(int rupees)` ke andar chhupata hai.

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

- `withdraw(200)` andar se 2 notes ghatata hai; `withdraw(900)` `9 > 3` dekh kar `notes` expose kiye bina `"no"` return karta hai.

Agle example mein `use(Machine)` sirf `Machine.press()` par depend karta hai aur kisi bhi subtype ke saath chalta hai.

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

- Teesra `Machine` subtype jodne par `use(Machine)` mein koi badlav nahi karna padta.

Aakhiri example mein `Car` mechanical steering details ke bajay high-level `turn(String side)` action deta hai.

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

- Callers sirf direction (*kya*) batate hain, jabki wheels kaise ghoomte hain (*kaise*) `Car` ke andar rehta hai.

### Khud try karo

Ek `Atm` `5` notes se shuru hota hai aur aap ek baar `withdraw(100)` call karte ho. Kya print hoga, aur kya caller ko pata chalega ki kitne note bache hain?

:::answer
`cash 100` print hoga. Caller ko bache hue notes nahi pata chalte kyunki `notes` `private` hai aur `withdraw` sirf action ka outcome return karta hai.
:::

## Common mistakes

- **Encapsulation aur abstraction ko ek samajhna:** Encapsulation data (`private` + validation) bachata hai; abstraction workflow steps ko clean actions ke peeche chhupata hai.
- **Getters/setters se mechanics leak karna:** `getNotes()`/`setNotes()` dene se caller ko ATM ka internal math khud karna padta hai.
- **Concrete classes par type-check:** `use(Machine)` mein `if (machine instanceof Atm)` likhne se har naye subtype par code toot-ta hai.
- **Callers mein internal rules hardcode karna:** `main` mein `rupees / 100` calculate karna callers ko note denomination se couple karta hai.

## Summary

- Abstraction dikhata hai **kya** object kar sakta hai (`withdraw`, `press`, `turn`) aur chhupata hai **kaise** karta hai.
- Internal details (jaise note denomination) private rakho taaki woh bina callers tode badal sakein.
- Encapsulation data integrity bachata hai; abstraction caller ke API boundary ko simple rakhta hai.
- General parent types (`Machine`) accept karo taaki callers concrete implementations se decoupled rahein.
- Java ki `abstract` classes aur `interface`s isi principle par build hoti hain.

Aage `Abstract Classes` parent-child hierarchies mein contracts enforce karne ke liye `abstract` classes aur methods dikhayega.

## Practice

1. Ek `Atm` mein 100 ke 5 note hain. Caller `withdraw(200)` phir `withdraw(900)` chalata hai. Kya print hoga, aur doosri call `cash 900` kyun nahi print karti?

:::answer
`cash 200` phir `no`. `withdraw(200)` 2 note use karta hai (3 bachte hain), isliye `withdraw(900)` (jise 9 chahiye) `Atm` ke andar reject ho jaata hai.
:::

2. `use(Machine machine)` `machine.press()` print karta hai. Pehle `Atm` phir `Counter` pass karne par kya print hoga, aur `use` ko class names kyun check nahi karne chahiye?

:::answer
`cash` phir `receipt`. `Machine` par depend karne se naye subtypes bina `use` edit kiye kaam karte hain.
:::

## Interview Q&A

:::qa
OOP mein abstraction kya hai?
---
Abstraction ka matlab hai caller ko clean high-level action dikhana (*kya* kaam hota hai) aur andaruni implementation steps (*kaise* hota hai) chhupana, taaki internal changes callers ko na todein.
:::

:::qa
Abstraction encapsulation se kaise alag hai?
---
Encapsulation data chhupata hai aur invariants enforce karta hai (`private` fields + validation methods). Abstraction internal workflow complexity ko simple interface ya action method ke peeche chhupata hai.
:::

:::qa
Kya kisi class mein strong encapsulation aur weak abstraction dono ho sakte hain?
---
Haan. `private int notes` ke saath `getNotes()`/`setNotes()` dene par field encapsulated hai, par caller ko khud notes ginne aur ghatane padte hain—jo `withdraw(int rupees)` ke mukable weak abstraction hai.
:::

:::qa
`use(Machine)` `Atm` ke bajay `Machine` parameter kyun leta hai?
---
Kyunki `use` ko sirf `press()` chahiye. General `Machine` type par depend karne se `use` concrete implementations se decoupled rehta hai aur naye machine types bina `use` badle jud sakte hain.
:::
