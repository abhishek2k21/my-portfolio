---
title: "Vending machine"
slug: vending-machine
section: lld
description: "The price is 20, insert 50, and the refund is 30. Cancel returns the whole box, and a second cancel returns 0."
tags: ["vending", "refund", "state"]
code: java
template: concept
---

## Why it matters

A vending machine's core state is a single field: how many coins are currently in the box. Both `vend` and `cancel` reset that field to zero, yet they do completely different things—`vend` keeps the item's price and returns the change, while `cancel` returns everything in the box without dispensing an item. Interviewers often ask why a second `cancel` returns `0`. In real systems, forgetting to clear the box lets the next customer buy an item using the previous customer's leftover coins.

## Definition

The coin box holds one integer balance, and only `vend` or `cancel` brings it back to zero—this balance is the machine's state. `vend` dispenses the item only when the inserted coins are at least the price, returning `coins - price` as change, whereas `cancel` returns the entire balance.

As a quick example, with price `20` and `insert(50)`, the output is `inserted 50` followed by `item refund 30`; on `cancel`, inserting `15` yields `refund 15` first and `refund 0` on a second `cancel`.

## How it works

### Vend gives the change and zeros the box

`CoinMachine` receives `price` in its constructor while `coins` starts at `0`. Each `insert(amount)` adds to `coins` and returns `"inserted " + coins`, so multiple inserts accumulate; in the example, a single `insert(50)` prints `inserted 50`.

Inside `vend`, the guard `coins < price` runs first: if funds are short, it returns `"need " + (price - coins)` and leaves `coins` untouched so a later insert can top up the balance. Because `50` is not less than `20`, this branch is skipped in the main example.

When `coins` covers the price, `vend` computes `refund = coins - price` (`50 - 20 = 30`), resets `coins = 0`, and returns `"item refund " + refund` (`item refund 30`). The `20` price stays with the sale while only the change goes back, and zeroing `coins` ensures the next customer does not find `30` still sitting in the box. If you forget `coins = 0`, a second `vend` call would dispense another item using those leftover coins instead of returning `need 20`. Because the state lives directly in `coins`, no separate flag is needed to track whether the item was dispensed.

### Cancel returns the whole box and does not know the price

`CancelTill` has no `price` field at all: `insert(15)` prints `coin 15`, and `cancel()` saves `back = coins`, resets `coins = 0`, and returns `"refund " + back`. Saving `back` before clearing `coins` is critical—if you cleared `coins` first, `cancel` would return `refund 0` even when `15` was in the box.

The first `cancel()` prints `refund 15`, and the second `cancel()` reads `0` because the first call already emptied the box, printing `refund 0`. That `0` is not an error or a special `"already cancelled"` string—it simply reflects the current balance of `0`.

Unlike `vend`, `cancel` never computes change because no sale occurred, so the full `15` comes back. Both operations leave `coins` at `0`, even though `vend` deducts the price while `cancel` returns everything.

### Short coins do not vend

When `coins < price`, no item is dispensed: calling `insert(10)` with a price of `20` causes `vend` to return `need 10` while keeping `10` in the box. A second `insert(10)` brings the total to `20`, after which `vend` dispenses the item with `item refund 0`.

Never return `price` as the refund. On an insert of `50` for a `20` item, returning `20` would shortchange the customer (`30` is owed, `20` belongs to the machine). Returning `coins - price` and resetting `coins = 0` keeps both the change and the sale accurate without needing a separate field for retained revenue.

| | Vend | Cancel |
| --- | --- | --- |
| What it is | A sale, change is `coins - price` | No sale, the whole box comes back |
| Syntax | `coins = 0` and `item refund` | `back = coins` then `coins = 0` |
| When to use | The coins are not short of the price | The item was not taken, the user stopped |
| Speed or memory | One subtract, one clear | One clear, no subtract |
| Common pitfall | Refunding the price itself | Returning the number and leaving the coins in the field |

Pick vend when the coins cover the price. Pick cancel when there is no sale. Both set `coins` to `0`.

## Example

Cola costs `20`. What is the refund after inserting `50`? Guess both lines before the output.

```java VendRefund.java run
class CoinMachine {
    private final int price;
    private int coins;

    CoinMachine(int price) {
        this.price = price;
    }

    String insert(int amount) {
        coins += amount;
        return "inserted " + coins;
    }

    String vend() {
        if (coins < price) {
            return "need " + (price - coins);
        }
        int refund = coins - price;
        coins = 0;
        return "item refund " + refund;
    }
}

public class VendRefund {
    public static void main(String[] args) {
        // Cola costs 20. Insert 50. The machine gives the item and refunds 30.
        CoinMachine machine = new CoinMachine(20);
        System.out.println(machine.insert(50));
        System.out.println(machine.vend());
    }
}
```

**Expected output**

```output
inserted 50
item refund 30
```

`insert` sets the coins to `50`. `50 < 20` is false. The refund is `30`. Then the coins are `0`. The line says both the item and the change. The price `20` is not printed. It left the box and stayed with the sale.

Now cancel. Insert `15`, cancel, then cancel again. Guess the three lines before the output.

```java CancelRefund.java run
class CancelTill {
    private int coins;

    String insert(int amount) {
        coins += amount;
        return "coin " + coins;
    }

    String cancel() {
        int back = coins;
        coins = 0;
        return "refund " + back;
    }
}

public class CancelRefund {
    public static void main(String[] args) {
        // The item is out, so cancel returns the full 15. A second cancel returns 0.
        CancelTill till = new CancelTill();
        System.out.println(till.insert(15));
        System.out.println(till.cancel());
        System.out.println(till.cancel());
    }
}
```

**Expected output**

```output
coin 15
refund 15
refund 0
```

`insert` says the total is `15`. The first `cancel` saves `15`, sets the field to `0`, and returns `refund 15`. The second `cancel` reads `0`. `refund 0` is there because the first call already took the coins out. There is no price in this file.

Try it yourself. With price `20`, after only `insert(10)`, what does `vend` return, and how many coins remain?

:::answer
`need 10`. `10 < 20` is true, so the refund branch does not run. The coins stay at `10`. The box does not go to zero. A later `insert(10)` makes the total `20`. Vend then returns `item refund 0`, because the change is `20 - 20`.
:::

## Common mistakes

- Forgetting `coins = 0` on vend, so the next customer buys with the leftover coins.
- Returning the price instead of `coins - price`. On `50` the change is `30`, not `20`.
- Returning the number on cancel and leaving the coins in the field. The second cancel would return `15` again.
- Treating a short insert as an item. When `coins < price` the line is `need`.
- Treating the second cancel as an error. `refund 0` means the box was already empty.

## Summary

- **State.** The coin field is the state. Vend and cancel bring it to zero.
- **Change.** Price `20` and insert `50` print `inserted 50`, then `item refund 30`.
- **Clear.** The refund is `50 - 20`, and the box becomes `0` so the next customer cannot buy with it.
- **Cancel.** The first cancel of `15` is `refund 15`. The second is `refund 0`.
- **Need.** Short coins do not give the item. The field stays until cancel or enough coins arrive.

The next course is the Java Concurrency course, where more than one piece of work runs at the same time.

## Practice

1. After `insert(50)` and `vend`, what does a second `vend` return? How many coins are there?

:::answer
`need 20`. The first vend returned refund `30` and set `coins = 0`. `0 < 20` is true. The item is not given again. After `need`, the coins stay `0`, because the short branch does not write the field. The clear mattered so this second vend cannot give an item from the leftover `30`.
:::

2. On a `CancelTill`, after `insert(15)`, if you clear the field before `cancel`, what is the first refund line?

:::answer
`refund 0`. `cancel` starts with `back = coins`. If the field is already `0`, `back` is `0`. The sample saves first, then clears, so the line is `refund 15`. Clearing before the return, without the save, does not give the customer their `15`.
:::

## Interview Q&A

:::qa
Why is the refund 30 when 50 was inserted and the price is 20?
---
`vend` sees that `50 < 20` is false. `refund = coins - price`, which is `30`. Then `coins = 0`. The line is `item refund 30`. The price does not go back. It is the sale. The change goes out. If you return the price itself, the customer gets `20` and the account of the `30` is wrong. The box is zero, so the next customer does not buy with these coins.
:::

:::qa
Why does the second cancel return 0?
---
The first `cancel` sets `back = 15`, sets `coins = 0`, and returns `refund 15`. The second call finds `back` equal to `0`, because the field was already cleared. The line is `refund 0`. That is not a separate error string. It is the same field. `CancelTill` does not know a price, so it does not compute change. It returns the whole box, or `0` when the box is empty.
:::

:::qa
Why is there no item when the coins are short?
---
When `coins < price`, `vend` returns `"need "` plus the gap that is left. `insert(10)` with price `20` is `need 10`. The coins stay at `10`. That branch does not zero the field. A later insert can join. When the total reaches `20`, the refund is `0` and the item is given. Calling short money an item gives the sale without the price.
:::

:::qa
Why do both vend and cancel set the box to zero?
---
After either one the box must be empty, or the next customer buys with the previous coins. Vend zeros the box because the change has left and the price stayed with the sale. Cancel zeros the box because the whole box went back and there was no sale. The work is different. The final field is `0` in both. The second cancel shows that `0` as `refund 0`.
:::
