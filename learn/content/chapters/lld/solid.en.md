---
title: "SOLID"
slug: solid
section: lld
description: "The amount check is one class and the receipt is another. Checkout depends on PayPort, and the lane is passed in."
tags: ["solid", "interface", "single-responsibility"]
code: java
template: concept
---

## Why it matters

A checkout class that checks the amount, writes the receipt, and knows every payment vendor changes for a different reason every week. An interviewer asks for five letters. The sample only needs one split and one small interface. Where you'll see this in a real job: the checkout desk does not write a vendor class name inside itself. It takes a port, and `main` passes a card lane or a wallet lane in from outside.

## Definition

SOLID is the name of five rules that let a class change for one reason. The English term is SOLID. The caller does not build the concrete class with `new` on the inside. It takes a small interface, and the real object arrives from outside.

Tiny example: `AmountGate` says `reject` for amount `0` and `ok` for `100`. `ReceiptLine` is a separate class. It writes `order-12 100`. The check and the print do not sit in one class.

## How it works

### One reason, one class

S is short for single responsibility. One reason to change. The amount rule says an amount of `0` or less is `reject`, and anything else is `ok`. The receipt rule says how a name and a number join into one line. Those are two reasons. `AmountGate.check` only looks at `amount <= 0`. It does not know the name. `ReceiptLine.line` only returns `name + " " + amount`. It does not know that zero is a reject.

`main` first prints `gate.check(0)`. That is `reject`. Then it joins `gate.check(100)` to `receipt.line("order-12", 100)` with one space. The check returns `ok`. The line returns `order-12 100`. The space in the middle is added by `main`, not by the receipt. The full print is `ok order-12 100`. If the format changes, only `ReceiptLine` changes. If the zero rule changes, only `AmountGate` changes. Putting both in one class makes every edit a risk for both readers.

### A new lane is a new class

O is short for open-closed. New behaviour arrives as a new class. The old desk source stays closed. `PayPort` has one method, `pay(int amount)`. `CardLane` returns `card ` plus the amount. `WalletLane` returns `wallet ` plus the amount. `CheckoutDesk` holds a `PayPort` field. `charge` only calls `port.pay(amount)`. The words `card` and `wallet` are not inside the desk.

A new lane, such as a UPI lane, is a new class that implements `PayPort`. The desk file stays as it was. `main` passes the new object. That is why the switch is not written inside the desk. A switch opens the old file for every new lane. A class keeps that file closed.

L is short for Liskov. A caller that holds the parent type should not get a surprise from the child. `PayPort` promises that `pay` returns a string. Both lanes do that. If `WalletLane.pay` threw on a positive amount, the desk that calls `port.pay` would break. The caller read the interface, not a throw. A child does not shrink the parent's contract. It does not hide an extra rule, such as even amounts only, on the child.

### A small interface, and depend on the abstraction

I is short for interface segregation. The interface is only as wide as the caller uses. `PayPort` has only `pay`. Refund, invoice, and email are not on it. If those methods were on the interface, every lane would write an empty body. A card lane that does not refund would still owe the compiler a method. A small interface exists so a lane implements only the work the desk calls. A second job can be a second interface. Do not glue it on here.

D is short for dependency inversion. The higher class does not depend on the lower concrete class. Both depend on the interface. `CheckoutDesk` does not `new` a `CardLane`. The constructor takes a `PayPort`. `main` calls `new CheckoutDesk(new CardLane()).charge(100)`. The print is `card 100`. The same desk with `new WalletLane()` returns `wallet 100`. The desk source is the same both times. Composition sits in `main`. If the desk itself wrote `new CardLane()`, a wallet test would require an edit of the desk. The test and the new vendor would then stick to one file.

`charge` does not check the amount again. In this chapter validation belongs to `AmountGate`. Payment belongs to `PayPort`. The two programs are separate files, so one object does not run both rules together. In an interview you can join them: gate first, then the port. Here the prints stay apart so each rule shows on its own line.

| | PayPort | CardLane inside the desk |
| --- | --- | --- |
| What it is | The desk calls an interface | The desk builds the concrete class |
| Syntax | `CheckoutDesk(PayPort port)` | `new CardLane()` inside a desk method |
| When to use | The lane can change | The lane is truly one class and never changes |
| Speed or memory | One virtual call | A direct call, with no swap |
| Common pitfall | Filling the interface with unused methods | A wallet test has to edit the desk |

Pick `PayPort` when the lane can change, because the desk source stays the same. Pick a concrete `new` when the class truly never changes.

## Example

What will amount `0` hear from the gate, and what full line will amount `100` make with the receipt? Guess both lines before the output.

```java ReceiptSplit.java run
class AmountGate {
    String check(int amount) {
        if (amount <= 0) {
            return "reject";
        }
        return "ok";
    }
}

class ReceiptLine {
    String line(String name, int amount) {
        return name + " " + amount;
    }
}

public class ReceiptSplit {
    public static void main(String[] args) {
        // One class checks the amount. Another class prints the receipt line.
        AmountGate gate = new AmountGate();
        ReceiptLine receipt = new ReceiptLine();
        System.out.println(gate.check(0));
        System.out.println(gate.check(100) + " " + receipt.line("order-12", 100));
    }
}
```

**Expected output**

```output
reject
ok order-12 100
```

`check(0)` is `reject`, because `0 <= 0` is true. `check(100)` is `ok`. `line` returns `order-12 100`. `main` joins a space in the middle, so the second line is `ok order-12 100`. The gate did not see the name. The receipt did not see the zero rule.

Now two desks. One holds a card lane, one holds a wallet lane. What will `charge(100)` say? Guess both lines before the output.

```java CheckoutPort.java run
interface PayPort {
    String pay(int amount);
}

class CardLane implements PayPort {
    public String pay(int amount) {
        return "card " + amount;
    }
}

class WalletLane implements PayPort {
    public String pay(int amount) {
        return "wallet " + amount;
    }
}

class CheckoutDesk {
    private final PayPort port;

    CheckoutDesk(PayPort port) {
        this.port = port;
    }

    String charge(int amount) {
        return port.pay(amount);
    }
}

public class CheckoutPort {
    public static void main(String[] args) {
        // The desk depends on PayPort. The concrete lane is passed in.
        System.out.println(new CheckoutDesk(new CardLane()).charge(100));
        System.out.println(new CheckoutDesk(new WalletLane()).charge(100));
    }
}
```

**Expected output**

```output
card 100
wallet 100
```

The first desk holds a `CardLane`. `pay` returns `card 100`. The second desk holds a `WalletLane`. `pay` returns `wallet 100`. `CheckoutDesk.charge` is only `port.pay` both times. What changed is the argument in `main`, not the desk body.

Try it yourself. What does `new CheckoutDesk(new CardLane()).charge(40)` return?

:::answer
`card 40`. The lane joins the amount into the string. The desk does not format the amount again. `40` did not pass through the gate, because this is the second file and `charge` does not validate.
:::

## Common mistakes

- Putting the receipt text inside `AmountGate.check`, so the format and the rule change together.
- Teaching the desk the words `card` and `wallet`. Those words live on the lanes.
- Putting methods on the interface that only one lane uses.
- Making a child throw from a method the parent promised would return a string.
- Writing `new CardLane()` inside the desk, then editing the desk for a wallet.

## Summary

- **One reason.** `AmountGate` checks the amount, and `ReceiptLine` only builds the line of name and number.
- **Reject.** Amount `0` is `reject`. Amount `100` with the receipt prints `ok order-12 100`.
- **Port.** `CheckoutDesk` takes a `PayPort`. `charge` only calls `port.pay`.
- **Lane.** Card returns `card 100`. Wallet returns `wallet 100`. The desk source stays the same.
- **Contract.** The child returns a string from `pay`. It does not break the parent promise with a throw.

The next chapter is UML, where a class box shows the name, the field, and the method.

## Practice

1. What does `AmountGate.check(-5)` return, and why does `ReceiptLine` not run for this question?

:::answer
The return is `reject`. `-5 <= 0` is true, so the `ok` branch does not run. The receipt is a separate class and this call never uses it. Format code is not part of the validation rejection.
:::

2. If you write `if` inside `CheckoutDesk` to detect a card port, what has to be edited for a new UPI lane?

:::answer
The desk file opens, because the new word has to join that `if`. In the `PayPort` design, UPI is a new class that implements `pay`. `main` passes it to the constructor. `charge` stays as it is, only `port.pay(amount)`.
:::

## Interview Q&A

:::qa
Where does single responsibility show in this sample?
---
`AmountGate` only decides whether the amount is greater than `0`. `ReceiptLine` only joins a name and a number into one line. The two have different reasons to change. A change to the zero rule changes the gate. A change to the line format changes the receipt. One class that holds both makes every edit touch both jobs.
:::

:::qa
How does open-closed apply to the desk?
---
A new payment lane is a new class that implements `PayPort`. `CheckoutDesk.charge` is not edited. It keeps calling `port.pay`. `main` passes the new object. A switch inside the desk that knows `card` and `wallet` opens the old file for every new lane. The class file stays closed, and a new class opens.
:::

:::qa
How is dependency inversion different from depending on the concrete class?
---
`CheckoutDesk` does not `new` a `CardLane`. The constructor takes a `PayPort`. A card `charge(100)` returns `card 100`. The same desk with a wallet returns `wallet 100`. The desk source is the same. If the desk itself wrote `new CardLane()`, a wallet run would require an edit of the desk. The higher class depends on the interface, not on the lower class.
:::

:::qa
Why are Liskov and a small interface different rules?
---
Liskov says a child must not surprise a caller that holds the parent. `pay` promises a string, so a lane does not throw on a positive amount. A small interface is a separate point. `PayPort` has only `pay`, so every lane does not have to write an empty refund or email body. One rule is about substitution. The other rule is about the width of the interface.
:::
