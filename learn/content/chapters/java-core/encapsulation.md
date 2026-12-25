---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields private rakho aur controlled methods expose karo jo har write par validation rules enforce karein.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

Public `balance` field kisi bhi caller ko `card.balance = -10` likhne deta hai, jisse check chalne se pehle hi state corrupt ho jaati hai. Fields ko `private` karne se seedha access band hota hai aur `add()` ya `setMarks()` jaise methods gatekeeper ban kar galat input rok sakte hain.

Asli job mein yeh yahan dikhega: entities aur services mein domain invariants enforce karna—jaise negative wallet balance rokna, retry limits cap karna, ya `0`–`100` score range validate karna.

## Definition

**Encapsulation** data (`private` fields) aur use control karne wale methods ko ek saath rakhta hai, taaki har write par rules enforce hon.
- **`private` fields:** Sirf declaring class ke andar ka code hi unhein seedhe padh ya badal sakta hai.
- **Methods/constructors mein validation:** State likhne wala har entry point pehle rules check karta hai (galat value ko ignore ya reject karta hai).
- **Safe getters:** Primitives ya immutable types (`int`, `String`) return karne se caller internal state mutate nahi kar paata.

## How it works

### 1. `private` Taala Hai, Validation Rule Asli Guard Hai

Field ko `private` karke bina check ke `this.marks = marks` likhne wala setter ab bhi `140` ko andar aane dega. Asli encapsulation har write path par guard lagata hai:

```text
Wallet(int opening) {
    this.balance = Math.max(0, opening); // negative opening balance clamp karo
}

void add(int rupees) {
    if (rupees < 0) return;              // negative top-up reject karo
    balance += rupees;
}
```

- **Do valid styles:** `Wallet.add` galat input par chup-chaap return karta hai; `Subject.setMarks` `false` return karta hai taaki caller ko pata chale update reject hua.
- **Ek hi file ki classes bhi bahar hain:** Chahe `MessAccount` aur `Wallet` ek hi `.java` file mein hon, `MessAccount` seedhe `card.balance` nahi chhoo sakta.

### 2. Safe Getters aur Immutability

`int` return karne par value ki copy jaati hai, aur `String` immutable hone se safe hai. Getter se kabhi bhi mutable internal object (jaise `StringBuilder` ya raw `List`) seedhe return mat karo—hamesha copy ya unmodifiable view do.

### 3. Public Field vs Private Field + Validated Method

| | Public field | `private` field + validated method |
| --- | --- | --- |
| Kya hai | Koi bhi class seedhe likh sakti hai | Sirf class gatekeeper methods se likhti hai |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` `false` deta hai |
| Kab use karo | Guarded domain state par kabhi nahi | Balances, scores, statuses jahan rules hon |
| Common pitfall | Galat values silently store ho jaati hain | Bina check wala setter (`marks = incoming`) likhna |

Kaun sa chunein? Mutable state ko hamesha `private` rakho aur constructors wa mutator methods mein rules enforce karo.

## Example

Pehle, `Wallet` `private` se direct writes rokta hai aur negative `add()` calls ignore karta hai.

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

- `add(40)` `balance` ko `140` karta hai, jabki `add(-10)` `balance` badalne se pehle hi return ho jaata hai.

Agle example mein `Subject.setMarks` `0`–`100` ki range check karta hai aur `boolean` feedback deta hai.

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

- `140` range check fail karta hai, `false` return karta hai, aur `marks` `86` hi rehte hain.

Aakhiri example mein `Wallet` ka constructor negative opening balance ko `0` par clamp karta hai.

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

- Constructor aur `add()` dono non-negative invariant enforce karte hain taaki `balance` kabhi `0` se neeche na jaaye.

### Khud try karo

`setMarks(86)` ke `true` return karne ke baad aap `setMarks(-1)` call karte ho aur phir `line()`. `setMarks(-1)` kya return karega, aur `line()` kya print karega?

:::answer
`setMarks(-1)` `false` return karega, aur `line()` ab bhi `Meera 86` print karega. `-1 < 0` hone ke kaaran guard `marks` overwrite kiye bina return kar jaata hai.
:::

## Common mistakes

- **Blind setters:** Field `private` karna par bina validation ke `this.marks = marks;` likh dena.
- **Validation sirf `main` mein rakhna:** Doosri classes ya endpoints ise bypass kar sakte hain; checks class ke andar rakho.
- **Mutable internals expose karna:** Getter se mutable `List` ya `StringBuilder` return karne par caller andar ki state badal sakta hai.
- **Same-file access ki ummeed:** `private` class-scoped hai, file-scoped nahi; ek hi file ki doosri class bhi `private` fields nahi padh sakti.

## Summary

- Mutable fields ko `private` rakho taaki bahar ka code aapke rules bypass na kar sake.
- Saare updates constructors aur validated methods ke zariye route karo.
- Bina validation ke `private` sirf extra boilerplate hai—invariant check hi state ko bachata hai.
- Getters se primitives ya immutable objects (`String`) return karo; mutable collections ki copy bana kar do.
- `private` access ko declaring class tak limit karta hai, chahe doosri class usi file mein ho.

Aage `Inheritance` `extends` ke zariye parent behavior reuse karna dikhayega—jahan parent ke `private` fields child classes se bhi chhupe rehte hain.

## Practice

1. Ek `Wallet` `100` se khulta hai, phir `add(40)` aur `add(-10)` chalta hai. `getBalance()` kya print karega, aur yeh `130` kyun nahi hota?

:::answer
`140`. `add(40)` balance ko `140` karta hai, aur `add(-10)` `balance` badalne se pehle hi return ho jaata hai.
:::

2. `setMarks(86)` ke `true` return karne ke baad aap `setMarks(140)` call karte ho. `line()` kya print karega?

:::answer
`Meera 86`. `140` `0`–`100` ke bahar hai, isliye `setMarks(140)` `false` return karta hai aur `marks` nahi badalte.
:::

## Interview Q&A

:::qa
Kya sirf fields ko `private` karna hi encapsulation hai?
---
Nahi. `private` sirf field ko chhupata hai; encapsulation ka matlab hai `private` fields ke saath aise methods rakhna jo har read ya write par validation aur domain invariants enforce karein.
:::

:::qa
Agar `MessAccount` aur `Wallet` ek hi `.java` file mein hon, to kya `main` `card.balance` access kar sakta hai?
---
Nahi. `private` declaring class tak scoped hota hai, `.java` file tak nahi. `MessAccount` ko `card.getBalance()` use karna hoga.
:::

:::qa
Getter se `int` ya `String` return karna safe kyun hai, jabki `List` nahi?
---
`int` copy by value se jaata hai aur `String` immutable hai, isliye caller object ki state nahi badal sakta. Mutable `List` return karne par caller `.add()` ya `.clear()` se internal state directly badal sakta hai, isliye defensive copy return karni chahiye.
:::

:::qa
Validation kahan honi chahiye—controller/`main` mein ya class ke andar?
---
Class ke andar (constructors aur mutators mein). Sirf ek call site par validate karne se doosre callers galat data ke saath object bana ya update kar sakte hain.
:::
