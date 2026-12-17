---
title: "Class, object, and encapsulation"
slug: oop-recap
section: lld
description: "A wallet keeps its balance private. spend(40) prints paid 60, and spend(80) prints blocked 60."
tags: ["class", "encapsulation", "polymorphism"]
code: java
template: concept
---

## Why it matters

If a wallet balance is public, any other class can set it to zero, and the check inside `spend` never runs. A bike and a cab charge different fares, and the caller should not write an `if` at every call. An interviewer asks about class, object, encapsulation, and polymorphism as separate ideas. Where you'll see this in a real job: payment code does not hand the balance out as a raw field. It offers one method, and that method refuses the change when the money is short.

## Definition

An object hides its data and changes that data only through a method. The English term for this rule is encapsulation. A class is the blueprint. `new` builds one object from that blueprint. The `paise` field on `WalletBox` is private. The caller calls `spend`. The caller does not assign the field.

Tiny example: the wallet starts at 100. `spend(40)` returns `paid 60`. `spend(80)` returns `blocked 60`, because 80 is greater than 60. The field stays at 60.

## How it works

### A class is the blueprint, an object is one sample

`WalletBox` says there will be a field named `paise` and a method named `spend`. Until `new WalletBox(100)` runs, there is no balance in memory. `new` builds one object, and the constructor sets `paise` to 100. A second `new` is a second object. Both objects share the class code. They do not share `paise`. A `spend` on one wallet does not change the number in the other. In an interview, call the class the blueprint. Call the object one running sample of that blueprint. The variable `wallet` inside `main` is not the object. It is a reference. The reference points at the object `new` built.

A field exists when the object exists. The class file stays on disk. The balance does not live in that file. The balance lives in the object the program builds while it runs. Two wallets can hold 100 and 40 at the same time. Both use the same `spend` source. The number that drops belongs to the object whose reference you called. `this.paise` is that field. If you stop after saying the class name, you have not built a balance yet.

### A private field keeps the rule with the compiler

If `paise` were public, a caller could write `wallet.paise = wallet.paise - 80` while the box held only 60. The compiler would not stop it. The rule was in the source, and the caller skipped it. `private` tells the compiler the field is invisible outside the class. Only methods of `WalletBox` may read or write it. Inside `spend`, the first check is `cost > paise`. When the cost is greater, the method leaves the field alone and returns `"blocked "` plus the number that is still there. When the cost is smaller or equal, the method does `paise -= cost` and returns `"paid "` plus the new number.

The first call is `spend(40)`. 40 is not greater than 100. The field becomes 60. The return is `paid 60`. The second call is `spend(80)`. 80 is greater than 60. The assignment does not run. The return is `blocked 60`. The field is still 60. That refusal is part of the design. A method with only a happy path does not give the class a rule. A caller that ignores the return never learns that the pay stopped. That is why `main` prints both lines. The first line is success. The second line is a refusal, and the number is the one still in the field.

The check `cost > paise` is strict. `spend(60)` while the field is 60 does go through, because 60 is not greater than 60. The field becomes 0 and the return is `paid 0`. An equal cost is allowed. One rupee more is blocked. That boundary is written in the program. The caller does not guess it.

### One method name, two bodies

The `RideKind` interface asks for `fare(int km)`. A class that says `implements RideKind` must provide that method. `BikeRide` returns `10 + 5 * km`. `CabRide` returns `40 + 12 * km`. For four kilometres the bike is `10 + 20`, which is 30. The cab is `40 + 48`, which is 88. The caller's variable type is `RideKind`. The real object is a `BikeRide` or a `CabRide`. The call runs the object's body, not an empty body of the variable's type. The English term for this is polymorphism.

The caller does not write an `if`. A new ride arrives when a new class implements the interface. The old caller's source stays as it was. Inheritance fits here because both rides share one contract: take kilometres, return a fare number. If two classes only share a name and the method means something else, `extends` is the wrong tool. Do not build a parent for a shared helper. Build a parent when every child can answer the same question without surprising the caller.

An interface is not itself an object. `new RideKind()` does not compile. `new BikeRide()` is an object, and that object can sit in an interface variable. The compiler checks that the class provided `fare`. The runtime checks which object sits behind the variable, and that object's body runs. The print changes when the object changes. The caller lines `bike.fare(4)` and `cab.fare(4)` have the same shape.

| | Private field | Public field |
| --- | --- | --- |
| What it is | The number changes only inside the method | Any class can write the field directly |
| Syntax | `private int paise` and `spend` | `public int paise` and a direct assign |
| When to use | There is a rule, such as money must not go short | The value has no check |
| Speed or memory | One method call and one compare | A direct write, with no check |
| Common pitfall | Ignoring the return and assuming the pay happened | A caller sets the balance negative |

Pick a private field when the number has a rule, because only `spend` can refuse. Pick a public field when the value has no refusal.

## Example

The wallet starts at 100. After the first `spend(40)`, how many paise remain, and does the second `spend(80)` move the field to 20 or leave it at 60? Guess both lines before the output.

```java AccountBox.java run
class WalletBox {
    private int paise;

    WalletBox(int paise) {
        this.paise = paise;
    }

    String spend(int cost) {
        if (cost > paise) {
            return "blocked " + paise;
        }
        paise -= cost;
        return "paid " + paise;
    }
}

public class AccountBox {
    public static void main(String[] args) {
        // Private balance. Callers use spend, not the field.
        WalletBox wallet = new WalletBox(100);
        System.out.println(wallet.spend(40));
        System.out.println(wallet.spend(80));
    }
}
```

**Expected output**

```output
paid 60
blocked 60
```

The first line is `paid 60`. 40 left 100, and 60 remained. The second line is `blocked 60`. 80 is greater than 60, so `paise -= cost` did not run. The print shows 60 because the field is still 60. `blocked 20` would be wrong, because the method did not subtract.

Now a bike and a cab, both for four kilometres. Both variables have type `RideKind`. Will the numbers match, or differ? Guess both lines before the output.

```java RideFare.java run
interface RideKind {
    int fare(int km);
}

class BikeRide implements RideKind {
    public int fare(int km) {
        return 10 + 5 * km;
    }
}

class CabRide implements RideKind {
    public int fare(int km) {
        return 40 + 12 * km;
    }
}

public class RideFare {
    public static void main(String[] args) {
        // One RideKind reference, two classes, both quoted for 4 km.
        RideKind bike = new BikeRide();
        RideKind cab = new CabRide();
        System.out.println("bike " + bike.fare(4));
        System.out.println("cab " + cab.fare(4));
    }
}
```

**Expected output**

```output
bike 30
cab 88
```

`bike.fare(4)` runs on a `BikeRide` object. `10 + 5 * 4` is 30. `cab.fare(4)` runs on a `CabRide` object. `40 + 12 * 4` is 88. The caller did not write the vehicle name in an `if`. The caller called the method. The print differs because the object differs.

Try it yourself. The wallet is 100. The first call is `spend(100)`. The second call is `spend(1)`. What are the two lines?

:::answer
The first line is `paid 0`. 100 is not greater than 100, so the whole balance is taken. The second line is `blocked 0`. 1 is greater than 0, so the field stays at 0 and the method does not subtract.
:::

## Common mistakes

- Leaving `paise` public, so any caller can set it to zero or to a negative number.
- Reading the `blocked` line as a subtraction. The second `spend(80)` leaves the field at 60.
- Writing an `if` at every call site when `fare` can be overridden.
- Treating the class and the object as the same thing. The class is the blueprint. The wallet in `main` is one object.
- Dropping the return value. The caller then never learns that the pay stopped.

## Summary

- **Private field.** `paise` changes only inside `spend`, and code outside the class cannot assign it.
- **Refusal.** The second `spend(80)` prints `blocked 60`, and the balance stays at 60.
- **Class and object.** The class is the blueprint, and `new WalletBox(100)` is one object with its own balance.
- **Shared method.** Bike and cab share `fare`, and for 4 km they return 30 and 88.
- **Caller.** A `RideKind` variable does not ask the class name with an `if`. The object's body runs.

The next chapter is SRP and OCP. One class keeps one job, and a new rule is a new class.

## Practice

1. A `WalletBox` starts at 50. After `spend(20)`, what does `spend(40)` return, and what does the field hold?

:::answer
The first call returns `paid 30`, because 20 is less than 50 and 30 remains. The second call returns `blocked 30`. 40 is greater than 30, so the field stays at 30. `paid 10` would be wrong, because the assignment does not run on the refusal branch.
:::

2. The line is `RideKind ride = new CabRide();` and you call `ride.fare(4)`. What is the number, and why is it not the bike number?

:::answer
The number is 88, because `40 + 12 * 4` is the cab body. The variable type is `RideKind`, and the object is a `CabRide`. The method runs the object's body. The bike number 30 arrives only when the object is a `BikeRide`. The type name alone does not pick the number.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint. It says what the field will be called and what the method will do. An object is built with `new`, as in `new WalletBox(100)`, and it has its own balance. Two objects can share one class and hold different balances. The variable is not the object. The variable is a reference to the object.
:::

:::qa
What does encapsulation protect in this wallet?
---
It protects the rule that the balance must not go negative. `paise` is private, so a caller cannot assign the field directly. `spend` subtracts the cost only when the cost is not greater than the balance. `spend(80)` when 60 remains returns `blocked 60` and leaves the field alone. Without a private field, that rule would depend on every caller remembering it.
:::

:::qa
What is polymorphism in the ride program?
---
The caller's variable type is `RideKind`, and the method name is `fare`. `BikeRide` returns 30 for 4 km. `CabRide` returns 88 for 4 km. The compiler checks the interface. The runtime runs the object's body. The caller does not write an `if` on the vehicle. A new ride is a new class, not an edit of the old caller.
:::

:::qa
What does a public balance break?
---
Any class can set `paise` to 0 or to a negative number and skip `spend`. The compiler does not stop that, because a public field is visible outside the class. The printed line is then no longer the rule. It is only the number someone else wrote. A private field and one method close that door.
:::
