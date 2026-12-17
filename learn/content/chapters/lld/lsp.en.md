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

The caller holds the parent type and asks `fare` for a number. If the bike returns `20` and the cab returns `60`, the caller can add both as numbers. If the child throws on that same call, the caller's next sum never runs. An interviewer asks for this difference in substitution. Where you'll see this in a real job, a different price is allowed. A child does not break, with an exception, the number the parent returned.

## Definition

A subclass does not surprise a caller who holds the parent type. In English this rule is called Liskov substitution. The parent returns a number from `fare`. A bike and a cab can return different numbers, because both still return a fare. A method that throws where the parent returned a fare is the break. The caller read a number, not an exception.

A small example: at four kilometres the bike is `20` and the cab is `60`. The broken child reports `break`.

## How it works

### A different fare is allowed

`Ride.fare` returns `10 * km`. At four kilometres the parent returns `40`. `Bike` replaces that method with `5 * km`, so four gives `20`. `Cab` returns `15 * km`, so four gives `60`. The two numbers differ. Both are `int`. The caller's variable type is `Ride`. The real object is `Bike` or `Cab`. The call goes to the object's body. The parent's plain `10 * km` runs only when the object really is a `Ride`.

This is not a surprise. The caller read a promise that `fare` returns a number. The bike returns a number. The cab returns a number. The price formula belongs to the child. Changing the formula does not break the contract, as long as the return type and the meaning stay a fare. The caller can add `20` and `60`, print them, or compare them. The caller should not have to know whether the inside is `5` or `15`. The caller knows a number will arrive.

`@Override` tells the compiler that the name and the arguments match the parent. A wrong spelling creates a new method, and the parent's body keeps running in hiding. In this sample the spelling is right. The bike does not run the parent's `10 * km`. The cab does not either. Both run their own formula, and the caller receives a number.

### A throw is the break

`BrokenCab.fare` throws `IllegalStateException`. The parent `Ride` returns a number on that same signature. A caller who holds `Ride` uses `ride.fare(4)` as a number. The throw breaks that line. The next line, the one that adds the number, never runs. That is the break in substitution. A different price was not the break. The exception is the break.

The sample first runs `fare(4)` on a plain `Ride`. The line is `40`, because `10 * 4` is `40`. Then the variable's type is `Ride` again, and the object is `BrokenCab`. `fare(4)` throws. The `catch` prints `break`. The `catch` is there so the program can show the sample. A real caller, who knows only the parent, does not write this catch for every child. That caller expects a number. The child breaks that expectation with an exception.

The fix is that the child also returns a number, the way the bike and the cab do. A higher fare is allowed. Null, or a throw, or an empty string in place of the parent's number, is not allowed. Here the return is `int`, so there is no path to a string. The throw is the path that still breaks the caller after the code compiles. A checked exception is not on the parent's signature. `IllegalStateException` is unchecked, so the compiler does not stop the child. The rule sits past the compiler. The contract the caller read is a number.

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
