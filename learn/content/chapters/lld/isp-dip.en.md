---
title: "ISP and DIP"
slug: isp-dip
section: lld
description: "PayPort has only pay. Checkout depends on that port. main passes CardLane or WalletLane."
tags: ["isp", "dip", "payport"]
code: java
template: concept
---

## Why it matters

If a payment interface also includes refund, invoice, and email methods, every payment lane has to implement methods that checkout never calls. Worse, if the checkout desk instantiates `new CardLane()` itself, even testing a wallet lane forces you to edit the desk's file. Interviewers ask about keeping interfaces small and injecting dependencies from outside as two distinct principles. In real production code, checkout depends on a `PayPort` interface while `main` (or a DI container) passes in the card or wallet implementation; hardcoding concrete class names inside the desk forces you to modify it for every new lane.

## Definition

Keep interfaces focused on only the methods a caller actually needs, and avoid instantiating concrete dependencies with `new` inside high-level classes. The first rule is the Interface Segregation Principle (ISP), and the second is the Dependency Inversion Principle (DIP). Here, `PayPort` defines only `pay`, `CheckoutDesk` depends solely on that port, and `main` supplies `CardLane` or `WalletLane` without the desk ever knowing their concrete names.

As a quick example, card returns `card 100`, wallet returns `wallet 100`, and the same desk also returns `wallet 40` when given a wallet lane.

## How it works

### PayPort has only pay

`PayPort` declares a single method, `pay(int amount)`, leaving out refund, invoice, and email. Inside `charge`, checkout only calls `port.pay(amount)` and needs nothing else. If those extra methods lived on `PayPort`, both `CardLane` and `WalletLane` would be forced to write empty stub bodies—even if the wallet lane does not support refunds, the compiler would still demand the method. Keeping the interface minimal ensures each lane only implements what checkout actually calls.

`CardLane.pay` returns `"card " + amount`, and `WalletLane.pay` returns `"wallet " + amount`. Each lane prepends its own label, while the desk remains unaware of those labels and returns `port.pay(amount)` directly. Calling `charge(100)` yields `card 100` or `wallet 100`, and `charge(40)` yields `wallet 40` or `card 40` without the desk reformatting the amount.

Other capabilities, such as refunds, belong on a separate interface rather than being tacked onto `PayPort`. Only lanes that support refunds implement that second interface, so non-refunding lanes never carry empty dummy methods and callers that only process payments never see refund methods.

### The desk does not construct the concrete class

`CheckoutDesk` holds a `PayPort` field received through its constructor, and `charge` delegates directly to `port.pay(amount)`. Neither `new CardLane()` nor `new WalletLane()` appears anywhere inside the desk; instead, `main` wires `new CheckoutDesk(new CardLane())` or `new CheckoutDesk(new WalletLane())`. Composition happens in `main`, leaving the desk's source identical across both runs.

If the desk constructed `new CardLane()` itself, adding a wallet run would force edits to the desk, coupling tests and new lanes to the same file. Injecting the lane from outside prevents the desk from depending on concrete lane classes: both the high-level desk and the low-level lanes depend on the `PayPort` abstraction, while `main` wires them together.

Notice that `charge` does not pass `amount` through a validation gate—checking amounts is not this chapter's focus. The goal here is separating who calls the port from who supplies the implementation, so `40` passes straight through to `pay` and prints the lane's label and number.

Because the `port` field is `private final`, the implementation passed to the constructor cannot be swapped by `charge`, binding each desk instance to one lane. A second desk can take a different port, so card and wallet desks operate independently without interfering with each other. Finally, `pay` is `public` in `CardLane` and `WalletLane` because interface methods are public contracts visible across classes, allowing the desk to invoke `port.pay` through the interface and return `card 100` and `wallet 100` from separate desk objects.

| | PayPort | new CardLane inside the desk |
| --- | --- | --- |
| What it is | The desk calls the interface | The desk builds the concrete class |
| Syntax | `CheckoutDesk(PayPort port)` | `new CardLane()` inside the desk's method |
| When to use | When the lane can change | When the lane is always the same one |
| Speed or memory | One call through the interface | A direct call, with no swap |
| Common pitfall | Adding refund on the interface | The desk gets edited for wallet |

When the lane can change, choose `PayPort`, because the desk's source stays the same and the interface keeps only `pay`.

## Example

What will the card lane and the wallet lane say for `charge(100)`? Guess both lines before the output.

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
        // Checkout depends on PayPort. main passes CardLane or WalletLane.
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

The first desk holds `CardLane`. `pay` returns `card 100`. The second desk holds `WalletLane`. `pay` returns `wallet 100`. `CheckoutDesk.charge` is only `port.pay` both times. What changed is the argument in `main`, not the body of the desk. Refund is not on the interface, so the lane does not write it.

Now `main` passes wallet at `40` first, then card at `40`. Guess whether the desk's source stays the same, before the output.

```java LanePass.java run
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

public class LanePass {
    public static void main(String[] args) {
        // The desk calls pay only. main passes the lane.
        System.out.println(new CheckoutDesk(new WalletLane()).charge(40));
        System.out.println(new CheckoutDesk(new CardLane()).charge(40));
    }
}
```

**Expected output**

```output
wallet 40
card 40
```

The first line is wallet, because `main` passed `WalletLane`. The second line is card, because `main` passed `CardLane`. The amount is `40`. `charge` hands it to `pay`. The desk did not write `new WalletLane()` inside. The interface is small, only `pay`.

Try it yourself. What does `new CheckoutDesk(new CardLane()).charge(40)` return?

:::answer
`card 40`. The lane joins the amount into the string. The desk does not format the amount again. `PayPort` has only `pay`, so refund is not on this call. `main` passed `CardLane`. The desk did not construct it.
:::

## Common mistakes

- Putting refund on `PayPort` when checkout only calls `pay`.
- Writing `new CardLane()` inside the desk, then editing the desk for wallet.
- Writing the words `card` or `wallet` inside `charge`. Those words live on the lanes.
- Formatting the amount again in the desk. The lane builds the string.
- Telling the two lanes apart with one `if`. `main` passes a different object.

## Summary

- **PayPort.** The interface has only `pay`. Refund is not in this contract.
- **Desk.** `CheckoutDesk` takes a `PayPort`. `charge` only calls `port.pay`.
- **main.** `CardLane` returns `card 100`. `WalletLane` returns `wallet 100`.
- **40.** The same desk returns `wallet 40` and `card 40` when `main` changes the lane.
- **new outside.** The desk does not construct the concrete class. `main` passes the object.

The next chapter is UML, where a class box shows the name, the fields, and the methods.

## Practice

1. If you write `if (port is card)` inside `CheckoutDesk`, what gets edited for a new lane?

:::answer
The desk's file opens, because the new word has to join that `if`. In the `PayPort` design the new lane is a new class that implements `pay`. `main` passes it to the constructor. `charge` stays as it is, only `port.pay(amount)`. The desk does not learn the lane's name.
:::

2. Wallet does not refund, and `PayPort` has `refund`. What will the compiler ask for?

:::answer
`WalletLane` will have to write a body for `refund`, even an empty one. Checkout never calls that method. A small `PayPort` keeps only `pay`, so wallet does not give it the extra method. Refund can live on a separate interface, not on this port.
:::

## Interview Q&A

:::qa
Where does interface segregation show up on this PayPort?
---
`PayPort` has only `pay`. `CheckoutDesk.charge` calls that. Refund, invoice, and email are not on the interface, because the desk does not use them. A fat interface asks every lane for an empty body. A small interface makes the lane write only the work the caller really calls.
:::

:::qa
How is dependency inversion different from a concrete new?
---
`CheckoutDesk` does not construct `CardLane`. The constructor takes a `PayPort`. When `main` passes card, `charge(100)` returns `card 100`. The same desk with wallet returns `wallet 100`. The desk's source is the same. An inner `new CardLane()` would make the wallet run ask for an edit of the desk. The class above depends on the interface.
:::

:::qa
Why does charge(40) print a different line?
---
`main` passes `WalletLane` first, so the line is `wallet 40`. Then it passes `CardLane`, so the line is `card 40`. `charge` is `port.pay(40)` both times. The desk did not give the amount a new format. The lane joined the word and the number. The desk's body is the same for both lines.
:::

:::qa
Why does refund go on a separate interface?
---
Checkout does not call refund. Put it on `PayPort` and both `CardLane` and `WalletLane` must write the method. Even when wallet does not refund, the compiler asks for it. The other interface is for the lanes that do refund. A lane that only pays stays on the small `PayPort`.
:::
