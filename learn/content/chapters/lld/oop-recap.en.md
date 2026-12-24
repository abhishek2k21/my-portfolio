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

If a wallet balance is public, any other class can set it to zero and bypass the check inside `spend`. Similarly, a bike and a cab charge different fares, so the caller should not have to write an `if` at every call site. Interviewers often ask about class, object, encapsulation, and polymorphism as distinct concepts. In real production code, payment modules never expose a balance as a raw field; instead, they provide a single method that rejects the transaction when funds are low.

## Definition

An object hides its internal data and allows changes only through its methods—a rule known as encapsulation. A class serves as the blueprint, and `new` constructs an individual object from that blueprint. On `WalletBox`, the `paise` field is `private`, so callers invoke `spend` rather than assigning the field directly.

As a quick example, suppose the wallet starts at 100: calling `spend(40)` returns `paid 60`, and calling `spend(80)` next returns `blocked 60` because 80 exceeds 60, leaving the balance at 60.

## How it works

### A class is the blueprint, an object is one sample

`WalletBox` declares that every instance will have a `paise` field and a `spend` method. Until `new WalletBox(100)` executes, no balance exists in memory. Calling `new` allocates one object, and the constructor initializes its `paise` to 100. A second `new` creates a separate object: both share the same class code, but they do not share `paise`, so calling `spend` on one wallet never alters the balance in the other. In an interview, describe the class as the blueprint and the object as one live instance built from it. Note that the `wallet` variable inside `main` is not the object itself—it is a reference pointing to the object that `new` created.

A field only exists once its object exists. While the class file sits on disk, the balance lives inside the object allocated in memory at runtime. Two wallets can hold 100 and 40 simultaneously while running the exact same `spend` code, and whichever object's reference you call determines whose `this.paise` gets deducted. Naming the class alone does not create a balance.

### A private field keeps the rule with the compiler

If `paise` were public, a caller could write `wallet.paise = wallet.paise - 80` when the wallet only held 60, and the compiler would allow it. The validation rule would exist in `WalletBox`, yet the caller would skip right past it. Marking the field `private` tells the compiler to hide it outside the class so only methods of `WalletBox` can read or modify it. Inside `spend`, the first check is `cost > paise`: if the cost is higher, the method leaves the field untouched and returns `"blocked "` followed by the remaining balance; otherwise, it runs `paise -= cost` and returns `"paid "` followed by the updated balance.

On the first call, `spend(40)`, 40 is not greater than 100, so the field drops to 60 and the method returns `paid 60`. On the second call, `spend(80)`, 80 exceeds 60, so the subtraction is skipped and the method returns `blocked 60` while the field remains at 60. That refusal is an intentional part of the design—a method with only a happy path cannot enforce a rule, and a caller that ignores the return value will never know the payment failed. Printing both lines in `main` demonstrates both outcomes: first a successful deduction, then a blocked attempt showing the untouched balance.

The `cost > paise` boundary is exact. Calling `spend(60)` when the balance is 60 succeeds because 60 is not greater than 60, reducing the field to 0 and returning `paid 0`. Spending the exact remaining balance is allowed, whereas even one unit more is blocked. Because that boundary lives in the class itself, callers never have to guess it.

### One method name, two bodies

The `RideKind` interface requires a `fare(int km)` method, so any class that `implements RideKind` must provide it. `BikeRide` returns `10 + 5 * km` (30 for 4 km), while `CabRide` returns `40 + 12 * km` (88 for 4 km). Even though the caller's variable is typed as `RideKind`, the actual object at runtime is either a `BikeRide` or a `CabRide`, so the call invokes that object's implementation rather than an empty interface signature. This is polymorphism.

Because of this, the caller needs no `if` statement. Adding a new ride type simply means writing a new class that implements the interface, leaving existing caller code untouched. Inheritance works well here because both rides share a clear contract: take kilometres and return a fare. Avoid using `extends` just to share helper code between unrelated classes; build a shared parent only when every child can answer the same call without surprising the caller.

An interface cannot be instantiated on its own—`new RideKind()` will not compile. However, `new BikeRide()` creates a concrete object that can be held in a `RideKind` variable. At compile time, the compiler verifies that the class implements `fare`; at runtime, the JVM checks which object sits behind the reference and runs its method body. That is why `bike.fare(4)` and `cab.fare(4)` look identical at the call site yet print different results.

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
