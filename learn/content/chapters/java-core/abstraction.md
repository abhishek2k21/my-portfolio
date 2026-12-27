---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction caller ko action dikhata hai aur andar ka tareeka chhupata hai. Encapsulation data bachata hai; abstraction implementation steps chhupata hai.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

Jab aap ATM par jaakar "Withdraw 200" dabate ho, to machine aapse yeh nahi poochti ki 100 ke kitne note nikalne hain ya kaun si cash tray kholni hai. Agar yeh saare internal steps caller code ko khud karne padein, to jis din bank 100 ke bajay 50 ke note daalega ya hardware badlega, us din poora caller code toot jayega.

Abstraction caller ke saamne sirf saaf action rakhta hai aur andar ka saara kaam chhupa leta hai.

## Definition

**Abstraction** ka matlab hai caller ko *kya* action karna hai woh dikhana, aur *kaise* hota hai woh class ke andar chhupa kar rakhna.

Boundary par callers simple domain actions call karte hain—jaise `withdraw(200)`, `press()`, ya `turn("left")`. Andar ke saare steps (notes ginna, stock check karna, hardware routing) class ke andar rehte hain taaki bina kisi caller ko tode badal sakein. Jab aap ise `Machine` jaise general parent type ke saath jodte ho, to caller concrete class ke bajay capability par depend karta hai.

## How it works

### Internal steps ke bajay actions

Socho ek `Atm` class kaise design karni chahiye. Agar `Atm` `getNotes()` aur `setNotes()` de de, to `main` ko khud `int needed = rupees / 100;` aur `atm.setNotes(atm.getNotes() - needed)` likhna padega. Isse note ki denomination har jagah leak ho gayi.

Iske bajay `notes` ko `private` rakho aur `withdraw(int rupees)` method do. Caller bas apni zaroorat batata hai ("200 rupaye do"), aur `Atm` pehle request validate karta hai (`rupees <= 0` ya `100` ka multiple na hone par `IllegalArgumentException` throw karke taaki `withdraw(-100)`, `withdraw(50)` aur `withdraw(150)` kabhi stock kharab na kar sakein, aur stock se zyada maangne par mana karke), phir division aur notes ghatana khud sambhalta hai. Kal ko aap `withdraw` ke andar 50 ke note ka logic daal do, tab bhi caller code ki ek line nahi badlegi. (Ye ch27 me detail me hai, abhi sirf naam yaad rakho.)

### Abstraction vs encapsulation

Log aksar encapsulation aur abstraction mein confuse ho jaate hain kyunki dono kuch na kuch chhupate hain, par dono bilkul alag cheezein chhupate hain.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| Kya chhupata hai | **Data** aur state invariants | **Implementation steps** aur complexity |
| Main sawal | Yeh field kaun likh sakta hai, aur valid values kya hain? | Caller ko kaun sa high-level action dikhna chahiye? |
| Typical tools | `private` fields + validation methods | Clean public actions, parent types, `abstract` / `interface` |
| Common pitfall | Blind setters (`setMarks(140)`) | `withdraw()` ke bajay `getNotes()`/`setNotes()` dena |

Encapsulation tijori par tala hai (`private int notes` taaki koi bahar se `notes = -5` na likh de). Abstraction ATM ka keypad hai (`withdraw(200)` taaki kisi ko yeh na jaanna pade ki tijori mein note kaise gine jaate hain). Dono zaroori hain, aur ek hone se doosra apne aap nahi mil jaata.

### General types par depend karna

`use(Machine machine)` ko dekho jo `machine.press()` call karta hai. Notice karo ki `use` kahin `Atm` ya `Counter` ka naam bhi nahi leta. Runtime par sahi subclass chalana **polymorphism** hai, jabki `use` ko sirf general `Machine` contract par depend rakhna **abstraction** hai. Aage Java isi idea ko `abstract` classes aur `interface`s se aur pakka banata hai.

## Example

Pehle dekho ki `Atm` note-counting ka math `withdraw(int rupees)` ke andar kaise chhupata hai.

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
        if (notes < 0) {
            throw new IllegalArgumentException("Notes cannot be negative");
        }
        this.notes = notes;
    }

    String withdraw(int rupees) {
        if (rupees <= 0 || rupees % 100 != 0) {
            throw new IllegalArgumentException("Amount must be a positive multiple of 100");
        }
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

- `withdraw(200)` andar se `needed = 2` nikalta hai, `2 <= 5` check karta hai, aur `notes` mein `3` chhodta hai. Jab `withdraw(900)` `9` notes maangta hai, to `9 > 3` dekh kar `"no"` return hota hai—bina `main` ko `notes` dikhaye.

Ab check karo ki `withdraw(-100)`, `withdraw(50)`, aur `withdraw(150)` teeno turant `IllegalArgumentException` ke saath reject hote hain—na notes badhte hain aur na hi bacha hua 50 rupaye bina deduct hue milta hai.

```java InvalidWithdraw.java run
public class InvalidWithdraw {
    public static void main(String[] args) {
        // reject negative amounts and non-multiples of 100
        Atm atm = new Atm(5);
        for (int bad : new int[] { -100, 50, 150 }) {
            try {
                atm.withdraw(bad);
            } catch (IllegalArgumentException e) {
                System.out.println("Rejected: " + e.getMessage());
            }
        }
        System.out.println(atm.withdraw(900));
    }
}

class Atm {
    private int notes;

    Atm(int notes) {
        if (notes < 0) {
            throw new IllegalArgumentException("Notes cannot be negative");
        }
        this.notes = notes;
    }

    String withdraw(int rupees) {
        if (rupees <= 0 || rupees % 100 != 0) {
            throw new IllegalArgumentException("Amount must be a positive multiple of 100");
        }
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
Rejected: Amount must be a positive multiple of 100
Rejected: Amount must be a positive multiple of 100
Rejected: Amount must be a positive multiple of 100
no
```

- `rupees <= 0 || rupees % 100 != 0` guard `withdraw(-100)`, `withdraw(50)`, aur `withdraw(150)` ko turant rok deta hai, aur `withdraw(900)` ab bhi `"no"` deta hai kyunki machine mein sirf `5` notes hain.

Ab dekho `use(Machine)` sirf `Machine.press()` par depend karta hai, isliye koi bhi subtype bina dikkat fit ho jaata hai.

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

- Kal ko agar aap ek `Kiosk` subclass jodte ho, to `use(Machine)` bina ek bhi badlav ke uske saath chalega.

Aakhiri example mein `Car` steering-rack ya wheel linkage ke bajay seedha `turn(String side)` action deti hai. Achha action apna input bhi check karta hai: sirf `"left"` aur `"right"` allowed hain, isliye `turn("banana")` aur `turn(null)` dono `IllegalArgumentException` ke saath reject hote hain.

```java SteerOnly.java run
public class SteerOnly {
    public static void main(String[] args) {
        // turn hides the wheels and rejects unknown or null directions
        Car car = new Car();
        System.out.println(car.turn("left"));
        System.out.println(car.turn("right"));
        for (String bad : new String[] { "banana", null }) {
            try {
                car.turn(bad);
            } catch (IllegalArgumentException e) {
                System.out.println("Rejected: " + e.getMessage());
            }
        }
    }
}

class Car {
    String turn(String side) {
        if (!"left".equals(side) && !"right".equals(side)) {
            throw new IllegalArgumentException("Unknown direction: " + side);
        }
        return "turned " + side;
    }
}
```

**Expected output**

```output
turned left
turned right
Rejected: Unknown direction: banana
Rejected: Unknown direction: null
```

- Driver bas batata hai ki kis taraf mudna hai (*kya*); wheels kaise ghoomte hain (*kaise*) woh `Car` ke andar rehta hai, aur galat direction wheels tak pahunchti hi nahi.

### Khud try karo

Ek `Atm` `5` notes se shuru hota hai aur aap ek baar `withdraw(100)` call karte ho. Kya print hoga, aur kya caller ko pata chalega ki kitne note bache hain?

:::answer
`cash 100` print hoga. Caller ko bache hue notes nahi pata chalte kyunki `notes` `private` hai aur `withdraw` sirf action ka outcome return karta hai.
:::

## Common mistakes

- Encapsulation aur abstraction ko ek samajhna—encapsulation `private` aur validation se data bachata hai, jabki abstraction multi-step workflow ko clean action ke peeche chhupata hai.
- `getNotes()` aur `setNotes()` dekar internal mechanics leak karna, jisse caller ko ATM ka math khud karna padta hai.
- `use(Machine)` ke andar `if (machine instanceof Atm)` likhna—isse abstraction toot-ta hai aur har naye subtype par code edit karna padta hai.
- `main` mein `rupees / 100` jaise internal rules hardcode karna, jo callers ko note denomination se baandh deta hai.
- Public action mein koi bhi input accept kar lena—`withdraw(150)` ya `turn("banana")` ko `IllegalArgumentException` se reject karna chahiye, chupchap process nahi.

## Summary

- Abstraction dikhata hai **kya** object kar sakta hai (`withdraw`, `press`, `turn`) aur chhupata hai **kaise** karta hai.
- Internal details (jaise note denomination) private rakho taaki woh bina callers tode badal sakein.
- Encapsulation data integrity bachata hai; abstraction caller ke API boundary ko simple rakhta hai.
- General parent types (`Machine`) accept karo taaki callers concrete implementations se decoupled rahein.
- Java ki `abstract` classes aur `interface`s isi principle par build hoti hain.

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
Kya kisi class mein weak encapsulation aur weak abstraction dono ho sakte hain?
---
Haan. `private int notes` ke saath bina validation wale `getNotes()`/`setNotes(int)` dene par (jaise `setNotes(-5)` allow karna) **weak encapsulation** hai kyunki invariant protect nahi hota, aur caller ko khud notes ginne aur ghatane padte hain—jo `withdraw(int rupees)` ke mukable **weak abstraction** bhi hai.
:::

:::qa
`use(Machine)` `Atm` ke bajay `Machine` parameter kyun leta hai?
---
Kyunki `use` ko sirf `press()` chahiye. General `Machine` type par depend karne se `use` concrete implementations se decoupled rehta hai aur naye machine types bina `use` badle jud sakte hain.
:::

### Interview me ye bolo:

- "Abstraction caller ko sirf zaroori contract (*kya karta hai*) dikhata hai aur andar ki implementation (*kaise karta hai*) chhupa leta hai."
- "Public methods mein invariants enforce karna zaroori hai: ATM `withdraw` zero, negative ya 100 ka multiple na hone wale amount ko turant reject karta hai, aur available notes se zyada nahi deta."
- "Abstraction design boundary tay karta hai, aur encapsulation `private` access se andar ke data ko protect karta hai."
