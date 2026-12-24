---
title: "LSP"
slug: lsp
section: lld
description: "A caller who holds the parent type is not surprised by the child. A bike fare and a cab fare can differ. A throw breaks that fare."
tags: ["lsp", "subclass", "fare"]
code: java
template: concept
---

## Why it matters

A caller holding a parent reference asks `fare` for a number. If a bike returns `20` and a cab returns `60`, the caller can safely add or compare both results as numbers; if a subclass throws an exception on that same call, the caller's calculation crashes before it can finish. Interviewers ask about this distinction to test whether you truly understand substitution. In real code, returning a different price is completely valid, whereas breaking the parent's contract with an unexpected exception violates LSP.

## Definition

A subclass should never surprise a caller that holds the parent type—a rule known as the Liskov Substitution Principle (LSP). Because `Ride.fare` promises to return a number, `Bike` and `Cab` can return different numbers and still honor that contract. By contrast, a subclass that throws an exception where the parent returned a fare breaks substitution, because the caller expected a number, not a crash.

As a quick example, at 4 km `Bike` returns `20` and `Cab` returns `60`, while `BrokenCab` triggers `break`.

## How it works

### A different fare is allowed

`Ride.fare` returns `10 * km`, so at 4 km a plain `Ride` gives `40`. `Bike` overrides it with `5 * km` (`20` at 4 km), and `Cab` overrides it with `15 * km` (`60` at 4 km). Even though the caller's variable is typed as `Ride`, the runtime object is a `Bike` or a `Cab`, so the call dispatches to the child's implementation; the parent's `10 * km` runs only when the object itself is a plain `Ride`.

None of this surprises the caller. The caller only relies on the promise that `fare` returns an `int`, and both `Bike` and `Cab` fulfill that promise. Each subclass owns its pricing formula, so changing the multiplier leaves the contract intact as long as the return type and meaning remain a fare. The caller can add `20` and `60`, print them, or compare them without ever needing to know whether `5` or `15` sits inside.

Adding `@Override` tells the compiler to verify that the method name and parameter list match the parent. Without it, a typo silently creates an unrelated method while the parent's `10 * km` keeps running unnoticed. Because `@Override` is present here, both `Bike` and `Cab` reliably run their own formulas and return numbers.

### A throw is the break

`BrokenCab.fare` throws an `IllegalStateException` on the exact same signature where `Ride` returns an `int`. Any caller holding a `Ride` reference expects `ride.fare(4)` to evaluate to a number, so the exception aborts that line and prevents the rest of the caller's logic from running. That is the LSP violation—not the different price, but the unexpected throw.

In the example, `plain.fare(4)` runs on a `Ride` and prints `40`, and then `broken.fare(4)` runs on a `BrokenCab` inside a `Ride` variable, throwing so the `catch` block prints `break`. That `try/catch` only exists so the demo can print both outcomes; a real caller that only knows about `Ride` would never wrap every call in a `catch` just in case a subclass misbehaves.

The fix is for every subclass to return a valid number, just like `Bike` and `Cab` do. A higher or lower fare is fine, whereas returning `null`, an empty string, or throwing where the parent returns a number is not. Here, `int` already prevents returning a string, so an unchecked `IllegalStateException` is the one path that slips past the compiler—the parent has no `throws` clause, yet the compiler does not stop an unchecked exception. Enforcing LSP therefore goes beyond what the compiler checks: the contract is a number.

| | Different fare | Throw |
| --- | --- | --- |
| What it is | The child returns a number, at a different price | The child throws where the parent returned a number |
| Syntax | `return 5 * km` | `throw new IllegalStateException` |
| When to use | A bike fare and a cab fare differ | Never, when the caller holds the parent |
| Speed or memory | One multiply | The caller's next sum stops |
| Common pitfall | Treating the formula as a broken contract | Treating an unchecked throw as safe |

When the parent type should return a number, take a number from the child, because a different price is allowed and a throw breaks the caller.

## Example

What will the bike and the cab return at four kilometres? Guess both numbers before the output.

```java FareOk.java run
class Ride {
    int fare(int km) {
        return 10 * km;
    }
}

class Bike extends Ride {
    @Override
    int fare(int km) {
        return 5 * km;
    }
}

class Cab extends Ride {
    @Override
    int fare(int km) {
        return 15 * km;
    }
}

public class FareOk {
    public static void main(String[] args) {
        // A bike fare and a cab fare can differ. Both still return a fare.
        Ride bike = new Bike();
        Ride cab = new Cab();
        System.out.println(bike.fare(4));
        System.out.println(cab.fare(4));
    }
}
```

**Expected output**

```output
20
60
```

The type of `bike` is `Ride` and the object is `Bike`. `5 * 4` is `20`. The object of `cab` is `Cab`. `15 * 4` is `60`. The parent's `10 * 4` did not run here, because the object is the child. Both lines are numbers. The caller can add them. This is a different price, not a break.

Now the parent returns a number, and the child throws. Guess whether the second line will be a number or `break`, before the output.

```java FareBreak.java run
class Ride {
    int fare(int km) {
        return 10 * km;
    }
}

class BrokenCab extends Ride {
    @Override
    int fare(int km) {
        throw new IllegalStateException("no fare");
    }
}

public class FareBreak {
    public static void main(String[] args) {
        // The parent returns a fare. This subclass throws, which breaks the caller.
        Ride plain = new Ride();
        Ride broken = new BrokenCab();
        System.out.println(plain.fare(4));
        try {
            System.out.println(broken.fare(4));
        } catch (IllegalStateException ex) {
            System.out.println("break");
        }
    }
}
```

**Expected output**

```output
40
break
```

`plain.fare(4)` is `10 * 4`, so it is `40`. The type of `broken` is `Ride` and the object is `BrokenCab`. `fare` throws. The `catch` prints `break`. The number line never ran on that object. A caller who knows only the parent finds this exception a surprise.

Try it yourself. What does `fare(2)` return on `Ride cab = new Cab()`, and why is that not a throw?

:::answer
`30`. `Cab` returns `15 * km`, so two kilometres are `30`. The return is `int`, like the parent. The price differs, and the contract is the same. `BrokenCab` would throw on this call, so that is the break. `Cab` returns a number, so the caller can keep it on the parent type.
:::

## Common mistakes

- Calling a different bike fare and cab fare a break. Both return a number.
- Making the child throw in place of the parent's number. The caller's next sum stops.
- Sticking a `catch` on every parent call so a child can throw in hiding. The contract is a number.
- Removing `@Override` and writing a new spelling. The parent's body keeps running in hiding.
- Running the body of the variable's type. The call goes to the object that `new` built.

## Summary

- **Parent.** `Ride.fare` returns a number. A plain object returns `40` at four kilometres.
- **Bike.** On the `Ride` type, `Bike` returns `20` from `5 * 4`. That is a number.
- **Cab.** `Cab` returns `60` from `15 * 4`. A different price does not break the contract.
- **Break.** `BrokenCab` throws, so the caller hears `break`, not a number.
- **Caller.** Whoever holds the parent type should receive the same `int` the parent promised.

The next chapter is ISP and DIP, where a small `PayPort` holds only `pay` and checkout receives it from outside.

## Practice

1. What is `fare(4)` on `Ride bike = new Bike()`, and why does the parent's `10 * km` not run?

:::answer
`20`. The object is `Bike`, so `5 * 4` runs. The variable's type `Ride` does not choose the body of the call. `@Override` puts the child's body on the parent's signature. A number arrives, so the caller is not surprised. The cab returns `60` the same way.
:::

2. Why is `BrokenCab` a break on the parent type, while a cab at `60` is not a break?

:::answer
The parent promised a number. A cab at `60` is a number, so the caller can continue. `BrokenCab` throws `IllegalStateException`, so the number line never runs. The sample `catch` prints `break`. A real caller, who knows only `Ride`, does not write that catch for every child.
:::

## Interview Q&A

:::qa
What does Liskov substitution say in this fare sample?
---
A caller who holds the parent type `Ride` should get from the child the result the parent promised. The parent returns an `int` from `fare`. The bike returns `20` and the cab returns `60`. Both are numbers, so a different price is allowed. `BrokenCab` throws. That breaks the caller, so that is the break.
:::

:::qa
Why are bike 20 and cab 60 not a surprise?
---
The caller did not read the formula. The caller read that `fare(4)` returns a number. `5 * 4` and `15 * 4` are both `int`. The caller can add them. The parent's `10 * km` runs when the object is a `Ride`. On a child object the child's body runs. Changing the price is substitution. A throw is not substitution.
:::

:::qa
Why does the throw still get out after the code compiles?
---
`IllegalStateException` is unchecked. The parent's signature has no throws clause, and the compiler does not stop the child on this throw. The rule sits past the compiler. The caller treats `ride.fare(4)` as a number. The exception drops the next sum. The sample shows that break by printing `break`.
:::

:::qa
If override is wrong, which body runs?
---
`@Override` makes the compiler match the name and the arguments to the parent. A different spelling creates a new method and the parent's `10 * km` keeps running. The caller expects the child's formula and receives the parent's `40`. In this sample `@Override` is on the bike and the cab, so `20` and `60` come from the child's body.
:::
