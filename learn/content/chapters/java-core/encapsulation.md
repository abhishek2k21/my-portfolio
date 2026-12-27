---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields private rakho aur controlled methods expose karo jo har write par validation rules enforce karein.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

Maan lo aapki `Wallet` class mein `balance` `public` (ya default) chhod diya gaya hai. Codebase mein koi bhi `card.balance = -10;` likh sakta hai aur achanak prepaid wallet mein negative rupaye dikhne lagenge. Agar aap `if (rupees < 0)` ka check sirf `main` mein lagate ho, to bhi baat nahi banegi—agli baar koi doosra developer ya API endpoint `Wallet` ko touch karega aur check lagana bhool jayega.

Aap chahte ho ki `Wallet` object khud apne rules ki raksha kare taaki koi bhi galat state andar aa hi na sake. Yahi kaam **encapsulation** karta hai.

## Definition

**Encapsulation** ka matlab hai object ke data ko `private` fields ke peeche lock karna aur har read/write ko aise controlled methods se guzarna jo aapke rules enforce karein.

Field ko `private` karne se sirf usi class ke andar ka code (aur usi top-level class ke andar ki nested classes, jinhein nestmates kehte hain) use seedhe chhoo sakta hai. (Access modifiers `private`/`protected`/`public` ch26 me detail me hai, abhi sirf naam yaad rakho.) Uske baad constructors aur mutator methods gatekeeper ban jaate hain—galat value field tak pahunche usse pehle hi use rok dete hain ya clamp kar dete hain.

## How it works

### Sirf `private` kaafi nahi—validation rule hi asli guard hai

Ek bahut common galti yeh hoti hai ki log `marks` ko `private` karke ek blind setter likh dete hain: `void setMarks(int marks) { this.marks = marks; }`. Khud socho: agar setter bina check kiye `140` ya `-5` ko andar jaane de raha hai, to `private` ne kya bachaya? Kuch nahi—bas extra lines badh gayin.

Asli encapsulation **har** write path par rule check karta hai, constructor ko mila kar:

```java
Wallet(int opening) {
    this.balance = Math.max(0, opening); // negative opening balance ko 0 par clamp karo
}

void add(int rupees) {
    if (rupees < 0) return;                  // negative top-up reject karo
    balance = Math.addExact(balance, rupees); // int overflow par ArithmeticException throw karo
}
```

Caller ki zaroorat ke hisaab se aap galat input par ya to chup-chaap return kar sakte ho (jaise `Wallet.add`), ya `boolean` return kar sakte ho (jaise `Subject.setMarks` `false` deta hai) taaki caller ko pata chale update reject hua. Ek baat aur dhyan rakho: `private` **class-scoped** hota hai (sirf nestmates—yani ek hi top-level class ke andar ki nested classes—ke saath shared), file-scoped ya instance-scoped nahi. Iska matlab: chahe `MessAccount` aur `Wallet` ek hi `.java` file mein alag top-level classes hon, `MessAccount` seedhe `card.balance` ko nahi padh ya badal sakta; lekin `Wallet` ke *andar* ka code kisi doosre `Wallet` instance ke `other.balance` ko seedhe access **kar sakta hai** (jaise copy constructor ya `transferTo(Wallet other, int rupees)` mein).

### Getters `int` aur `String` par safe kyun hain, `List` par kyun nahi

Jab getter `int` return karta hai, to Java value ki copy bhejta hai—caller apni copy badle bhi to object ka field nahi badalta. `String` return karna bhi safe hai kyunki `String` immutable hota hai. Khatra tab aata hai jab aap getter se koi mutable object jaise `List` ya `StringBuilder` seedhe return kar dete ho: caller us par `.add()` ya `.clear()` chala kar aapke object ki private state peeche se bigaad sakta hai. Mutable collections ke liye hamesha copy ya unmodifiable view return karo.

| | Direct field access | `private` field + validated method |
| --- | --- | --- |
| Kaun likh sakta hai | Koi bhi caller jiske paas reference ho | Sirf class khud gatekeeper methods ke zariye |
| Example | `card.marks = 140;` chup-chaap chal jaata hai | `paper.setMarks(140)` `false` return karta hai |
| State guarantee | Koi nahi—galat value tik jaati hai | Har write par invariants pakke rehte hain |
| Common pitfall | Checks sirf `main` mein lagana | Bina check wala blind setter (`marks = incoming`) likhna |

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
        balance = Math.addExact(balance, rupees);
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

`card` `100` se shuru hota hai, `add(40)` use `140` karta hai, aur `add(-10)` `balance` ko chhoone se pehle hi `if (rupees < 0) return;` se wapas laut aata hai.

Agle example mein `Subject.setMarks` `0`–`100` ki range check karta hai aur `boolean` feedback deta hai.

```java MarksCap.java run
public class MarksCap {
    public static void main(String[] args) {
        // 140 is rejected and the stored marks stay 86; blank names throw IllegalArgumentException
        Subject paper = new Subject("Meera");
        System.out.println(paper.setMarks(86));
        System.out.println(paper.setMarks(140));
        System.out.println(paper.line());
        try {
            new Subject("  ");
        } catch (IllegalArgumentException e) {
            System.out.println("Invalid name rejected");
        }
    }
}

class Subject {
    private String name;
    private int marks;

    Subject(String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("name must not be blank");
        }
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
Invalid name rejected
```

`setMarks(86)` range check pass karke `true` deta hai, jabki `setMarks(140)` `incoming > 100` par fail hokar `false` lautata hai aur `marks` `86` hi rehte hain. Dhyan do ki `Subject(String name)` `String` field ko bhi guard karta hai—`null` ya blank naam par `IllegalArgumentException` throw hota hai.

Aakhiri example mein `Wallet` ka constructor negative opening balance ko `0` par clamp karta hai, `add()` `Math.addExact` se `int` overflow rokta hai, aur same-class method (`transferTo`) doosre `Wallet` instance ke `other.balance` ko seedhe access karta hai.

```java ClosedWallet.java run
public class ClosedWallet {
    public static void main(String[] args) {
        // a negative opening is stored as 0; same-class methods can access other.balance
        Wallet card = new Wallet(-50);
        System.out.println(card.getBalance());
        card.add(20);
        System.out.println(card.getBalance());

        Wallet spare = new Wallet(5);
        spare.transferTo(card, 5);
        System.out.println(card.getBalance() + " " + spare.getBalance());

        try {
            card.add(Integer.MAX_VALUE);
        } catch (ArithmeticException e) {
            System.out.println("Overflow blocked");
        }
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
        balance = Math.addExact(balance, rupees);
    }

    void transferTo(Wallet other, int rupees) {
        if (rupees < 0 || rupees > balance) {
            return;
        }
        balance -= rupees;
        other.balance = Math.addExact(other.balance, rupees); // same-class private access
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
25 0
Overflow blocked
```

Kyunki constructor negatives clamp karta hai, `add()` negatives reject karke `Math.addExact` se `int` overflow (jo warna negative wrap kar deta) rokta hai, aur `transferTo` `other.balance` ko guard karta hai, ab koi bhi rasta `balance` ko `0` se neeche nahi le ja sakta.

### Khud try karo

`setMarks(86)` ke `true` return karne ke baad aap `setMarks(-1)` call karte ho aur phir `line()`. `setMarks(-1)` kya return karega, aur `line()` kya print karega?

:::answer
`setMarks(-1)` `false` return karega, aur `line()` ab bhi `Meera 86` print karega. `-1 < 0` hone ke kaaran guard `marks` overwrite kiye bina return kar jaata hai.
:::

## Common mistakes

- Fields ko `private` karke bina kisi validation ke blind getters/setters bana dena—isse protection nahi, sirf extra boilerplate milta hai.
- Validation checks ko class ke andar rakhne ke bajay sirf `main` ya controller mein lagana, jisse doosre callers galat data likh sakte hain.
- Getter se mutable `List`, array, ya `StringBuilder` seedhe return kar dena, jisse caller aapke methods ko bypass karke internal state badal sakta hai.
- Yeh maan lena ki ek hi `.java` file ki alag top-level classes ek-doosre ke `private` fields padh sakti hain; `private` declaring class (aur uske nestmates—ek hi top-level class ke andar ki nested classes) tak scoped hota hai.
- `marks` jaise numbers validate karna par `String` parameters par check bhool jaana, jisse `null` ya blank naam andar aa sakta hai.

## Summary

- Mutable fields ko `private` rakho taaki bahar ka code aapki class ke rules bypass na kar sake.
- Constructors aur mutator methods dono mein validation lagao taaki galat state kabhi store hi na ho.
- Bina validation ke `private` sirf extra code hai—invariant check hi data ko sach mein bachata hai.
- Getters se primitives (`int`) ya immutable types (`String`) return karna safe hai; mutable objects ki defensive copy do.
- `private` access ko declaring class (aur uske nestmates—usi top-level class ke andar ki nested classes) tak limit karta hai, ek hi `.java` file ki alag top-level classes tak nahi; usi class ke andar ke methods doosre instance ke `private` field (jaise `other.balance`) ko access kar sakte hain.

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
Nahi. `private` declaring class (aur uske nestmates—ek hi top-level class ke andar ki nested classes) tak scoped hota hai, `.java` file ki alag top-level classes tak nahi. `MessAccount` ko `card.getBalance()` use karna hoga.
:::

:::qa
Getter se `int` ya `String` return karna safe kyun hai, jabki `List` nahi?
---
`int` copy by value se jaata hai aur `String` immutable hai, isliye caller object ki state nahi badal sakta. Mutable `List` return karne par caller `.add()` ya `.clear()` se internal state directly badal sakta hai, isliye defensive copy return karni chahiye.
:::

:::qa
Validation kahan honi chahiye—controller/`main` mein ya class ke andar?
---
Class ke andar (constructors aur mutators mein). Sirf ek call site par validate karne se object tab vulnerable rehta hai jab koi aur caller use banata ya update karta hai.
:::

### Interview me ye bolo:

- "Encapsulation ka matlab sirf `private` fields nahi, balki constructor aur methods mein validation laga kar invalid state ko rokna hai."
- "Bina check wale blind getters-setters bana dena weak encapsulation hai kyunki koi bhi galat value set kar sakta hai."
- "Agar andar mutable list ya array ho, to getter se defensive copy ya unmodifiable view hi bahar dena chahiye."
