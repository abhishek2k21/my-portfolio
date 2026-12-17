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

If the interface also has refund, invoice, and email, every lane must write methods that checkout never calls. If the desk itself writes `new CardLane()`, the wallet test opens the desk's file. An interviewer asks for a small interface and an object passed in from outside as separate ideas. Where you'll see this in a real job, checkout takes a `PayPort`, and `main` passes card or wallet. When the desk writes the lane's class name inside, every new lane opens the old file.

## Definition

A small interface keeps only the method the caller uses, and the class above does not construct the concrete class with `new`. In English the first rule is called interface segregation and the second is called dependency inversion. `PayPort` has only `pay`. `CheckoutDesk` depends on that port. `main` passes `CardLane` or `WalletLane`. The lane's name is not inside the desk.

A small example: card returns `card 100`. Wallet returns `wallet 100`. The same desk can also return `wallet 40` on wallet.

## How it works

### PayPort has only pay

`PayPort` asks for one method, `pay(int amount)`. Refund, invoice, and email are not on it. Inside `charge`, checkout only calls `port.pay(amount)`. It does not need a second method. If those methods were on the interface, both `CardLane` and `WalletLane` would have to write an empty body. Even when wallet does not refund, the compiler would ask for the method. The interface is small so a lane writes only the work the desk calls.

`CardLane.pay` returns `card ` and the amount. `WalletLane.pay` returns `wallet ` and the amount. Both return a `String`. The lane's word sits in front of the amount. The desk does not know that word. It returns `port.pay` directly. `charge(100)` is `card 100` on card and `wallet 100` on wallet. `charge(40)` is `wallet 40` or `card 40` the same way. The desk does not format the amount again.

Another job, such as refund, can be another interface. Do not join it onto `PayPort`. The lane that refunds will implement the other interface. The lane that does not refund will not write an empty method to satisfy the compiler. A caller who only asks for pay does not even see refund.

### The desk does not construct the concrete class

`CheckoutDesk` has a `PayPort` field. The constructor takes that port. `charge` calls `pay` on the field. `new CardLane()` is not inside the class. `new WalletLane()` is not either. `main` writes `new CheckoutDesk(new CardLane())`, or `new CheckoutDesk(new WalletLane())`. The composition is in `main`. The desk's source is the same in both runs.

If the desk itself writes `new CardLane()`, the wallet run asks for an edit of the desk. The test and the new lane both get stuck on one file. Passing the lane in from outside keeps the desk from learning the lane's name. The class above does not depend on the concrete class below. Both depend on `PayPort`. The lane implements the interface. The desk takes the interface. `main` joins the two.

`charge` does not run the amount through a gate. Checking the amount is not this chapter's job. The question here is who calls and who supplies the object. `40` still reaches `pay`, because the desk does not validate. The print is the lane's word and the number.

The field is `private final`. The port `main` passes to the constructor cannot be swapped by `charge`. One desk keeps one lane. A second desk takes a second port. The card desk and the wallet desk are two objects. `charge` on one does not touch the other's port. `pay` is public, because the lane is another class and the interface contract is visible to the caller. A package-private method would not be the promise of the interface outside the desk. That is why `CardLane` and `WalletLane` write `public String pay`. The desk calls them through the field, not through the class name. The two desks return `card 100` and `wallet 100` together, because each desk's port is a different object.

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
